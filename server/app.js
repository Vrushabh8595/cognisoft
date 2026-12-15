import express from "express";
import { connectDB } from "./db.js";
import Lead from "./models/Lead.js";
import { mailConfigured, sendLeadEmail } from "./mailer.js";

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "50kb" }));

// Simple in-memory rate limit: 5 submissions / 10 min per IP (per instance)
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter(t => now - t < win);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const INTERESTS = ["Hire IT talent (staffing)", "Job seeker – career services & placement", "International student – OPT / STEM OPT placement", "Training & interview preparation", "Other"];
const clip = (v, n) => String(v ?? "").trim().slice(0, n);

app.get("/api/health", async (_req, res) => {
  let db = "not configured";
  if (process.env.MONGODB_URI) {
    try { await connectDB(); db = "connected"; } catch { db = "error"; }
  }
  res.json({ ok: true, db, mail: mailConfigured() ? "configured" : "not configured" });
});

app.post("/api/contact", async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.json({ ok: true, stored: false, emailed: true }); // honeypot: pretend success
  const lead = {
    name: clip(b.name, 120), email: clip(b.email, 200).toLowerCase(), phone: clip(b.phone, 40),
    company: clip(b.company, 160), interest: clip(b.interest, 80), message: clip(b.message, 5000), page: clip(b.page, 200),
  };
  if (!lead.name || !/^\S+@\S+\.\S+$/.test(lead.email) || !INTERESTS.includes(lead.interest) || lead.message.length < 5) {
    return res.status(400).json({ ok: false, error: "Please fill in your name, a valid email, what you're interested in and a message." });
  }
  const ip = (req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "").toString().split(",")[0].trim();
  if (rateLimited(ip)) return res.status(429).json({ ok: false, error: "Too many messages. Please email hr@cognisoftllc.com." });

  let stored = false, emailed = false, doc = null;
  try {
    if (await connectDB()) {
      doc = await Lead.create({ ...lead, ip, userAgent: clip(req.headers["user-agent"], 300) });
      stored = true;
    }
  } catch (err) {
    console.error("[contact] db error:", err.message);
  }
  try {
    if (mailConfigured()) {
      await sendLeadEmail(lead);
      emailed = true;
      if (doc) await Lead.updateOne({ _id: doc._id }, { emailed: true });
    }
  } catch (err) {
    console.error("[contact] mail error:", err.message);
  }
  // emailed=false tells the browser to use the backup email delivery so no enquiry is lost
  res.json({ ok: stored || emailed, stored, emailed });
});

app.use("/api", (_req, res) => res.status(404).json({ ok: false, error: "Not found" }));

export default app;

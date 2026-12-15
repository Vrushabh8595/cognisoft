import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const HR_EMAIL = "hr@cognisoftllc.com";
// Backup delivery used only if the API cannot send email (e.g. SMTP not yet configured)
const FALLBACK_ENDPOINT = `https://formsubmit.co/ajax/${HR_EMAIL}`;
const INTERESTS = [
  "Hire IT talent (staffing)",
  "Job seeker – career services & placement",
  "International student – OPT / STEM OPT placement",
  "Training & interview preparation",
  "Other",
];
const EMPTY = { name: "", email: "", phone: "", company: "", interest: "", message: "", website: "" };

export default function ContactForm() {
  const [data, setData] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [sending, setSending] = useState(false);
  const formRef = useRef(null);
  const { pathname } = useLocation();

  // CTA buttons with data-interest pre-select the dropdown
  useEffect(() => {
    const onInterest = e => setData(d => ({ ...d, interest: e.detail }));
    window.addEventListener("cs:interest", onInterest);
    return () => window.removeEventListener("cs:interest", onInterest);
  }, []);

  const set = k => e => { setData(d => ({ ...d, [k]: e.target.value })); setErrors(er => ({ ...er, [k]: false })); };

  const validate = () => {
    const er = {};
    if (!data.name.trim()) er.name = true;
    if (!/^\S+@\S+\.\S+$/.test(data.email)) er.email = true;
    if (!data.interest) er.interest = true;
    if (data.message.trim().length < 5) er.message = true;
    setErrors(er);
    return !Object.keys(er).length;
  };

  async function sendFallback(payload) {
    const res = await fetch(FALLBACK_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...payload,
        _subject: `New website enquiry: ${payload.interest} — ${payload.name}`,
        _replyto: payload.email, _template: "table", _captcha: "false",
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.success === "false" || json.success === false) throw new Error("fallback failed");
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", msg: "" });
    if (!validate()) { setStatus({ type: "err", msg: "Please fill in the required fields." }); return; }
    if (data.website) return; // honeypot
    setSending(true);
    const payload = { ...data, page: pathname };
    delete payload.website;
    try {
      let emailed = false;
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, website: data.website }),
        });
        const json = await res.json().catch(() => ({}));
        if (res.status === 400) throw Object.assign(new Error(json.error || "Invalid"), { user: true });
        emailed = !!json.emailed;
      } catch (err) {
        if (err.user) throw err;
      }
      if (!emailed) await sendFallback(payload);
      setData(EMPTY);
      setStatus({ type: "ok", msg: "Thanks! Your message has been sent — we'll be in touch shortly." });
    } catch (err) {
      setStatus({ type: "err", msg: err.user ? err.message : "error" });
    } finally {
      setSending(false);
    }
  }

  const cls = k => (errors[k] ? "invalid" : undefined);
  return (
    <form className="form reveal" ref={formRef} onSubmit={onSubmit} noValidate>
      <div className="row2">
        <label>Full name*<input name="name" value={data.name} onChange={set("name")} className={cls("name")} required autoComplete="name" placeholder="Jane Doe" /></label>
        <label>Email*<input name="email" type="email" value={data.email} onChange={set("email")} className={cls("email")} required autoComplete="email" placeholder="you@company.com" /></label>
      </div>
      <div className="row2">
        <label>Phone<input name="phone" type="tel" value={data.phone} onChange={set("phone")} autoComplete="tel" placeholder="+1 (555) 000-0000" /></label>
        <label>Company<input name="company" value={data.company} onChange={set("company")} autoComplete="organization" placeholder="Optional" /></label>
      </div>
      <label>I'm interested in*
        <select name="interest" value={data.interest} onChange={set("interest")} className={cls("interest")} required>
          <option value="">Select one</option>
          {INTERESTS.map(i => <option key={i}>{i}</option>)}
        </select>
      </label>
      <label>Message*<textarea name="message" rows={4} value={data.message} onChange={set("message")} className={cls("message")} required placeholder="Tell us about the role, project or goal…" /></label>
      <input type="text" name="website" value={data.website} onChange={set("website")} className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className={`btn btn-primary btn-block${sending ? " loading" : ""}`} disabled={sending}>
        <span>{sending ? "Sending" : "Send message"}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-3-7z" /></svg>
      </button>
      <p className="form-note">By sending, you agree we may contact you about your enquiry. Your message goes straight to <b>{HR_EMAIL}</b>.</p>
      <div className={`form-status ${status.type}`} role="status" aria-live="polite">
        {status.type === "err" && status.msg === "error"
          ? <>Sorry, something went wrong. Please email us directly at <a href={`mailto:${HR_EMAIL}`}><b>{HR_EMAIL}</b></a>.</>
          : status.msg}
      </div>
    </form>
  );
}

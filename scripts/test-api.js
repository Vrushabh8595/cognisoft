// Quick API check: node scripts/test-api.js  (uses JSON mail transport, no DB)
process.env.MAIL_TRANSPORT = process.env.MAIL_TRANSPORT || "json";
const { default: app } = await import("../server/app.js");
const srv = app.listen(0);
const base = `http://localhost:${srv.address().port}`;
const post = body => fetch(base + "/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(async r => [r.status, await r.json()]);
console.log("health", await fetch(base + "/api/health").then(r => r.json()));
console.log("invalid", await post({ name: "", email: "x", interest: "Other", message: "hi" }));
console.log("valid", await post({ name: "Test User", email: "test@example.com", interest: "Hire IT talent (staffing)", message: "Need two Java developers", page: "/contact" }));
console.log("honeypot", await post({ name: "Bot", email: "b@b.co", interest: "Other", message: "spam spam", website: "x" }));
console.log("404", await fetch(base + "/api/nope").then(r => r.status));
srv.close();

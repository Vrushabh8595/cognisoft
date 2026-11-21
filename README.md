# CogniSoft LLC website — MERN

**M**ongoDB · **E**xpress · **R**eact · **N**ode — deployed on Vercel.

- **React 18 + Vite + React Router**: every page is pre-rendered to static HTML at build time (fast, SEO/AEO/GEO-friendly), then hydrated in the browser.
- **Express API** (`server/app.js`) runs as a Vercel serverless function (`api/index.js`).
- **MongoDB (Mongoose)**: every contact-form enquiry is saved in the `leads` collection.
- **Nodemailer**: every enquiry is emailed to **hr@cognisoftllc.com**.
- **404 page** for unknown URLs (`dist/404.html`, real 404 status).

## Structure
```
api/index.js            Vercel serverless entry -> Express app
server/app.js           Express: POST /api/contact, GET /api/health
server/db.js            Cached MongoDB connection
server/models/Lead.js   Mongoose model for enquiries
server/mailer.js        Email to HR (SMTP)
server/dev.js           Local server (API + built site)
src/                    React app (pages, components, content JSON)
src/content/posts.json  Blog posts (add/edit posts here)
src/content/routes.json Per-page <head>: titles, meta, canonical, Open Graph, JSON-LD
scripts/prerender.js    Renders every route to static HTML after the Vite build
public/                 styles.css, logos, blog images, sitemap.xml, robots.txt, llms.txt, RSS
```

## Contact forms
`POST /api/contact` validates the enquiry, saves it to MongoDB, and emails it to HR.
If email isn't configured yet (or SMTP fails), the browser automatically sends the enquiry through a
backup service (FormSubmit) to hr@cognisoftllc.com, so **no enquiry is lost**. The first backup email asks
you to click **Activate** once.

## Environment variables (Vercel → Project → Settings → Environment Variables)
| Name | Example | Purpose |
|---|---|---|
| `MONGODB_URI` | `mongodb+srv://user:pass@cluster0.xxxx.mongodb.net/cognisoft` | Save enquiries |
| `SMTP_HOST` | `smtp.hostinger.com` | Email server |
| `SMTP_PORT` | `465` | |
| `SMTP_USER` | `hr@cognisoftllc.com` | Mailbox login |
| `SMTP_PASS` | *(mailbox password)* | |
| `MAIL_TO` | `hr@cognisoftllc.com` | Who receives enquiries |
| `MAIL_FROM` | `hr@cognisoftllc.com` | Sender address |

Check status at `/api/health` → `{"db":"connected","mail":"configured"}`.

## Commands
```
npm install
npm run dev        # React dev server (http://localhost:5173), API proxied to :3001
npm run dev:api    # Express API on :3001
npm run build      # Vite build + SSR pre-render -> dist/
npm start          # Serve dist/ + API locally on :3001
npm run test:api   # Quick API test (no DB, JSON mail transport)
```

## Vercel
`vercel.json` sets the build (`npm run build`), output (`dist`), the `/api` rewrite, clean URLs and the
`noindex` header for the private `/plan` page. No other settings needed.

## SEO / AEO / GEO
Unique titles/descriptions, canonical URLs, Open Graph + per-article images, JSON-LD (Organization,
ProfessionalService, WebSite, BreadcrumbList, Service, FAQPage, HowTo, Blog, BlogPosting), answer boxes,
FAQs, sitemap.xml, robots.txt, llms.txt and RSS.

Website developed by [Advotis Agency](https://advotisagency.com).

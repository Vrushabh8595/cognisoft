import { Link } from "react-router-dom";
import posts from "../content/posts.json";
import { ARROW } from "../components/PostCard.jsx";

const LINKS = [
  ["/staffing", "IT Staffing", "Hire contract, contract-to-hire or direct-hire IT talent."],
  ["/job-seekers", "Job Seekers", "Resume, training, interviews and placement."],
  ["/it-services", "Software & Marketing", "Web, apps, CRM, SEO, AEO and paid media."],
  ["/blog", "Blog", "Guides on IT careers, hiring and digital growth."],
];

export default function NotFound() {
  return (
    <>
      <section className="nf">
        <div className="ph-bg" aria-hidden="true"><div className="hx-glow g1" /><div className="hx-grid" />
          <svg className="ph-orbit" viewBox="0 0 800 800"><ellipse cx="400" cy="400" rx="380" ry="150" transform="rotate(-28 400 400)" /></svg></div>
        <div className="container nf-inner">
          <div className="nf-code" aria-hidden="true">4<span className="nf-o"><img src="/icon.svg" alt="" /></span>4</div>
          <span className="ph-eyebrow">Page not found</span>
          <h1>This page drifted out of orbit.</h1>
          <p className="ph-lead">The page you're looking for doesn't exist or has moved. Try one of these instead — or tell us what you need at <a href="mailto:hr@cognisoftllc.com">hr@cognisoftllc.com</a>.</p>
          <div className="hero-ctas">
            <Link to="/" className="btn btn-primary">Back to home {ARROW}</Link>
            <Link to="/contact" className="btn btn-outline-light">Contact us</Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="nf-links">
            {LINKS.map(([to, t, d]) => <Link key={to} to={to} className="nf-link"><b>{t}</b><span>{d}</span><i>{ARROW}</i></Link>)}
          </div>
          <div className="section-head" style={{ marginTop: "4rem" }}><span className="eyebrow">Popular articles</span><h2>Maybe you were looking for…</h2></div>
          <ul className="nf-posts">
            {posts.slice(0, 4).map(p => <li key={p.slug}><Link to={`/blog/${p.slug}`}>{p.title}</Link></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}

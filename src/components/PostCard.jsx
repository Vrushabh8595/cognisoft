import { Link } from "react-router-dom";

export const ARROW = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const fmtDate = d => { const [y, m, dd] = d.split("-"); return `${MONTHS[+m - 1]} ${+dd}, ${y}`; };

export default function PostCard({ p, featured = false, hidden = false }) {
  const url = `/blog/${p.slug}`;
  return (
    <article className={`post-card reveal${featured ? " featured" : ""}${hidden ? " hide" : ""}`}>
      <Link to={url} className="pc-img" tabIndex={-1} aria-hidden="true">
        <img src={`/blog/images/${p.slug}.jpg`} alt="" width="1200" height="630" loading="lazy" />
      </Link>
      <div className="pc-body">
        <div className="pc-meta"><time dateTime={p.date}>{fmtDate(p.date)}</time><span>·</span><span>{p.read} min read</span></div>
        <h3><Link to={url}>{p.title}</Link></h3>
        <p>{p.desc}</p>
        <Link to={url} className="link">Read article {ARROW}</Link>
      </div>
    </article>
  );
}

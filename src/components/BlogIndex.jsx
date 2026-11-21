import { useMemo, useState } from "react";
import posts from "../content/posts.json";
import PostCard from "./PostCard.jsx";

export default function BlogIndex() {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const cats = useMemo(() => [...new Set(posts.map(p => p.category))].sort(), []);
  const [featured, ...rest] = posts;
  const match = p => (cat === "all" || p.category === cat) && (!q.trim() || (p.title + " " + p.desc).toLowerCase().includes(q.trim().toLowerCase()));
  const shown = rest.filter(match).length;
  return (
    <>
      <div className="featured-wrap"><PostCard p={featured} featured /></div>
      <div className="blog-tools reveal">
        <div className="chips-f" role="toolbar" aria-label="Filter by category">
          <button className={`chip-f${cat === "all" ? " active" : ""}`} onClick={() => setCat("all")}>All</button>
          {cats.map(c => <button key={c} className={`chip-f${cat === c ? " active" : ""}`} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <label className="search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search articles…" aria-label="Search articles" />
        </label>
      </div>
      <div className="post-grid">{rest.map(p => <PostCard key={p.slug} p={p} hidden={!match(p)} />)}</div>
      {shown === 0 && <p className="no-results">No articles match your search.</p>}
    </>
  );
}

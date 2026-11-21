import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import posts from "../content/posts.json";
import PostCard, { ARROW, fmtDate } from "../components/PostCard.jsx";
import NotFound from "./NotFound.jsx";

const SITE = "https://cognisoftllc.com";
const EMAIL = "hr@cognisoftllc.com";
const PHONE = "+1 (307) 529-0408";
const slugify = s => s.replace(/<[^>]+>/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function Post() {
  const { slug } = useParams();
  const idx = posts.findIndex(p => p.slug === slug);
  const [copied, setCopied] = useState(false);
  if (idx < 0) return <NotFound />;
  const p = posts[idx];
  const url = `${SITE}/blog/${p.slug}`;
  const enc = encodeURIComponent;
  const related = [...posts.filter(q => q.category === p.category && q.slug !== p.slug), ...posts.filter(q => q.category !== p.category)].slice(0, 3);
  const prev = posts[idx + 1], next = posts[idx - 1];
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
  };

  return (
    <>
      <article className="post" itemScope itemType="https://schema.org/BlogPosting">
        <header className="post-hero">
          <div className="ph-bg" aria-hidden="true"><div className="hx-glow g1" /><div className="hx-grid" /></div>
          <div className="container post-hero-inner">
            <div className="post-hero-copy">
              <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/blog">Blog</Link><span>/</span><b>{p.category}</b></nav>
              <span className="ph-eyebrow">{p.category}</span>
              <h1 itemProp="headline">{p.title}</h1>
              <p className="ph-lead" itemProp="description">{p.desc}</p>
              <div className="post-meta">
                <span className="author"><img src="/icon.svg" alt="" width="36" height="36" /><span><b itemProp="author">CogniSoft Team</b><small>IT staffing &amp; IT services experts</small></span></span>
                <span>Published <time dateTime={p.date} itemProp="datePublished">{fmtDate(p.date)}</time></span>
                <span>{p.read} min read</span>
              </div>
            </div>
            <figure className="post-cover"><img src={`/blog/images/${p.slug}.jpg`} alt={`${p.title} — CogniSoft blog cover`} width="1200" height="630" itemProp="image" /></figure>
          </div>
        </header>
        <div className="container post-layout">
          <div className="post-body" itemProp="articleBody">
            <div className="answer-box reveal"><span className="ab-label">Quick answer</span><p>{p.answer}</p></div>
            <div className="takeaways"><h2>Key takeaways</h2><ul>{p.takeaways.map(t => <li key={t}>{t}</li>)}</ul></div>
            {p.sections.map(([h, html]) => (
              <section id={slugify(h)} key={h}><h2>{h}</h2><div dangerouslySetInnerHTML={{ __html: html }} /></section>
            ))}
            <section id="faq" className="post-faq">
              <h2>Frequently asked questions</h2>
              {p.faqs.map(([q, a]) => (
                <details className="faq" key={q}><summary><h3>{q}</h3><span className="faq-ico" aria-hidden="true" /></summary><div className="faq-a"><p dangerouslySetInnerHTML={{ __html: a }} /></div></details>
              ))}
            </section>
            <div className="post-cta">
              <div><h2>Need help with this?</h2><p>Talk to CogniSoft about IT staffing, career services, web &amp; app development or digital marketing. Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call {PHONE}.</p></div>
              <Link to="/contact" className="btn btn-white">Contact us {ARROW}</Link>
            </div>
            <div className="share"><span>Share:</span>
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`} target="_blank" rel="noopener" aria-label="Share on LinkedIn">in</a>
              <a href={`https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(p.title)}`} target="_blank" rel="noopener" aria-label="Share on X">X</a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`} target="_blank" rel="noopener" aria-label="Share on Facebook">f</a>
              <button className="copy-link" onClick={copy} aria-label="Copy link">{copied ? "Copied!" : "Copy link"}</button>
            </div>
            <div className="author-box"><img src="/icon.svg" alt="" width="56" height="56" /><div><b>About the author</b><p>The CogniSoft Team combines IT recruiters, career coaches, developers and digital marketers based in Sheridan, Wyoming. We write practical guides from our day-to-day work helping professionals get hired and businesses grow.</p></div></div>
            <nav className="post-nav" aria-label="More articles">
              {prev ? <Link to={`/blog/${prev.slug}`} className="pn prev"><small>← Previous</small><b>{prev.title}</b></Link> : <span />}
              {next ? <Link to={`/blog/${next.slug}`} className="pn next"><small>Next →</small><b>{next.title}</b></Link> : <span />}
            </nav>
          </div>
          <aside className="post-side">
            <nav className="toc" aria-label="Table of contents"><b>On this page</b>
              <ol>{p.sections.map(([h]) => <li key={h}><a href={`#${slugify(h)}`} dangerouslySetInnerHTML={{ __html: h }} /></li>)}<li><a href="#faq">FAQ</a></li></ol>
            </nav>
            <div className="side-cta"><b>Talk to CogniSoft</b><p>Hiring, job search, a new website or marketing — we can help.</p><a href={`mailto:${EMAIL}`} className="btn btn-primary btn-sm btn-block">{EMAIL}</a><a href="tel:+13075290408" className="side-phone">{PHONE}</a></div>
          </aside>
        </div>
      </article>
      <section className="section alt">
        <div className="container">
          <div className="section-head reveal"><span className="eyebrow">Keep reading</span><h2>Related articles</h2></div>
          <div className="post-grid">{related.map(q => <PostCard key={q.slug} p={q} />)}</div>
        </div>
      </section>
    </>
  );
}

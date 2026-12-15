import ContactForm from "../components/ContactForm.jsx";
import BlogIndex from "../components/BlogIndex.jsx";

export default function Blog() {
  return (
    <>

  <section className="ph">
    <div aria-hidden="true" className="ph-bg"><div className="hx-glow g1" /><div className="hx-grid" /><span className="ph-word">INSIGHTS</span>
      <svg className="ph-orbit" viewBox="0 0 800 800"><ellipse cx={400} cy={400} rx={380} ry={150} transform="rotate(-28 400 400)" /></svg></div>
    <div className="container ph-inner has-card">
      <div className="ph-copy">
        <nav aria-label="Breadcrumb" className="crumbs reveal"><a href="/">Home</a><span>/</span><b>Blog</b></nav>
        <span className="ph-eyebrow reveal">CogniSoft blog</span>
        <h1 className="reveal">Insights on IT careers, job search and hiring.</h1>
        <p className="ph-lead reveal">Practical guides from our recruiters, developers and marketers — for IT professionals, hiring managers and business owners.</p>
        <div className="hero-ctas reveal">
          <a className="btn btn-primary" href="#posts">Browse articles <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          <a className="btn btn-outline-light" href="tel:+13075290408">+1 (307) 529-0408</a>
        </div>
      </div>
      <div className="ph-card reveal"><div className="ph-card-top"><span className="sc-ico s1"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg></span><b>CogniSoft blog</b></div><ul><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>Career advice for IT pros</li><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>Hiring &amp; staffing guides</li><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>OPT &amp; early-career tips</li><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>IT interview preparation</li></ul>
        <a className="ph-mail" href="mailto:hr@cognisoftllc.com"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h16v12H4z M4 7l8 6 8-6" /></svg>hr@cognisoftllc.com</a></div>
    </div>
  </section>
  <section className="section blog-sec" id="posts">
    <div className="container"><BlogIndex /></div>
  </section>
  {/* CTA */}
  <section className="cta-band">
    <div className="container cta-inner reveal">
      <div>
        <h2>Hiring for an IT role, or looking for your next one?</h2>
        <p>Email us anytime at <a href="mailto:hr@cognisoftllc.com">hr@cognisoftllc.com</a> — whether you need a shortlist of vetted IT candidates or a recruiter in your corner for the job search.</p>
      </div>
      <a className="btn btn-white" href="mailto:hr@cognisoftllc.com">Email hr@cognisoftllc.com</a>
    </div>
  </section>
  {/* Contact */}
  <section className="section" id="contact">
    <div className="container contact">
      <div className="contact-info reveal">
        <span className="eyebrow">Contact us</span>
        <h2>Have a question for our team?</h2>
        <p className="muted">Tell us what you need and our team will get back to you, usually within one business day.</p>
        <a className="info-row" href="mailto:hr@cognisoftllc.com"><span className="i-ico"><svg viewBox="0 0 24 24"><path d="M4 6h16v12H4z M4 7l8 6 8-6" /></svg></span><span><small>Email</small><b>hr@cognisoftllc.com</b></span></a>
        <a className="info-row" href="tel:+13075290408"><span className="i-ico"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg></span><span><small>Phone</small><b>+1 (307) 529-0408</b></span></a>
        <a className="info-row" href="https://www.google.com/maps/search/?api=1&query=30+N+Gould+St+Ste+4000+Sheridan+WY+82801" rel="noopener" target="_blank"><span className="i-ico"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx={12} cy={10} r="2.5" /></svg></span><span><small>Office</small><b>30 N Gould St. Ste. 4000<br />Sheridan, Wyoming 82801</b></span></a>
        <div className="help-list">
          <span>We help with:</span>
          <span className="tag">Contract staffing</span><span className="tag">Direct hire</span><span className="tag">Career coaching</span><span className="tag">Job placement</span>
        </div>
      </div>
      <ContactForm />
    </div>
  </section>

    </>
  );
}

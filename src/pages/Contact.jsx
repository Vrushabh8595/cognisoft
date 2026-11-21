import ContactForm from "../components/ContactForm.jsx";

export default function Contact() {
  return (
    <>

  <section className="ph">
    <div aria-hidden="true" className="ph-bg"><div className="hx-glow g1" /><div className="hx-grid" /><span className="ph-word">CONTACT</span>
      <svg className="ph-orbit" viewBox="0 0 800 800"><ellipse cx={400} cy={400} rx={380} ry={150} transform="rotate(-28 400 400)" /></svg></div>
    <div className="container ph-inner has-card">
      <div className="ph-copy">
        <nav aria-label="Breadcrumb" className="crumbs reveal"><a href="/">Home</a><span>/</span><b>Contact</b></nav>
        <span className="ph-eyebrow reveal">Contact us</span>
        <h1 className="reveal">Let's start a conversation.</h1>
        <p className="ph-lead reveal">For IT staffing, job placement, software development or digital marketing — reach us any way you like.</p>
        <div className="hero-ctas reveal">
          <a className="btn btn-primary" href="#contact">Talk to our team <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          <a className="btn btn-outline-light" href="tel:+13075290408">+1 (307) 529-0408</a>
        </div>
      </div>
      <div className="ph-card reveal"><div className="ph-card-top"><span className="sc-ico s1"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx={9} cy={8} r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M19 20a6 6 0 0 0-3-5.2" /></svg></span><b>Contact us</b></div><ul><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>hr@cognisoftllc.com</li><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>+1 (307) 529-0408</li><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>30 N Gould St. Ste. 4000</li><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>Sheridan, Wyoming 82801</li></ul>
        <a className="ph-mail" href="mailto:hr@cognisoftllc.com"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h16v12H4z M4 7l8 6 8-6" /></svg>hr@cognisoftllc.com</a></div>
    </div>
  </section>
  <section className="section contact-cards-sec">
    <div className="container">
      <div className="contact-cards">
        <a className="ccard reveal" href="mailto:hr@cognisoftllc.com"><span className="i-ico"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h16v12H4z M4 7l8 6 8-6" /></svg></span><small>Email us</small><b>hr@cognisoftllc.com</b><span>Staffing, careers, web/app &amp; marketing enquiries</span></a>
        <a className="ccard reveal" href="tel:+13075290408"><span className="i-ico"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg></span><small>Call us</small><b>+1 (307) 529-0408</b><span>Mon–Fri, business hours (MT)</span></a>
        <a className="ccard reveal" href="https://www.google.com/maps/search/?api=1&query=30+N+Gould+St+Ste+4000+Sheridan+WY+82801" rel="noopener" target="_blank"><span className="i-ico"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx={12} cy={10} r="2.5" /></svg></span><small>Visit us</small><b>Sheridan, Wyoming</b><span>30 N Gould St. Ste. 4000, WY 82801</span></a>
      </div>
    </div>
  </section>
  {/* Contact */}
  <section className="section" id="contact">
    <div className="container contact">
      <div className="contact-info reveal">
        <span className="eyebrow">Contact us</span>
        <h2>Send us a message.</h2>
        <p className="muted">Tell us what you need and our team will get back to you, usually within one business day.</p>
        <a className="info-row" href="mailto:hr@cognisoftllc.com"><span className="i-ico"><svg viewBox="0 0 24 24"><path d="M4 6h16v12H4z M4 7l8 6 8-6" /></svg></span><span><small>Email</small><b>hr@cognisoftllc.com</b></span></a>
        <a className="info-row" href="tel:+13075290408"><span className="i-ico"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg></span><span><small>Phone</small><b>+1 (307) 529-0408</b></span></a>
        <a className="info-row" href="https://www.google.com/maps/search/?api=1&query=30+N+Gould+St+Ste+4000+Sheridan+WY+82801" rel="noopener" target="_blank"><span className="i-ico"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx={12} cy={10} r="2.5" /></svg></span><span><small>Office</small><b>30 N Gould St. Ste. 4000<br />Sheridan, Wyoming 82801</b></span></a>
        <div className="help-list">
          <span>We help with:</span>
          <span className="tag">IT staffing</span><span className="tag">Job placement</span><span className="tag">Web &amp; apps</span><span className="tag">Digital marketing</span>
        </div>
      </div>
      <ContactForm />
    </div>
  </section>
  <section className="map-wrap">
    <div className="container">
      <div className="map reveal">
        <iframe loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=30%20N%20Gould%20St%20Ste%204000%20Sheridan%20WY%2082801&z=15&output=embed" title="Map of CogniSoft LLC office in Sheridan, Wyoming" />
        <div className="map-card"><b>CogniSoft LLC</b><span>30 N Gould St. Ste. 4000<br />Sheridan, Wyoming 82801</span><a className="link" href="https://www.google.com/maps/search/?api=1&query=30+N+Gould+St+Ste+4000+Sheridan+WY+82801" rel="noopener" target="_blank">Get directions <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a></div>
      </div>
    </div>
  </section>
  <section className="section faq-sec">
    <div className="container faq-wrap">
      <div className="section-head reveal"><span className="eyebrow">FAQ</span><h2>Frequently asked questions</h2></div>
      <div className="faqs"><details className="faq reveal"><summary><h3>What is CogniSoft's email address?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p><a href="mailto:hr@cognisoftllc.com">hr@cognisoftllc.com</a> — for staffing, career services, web and app development and digital marketing enquiries.</p></div></details><details className="faq reveal"><summary><h3>What is CogniSoft's phone number?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>+1 (307) 529-0408</p></div></details><details className="faq reveal"><summary><h3>Where is the CogniSoft office?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>30 N Gould St. Ste. 4000, Sheridan, Wyoming 82801</p></div></details><details className="faq reveal"><summary><h3>How quickly will I hear back?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>We typically respond within one business day.</p></div></details></div>
    </div>
  </section>

    </>
  );
}

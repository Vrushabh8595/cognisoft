import ContactForm from "../components/ContactForm.jsx";
import Reviews from "../components/Reviews.jsx";

export default function About() {
  return (
    <>

  <section className="ph">
    <div aria-hidden="true" className="ph-bg"><div className="hx-glow g1" /><div className="hx-grid" /><span className="ph-word">ABOUT</span>
      <svg className="ph-orbit" viewBox="0 0 800 800"><ellipse cx={400} cy={400} rx={380} ry={150} transform="rotate(-28 400 400)" /></svg></div>
    <div className="container ph-inner has-card">
      <div className="ph-copy">
        <nav aria-label="Breadcrumb" className="crumbs reveal"><a href="/">Home</a><span>/</span><b>About</b></nav>
        <span className="ph-eyebrow reveal">About CogniSoft</span>
        <h1 className="reveal">Your strategic partner on the journey to IT excellence.</h1>
        <p className="ph-lead reveal">An IT staffing and placement firm built around one idea: a good hire is good for both sides of the table.</p>
        <div className="hero-ctas reveal">
          <a className="btn btn-primary" href="#contact">Talk to our team <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          <a className="btn btn-outline-light" href="tel:+13075290408">+1 (307) 529-0408</a>
        </div>
      </div>
      <div className="ph-card reveal"><div className="ph-card-top"><span className="sc-ico s1"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx={9} cy={8} r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M19 20a6 6 0 0 0-3-5.2" /></svg></span><b>About CogniSoft</b></div><ul><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>IT staffing for US employers</li><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>Job placement for IT professionals</li><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>OPT &amp; early-career programs</li><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>Based in Sheridan, Wyoming</li></ul>
        <a className="ph-mail" href="mailto:hr@cognisoftllc.com"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h16v12H4z M4 7l8 6 8-6" /></svg>hr@cognisoftllc.com</a></div>
    </div>
  </section>
  <section className="answer-sec"><div className="container"><div className="answer-box reveal"><span className="ab-label">Who we are</span><p>CogniSoft LLC is an IT staffing and job placement company headquartered at 30 N Gould St. Ste. 4000, Sheridan, Wyoming. We help US employers hire technology talent and help IT professionals — from OPT graduates to senior engineers — land roles that fit.</p></div></div></section>
  <section className="section">
    <div className="container split">
      <div className="reveal">
        <span className="eyebrow">About our company</span>
        <h2>We sit between great people and great teams.</h2>
        <p className="muted">Most agencies work for the employer or the candidate. We deliberately work for both. Employers get recruiters who understand technical roles and only send people they have vetted. Candidates get a recruiter who prepares them properly and keeps pushing until the right offer arrives.</p>
        <p className="muted" style={{marginTop: '1rem'}}>The IT job market moves quickly and rarely explains itself. Our job is to make it clearer — telling employers what the market will bear, telling candidates what employers are really screening for, and closing the gap between the two.</p>
        <div className="hero-ctas"><a className="btn btn-primary" href="/staffing">For employers <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a><a className="btn btn-ghost" href="/job-seekers">For job seekers</a></div>
      </div>
      <div className="about-visual reveal">
        <div className="av-card av1"><b>IT Staffing</b><span>Contract · Contract-to-hire · Direct hire</span></div>
        <div className="av-card av2"><b>Career Services</b><span>Training · Resume · Interview · Placement</span></div>
        <div className="av-card av3"><b>Placement</b><span>Submissions · Offers · Onboarding</span></div>
        <div className="av-core"><img alt="" src="/icon.svg" /></div>
      </div>
    </div>
  </section>
  <section className="section alt">
    <div className="container">
      <div className="section-head reveal"><span className="eyebrow">What we stand for</span><h2>Our values</h2></div>
      <div className="cards-6 cards-3">
        <article className="card reveal"><div className="c-icon"><svg viewBox="0 0 24 24"><circle cx={12} cy={12} r={9} /><path d="M8 12l3 3 5-6" /></svg></div><h3>Quality over volume</h3><p>Every resume and every shortlist is held to a checklist-driven standard before it leaves our desk.</p></article>
        <article className="card reveal"><div className="c-icon"><svg viewBox="0 0 24 24"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" /></svg></div><h3>Straight talk</h3><p>Honest feedback, realistic timelines and regular updates — even when the news is not what you hoped.</p></article>
        <article className="card reveal"><div className="c-icon"><svg viewBox="0 0 24 24"><circle cx={9} cy={8} r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M19 20a6 6 0 0 0-3-5.2" /></svg></div><h3>People first</h3><p>A named recruiter who knows your goals, whether you are hiring for a team or searching for a role.</p></article>
      </div>
    </div>
  </section>
  {/* Stats band */}
  <section className="band">
    <div className="container band-inner">
      <div className="stat reveal"><b data-count={8}>0</b><span>Step preparation-to-placement program</span></div>
      <div className="stat reveal"><b data-count={58}>0</b><span>Point resume quality checklist</span></div>
      <div className="stat reveal"><b data-count={5} data-suffix=".0">0</b><span>Average rating from placed candidates</span></div>
      <div className="stat reveal"><b data-count={24} data-suffix="h">0</b><span>Typical response to new enquiries</span></div>
    </div>
  </section>
  {/* Why us */}
  <section className="section alt">
    <div className="container split why">
      <div className="reveal">
        <span className="eyebrow">Why CogniSoft</span>
        <h2>One recruiting team, working for both sides.</h2>
        <p className="muted">Because we prepare candidates ourselves, we know exactly who we are submitting — and because we talk to hiring managers every day, we know exactly what they want to see.</p>
      </div>
      <ul className="why-list">
        <li className="reveal"><b>A named recruiter, not a ticket queue</b><span>One person owns your search or your requirement from start to finish.</span></li>
        <li className="reveal"><b>Screened before submitted</b><span>Skills, experience and work authorization are checked before a profile reaches you.</span></li>
        <li className="reveal"><b>Straight answers</b><span>Realistic timelines, weekly updates and honest feedback after every interview.</span></li>
        <li className="reveal"><b>Support past day one</b><span>We check in after placement so new hires settle in and stay.</span></li>
      </ul>
    </div>
  </section>
  {/* Reviews */}
  <section className="section" id="reviews">
    <div className="container">
      <div className="section-head reveal">
        <span className="eyebrow">Customer reviews</span>
        <h2>What placed professionals say.</h2>
        <p><span className="stars">★★★★★</span> Rated 5.0 / 5.0 by placed professionals</p>
      </div>
      <Reviews />
    </div>
  </section>
  <section className="section faq-sec">
    <div className="container faq-wrap">
      <div className="section-head reveal"><span className="eyebrow">FAQ</span><h2>Frequently asked questions</h2></div>
      <div className="faqs"><details className="faq reveal"><summary><h3>Where is CogniSoft located?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>Our office is at 30 N Gould St. Ste. 4000, Sheridan, Wyoming 82801, United States. We work with clients and candidates across the US.</p></div></details><details className="faq reveal"><summary><h3>What makes CogniSoft different from a typical staffing agency?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>We act as a strategic partner rather than a résumé broker: a dedicated point of contact, a structured preparation-to-placement program for candidates, and recruiters who screen every profile before an employer sees it.</p></div></details><details className="faq reveal"><summary><h3>How can I get in touch?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>Email <a href="mailto:hr@cognisoftllc.com">hr@cognisoftllc.com</a> or call +1 (307) 529-0408.</p></div></details></div>
    </div>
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
        <h2>Let's talk.</h2>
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

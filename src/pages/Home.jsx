import ContactForm from "../components/ContactForm.jsx";
import Reviews from "../components/Reviews.jsx";

export default function Home() {
  return (
    <>

  <section className="hx">
    <div aria-hidden="true" className="hx-bg"><div className="hx-glow g1" /><div className="hx-glow g2" /><div className="hx-grid" />
      <svg className="hx-orbit" viewBox="0 0 800 800"><ellipse cx={400} cy={400} rx={380} ry={150} transform="rotate(-28 400 400)" /><ellipse cx={400} cy={400} rx={300} ry={300} /></svg></div>
    <div className="container hx-inner">
      <div className="hx-copy">
        <div className="hx-kicker reveal"><span className="k k1">IT Staffing</span><span className="k k2">Software Development</span><span className="k k3">Digital Marketing</span></div>
        <h1 className="reveal">Hire talent. <span className="hl">Build software.</span> <span className="hl2">Grow online.</span></h1>
        <p className="hx-lead reveal">CogniSoft LLC is one US partner for <b>IT staffing &amp; placement</b>, <b>web, app &amp; software development</b>, and <b>digital marketing</b> — from your first hire to your first thousand customers.</p>
        <div className="hero-ctas reveal">
          <a className="btn btn-primary" data-interest="Hire IT talent (staffing)" href="#contact">Hire IT talent <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          <a className="btn btn-outline-light" data-interest="Web / app development" href="#contact">Start a project</a>
        </div>
        <ul className="hx-trust reveal">
          <li><span className="stars">★★★★★</span> 5.0 from placed professionals</li>
          <li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx={12} cy={10} r="2.5" /></svg> Sheridan, Wyoming · serving the US</li>
        </ul>
      </div>
      <div aria-hidden="true" className="hx-visual reveal">
        <svg className="hx-links" preserveAspectRatio="none" viewBox="0 0 520 520"><path d="M218 270 L120 100" /><path d="M218 270 L400 260" /><path d="M218 270 L140 420" /></svg>
        <div className="hx-core"><span className="hx-ring" /><img alt="" src="/icon.svg" /></div>
        <div className="svc-card sc1">
          <div className="sc-top"><span className="sc-ico s1"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx={9} cy={8} r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M19 20a6 6 0 0 0-3-5.2" /></svg></span><div><b>IT Staffing</b><small>Contract · C2H · Direct hire</small></div></div>
          <div className="sc-avatars"><span>JD</span><span>AK</span><span>RS</span><span>+12</span></div>
          <div className="sc-foot"><i className="live" />3 candidates shortlisted</div>
        </div>
        <div className="svc-card sc2">
          <div className="sc-top"><span className="sc-ico s2"><svg aria-hidden="true" viewBox="0 0 24 24"><rect height={13} rx={2} width={18} x={3} y={4} /><path d="M8 21h8M12 17v4M9 9l-2 2 2 2M15 9l2 2-2 2" /></svg></span><div><b>Software Development</b><small>Web · Mobile · CRM</small></div></div>
          <div className="sc-code"><i style={{width: '70%'}} /><i style={{width: '52%', marginLeft: 14}} /><i style={{width: '60%', marginLeft: 14}} /><i style={{width: '38%'}} /></div>
          <div className="sc-foot"><i className="live" />Deployed to production</div>
        </div>
        <div className="svc-card sc3">
          <div className="sc-top"><span className="sc-ico s3"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg></span><div><b>Digital Marketing</b><small>SEO · AEO · PPC · Social</small></div></div>
          <div className="sc-bars"><span style={{height: '30%'}} /><span style={{height: '45%'}} /><span style={{height: '40%'}} /><span style={{height: '62%'}} /><span style={{height: '78%'}} /><span style={{height: '96%'}} /></div>
          <div className="sc-foot"><i className="live" />Leads up this month</div>
        </div>
      </div>
    </div>
    <div className="container hx-tiles">
      <a className="hx-tile reveal" href="/staffing"><span className="t-num">01</span><span className="t-ico"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx={9} cy={8} r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M19 20a6 6 0 0 0-3-5.2" /></svg></span><h2>IT Staffing &amp; Placement</h2><p>Vetted developers, data, QA, DevOps &amp; PM talent — contract, contract-to-hire or direct hire. Plus a full preparation-to-placement program for job seekers.</p><span className="t-link">Explore staffing <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></a>
      <a className="hx-tile reveal" href="/it-services"><span className="t-num">02</span><span className="t-ico"><svg aria-hidden="true" viewBox="0 0 24 24"><rect height={13} rx={2} width={18} x={3} y={4} /><path d="M8 21h8M12 17v4M9 9l-2 2 2 2M15 9l2 2-2 2" /></svg></span><h2>Software Development</h2><p>Websites, web apps, iOS &amp; Android apps, custom software and Salesforce/CRM builds — designed, engineered and maintained by one team.</p><span className="t-link">See development <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></a>
      <a className="hx-tile reveal" href="/it-services#marketing"><span className="t-num">03</span><span className="t-ico"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg></span><h2>Digital Marketing</h2><p>SEO, AEO &amp; GEO for AI search, paid media, social and content that turn traffic into qualified leads — with clear reporting.</p><span className="t-link">Grow with us <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></a>
    </div>
  </section>
  {/* Marquee */}
  <section aria-label="Skills we hire and build with" className="marquee">
    <div className="marquee-track">
      <span>Java</span><span>Python</span><span>.NET</span><span>Salesforce</span><span>Data Engineering</span><span>Business Analysis</span><span>DevOps</span><span>AWS · Azure · GCP</span><span>React</span><span>Node.js</span><span>QA Automation</span><span>Project Management</span><span>Cybersecurity</span><span>SEO &amp; PPC</span>
      <span>Java</span><span>Python</span><span>.NET</span><span>Salesforce</span><span>Data Engineering</span><span>Business Analysis</span><span>DevOps</span><span>AWS · Azure · GCP</span><span>React</span><span>Node.js</span><span>QA Automation</span><span>Project Management</span><span>Cybersecurity</span><span>SEO &amp; PPC</span>
    </div>
  </section>
  <section className="answer-sec"><div className="container"><div className="answer-box reveal"><span className="ab-label">In short</span><p>CogniSoft LLC is a US IT staffing and IT services company in Sheridan, Wyoming. We help employers hire vetted IT talent on contract, contract-to-hire or direct-hire terms, prepare and place IT professionals through an 8-step career program, and build websites, apps, CRM solutions and digital marketing.</p></div></div></section>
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
        <h2>More than a vendor — a strategic partner.</h2>
        <p className="muted">In a fast-moving IT market we know the challenges candidates and companies face. Our mission is to give both the tools, knowledge and opportunities to succeed.</p>
      </div>
      <ul className="why-list">
        <li className="reveal"><b>Dedicated point of contact</b><span>One recruiter or project lead who knows your goals.</span></li>
        <li className="reveal"><b>Industry-relevant expertise</b><span>Teams that understand modern stacks and hiring needs.</span></li>
        <li className="reveal"><b>Transparent process</b><span>Clear steps, regular updates and honest timelines.</span></li>
        <li className="reveal"><b>Technical support</b><span>Help that continues after placement or launch.</span></li>
      </ul>
    </div>
  </section>
  {/* Reviews */}
  <section className="section" id="reviews">
    <div className="container">
      <div className="section-head reveal">
        <span className="eyebrow">Customer reviews</span>
        <h2>Highly satisfied clients worldwide.</h2>
        <p><span className="stars">★★★★★</span> Rated 5.0 / 5.0 by placed professionals</p>
      </div>
      <Reviews />
    </div>
  </section>
  <section className="section alt">
    <div className="container">
      <div className="section-head reveal"><span className="eyebrow">From the blog</span><h2>Insights from the CogniSoft blog</h2></div>
      <div className="post-grid"><article className="post-card reveal" data-cat="Career Advice" data-text="how to write an ats-friendly it resume that gets interviews a practical guide to building an ats-friendly resume for it roles: format, keywords, achievement bullets and the mistakes that get resumes filtered out.">
          <a aria-hidden="true" className="pc-img" href="/blog/ats-friendly-it-resume-guide" tabIndex={-1}><img alt="" height={630} loading="lazy" src="/blog/images/ats-friendly-it-resume-guide.jpg" width={1200} /></a>
          <div className="pc-body">
            <div className="pc-meta"><time dateTime="2026-11-18">November 18, 2026</time><span>·</span><span>7 min read</span></div>
            <h3><a href="/blog/ats-friendly-it-resume-guide">How to Write an ATS-Friendly IT Resume That Gets Interviews</a></h3>
            <p>A practical guide to building an ATS-friendly resume for IT roles: format, keywords, achievement bullets and the mistakes that get resumes filtered out.</p>
            <a className="link" href="/blog/ats-friendly-it-resume-guide">Read article <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          </div>
        </article><article className="post-card reveal" data-cat="Hiring & Staffing" data-text="contract vs contract-to-hire vs direct hire: which it staffing model fits? compare contract, contract-to-hire and direct-hire it staffing models — cost, speed, risk and when each one makes sense for your team.">
          <a aria-hidden="true" className="pc-img" href="/blog/contract-vs-contract-to-hire-vs-direct-hire" tabIndex={-1}><img alt="" height={630} loading="lazy" src="/blog/images/contract-vs-contract-to-hire-vs-direct-hire.jpg" width={1200} /></a>
          <div className="pc-body">
            <div className="pc-meta"><time dateTime="2026-11-14">November 14, 2026</time><span>·</span><span>6 min read</span></div>
            <h3><a href="/blog/contract-vs-contract-to-hire-vs-direct-hire">Contract vs Contract-to-Hire vs Direct Hire: Which IT Staffing Model Fits?</a></h3>
            <p>Compare contract, contract-to-hire and direct-hire IT staffing models — cost, speed, risk and when each one makes sense for your team.</p>
            <a className="link" href="/blog/contract-vs-contract-to-hire-vs-direct-hire">Read article <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          </div>
        </article><article className="post-card reveal" data-cat="Career Advice" data-text="linkedin optimization checklist for it professionals a step-by-step linkedin checklist for developers, analysts and it professionals to get found by recruiters: headline, about, skills, experience and activity.">
          <a aria-hidden="true" className="pc-img" href="/blog/linkedin-optimization-checklist-it-professionals" tabIndex={-1}><img alt="" height={630} loading="lazy" src="/blog/images/linkedin-optimization-checklist-it-professionals.jpg" width={1200} /></a>
          <div className="pc-body">
            <div className="pc-meta"><time dateTime="2026-11-10">November 10, 2026</time><span>·</span><span>6 min read</span></div>
            <h3><a href="/blog/linkedin-optimization-checklist-it-professionals">LinkedIn Optimization Checklist for IT Professionals</a></h3>
            <p>A step-by-step LinkedIn checklist for developers, analysts and IT professionals to get found by recruiters: headline, about, skills, experience and activity.</p>
            <a className="link" href="/blog/linkedin-optimization-checklist-it-professionals">Read article <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          </div>
        </article></div>
      <div className="center reveal"><a className="btn btn-ghost" href="/blog">View all articles <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a></div>
    </div>
  </section>
  <section className="section faq-sec">
    <div className="container faq-wrap">
      <div className="section-head reveal"><span className="eyebrow">FAQ</span><h2>Frequently asked questions</h2></div>
      <div className="faqs"><details className="faq reveal"><summary><h3>What does CogniSoft LLC do?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>CogniSoft LLC is an IT staffing and IT services company based in Sheridan, Wyoming. We place IT professionals with employers (contract, contract-to-hire and direct hire), prepare job seekers through career services, and build websites, web and mobile apps, CRM solutions and digital marketing programs.</p></div></details><details className="faq reveal"><summary><h3>How do I contact CogniSoft?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>Email <a href="mailto:hr@cognisoftllc.com">hr@cognisoftllc.com</a>, call +1 (307) 529-0408, or use the contact form on any page. Our office is at 30 N Gould St. Ste. 4000, Sheridan, Wyoming 82801.</p></div></details><details className="faq reveal"><summary><h3>Does CogniSoft work with both employers and job seekers?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>Yes. Employers use our IT staffing services to hire developers, data professionals, analysts and project managers, while IT professionals use our career services and placement program to land their next role.</p></div></details><details className="faq reveal"><summary><h3>Which IT roles does CogniSoft help fill?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>Software engineers, Java and .NET developers, Salesforce developers, data analysts, data scientists, data engineers, business analysts, IT project managers, QA and test automation engineers, DevOps and cloud engineers, front-end developers, cybersecurity professionals, Scrum Masters and UI/UX designers.</p></div></details></div>
    </div>
  </section>
  {/* CTA */}
  <section className="cta-band">
    <div className="container cta-inner reveal">
      <div>
        <h2>Have a staffing need or a project in mind?</h2>
        <p>Email us anytime at <a href="mailto:hr@cognisoftllc.com">hr@cognisoftllc.com</a> — for hiring, career services, web/app development or digital marketing.</p>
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
          <span className="tag">IT staffing</span><span className="tag">Job placement</span><span className="tag">Web &amp; apps</span><span className="tag">Digital marketing</span>
        </div>
      </div>
      <ContactForm />
    </div>
  </section>

    </>
  );
}

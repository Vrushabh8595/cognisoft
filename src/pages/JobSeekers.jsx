import ContactForm from "../components/ContactForm.jsx";
import Reviews from "../components/Reviews.jsx";

export default function JobSeekers() {
  return (
    <>

  <section className="ph">
    <div aria-hidden="true" className="ph-bg"><div className="hx-glow g1" /><div className="hx-grid" /><span className="ph-word">CAREERS</span>
      <svg className="ph-orbit" viewBox="0 0 800 800"><ellipse cx={400} cy={400} rx={380} ry={150} transform="rotate(-28 400 400)" /></svg></div>
    <div className="container ph-inner has-card">
      <div className="ph-copy">
        <nav aria-label="Breadcrumb" className="crumbs reveal"><a href="/">Home</a><span>/</span><b>Job Seekers</b></nav>
        <span className="ph-eyebrow reveal">For job seekers</span>
        <h1 className="reveal">Your next IT role, with a recruiter in your corner.</h1>
        <p className="ph-lead reveal">Job hunting alone means hundreds of applications and silence. With CogniSoft you get a plan, a sharper profile, interview practice and a recruiter actively putting you forward for roles that fit.</p>
        <div className="hero-ctas reveal">
          <a className="btn btn-primary" href="#contact">Talk to our team <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          <a className="btn btn-outline-light" href="tel:+13075290408">+1 (307) 529-0408</a>
        </div>
      </div>
      <div className="ph-card reveal"><div className="ph-card-top"><span className="sc-ico s1"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx={9} cy={8} r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M19 20a6 6 0 0 0-3-5.2" /></svg></span><b>For job seekers</b></div><ul><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>Resume &amp; LinkedIn rebuild</li><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>Skill-gap training</li><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>Recruiter-led job marketing</li><li><span className="pc-ck"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>Interview coaching &amp; offer support</li></ul>
        <a className="ph-mail" href="mailto:hr@cognisoftllc.com"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h16v12H4z M4 7l8 6 8-6" /></svg>hr@cognisoftllc.com</a></div>
    </div>
  </section>
  <section className="answer-sec"><div className="container"><div className="answer-box reveal"><span className="ab-label">Quick answer</span><p>CogniSoft helps IT job seekers — including international students on F-1 OPT and STEM OPT — get hired in the US. You work with one recruiter through an 8-step program: skills preparation, resume and LinkedIn rebuild, active marketing to employers, mock interviews, and help with offers, onboarding and background checks.</p></div></div></section>
  {/* Career services */}
  <section className="section" id="careers">
    <div className="container">
      <div className="section-head reveal">
        <span className="eyebrow">For job seekers</span>
        <h2>From first call to first day.</h2>
        <p>Every candidate follows the same proven sequence, so nothing gets skipped — but the content of each step is shaped around your skills, your goals and your timeline.</p>
      </div>
      <div className="roadmap reveal" id="roadmap">
        <svg aria-hidden="true" className="road" preserveAspectRatio="none" viewBox="0 0 1000 120">
          <path d="M0,60 C80,0 170,120 250,60 S420,0 500,60 S670,120 750,60 S920,0 1000,60" fill="none" id="roadPath" />
        </svg>
        <ol className="steps">
          <li><span>01</span>Career goals call</li>
          <li><span>02</span>Skill-gap training with mentors</li>
          <li><span>03</span>Resume rebuild</li>
          <li><span>04</span>Resume walkthrough session</li>
          <li><span>05</span>Recruiter-led job marketing</li>
          <li><span>06</span>Mock interviews &amp; coaching</li>
          <li><span>07</span>Offer review &amp; onboarding</li>
          <li><span>08</span>Background-check support</li>
          <li className="placed"><span>★</span>Placement</li>
        </ol>
      </div>
      <div className="cards-6">
        <article className="card reveal"><div className="c-icon"><svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6z M14 2v6h6 M9 13h8M9 17h6" /></svg></div><h3>Resume rebuild</h3><p>Your experience rewritten around results and the keywords hiring systems scan for, then checked against a 58-point list.</p></article>
        <article className="card reveal"><div className="c-icon"><svg viewBox="0 0 24 24"><path d="M2 8l10-5 10 5-10 5z M6 10v5c3 2.5 9 2.5 12 0v-5" /></svg></div><h3>Hands-on skill training</h3><p>Mentors who work in the field help you close the gaps that keep coming up in interviews for your target role.</p></article>
        <article className="card reveal"><div className="c-icon"><svg viewBox="0 0 24 24"><rect height={18} rx={3} width={18} x={3} y={3} /><path d="M8 10v6M8 7v.01M12 16v-6M12 13a2.5 2.5 0 0 1 5 0v3" /></svg></div><h3>LinkedIn makeover</h3><p>Headline, summary, skills and activity tuned so recruiters searching for your role actually find you.</p></article>
        <article className="card reveal"><div className="c-icon"><svg viewBox="0 0 24 24"><path d="M3 11l15-6v14L3 13z M7 12v6h3" /></svg></div><h3>Active job marketing</h3><p>Your recruiter submits you to matching openings with our employer and vendor network — not just job boards.</p></article>
        <article className="card reveal"><div className="c-icon"><svg viewBox="0 0 24 24"><circle cx={12} cy={12} r={9} /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg></div><h3>Personal portfolio page</h3><p>A simple portfolio on your own domain to show projects and code samples to hiring managers.</p></article>
        <article className="card reveal"><div className="c-icon"><svg viewBox="0 0 24 24"><path d="M4 5h16v10H9l-5 4z M8 9h8M8 12h5" /></svg></div><h3>Interview coaching</h3><p>Technical and behavioural mock rounds with honest feedback, plus a prep call before every real interview.</p></article>
      </div>
      <div className="center reveal"><a className="btn btn-primary" data-interest="Job seeker – career services & placement" href="#contact">Start your journey <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a></div>
    </div>
  </section>
  {/* Who we help */}
  <section className="section alt" id="students">
    <div className="container split">
      <div className="reveal">
        <span className="eyebrow">Who we work with</span>
        <h2>Wherever you are starting from, we plan the route.</h2>
        <p className="muted">A new graduate on OPT and a ten-year engineer need very different job searches. Your recruiter builds the plan around your visa timeline, your experience and the roles that are realistically open to you right now.</p>
        <div className="models">
          <div className="model"><b>F-1 OPT &amp; STEM OPT students</b><span>A search planned around your OPT clock, with roles and employers that suit your status.</span></div>
          <div className="model"><b>Recent graduates</b><span>Turn coursework, projects and internships into a profile that gets first interviews.</span></div>
          <div className="model"><b>Career changers</b><span>Bridge from a non-IT or adjacent background with targeted upskilling and positioning.</span></div>
          <div className="model"><b>Experienced professionals</b><span>Reposition for senior, lead or better-paid roles and get in front of the right hiring managers.</span></div>
        </div>
        <p className="muted" style={{fontSize: '.9rem'}}>We help you plan a job search around your work authorization; for immigration or legal questions, please speak to your DSO or an immigration attorney.</p>
      </div>
      <div className="roles reveal">
        <h4>Career tracks we prepare you for</h4>
        <div className="role-tags">
          <span>Java Full Stack</span><span>.NET Developer</span><span>Python Developer</span><span>Data Analyst</span><span>Data Engineer</span><span>Business Analyst</span><span>QA Automation</span><span>DevOps / Cloud</span><span>Salesforce</span><span>Cybersecurity</span><span>Scrum Master</span><span>Project Manager</span>
        </div>
        <div className="hire-steps">
          <div><span>1</span>Pick a track with your recruiter</div>
          <div><span>2</span>Close skill gaps with mentors</div>
          <div><span>3</span>Go to market with a strong profile</div>
          <div><span>4</span>Interview, accept, start</div>
        </div>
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
  <section className="section alt">
    <div className="container">
      <div className="section-head reveal"><span className="eyebrow">Resources</span><h2>Career guides for IT professionals</h2></div>
      <div className="post-grid"><article className="post-card reveal" data-cat="Career Advice" data-text="how to write an ats-friendly it resume that gets interviews a practical guide to building an ats-friendly resume for it roles: format, keywords, achievement bullets and the mistakes that get resumes filtered out.">
          <a aria-hidden="true" className="pc-img" href="/blog/ats-friendly-it-resume-guide" tabIndex={-1}><img alt="" height={630} loading="lazy" src="/blog/images/ats-friendly-it-resume-guide.jpg" width={1200} /></a>
          <div className="pc-body">
            <div className="pc-meta"><time dateTime="2026-11-18">November 18, 2026</time><span>·</span><span>7 min read</span></div>
            <h3><a href="/blog/ats-friendly-it-resume-guide">How to Write an ATS-Friendly IT Resume That Gets Interviews</a></h3>
            <p>A practical guide to building an ATS-friendly resume for IT roles: format, keywords, achievement bullets and the mistakes that get resumes filtered out.</p>
            <a className="link" href="/blog/ats-friendly-it-resume-guide">Read article <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          </div>
        </article><article className="post-card reveal" data-cat="Career Advice" data-text="linkedin optimization checklist for it professionals a step-by-step linkedin checklist for developers, analysts and it professionals to get found by recruiters: headline, about, skills, experience and activity.">
          <a aria-hidden="true" className="pc-img" href="/blog/linkedin-optimization-checklist-it-professionals" tabIndex={-1}><img alt="" height={630} loading="lazy" src="/blog/images/linkedin-optimization-checklist-it-professionals.jpg" width={1200} /></a>
          <div className="pc-body">
            <div className="pc-meta"><time dateTime="2026-11-10">November 10, 2026</time><span>·</span><span>6 min read</span></div>
            <h3><a href="/blog/linkedin-optimization-checklist-it-professionals">LinkedIn Optimization Checklist for IT Professionals</a></h3>
            <p>A step-by-step LinkedIn checklist for developers, analysts and IT professionals to get found by recruiters: headline, about, skills, experience and activity.</p>
            <a className="link" href="/blog/linkedin-optimization-checklist-it-professionals">Read article <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          </div>
        </article><article className="post-card reveal" data-cat="Career Advice" data-text="technical interview preparation: a mock interview playbook how to prepare for it technical interviews with mock interviews: coding rounds, system design, behavioural questions and the star method.">
          <a aria-hidden="true" className="pc-img" href="/blog/technical-interview-preparation-mock-interviews" tabIndex={-1}><img alt="" height={630} loading="lazy" src="/blog/images/technical-interview-preparation-mock-interviews.jpg" width={1200} /></a>
          <div className="pc-body">
            <div className="pc-meta"><time dateTime="2026-11-06">November 6, 2026</time><span>·</span><span>8 min read</span></div>
            <h3><a href="/blog/technical-interview-preparation-mock-interviews">Technical Interview Preparation: A Mock Interview Playbook</a></h3>
            <p>How to prepare for IT technical interviews with mock interviews: coding rounds, system design, behavioural questions and the STAR method.</p>
            <a className="link" href="/blog/technical-interview-preparation-mock-interviews">Read article <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          </div>
        </article></div>
      <div className="center reveal"><a className="btn btn-ghost" href="/blog">View all articles <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a></div>
    </div>
  </section>
  <section className="section faq-sec">
    <div className="container faq-wrap">
      <div className="section-head reveal"><span className="eyebrow">FAQ</span><h2>Frequently asked questions</h2></div>
      <div className="faqs"><details className="faq reveal"><summary><h3>What career services does CogniSoft provide?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>Skill-gap training, resume rebuild, LinkedIn makeover, active job marketing by a recruiter, a personal portfolio page, mock interviews and interview coaching, and support with offers, onboarding and background checks.</p></div></details><details className="faq reveal"><summary><h3>What are the steps from preparation to placement?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>A career goals call, skill-gap training, a resume rebuild, a resume walkthrough session, recruiter-led job marketing, mock interviews and coaching, offer review and onboarding, and background-check support — followed by placement.</p></div></details><details className="faq reveal"><summary><h3>Is the resume ATS-friendly?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>Yes. Resumes are prepared to be readable by applicant tracking systems and tailored to target roles. See our <a href="/blog/ats-friendly-it-resume-guide">ATS resume guide</a>.</p></div></details><details className="faq reveal"><summary><h3>How do I start?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>Email <a href="mailto:hr@cognisoftllc.com">hr@cognisoftllc.com</a> or fill in the form on this page with your experience and target role.</p></div></details><details className="faq reveal"><summary><h3>Do you work with F-1 OPT and STEM OPT candidates?</h3><span aria-hidden="true" className="faq-ico" /></summary><div className="faq-a"><p>Yes. Many of the candidates we place are international students on OPT or STEM OPT. Your recruiter plans the search around your OPT dates and focuses on employers and roles that fit your status.</p></div></details></div>
    </div>
  </section>
  {/* Contact */}
  <section className="section" id="contact">
    <div className="container contact">
      <div className="contact-info reveal">
        <span className="eyebrow">Contact us</span>
        <h2>Start your job search with us.</h2>
        <p className="muted">Share your experience, target role and work authorization — a recruiter will call you to map out your plan.</p>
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

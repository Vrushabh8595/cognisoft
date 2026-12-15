export default function Footer() {
  return (
<footer className="footer">
  <div className="container footer-grid">
    <div>
      <a className="logo" href="/"><img alt="CogniSoft – IT Staffing & Job Placement" height={58} loading="lazy" src="/logo-dark.svg" width={180} /></a>
      <p>IT staffing for US employers and career placement for IT professionals — matching the right people to the right roles.</p>
      <address className="f-addr"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx={12} cy={10} r="2.5" /></svg><a href="https://www.google.com/maps/search/?api=1&query=30+N+Gould+St+Ste+4000+Sheridan+WY+82801" rel="noopener" target="_blank">30 N Gould St. Ste. 4000<br />Sheridan, Wyoming 82801</a></address>
    </div>
    <div><h2 className="h5">Company</h2><a href="/about">About us</a><a href="/blog">Blog</a><a href="/contact">Contact</a></div>
    <div><h2 className="h5">Services</h2><a href="/staffing">IT staffing for employers</a><a href="/job-seekers">Job seekers &amp; placement</a><a href="/job-seekers#students">OPT &amp; international students</a><a href="/staffing#specialties">Roles we recruit for</a></div>
    <div><h2 className="h5">Contact</h2>
      <a href="mailto:hr@cognisoftllc.com">hr@cognisoftllc.com</a>
      <a href="tel:+13075290408">+1 (307) 529-0408</a>
      <h2 className="h5 mt">Latest articles</h2><a href="/blog/ats-friendly-it-resume-guide">How to Write an ATS-Friendly IT Resume That Gets Interviews</a><a href="/blog/contract-vs-contract-to-hire-vs-direct-hire">Contract vs Contract-to-Hire vs Direct Hire: Which IT Staffing Model Fits?</a><a href="/blog/linkedin-optimization-checklist-it-professionals">LinkedIn Optimization Checklist for IT Professionals</a>
    </div>
  </div>
  <div className="container footer-bottom"><span>© <span id="yr">2026</span> CogniSoft LLC. All rights reserved.</span><span className="credit">Website developed by <a href="https://advotisagency.com" rel="noopener" target="_blank">Advotis Agency</a></span><a href="#top">Back to top ↑</a></div>
</footer>

  );
}

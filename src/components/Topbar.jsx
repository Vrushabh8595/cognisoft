export default function Topbar() {
  return (
<div className="topbar">
  <div className="container topbar-inner">
    <span className="tb-addr"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx={12} cy={10} r="2.5" /></svg>30 N Gould St. Ste. 4000, Sheridan, Wyoming 82801</span>
    <div className="topbar-links">
      <a href="mailto:hr@cognisoftllc.com"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h16v12H4z M4 7l8 6 8-6" /></svg>hr@cognisoftllc.com</a>
      <a href="tel:+13075290408"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>+1 (307) 529-0408</a>
    </div>
  </div>
</div>

  );
}

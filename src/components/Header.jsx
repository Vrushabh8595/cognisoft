import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const NAV = [["/", "Home"], ["/about", "About"], ["/staffing", "Staffing"], ["/job-seekers", "Job Seekers"], ["/it-services", "IT Services"], ["/blog", "Blog"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const isActive = to => (to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(to + "/"));
  return (
    <header className={`header${scrolled ? " scrolled" : ""}`} id="top">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="CogniSoft home"><img src="/logo-dark.svg" alt="CogniSoft – IT Consulting & IT Services" width="160" height="51" /></Link>
        <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label="Main">
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={isActive(to) ? "active" : undefined} aria-current={isActive(to) ? "page" : undefined}>{label}</NavLink>
          ))}
          <NavLink to="/contact" className={`btn btn-primary btn-sm nav-cta${pathname === "/contact" ? " active" : ""}`}>Contact us</NavLink>
        </nav>
        <button className={`menu-btn${open ? " open" : ""}`} aria-label="Open menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(o => !o)}><span /><span /><span /></button>
      </div>
    </header>
  );
}

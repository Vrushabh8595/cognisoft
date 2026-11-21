import { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Topbar from "./components/Topbar.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Staffing from "./pages/Staffing.jsx";
import JobSeekers from "./pages/JobSeekers.jsx";
import ItServices from "./pages/ItServices.jsx";
import Contact from "./pages/Contact.jsx";
import Blog from "./pages/Blog.jsx";
import Post from "./pages/Post.jsx";
import NotFound from "./pages/NotFound.jsx";
import routes from "./content/routes.json";
import { initEffects, initProgress } from "./effects.js";

const isBrowser = typeof window !== "undefined";

const norm = p => (p.length > 1 ? p.replace(/\/+$/, "") : p);

function useHead(rawPath) {
  const pathname = norm(rawPath);
  useEffect(() => {
    const r = routes[pathname];
    document.title = r ? r.title : "Page not found | CogniSoft LLC";
    if (!r) return;
    const tmp = document.createElement("head");
    tmp.innerHTML = r.head;
    const sync = (sel, attr) => {
      const from = tmp.querySelector(sel), to = document.head.querySelector(sel);
      if (from && to) to.setAttribute(attr, from.getAttribute(attr));
    };
    sync('meta[name="description"]', "content");
    sync('link[rel="canonical"]', "href");
    sync('meta[property="og:title"]', "content");
    sync('meta[property="og:url"]', "content");
    sync('meta[property="og:image"]', "content");
    const ld = tmp.querySelector('script[type="application/ld+json"]');
    const cur = document.head.querySelector('script[type="application/ld+json"]');
    if (ld && cur) cur.textContent = ld.textContent;
  }, [pathname]);
}

export default function App() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  useHead(pathname);

  useEffect(() => { if (isBrowser) initProgress(); }, []);

  // Scroll to top / hash on navigation, then (re)start animations
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 30);
    } else window.scrollTo(0, 0);
    return initEffects(document);
  }, [pathname]);

  // Internal links in converted markup + "data-interest" CTA buttons
  useEffect(() => {
    const onClick = e => {
      const a = e.target.closest("a");
      if (!a) return;
      if (a.dataset.interest) window.dispatchEvent(new CustomEvent("cs:interest", { detail: a.dataset.interest }));
      const href = a.getAttribute("href");
      if (e.defaultPrevented || !href || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (href.startsWith("/") && !href.startsWith("//") && !/\.(xml|txt|jpg|png|svg|pdf)$/.test(href) && !a.hasAttribute("data-router-link")) {
        e.preventDefault();
        navigate(href);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [navigate]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <Topbar />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/staffing" element={<Staffing />} />
          <Route path="/job-seekers" element={<JobSeekers />} />
          <Route path="/it-services" element={<ItServices />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <a href="mailto:hr@cognisoftllc.com" className="fab" aria-label="Email hr@cognisoftllc.com"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4z M4 7l8 6 8-6" /></svg></a>
    </>
  );
}

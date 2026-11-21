import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const TABS = {
  build: {
    label: "Development",
    items: [
      ["Website development", "Fast, responsive, SEO-ready websites on WordPress or modern frameworks."],
      ["Web applications", "Custom portals, dashboards and SaaS products engineered to scale."],
      ["Mobile app development", "iOS and Android apps with clean UX, from MVP to store launch."],
      ["Software development", "Modernize a mix of legacy systems into software that fits how you work."],
      ["CRM development", "Salesforce and custom CRM builds, integrations and upgrades that go smoothly."],
      ["UI/UX design", "Research-led interfaces and design systems your users understand instantly."],
    ],
  },
  grow: {
    label: "Digital marketing",
    items: [
      ["SEO, AEO & GEO", "Rank in Google, win direct answers, and get cited by AI assistants."],
      ["Paid media (PPC)", "Google, Meta and LinkedIn campaigns tuned for cost per lead."],
      ["Social media marketing", "Consistent, on-brand content and community that builds trust."],
      ["Content & email", "Blogs, landing pages and nurture sequences that convert."],
      ["Analytics & reporting", "GA4, Search Console and dashboards that show what's working."],
      ["Conversion optimization", "Testing and UX fixes that turn more visitors into enquiries."],
    ],
  },
};

export default function ServiceTabs() {
  const { hash } = useLocation();
  const [tab, setTab] = useState("build");
  const [ink, setInk] = useState({ left: 5, width: 0 });
  const refs = { build: useRef(null), grow: useRef(null) };

  useEffect(() => { if (hash === "#marketing") setTab("grow"); }, [hash]);
  useEffect(() => {
    const place = () => { const el = refs[tab].current; if (el) setInk({ left: el.offsetLeft, width: el.offsetWidth }); };
    place();
    addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => removeEventListener("resize", place);
  }, [tab]);

  return (
    <>
      <span id="marketing" />
      <div className="tabs reveal" role="tablist">
        {Object.entries(TABS).map(([k, t]) => (
          <button key={k} ref={refs[k]} className={`tab${tab === k ? " active" : ""}`} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{t.label}</button>
        ))}
        <span className="tab-ink" style={ink} />
      </div>
      <div className="tab-panel active" key={tab}>
        <div className="svc-grid">
          {TABS[tab].items.map(([h, p]) => <article className="svc" key={h}><h3>{h}</h3><p>{p}</p></article>)}
        </div>
      </div>
    </>
  );
}

"""CogniSoft LLC static site generator.
Usage: python3 build.py <outdir>
Builds: home, about, staffing, job-seekers, it-services, blog index, blog posts, contact,
plus sitemap.xml, robots.txt and llms.txt. All internal links are root-relative (clean URLs on Vercel)."""
import json, sys, re, os, html as H
from datetime import date

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1]
P = json.load(open(os.path.join(HERE, "parts.json")))
sys.path.insert(0, HERE)
from posts1 import POSTS as P1
from posts2 import POSTS as P2
POSTS = sorted(P1 + P2, key=lambda p: p["date"], reverse=True)

SITE = "https://cognisoftllc.com"
NAME = "CogniSoft LLC"
EMAIL = "hr@cognisoftllc.com"
PHONE = "+1 (307) 529-0408"
PHONE_E164 = "+13075290408"
STREET = "30 N Gould St. Ste. 4000"
CITY, REGION, ZIP = "Sheridan", "WY", "82801"
ADDRESS = f"{STREET}, Sheridan, Wyoming 82801"
ADDR_HTML = f"{STREET}<br/>Sheridan, Wyoming 82801"
MAPS = "https://www.google.com/maps/search/?api=1&query=30+N+Gould+St+Ste+4000+Sheridan+WY+82801"
OG_IMAGE = SITE + "/og-image.png"
TODAY = date.today().isoformat()

NAV = [("home", "/", "Home"), ("about", "/about", "About"), ("staffing", "/staffing", "Staffing"),
       ("job-seekers", "/job-seekers", "Job Seekers"), ("it-services", "/it-services", "IT Services"),
       ("blog", "/blog", "Blog")]

ICON_MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4z M4 7l8 6 8-6"/></svg>'
ICON_PHONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>'
ICON_PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>'
ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
CAT_ICON = {
    "Career Advice": '<path d="M2 8l10-5 10 5-10 5z M6 10v5c3 2.5 9 2.5 12 0v-5"/>',
    "Hiring & Staffing": '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M19 20a6 6 0 0 0-3-5.2"/>',
    "Web & App Development": '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M9 9l-2 2 2 2M15 9l2 2-2 2"/>',
    "Digital Marketing": '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
}

SVC_ICON = {
 "staff": '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M19 20a6 6 0 0 0-3-5.2"/></svg>',
 "dev": '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M9 9l-2 2 2 2M15 9l2 2-2 2"/></svg>',
 "mkt": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></svg>',
 "check": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
}

CAT_CLASS = {"Career Advice": "cat-career", "Hiring & Staffing": "cat-hiring", "Web & App Development": "cat-dev", "Digital Marketing": "cat-mkt"}


def esc(s):
    return H.escape(s, quote=True)


def strip_tags(s):
    return re.sub(r"<[^>]+>", "", s)


def fmt_date(d):
    y, m, dd = d.split("-")
    return f"{['January','February','March','April','May','June','July','August','September','October','November','December'][int(m)-1]} {int(dd)}, {y}"


# ---------------------------------------------------------------- structured data
ORG = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": SITE + "/#organization",
    "name": NAME,
    "alternateName": "CogniSoft",
    "url": SITE + "/",
    "logo": {"@type": "ImageObject", "url": SITE + "/logo.png"},
    "image": OG_IMAGE,
    "email": EMAIL,
    "telephone": PHONE_E164,
    "description": "CogniSoft LLC is an IT staffing and IT services company in Sheridan, Wyoming. It provides contract, contract-to-hire and direct-hire IT staffing, career services and job placement for IT professionals, web and mobile app development, CRM development and digital marketing.",
    "slogan": "IT Consulting & IT Services",
    "address": {"@type": "PostalAddress", "streetAddress": STREET, "addressLocality": CITY,
                "addressRegion": REGION, "postalCode": ZIP, "addressCountry": "US"},
    "areaServed": {"@type": "Country", "name": "United States"},
    "contactPoint": [{"@type": "ContactPoint", "contactType": "customer service", "email": EMAIL,
                      "telephone": PHONE_E164, "areaServed": "US", "availableLanguage": ["English"]}],
    "knowsAbout": ["IT staffing", "IT recruitment", "Contract-to-hire", "Resume preparation", "LinkedIn optimization",
                   "Technical training", "Interview preparation", "Web development", "Mobile app development",
                   "CRM development", "Salesforce", "SEO", "Answer engine optimization", "Digital marketing"],
    "hasOfferCatalog": {"@type": "OfferCatalog", "name": "CogniSoft services", "itemListElement": [
        {"@type": "Offer", "itemOffered": {"@type": "Service", "name": n, "url": SITE + u}} for n, u in [
            ("IT staffing (contract, contract-to-hire, direct hire)", "/staffing"),
            ("Career services and IT job placement", "/job-seekers"),
            ("Web and mobile app development", "/it-services"),
            ("CRM development", "/it-services"),
            ("Digital marketing, SEO, AEO and GEO", "/it-services#marketing")]]},
}
WEBSITE = {"@type": "WebSite", "@id": SITE + "/#website", "url": SITE + "/", "name": NAME,
           "publisher": {"@id": SITE + "/#organization"}, "inLanguage": "en-US"}


def breadcrumb(items):
    return {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (n, u) in enumerate(items)]}


def faq_schema(faqs):
    return {"@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": strip_tags(a)}} for q, a in faqs]}


def jsonld(graph):
    return '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False) + "</script>"


# ---------------------------------------------------------------- layout
def head(title, desc, path, extra_graph, og_type="website", noindex=False, extra_meta="", image=None):
    img = image or OG_IMAGE
    canon = SITE + (path if path != "/" else "/")
    page = {"@type": "WebPage", "@id": canon + "#webpage", "url": canon, "name": title, "description": desc,
            "isPartOf": {"@id": SITE + "/#website"}, "about": {"@id": SITE + "/#organization"}, "inLanguage": "en-US"}
    graph = [ORG, WEBSITE, page] + extra_graph
    robots = "noindex, nofollow" if noindex else "index, follow, max-image-preview:large, max-snippet:-1"
    return f"""<!DOCTYPE html>
<html lang="en-US">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(desc)}" />
  <meta name="robots" content="{robots}" />
  <link rel="canonical" href="{canon}" />
  <meta property="og:site_name" content="{NAME}" />
  <meta property="og:type" content="{og_type}" />
  <meta property="og:title" content="{esc(title)}" />
  <meta property="og:description" content="{esc(desc)}" />
  <meta property="og:url" content="{canon}" />
  <meta property="og:image" content="{img}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:locale" content="en_US" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{esc(title)}" />
  <meta name="twitter:description" content="{esc(desc)}" />
  <meta name="twitter:image" content="{img}" />
  <meta name="geo.region" content="US-WY" />
  <meta name="geo.placename" content="Sheridan, Wyoming" />
  <meta name="theme-color" content="#0878F5" />{extra_meta}
  <link rel="icon" href="/icon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="alternate" type="application/rss+xml" title="CogniSoft Blog" href="/blog/rss.xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/styles.css" />
  {jsonld(graph)}
</head>"""


def header(active):
    links = "".join(f'<a href="{u}"{" class=\"active\" aria-current=\"page\"" if s == active else ""}>{l}</a>' for s, u, l in NAV)
    cta = " active" if active == "contact" else ""
    return f"""<body>
  <a class="skip" href="#main">Skip to content</a>
  <div class="progress" aria-hidden="true"></div>
  <div class="topbar">
    <div class="container topbar-inner">
      <span class="tb-addr">{ICON_PIN}{ADDRESS}</span>
      <div class="topbar-links">
        <a href="mailto:{EMAIL}">{ICON_MAIL}{EMAIL}</a>
        <a href="tel:{PHONE_E164}">{ICON_PHONE}{PHONE}</a>
      </div>
    </div>
  </div>
  <header class="header" id="top">
    <div class="container header-inner">
      <a href="/" class="logo" aria-label="CogniSoft home"><img src="/logo-dark.svg" alt="CogniSoft – IT Consulting &amp; IT Services" width="160" height="51" /></a>
      <nav class="nav" id="nav" aria-label="Main">
        {links}
        <a href="/contact" class="btn btn-primary btn-sm nav-cta{cta}">Contact us</a>
      </nav>
      <button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>
    </div>
  </header>
  <main id="main">"""


def footer():
    recent = "".join(f'<a href="/blog/{p["slug"]}">{esc(p["title"])}</a>' for p in POSTS[:3])
    return f"""  </main>
  <footer class="footer">
    <div class="container footer-grid">
      <div>
        <a href="/" class="logo"><img src="/logo-dark.svg" alt="CogniSoft – IT Consulting &amp; IT Services" width="180" height="58" loading="lazy" /></a>
        <p>IT staffing, placement and IT services — helping people and companies thrive in the ever-evolving IT landscape.</p>
        <address class="f-addr">{ICON_PIN}<a href="{MAPS}" target="_blank" rel="noopener">{ADDR_HTML}</a></address>
      </div>
      <div><h2 class="h5">Company</h2><a href="/about">About us</a><a href="/blog">Blog</a><a href="/contact">Contact</a></div>
      <div><h2 class="h5">Services</h2><a href="/staffing">IT staffing for employers</a><a href="/job-seekers">Job seekers &amp; placement</a><a href="/it-services">Web &amp; app development</a><a href="/it-services#marketing">Digital marketing</a></div>
      <div><h2 class="h5">Contact</h2>
        <a href="mailto:{EMAIL}">{EMAIL}</a>
        <a href="tel:{PHONE_E164}">{PHONE}</a>
        <h2 class="h5 mt">Latest articles</h2>{recent}
      </div>
    </div>
    <div class="container footer-bottom"><span>© <span id="yr">{date.today().year}</span> {NAME}. All rights reserved.</span><span class="credit">Website developed by <a href="https://advotisagency.com" target="_blank" rel="noopener">Advotis Agency</a></span><a href="#top">Back to top ↑</a></div>
  </footer>
  <a href="mailto:{EMAIL}" class="fab" aria-label="Email {EMAIL}">{ICON_MAIL}</a>
  <script src="/main.js" defer></script>
</body>
</html>
"""


def fix_links(h):
    for a, f in [("#services", "/it-services"), ("#staffing", "/staffing"), ("#careers", "/job-seekers"),
                 ("#it-services", "/it-services"), ("#reviews", "/about")]:
        h = h.replace(f'href="{a}"', f'href="{f}"')
    return h


def sec(n):
    return fix_links(P[n])


def page_hero(eyebrow, title, text, crumbs, points=None, kind="staff", word=""):
    trail = '<a href="/">Home</a>' + "".join(
        f'<span>/</span>{"<b>" + n + "</b>" if i == len(crumbs) - 1 else f"<a href=\"{u}\">{n}</a>"}' for i, (n, u) in enumerate(crumbs))
    pts = points or []
    plist = "".join(f'<li><span class="pc-ck">{SVC_ICON["check"]}</span>{p}</li>' for p in pts)
    card = f"""<div class="ph-card reveal"><div class="ph-card-top"><span class="sc-ico s1">{SVC_ICON.get(kind, SVC_ICON['staff'])}</span><b>{eyebrow}</b></div><ul>{plist}</ul>
          <a href="mailto:{EMAIL}" class="ph-mail">{ICON_MAIL}{EMAIL}</a></div>""" if pts else ""
    return f"""<section class="ph">
      <div class="ph-bg" aria-hidden="true"><div class="hx-glow g1"></div><div class="hx-grid"></div><span class="ph-word">{word}</span>
        <svg class="ph-orbit" viewBox="0 0 800 800"><ellipse cx="400" cy="400" rx="380" ry="150" transform="rotate(-28 400 400)"/></svg></div>
      <div class="container ph-inner{' has-card' if pts else ''}">
        <div class="ph-copy">
          <nav class="crumbs reveal" aria-label="Breadcrumb">{trail}</nav>
          <span class="ph-eyebrow reveal">{eyebrow}</span>
          <h1 class="reveal">{title}</h1>
          <p class="ph-lead reveal">{text}</p>
          <div class="hero-ctas reveal">
            <a href="#contact" class="btn btn-primary">Talk to our team {ARROW}</a>
            <a href="tel:{PHONE_E164}" class="btn btn-outline-light">{PHONE}</a>
          </div>
        </div>
        {card}
      </div>
    </section>"""



HOME_HERO = f"""<section class="hx">
      <div class="hx-bg" aria-hidden="true"><div class="hx-glow g1"></div><div class="hx-glow g2"></div><div class="hx-grid"></div>
        <svg class="hx-orbit" viewBox="0 0 800 800"><ellipse cx="400" cy="400" rx="380" ry="150" transform="rotate(-28 400 400)"/><ellipse cx="400" cy="400" rx="300" ry="300"/></svg></div>
      <div class="container hx-inner">
        <div class="hx-copy">
          <div class="hx-kicker reveal"><span class="k k1">IT Staffing</span><span class="k k2">Software Development</span><span class="k k3">Digital Marketing</span></div>
          <h1 class="reveal">Hire talent. <span class="hl">Build software.</span> <span class="hl2">Grow online.</span></h1>
          <p class="hx-lead reveal">CogniSoft LLC is one US partner for <b>IT staffing &amp; placement</b>, <b>web, app &amp; software development</b>, and <b>digital marketing</b> — from your first hire to your first thousand customers.</p>
          <div class="hero-ctas reveal">
            <a href="#contact" data-interest="Hire IT talent (staffing)" class="btn btn-primary">Hire IT talent {ARROW}</a>
            <a href="#contact" data-interest="Web / app development" class="btn btn-outline-light">Start a project</a>
          </div>
          <ul class="hx-trust reveal">
            <li><span class="stars">★★★★★</span> 5.0 from placed professionals</li>
            <li>{ICON_PIN} Sheridan, Wyoming · serving the US</li>
          </ul>
        </div>
        <div class="hx-visual reveal" aria-hidden="true">
          <svg class="hx-links" viewBox="0 0 520 520" preserveAspectRatio="none"><path d="M218 270 L120 100"/><path d="M218 270 L400 260"/><path d="M218 270 L140 420"/></svg>
          <div class="hx-core"><span class="hx-ring"></span><img src="/icon.svg" alt="" /></div>
          <div class="svc-card sc1">
            <div class="sc-top"><span class="sc-ico s1">{SVC_ICON['staff']}</span><div><b>IT Staffing</b><small>Contract · C2H · Direct hire</small></div></div>
            <div class="sc-avatars"><span>JD</span><span>AK</span><span>RS</span><span>+12</span></div>
            <div class="sc-foot"><i class="live"></i>3 candidates shortlisted</div>
          </div>
          <div class="svc-card sc2">
            <div class="sc-top"><span class="sc-ico s2">{SVC_ICON['dev']}</span><div><b>Software Development</b><small>Web · Mobile · CRM</small></div></div>
            <div class="sc-code"><i style="width:70%"></i><i style="width:52%;margin-left:14px"></i><i style="width:60%;margin-left:14px"></i><i style="width:38%"></i></div>
            <div class="sc-foot"><i class="live"></i>Deployed to production</div>
          </div>
          <div class="svc-card sc3">
            <div class="sc-top"><span class="sc-ico s3">{SVC_ICON['mkt']}</span><div><b>Digital Marketing</b><small>SEO · AEO · PPC · Social</small></div></div>
            <div class="sc-bars"><span style="height:30%"></span><span style="height:45%"></span><span style="height:40%"></span><span style="height:62%"></span><span style="height:78%"></span><span style="height:96%"></span></div>
            <div class="sc-foot"><i class="live"></i>Leads up this month</div>
          </div>
        </div>
      </div>
      <div class="container hx-tiles">
        <a href="/staffing" class="hx-tile reveal"><span class="t-num">01</span><span class="t-ico">{SVC_ICON['staff']}</span><h2>IT Staffing &amp; Placement</h2><p>Vetted developers, data, QA, DevOps &amp; PM talent — contract, contract-to-hire or direct hire. Plus a full preparation-to-placement program for job seekers.</p><span class="t-link">Explore staffing {ARROW}</span></a>
        <a href="/it-services" class="hx-tile reveal"><span class="t-num">02</span><span class="t-ico">{SVC_ICON['dev']}</span><h2>Software Development</h2><p>Websites, web apps, iOS &amp; Android apps, custom software and Salesforce/CRM builds — designed, engineered and maintained by one team.</p><span class="t-link">See development {ARROW}</span></a>
        <a href="/it-services#marketing" class="hx-tile reveal"><span class="t-num">03</span><span class="t-ico">{SVC_ICON['mkt']}</span><h2>Digital Marketing</h2><p>SEO, AEO &amp; GEO for AI search, paid media, social and content that turn traffic into qualified leads — with clear reporting.</p><span class="t-link">Grow with us {ARROW}</span></a>
      </div>
    </section>"""


def contact_section(heading="Let's talk.", intro=None):
    c = P["Contact"]
    c = c.replace(
        '<div class="info-row"><span class="i-ico"><svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg></span><span><small>Office</small><b>United States</b></span></div>',
        f'<a class="info-row" href="{MAPS}" target="_blank" rel="noopener"><span class="i-ico">{ICON_PIN}</span><span><small>Office</small><b>{ADDR_HTML}</b></span></a>')
    c = c.replace("<h2>Let's talk.</h2>", f"<h2>{heading}</h2>")
    if intro:
        c = re.sub(r'<p class="muted">Tell us what you need.*?</p>', f'<p class="muted">{intro}</p>', c, flags=re.S)
    return c


def faq_section(faqs, title="Frequently asked questions"):
    items = "".join(f"""<details class="faq reveal"><summary><h3>{esc(q)}</h3><span class="faq-ico" aria-hidden="true"></span></summary><div class="faq-a"><p>{a}</p></div></details>""" for q, a in faqs)
    return f"""<section class="section faq-sec">
      <div class="container faq-wrap">
        <div class="section-head reveal"><span class="eyebrow">FAQ</span><h2>{title}</h2></div>
        <div class="faqs">{items}</div>
      </div>
    </section>"""


def answer_box(text, label="Quick answer"):
    return f'<div class="answer-box reveal"><span class="ab-label">{label}</span><p>{text}</p></div>'


def post_card(p, featured=False):
    img = f"/blog/images/{p['slug']}.jpg"
    return f"""<article class="post-card reveal{' featured' if featured else ''}" data-cat="{esc(p['category'])}" data-text="{esc((p['title'] + ' ' + p['desc']).lower())}">
          <a href="/blog/{p['slug']}" class="pc-img" tabindex="-1" aria-hidden="true"><img src="{img}" alt="" width="1200" height="630" loading="lazy" /></a>
          <div class="pc-body">
            <div class="pc-meta"><time datetime="{p['date']}">{fmt_date(p['date'])}</time><span>·</span><span>{p['read']} min read</span></div>
            <h3><a href="/blog/{p['slug']}">{esc(p['title'])}</a></h3>
            <p>{esc(p['desc'])}</p>
            <a href="/blog/{p['slug']}" class="link">Read article {ARROW}</a>
          </div>
        </article>"""


def blog_teaser(posts, title="Insights from the CogniSoft blog", eyebrow="From the blog"):
    return f"""<section class="section alt">
      <div class="container">
        <div class="section-head reveal"><span class="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
        <div class="post-grid">{''.join(post_card(p) for p in posts)}</div>
        <div class="center reveal"><a href="/blog" class="btn btn-ghost">View all articles {ARROW}</a></div>
      </div>
    </section>"""


def by_cat(*cats):
    return [p for p in POSTS if p["category"] in cats]


# ---------------------------------------------------------------- page content
FAQ = {
"home": [
 ("What does CogniSoft LLC do?", "CogniSoft LLC is an IT staffing and IT services company based in Sheridan, Wyoming. We place IT professionals with employers (contract, contract-to-hire and direct hire), prepare job seekers through career services, and build websites, web and mobile apps, CRM solutions and digital marketing programs."),
 ("How do I contact CogniSoft?", f"Email <a href=\"mailto:{EMAIL}\">{EMAIL}</a>, call {PHONE}, or use the contact form on any page. Our office is at {ADDRESS}."),
 ("Does CogniSoft work with both employers and job seekers?", "Yes. Employers use our IT staffing services to hire developers, data professionals, analysts and project managers, while IT professionals use our career services and placement program to land their next role."),
 ("Which IT roles does CogniSoft help fill?", "Software engineers, Java and .NET developers, Salesforce developers, data analysts, data scientists, data engineers, business analysts, IT project managers, QA and test automation engineers, DevOps and cloud engineers, front-end developers, cybersecurity professionals, Scrum Masters and UI/UX designers."),
],
"about": [
 ("Where is CogniSoft located?", f"Our office is at {ADDRESS}, United States. We work with clients and candidates across the US."),
 ("What makes CogniSoft different from a typical staffing agency?", "We act as a strategic partner rather than a résumé broker: a dedicated point of contact, a structured preparation-to-placement program for candidates, and in-house web, app and marketing capabilities for companies."),
 ("How can I get in touch?", f"Email <a href=\"mailto:{EMAIL}\">{EMAIL}</a> or call {PHONE}."),
],
"staffing": [
 ("What IT staffing models does CogniSoft offer?", "Contract staffing, contract-to-hire, direct hire and dedicated managed teams for development and QA."),
 ("How do I share a hiring requirement?", f"Send the role, required skills, location or remote preference, duration and timeline to <a href=\"mailto:{EMAIL}\">{EMAIL}</a> or use the form on this page. We respond with screened profiles."),
 ("What happens after I share a requirement?", "We clarify the brief, source and screen candidates, share profiles for your review, coordinate interviews, and support onboarding once you select a candidate."),
 ("Which is better: contract-to-hire or direct hire?", "Contract-to-hire lowers risk when fit is uncertain; direct hire suits core long-term roles. Read our <a href=\"/blog/contract-vs-contract-to-hire-vs-direct-hire\">staffing model comparison</a> for details."),
],
"job-seekers": [
 ("What career services does CogniSoft provide?", "Resume preparation, industrial technical training, LinkedIn optimization, profile marketing, portfolio building with a custom domain, and interview assistance including mock interviews."),
 ("What are the steps from preparation to placement?", "Initial consultation, technical training, resume preparation, a resume understanding session, marketing by a dedicated recruiter, interview preparation and mock interviews, onboarding and documentation help, and background-check guidance — followed by placement."),
 ("Is the resume ATS-friendly?", "Yes. Resumes are prepared to be readable by applicant tracking systems and tailored to target roles. See our <a href=\"/blog/ats-friendly-it-resume-guide\">ATS resume guide</a>."),
 ("How do I start?", f"Email <a href=\"mailto:{EMAIL}\">{EMAIL}</a> or fill in the form on this page with your experience and target role."),
],
"it-services": [
 ("What IT services does CogniSoft offer?", "Website development, web applications, mobile app development, software development, CRM development (including Salesforce), UI/UX design, and digital marketing: SEO, AEO/GEO, paid media, social media, content and analytics."),
 ("Do you build both websites and mobile apps?", "Yes, from marketing websites and web portals to iOS and Android apps. Read <a href=\"/blog/web-app-vs-mobile-app-what-to-build-first\">web app vs mobile app</a> to decide where to start."),
 ("What is AEO and GEO?", "Answer engine optimization (AEO) structures content to appear as direct answers in search and voice; generative engine optimization (GEO) helps AI assistants understand and cite your brand. See <a href=\"/blog/seo-aeo-geo-explained\">SEO, AEO and GEO explained</a>."),
 ("How do I get an estimate?", f"Share your goals, features, timeline and budget at <a href=\"mailto:{EMAIL}\">{EMAIL}</a> or through the form below."),
],
"contact": [
 ("What is CogniSoft's email address?", f"<a href=\"mailto:{EMAIL}\">{EMAIL}</a> — for staffing, career services, web and app development and digital marketing enquiries."),
 ("What is CogniSoft's phone number?", PHONE),
 ("Where is the CogniSoft office?", ADDRESS),
 ("How quickly will I hear back?", "We typically respond within one business day."),
],
}

ABOUT_STORY = f"""<section class="section">
      <div class="container split">
        <div class="reveal">
          <span class="eyebrow">About our company</span>
          <h2>Choose the IT partner that goes further.</h2>
          <p class="muted">At CogniSoft LLC we go beyond conventional staffing. We are a dedicated strategic partner on the journey to IT excellence — for professionals building their careers and for companies building their teams and products.</p>
          <p class="muted" style="margin-top:1rem">In the dynamic, competitive world of information technology, we understand the challenges people face. Our mission is clear: equip you with the tools, knowledge and opportunities to navigate and thrive in an ever-evolving IT landscape.</p>
          <div class="hero-ctas"><a href="/staffing" class="btn btn-primary">For employers {ARROW}</a><a href="/job-seekers" class="btn btn-ghost">For job seekers</a></div>
        </div>
        <div class="about-visual reveal">
          <div class="av-card av1"><b>IT Staffing</b><span>Contract · Contract-to-hire · Direct hire</span></div>
          <div class="av-card av2"><b>Career Services</b><span>Training · Resume · Interview · Placement</span></div>
          <div class="av-card av3"><b>IT Services</b><span>Web · Apps · CRM · Digital marketing</span></div>
          <div class="av-core"><img src="/icon.svg" alt="" /></div>
        </div>
      </div>
    </section>
    <section class="section alt">
      <div class="container">
        <div class="section-head reveal"><span class="eyebrow">What we stand for</span><h2>Our values</h2></div>
        <div class="cards-6 cards-3">
          <article class="card reveal"><div class="c-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg></div><h3>Commitment to excellence</h3><p>Every resume, shortlist and line of code is held to a high, checklist-driven standard.</p></article>
          <article class="card reveal"><div class="c-icon"><svg viewBox="0 0 24 24"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/></svg></div><h3>Honesty &amp; transparency</h3><p>Clear steps, regular updates and realistic timelines — no surprises.</p></article>
          <article class="card reveal"><div class="c-icon"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M19 20a6 6 0 0 0-3-5.2"/></svg></div><h3>People first</h3><p>Personal guidance from a dedicated recruiter or project lead who knows your goals.</p></article>
        </div>
      </div>
    </section>"""

MAP = f"""<section class="map-wrap">
      <div class="container">
        <div class="map reveal">
          <iframe title="Map of CogniSoft LLC office in Sheridan, Wyoming" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=30%20N%20Gould%20St%20Ste%204000%20Sheridan%20WY%2082801&z=15&output=embed"></iframe>
          <div class="map-card"><b>{NAME}</b><span>{ADDR_HTML}</span><a href="{MAPS}" target="_blank" rel="noopener" class="link">Get directions {ARROW}</a></div>
        </div>
      </div>
    </section>"""

CONTACT_CARDS = f"""<section class="section contact-cards-sec">
      <div class="container">
        <div class="contact-cards">
          <a class="ccard reveal" href="mailto:{EMAIL}"><span class="i-ico">{ICON_MAIL}</span><small>Email us</small><b>{EMAIL}</b><span>Staffing, careers, web/app &amp; marketing enquiries</span></a>
          <a class="ccard reveal" href="tel:{PHONE_E164}"><span class="i-ico">{ICON_PHONE}</span><small>Call us</small><b>{PHONE}</b><span>Mon–Fri, business hours (MT)</span></a>
          <a class="ccard reveal" href="{MAPS}" target="_blank" rel="noopener"><span class="i-ico">{ICON_PIN}</span><small>Visit us</small><b>Sheridan, Wyoming</b><span>{STREET}, WY 82801</span></a>
        </div>
      </div>
    </section>"""

it_services = sec("IT Services").replace("<h2>We build &amp; grow digital products.</h2>", "<h2>Development &amp; marketing services.</h2>").replace('<div class="tab-panel" id="tab-grow">', '<div class="tab-panel" id="tab-grow"><span id="marketing"></span>')
it_services = it_services.replace('<article class="svc"><h3>Search engine optimization</h3><p>Technical, on-page and content SEO that compounds organic traffic.</p></article>',
                                  '<article class="svc"><h3>SEO, AEO &amp; GEO</h3><p>Rank in Google, win direct answers, and get cited by AI assistants.</p></article>')

ANSWERS = {
 "home": "CogniSoft LLC is a US IT staffing and IT services company in Sheridan, Wyoming. We help employers hire vetted IT talent on contract, contract-to-hire or direct-hire terms, prepare and place IT professionals through an 8-step career program, and build websites, apps, CRM solutions and digital marketing.",
 "about": "CogniSoft LLC is an IT staffing, career services and IT solutions company headquartered at 30 N Gould St. Ste. 4000, Sheridan, Wyoming. Our mission is to give IT professionals and companies the tools, knowledge and opportunities to succeed.",
 "staffing": "CogniSoft provides IT staffing for US employers through contract, contract-to-hire, direct-hire and dedicated-team models. Share a requirement and we source, screen and present qualified IT professionals, coordinate interviews and support onboarding.",
 "job-seekers": "CogniSoft's career services take IT professionals from preparation to placement: technical training, ATS-friendly resume preparation, LinkedIn optimization, profile marketing by a dedicated recruiter, mock interviews, and onboarding and background-check guidance.",
 "it-services": "CogniSoft builds websites, web applications, mobile apps, custom software and CRM solutions, and runs digital marketing — SEO, AEO/GEO, paid media, social, content and analytics — for businesses that want one partner to build and grow their digital products.",
}

SERVICE = lambda name, desc, url: {"@type": "Service", "name": name, "description": desc, "url": SITE + url,
                                   "provider": {"@id": SITE + "/#organization"}, "areaServed": {"@type": "Country", "name": "United States"}}

PAGES = {
 "index": dict(path="/", nav="home",
   title="CogniSoft LLC | IT Staffing, Job Placement & IT Services",
   desc="CogniSoft LLC connects employers with vetted IT talent, places IT professionals, and builds websites, apps and digital marketing. Sheridan, WY.",
   crumbs=[],
   body=lambda: [HOME_HERO, P["Marquee"],
                 f'<section class="answer-sec"><div class="container">{answer_box(ANSWERS["home"], "In short")}</div></section>',
                 sec("Stats band"), sec("Why us"), sec("Reviews"), blog_teaser(POSTS[:3]),
                 faq_section(FAQ["home"]), sec("CTA"), contact_section()],
   graph=lambda: [faq_schema(FAQ["home"])]),
 "about": dict(path="/about", nav="about",
   title="About CogniSoft LLC | IT Staffing Company in Sheridan, WY",
   desc="CogniSoft LLC is an IT staffing, career services and IT solutions partner in Sheridan, Wyoming. Learn our mission, values and approach.",
   crumbs=[("About", "/about")],
   body=lambda: [page_hero("About CogniSoft", "Your strategic partner on the journey to IT excellence.", "IT staffing, software development and digital marketing — built around people, process and results.", [("About", "/about")], ["IT staffing &amp; job placement", "Web, app &amp; software development", "Digital marketing — SEO, AEO, PPC", "Based in Sheridan, Wyoming"], "staff", "ABOUT"),
                 f'<section class="answer-sec"><div class="container">{answer_box(ANSWERS["about"], "Who we are")}</div></section>',
                 ABOUT_STORY, sec("Stats band"), sec("Why us"), sec("Reviews"), faq_section(FAQ["about"]), sec("CTA"), contact_section()],
   graph=lambda: [faq_schema(FAQ["about"]), {"@type": "AboutPage", "url": SITE + "/about", "mainEntity": {"@id": SITE + "/#organization"}}]),
 "staffing": dict(path="/staffing", nav="staffing",
   title="IT Staffing Services: Contract & Direct Hire | CogniSoft",
   desc="Hire vetted IT talent faster: contract, contract-to-hire, direct hire and dedicated teams for developer, data, QA, DevOps and PM roles.",
   crumbs=[("Staffing", "/staffing")],
   body=lambda: [page_hero("IT staffing for employers", "Hire the right IT talent, faster.", "Vetted developers, data experts, analysts and project managers — sourced, screened and supported by CogniSoft.", [("Staffing", "/staffing")], ["Contract staffing", "Contract-to-hire", "Direct hire", "Dedicated dev &amp; QA teams"], "staff", "STAFFING"),
                 P["Marquee"], f'<section class="answer-sec"><div class="container">{answer_box(ANSWERS["staffing"])}</div></section>',
                 sec("Staffing for employers").replace("<h2>Hire the right IT talent, faster.</h2>", "<h2>How our IT staffing works.</h2>"), sec("Why us"), blog_teaser(by_cat("Hiring & Staffing")[:3], "Hiring guides for employers", "Resources"),
                 faq_section(FAQ["staffing"]), sec("CTA"),
                 contact_section("Share your hiring requirement.", "Tell us the role, skills, location and timeline — we'll send screened profiles quickly.")],
   graph=lambda: [faq_schema(FAQ["staffing"]), SERVICE("IT staffing services", ANSWERS["staffing"], "/staffing")]),
 "job-seekers": dict(path="/job-seekers", nav="job-seekers",
   title="IT Career Services & Job Placement | CogniSoft",
   desc="From preparation to placement: ATS-friendly resumes, technical training, LinkedIn optimization, profile marketing and mock interviews for IT professionals.",
   crumbs=[("Job Seekers", "/job-seekers")],
   body=lambda: [page_hero("For job seekers", "From preparation to placement.", "Training, resume, LinkedIn, marketing and interview support from a dedicated recruiter — everything you need to land your next IT role.", [("Job Seekers", "/job-seekers")], ["ATS-friendly resume", "Technical training", "Profile marketing by a recruiter", "Mock interviews &amp; onboarding help"], "staff", "CAREERS"),
                 f'<section class="answer-sec"><div class="container">{answer_box(ANSWERS["job-seekers"])}</div></section>',
                 sec("Career services"), sec("Stats band"), sec("Reviews"), blog_teaser(by_cat("Career Advice")[:3], "Career guides for IT professionals", "Resources"),
                 faq_section(FAQ["job-seekers"]),
                 contact_section("Start your career journey.", "Tell us about your experience and target role — a recruiter will reach out to plan your next steps.")],
   graph=lambda: [faq_schema(FAQ["job-seekers"]), SERVICE("IT career services and job placement", ANSWERS["job-seekers"], "/job-seekers"),
                  {"@type": "HowTo", "name": "CogniSoft roadmap from preparation to placement", "step": [
                      {"@type": "HowToStep", "position": i + 1, "name": s} for i, s in enumerate([
                          "Initial consultation", "Technical training with industry experts", "Resume preparation", "Resume understanding session",
                          "Marketing by a dedicated recruiter", "Interview preparation and mock interviews", "Onboarding and documentation help",
                          "Background-check guidance", "Placement"])]}]),
 "it-services": dict(path="/it-services", nav="it-services",
   title="Web & App Development and Digital Marketing | CogniSoft",
   desc="Websites, web and mobile apps, CRM development, plus SEO, AEO/GEO, PPC, social and content marketing from one partner. Get an estimate.",
   crumbs=[("IT Services", "/it-services")],
   body=lambda: [page_hero("Software development &amp; digital marketing", "We build &amp; grow digital products.", "Web &amp; app development, CRM and custom software, plus digital marketing that brings customers in.", [("IT Services", "/it-services")], ["Websites &amp; web apps", "iOS &amp; Android apps", "Salesforce / CRM development", "SEO, AEO, GEO &amp; paid media"], "dev", "BUILD"),
                 f'<section class="answer-sec"><div class="container">{answer_box(ANSWERS["it-services"])}</div></section>',
                 it_services, sec("Why us"), blog_teaser(by_cat("Web & App Development", "Digital Marketing")[:3], "Guides on building and growing online", "Resources"),
                 faq_section(FAQ["it-services"]), sec("CTA"),
                 contact_section("Tell us about your project.", "Share your goals, timeline and budget — we'll come back with a clear plan and estimate.")],
   graph=lambda: [faq_schema(FAQ["it-services"]), SERVICE("Web and mobile app development", "Websites, web applications, mobile apps, custom software, CRM development and UI/UX design.", "/it-services"),
                  SERVICE("Digital marketing", "SEO, AEO and GEO, paid media, social media, content, email, analytics and conversion optimization.", "/it-services#marketing")]),
 "contact": dict(path="/contact", nav="contact",
   title="Contact CogniSoft LLC | hr@cognisoftllc.com",
   desc="Contact CogniSoft LLC: hr@cognisoftllc.com, +1 (307) 529-0408, 30 N Gould St. Ste. 4000, Sheridan, WY 82801. Staffing, careers, web & marketing.",
   crumbs=[("Contact", "/contact")],
   body=lambda: [page_hero("Contact us", "Let's start a conversation.", "For IT staffing, job placement, software development or digital marketing — reach us any way you like.", [("Contact", "/contact")], [EMAIL, PHONE, "30 N Gould St. Ste. 4000", "Sheridan, Wyoming 82801"], "staff", "CONTACT"),
                 CONTACT_CARDS, contact_section("Send us a message."), MAP, faq_section(FAQ["contact"])],
   graph=lambda: [faq_schema(FAQ["contact"]), {"@type": "ContactPage", "url": SITE + "/contact", "mainEntity": {"@id": SITE + "/#organization"}}]),
}


def write(rel, html):
    path = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "w").write(html)


def build_pages():
    for file, c in PAGES.items():
        crumbs = [("Home", "/")] + c["crumbs"]
        graph = c["graph"]() + ([breadcrumb(crumbs)] if c["crumbs"] else [])
        body = c["body"]()
        html = head(c["title"], c["desc"], c["path"], graph) + "\n" + header(c["nav"]) + "\n    " + "\n\n    ".join(body) + "\n" + footer()
        write(f"{file}.html", html)


def build_blog_index():
    cats = sorted({p["category"] for p in POSTS})
    chips = '<button class="chip-f active" data-filter="all">All</button>' + "".join(f'<button class="chip-f" data-filter="{esc(c)}">{esc(c)}</button>' for c in cats)
    feat = POSTS[0]
    body = [
        page_hero("CogniSoft blog", "Insights on IT careers, hiring and digital growth.", "Practical guides from our recruiters, developers and marketers — for IT professionals, hiring managers and business owners.", [("Blog", "/blog")], ["Career advice for IT pros", "Hiring &amp; staffing guides", "Web &amp; app development", "SEO, AEO &amp; GEO marketing"], "mkt", "INSIGHTS").replace('<a href="#contact" class="btn btn-primary">Talk to our team', '<a href="#posts" class="btn btn-primary">Browse articles'),
        f"""<section class="section blog-sec" id="posts">
      <div class="container">
        <div class="featured-wrap">{post_card(feat, featured=True)}</div>
        <div class="blog-tools reveal">
          <div class="chips-f" role="toolbar" aria-label="Filter by category">{chips}</div>
          <label class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="blogSearch" placeholder="Search articles…" aria-label="Search articles" /></label>
        </div>
        <div class="post-grid" id="postGrid">{''.join(post_card(p) for p in POSTS[1:])}</div>
        <p class="no-results" id="noResults" hidden>No articles match your search.</p>
      </div>
    </section>""",
        sec("CTA"), contact_section("Have a question for our team?")]
    graph = [breadcrumb([("Home", "/"), ("Blog", "/blog")]),
             {"@type": "Blog", "@id": SITE + "/blog#blog", "url": SITE + "/blog", "name": "CogniSoft Blog",
              "publisher": {"@id": SITE + "/#organization"},
              "blogPost": [{"@type": "BlogPosting", "headline": p["title"], "url": f"{SITE}/blog/{p['slug']}", "datePublished": p["date"]} for p in POSTS]}]
    html = head("CogniSoft Blog | IT Careers, Hiring & Digital Growth Guides",
                "Guides on ATS resumes, LinkedIn, interviews, IT hiring models, web and app development, and SEO, AEO and GEO from the CogniSoft team.",
                "/blog", graph) + "\n" + header("blog") + "\n    " + "\n\n    ".join(body) + "\n" + footer()
    write("blog/index.html", html)


def build_posts():
    for idx, p in enumerate(POSTS):
        url = f"/blog/{p['slug']}"
        secs = []
        toc = []
        for i, (h2, content) in enumerate(p["sections"]):
            sid = re.sub(r"[^a-z0-9]+", "-", strip_tags(h2).lower()).strip("-")
            toc.append(f'<li><a href="#{sid}">{h2}</a></li>')
            secs.append(f'<section id="{sid}"><h2>{h2}</h2>{content}</section>')
        faqs = "".join(f'<details class="faq"><summary><h3>{esc(q)}</h3><span class="faq-ico" aria-hidden="true"></span></summary><div class="faq-a"><p>{a}</p></div></details>' for q, a in p["faqs"])
        takeaways = "".join(f"<li>{t}</li>" for t in p["takeaways"])
        related = [q for q in POSTS if q["category"] == p["category"] and q["slug"] != p["slug"]][:3]
        if len(related) < 3:
            related += [q for q in POSTS if q["slug"] != p["slug"] and q not in related][: 3 - len(related)]
        prev_p = POSTS[idx + 1] if idx + 1 < len(POSTS) else None
        next_p = POSTS[idx - 1] if idx > 0 else None
        pn = '<nav class="post-nav" aria-label="More articles">' + \
             (f'<a href="/blog/{prev_p["slug"]}" class="pn prev"><small>← Previous</small><b>{esc(prev_p["title"])}</b></a>' if prev_p else "<span></span>") + \
             (f'<a href="/blog/{next_p["slug"]}" class="pn next"><small>Next →</small><b>{esc(next_p["title"])}</b></a>' if next_p else "<span></span>") + "</nav>"
        share_url = SITE + url
        from urllib.parse import quote
        share = f"""<div class="share"><span>Share:</span>
              <a href="https://www.linkedin.com/sharing/share-offsite/?url={quote(share_url, safe='')}" target="_blank" rel="noopener" aria-label="Share on LinkedIn">in</a>
              <a href="https://twitter.com/intent/tweet?url={quote(share_url, safe='')}&text={quote(p['title'])}" target="_blank" rel="noopener" aria-label="Share on X">X</a>
              <a href="https://www.facebook.com/sharer/sharer.php?u={quote(share_url, safe='')}" target="_blank" rel="noopener" aria-label="Share on Facebook">f</a>
              <button class="copy-link" data-url="{share_url}" aria-label="Copy link">Copy link</button></div>"""
        words = len(strip_tags(" ".join(c for _, c in p["sections"]) + p["answer"]).split())
        cls = CAT_CLASS[p["category"]]
        body = f"""<article class="post" itemscope itemtype="https://schema.org/BlogPosting">
      <header class="post-hero">
        <div class="ph-bg" aria-hidden="true"><div class="hx-glow g1"></div><div class="hx-grid"></div></div>
        <div class="container post-hero-inner">
          <div class="post-hero-copy">
            <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog">Blog</a><span>/</span><b>{esc(p['category'])}</b></nav>
            <span class="ph-eyebrow">{esc(p['category'])}</span>
            <h1 itemprop="headline">{esc(p['title'])}</h1>
            <p class="ph-lead" itemprop="description">{esc(p['desc'])}</p>
            <div class="post-meta">
              <span class="author"><img src="/icon.svg" alt="" width="36" height="36" /><span><b itemprop="author">CogniSoft Team</b><small>IT staffing &amp; IT services experts</small></span></span>
              <span>Published <time datetime="{p['date']}" itemprop="datePublished">{fmt_date(p['date'])}</time></span>
              <span>{p['read']} min read</span>
            </div>
          </div>
          <figure class="post-cover"><img src="/blog/images/{p['slug']}.jpg" alt="{esc(p['title'])} — CogniSoft blog cover" width="1200" height="630" itemprop="image" /></figure>
        </div>
      </header>
      <div class="container post-layout">
        <div class="post-body" itemprop="articleBody">
          {answer_box(p['answer'])}
          <div class="takeaways"><h2>Key takeaways</h2><ul>{takeaways}</ul></div>
          {''.join(secs)}
          <section id="faq" class="post-faq"><h2>Frequently asked questions</h2>{faqs}</section>
          <div class="post-cta">
            <div><h2>Need help with this?</h2><p>Talk to CogniSoft about IT staffing, career services, web &amp; app development or digital marketing. Email <a href="mailto:{EMAIL}">{EMAIL}</a> or call {PHONE}.</p></div>
            <a href="/contact" class="btn btn-white">Contact us {ARROW}</a>
          </div>
          {share}
          <div class="author-box"><img src="/icon.svg" alt="" width="56" height="56" /><div><b>About the author</b><p>The CogniSoft Team combines IT recruiters, career coaches, developers and digital marketers based in Sheridan, Wyoming. We write practical guides from our day-to-day work helping professionals get hired and businesses grow.</p></div></div>
          {pn}
        </div>
        <aside class="post-side">
          <nav class="toc" aria-label="Table of contents"><b>On this page</b><ol>{''.join(toc)}<li><a href="#faq">FAQ</a></li></ol></nav>
          <div class="side-cta"><b>Talk to CogniSoft</b><p>Hiring, job search, a new website or marketing — we can help.</p><a href="mailto:{EMAIL}" class="btn btn-primary btn-sm btn-block">{EMAIL}</a><a href="tel:{PHONE_E164}" class="side-phone">{PHONE}</a></div>
        </aside>
      </div>
    </article>
    <section class="section alt">
      <div class="container">
        <div class="section-head reveal"><span class="eyebrow">Keep reading</span><h2>Related articles</h2></div>
        <div class="post-grid">{''.join(post_card(q) for q in related)}</div>
      </div>
    </section>"""
        graph = [breadcrumb([("Home", "/"), ("Blog", "/blog"), (p["title"], url)]),
                 {"@type": "BlogPosting", "@id": SITE + url + "#article", "headline": p["title"], "description": p["desc"],
                  "datePublished": p["date"], "dateModified": p["date"], "url": SITE + url, "mainEntityOfPage": SITE + url,
                  "image": f"{SITE}/blog/images/{p['slug']}.jpg", "articleSection": p["category"], "wordCount": words, "inLanguage": "en-US",
                  "author": {"@type": "Organization", "name": "CogniSoft Team", "url": SITE + "/about"},
                  "publisher": {"@id": SITE + "/#organization"},
                  "abstract": p["answer"], "keywords": ", ".join([p["category"]] + [strip_tags(h) for h, _ in p["sections"]][:4])},
                 faq_schema(p["faqs"])]
        meta = f'\n  <meta property="article:published_time" content="{p["date"]}" />\n  <meta property="article:section" content="{esc(p["category"])}" />'
        html = head(p.get("seo_title") or (p["title"] if len(p["title"]) > 52 else p["title"] + " | CogniSoft"), p["desc"], url, graph, og_type="article", extra_meta=meta, image=f"{SITE}/blog/images/{p['slug']}.jpg") + "\n" + header("blog") + "\n    " + body + "\n" + footer()
        write(f"blog/{p['slug']}.html", html)


def build_meta_files():
    urls = [("/", "1.0", "weekly"), ("/about", "0.8", "monthly"), ("/staffing", "0.9", "monthly"), ("/job-seekers", "0.9", "monthly"),
            ("/it-services", "0.9", "monthly"), ("/blog", "0.8", "weekly"), ("/contact", "0.7", "yearly")]
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u, pr, cf in urls:
        sm.append(f"  <url><loc>{SITE}{u if u != '/' else '/'}</loc><lastmod>{TODAY}</lastmod><changefreq>{cf}</changefreq><priority>{pr}</priority></url>")
    for p in POSTS:
        sm.append(f"  <url><loc>{SITE}/blog/{p['slug']}</loc><lastmod>{p['date']}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>")
    sm.append("</urlset>")
    write("sitemap.xml", "\n".join(sm) + "\n")

    bots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot", "Googlebot"]
    robots = "User-agent: *\nAllow: /\n\n" + "".join(f"User-agent: {b}\nAllow: /\n\n" for b in bots) + f"Sitemap: {SITE}/sitemap.xml\n"
    write("robots.txt", robots)

    items = "\n".join(f"""    <item><title>{esc(p['title'])}</title><link>{SITE}/blog/{p['slug']}</link><guid>{SITE}/blog/{p['slug']}</guid><pubDate>{date.fromisoformat(p['date']).strftime('%a, %d %b %Y')} 09:00:00 GMT</pubDate><category>{esc(p['category'])}</category><description>{esc(p['desc'])}</description></item>""" for p in POSTS)
    write("blog/rss.xml", f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
    <title>CogniSoft Blog</title><link>{SITE}/blog</link><description>IT careers, IT staffing, web development and digital marketing guides from CogniSoft LLC.</description><language>en-us</language>
{items}
</channel></rss>
""")

    llms = f"""# CogniSoft LLC

> CogniSoft LLC is a US IT staffing and IT services company located at {ADDRESS}. It helps employers hire IT talent (contract, contract-to-hire, direct hire, dedicated teams), prepares and places IT professionals through career services, and provides web and mobile app development, CRM development and digital marketing (SEO, AEO, GEO, paid media, social, content).

Contact: {EMAIL} · {PHONE} · {ADDRESS}

## Main pages
- [Home]({SITE}/): overview of IT staffing, career services and IT services
- [About]({SITE}/about): mission, values and approach
- [IT Staffing for employers]({SITE}/staffing): contract, contract-to-hire, direct hire, dedicated teams; roles filled
- [Job Seekers]({SITE}/job-seekers): 8-step preparation-to-placement roadmap; resume, LinkedIn, training, profile marketing, portfolio, interview assistance
- [IT Services]({SITE}/it-services): websites, web apps, mobile apps, software, CRM, UI/UX; SEO/AEO/GEO, PPC, social, content, analytics
- [Contact]({SITE}/contact): email, phone, address and contact form

## Key facts
- Staffing models: contract, contract-to-hire, direct hire, dedicated managed teams
- Roles: software engineers, Java/.NET, Salesforce developers, data analysts/scientists/engineers, business analysts, IT project managers, QA/test automation, DevOps & cloud, front-end/React, cybersecurity, Scrum Masters, UI/UX designers
- Career services: resume preparation (ATS-friendly), industrial technical training, LinkedIn optimization, profile marketing, portfolio with custom domain, interview assistance and mock interviews
- Customer rating: 5.0/5 from placed professionals (testimonials on site)

## Blog
""" + "\n".join(f"- [{p['title']}]({SITE}/blog/{p['slug']}): {p['answer']}" for p in POSTS) + "\n"
    write("llms.txt", llms)


build_pages()
build_blog_index()
build_posts()
build_meta_files()
print("built", len(PAGES), "pages +", len(POSTS), "posts")

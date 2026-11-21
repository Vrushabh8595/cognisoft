"""Render a unique 1200x630 cover image for every blog post -> <out>/blog/images/<slug>.jpg"""
import asyncio, base64, os, sys, io
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from posts1 import POSTS as A
from posts2 import POSTS as B
from playwright.async_api import async_playwright
from PIL import Image

OUT = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) if False else OUT
icon = open(os.path.join(OUT, "icon.svg")).read()
logod = open(os.path.join(OUT, "logo-dark.svg")).read()
b64 = lambda s: "data:image/svg+xml;base64," + base64.b64encode(s.encode()).decode()

ART = {
"Career Advice": """
<div class="doc"><div class="doc-h"><span class="av"></span><div><i style="width:150px"></i><i style="width:100px;opacity:.5"></i></div></div>
<i style="width:88%"></i><i style="width:72%"></i><i style="width:80%"></i><b></b><i style="width:90%"></i><i style="width:64%"></i><b></b><i style="width:76%"></i><i style="width:58%"></i>
<div class="badge">✓ ATS ready</div></div>
<div class="pill p1">Resume</div><div class="pill p2">LinkedIn</div><div class="pill p3">Interview</div>""",
"Hiring & Staffing": """
<svg class="net" viewBox="0 0 460 420"><g stroke="#3d9bff" stroke-width="2" stroke-dasharray="6 8" opacity=".7">
<line x1="230" y1="210" x2="80" y2="90"/><line x1="230" y1="210" x2="390" y2="80"/><line x1="230" y1="210" x2="70" y2="320"/><line x1="230" y1="210" x2="400" y2="330"/><line x1="230" y1="210" x2="230" y2="40"/></g></svg>
<div class="node n0">★</div><div class="node n1">JS</div><div class="node n2">QA</div><div class="node n3">BA</div><div class="node n4">PM</div><div class="node n5">DE</div>
<div class="pill p1">Contract</div><div class="pill p2">Contract-to-hire</div><div class="pill p3">Direct hire</div>""",
"Web & App Development": """
<div class="win"><div class="win-b"><span></span><span></span><span></span></div>
<code><em>const</em> app = <u>build</u>({<br/>&nbsp;&nbsp;web: <s>true</s>,<br/>&nbsp;&nbsp;mobile: <s>true</s>,<br/>&nbsp;&nbsp;crm: <s>'salesforce'</s><br/>});<br/><em>deploy</em>(app);</code></div>
<div class="phone"><div class="ph-s"><i></i><i></i><i style="width:60%"></i><b></b><b></b></div></div>
<div class="pill p1">Web</div><div class="pill p3">iOS · Android</div>""",
"Digital Marketing": """
<div class="chart"><div class="bars"><span style="height:28%"></span><span style="height:40%"></span><span style="height:36%"></span><span style="height:55%"></span><span style="height:68%"></span><span style="height:86%"></span></div>
<svg viewBox="0 0 300 160" class="line"><polyline points="10,140 60,115 110,120 160,80 210,55 290,15" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg></div>
<div class="search-bar">🔍 &nbsp;best IT staffing partner<span>AI answer ✦</span></div>
<div class="pill p1">SEO</div><div class="pill p2">AEO</div><div class="pill p3">GEO</div>""",
}

CSS = """
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;font-family:'Sora',sans-serif;background:#07090f;color:#fff;position:relative;overflow:hidden}
.bg{position:absolute;inset:0;background:radial-gradient(circle at 78% 45%,rgba(8,120,245,.55),transparent 45%),radial-gradient(circle at 10% 110%,rgba(8,120,245,.35),transparent 40%),linear-gradient(135deg,#07090f,#0b1426)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:40px 40px}
.ring{position:absolute;width:560px;height:560px;border-radius:50%;border:2px solid rgba(61,155,255,.35);right:-40px;top:35px}
.ring2{position:absolute;width:720px;height:260px;border-radius:50%;border:3px solid rgba(8,120,245,.7);right:-120px;top:190px;transform:rotate(-28deg)}
.left{position:absolute;left:64px;top:64px;width:560px;height:502px;display:flex;flex-direction:column}
.cat{align-self:flex-start;font-size:15px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;background:#0878F5;padding:8px 16px;border-radius:999px}
h1{font-size:46px;line-height:1.12;font-weight:800;letter-spacing:-1px;margin-top:28px}
.foot{margin-top:auto;display:flex;align-items:center;justify-content:space-between}
.foot img{height:56px}
.foot span{font-size:15px;color:#9fb3d1}
.art{position:absolute;right:60px;top:95px;width:460px;height:440px}
.pill{position:absolute;padding:10px 18px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);font-size:16px;font-weight:700;backdrop-filter:blur(6px)}
.p1{left:-10px;top:10px}.p2{right:0;top:180px}.p3{left:30px;bottom:0}
.doc{position:absolute;left:90px;top:40px;width:290px;height:360px;background:#fff;border-radius:20px;padding:26px;display:flex;flex-direction:column;gap:12px;box-shadow:0 30px 60px rgba(0,0,0,.5);transform:rotate(4deg)}
.doc i{display:block;height:10px;border-radius:6px;background:#dbe5f3}
.doc b{height:6px}
.doc-h{display:flex;gap:12px;align-items:center;margin-bottom:6px}.doc-h div{display:grid;gap:8px}.doc-h i{background:#0a0a0a!important}
.av{width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#0878F5,#3d9bff)}
.badge{position:absolute;right:-30px;bottom:30px;background:#10b981;color:#fff;font-weight:800;font-size:17px;padding:10px 16px;border-radius:14px;transform:rotate(-6deg)}
.net{position:absolute;inset:0;width:100%;height:100%}
.node{position:absolute;width:74px;height:74px;border-radius:22px;display:grid;place-items:center;font-weight:800;font-size:20px;background:#fff;color:#0a0a0a;box-shadow:0 20px 40px rgba(0,0,0,.45)}
.n0{left:193px;top:173px;background:#0878F5;color:#fff;width:84px;height:84px;font-size:30px}
.n1{left:43px;top:53px}.n2{left:353px;top:43px}.n3{left:33px;top:283px}.n4{left:363px;top:293px}.n5{left:193px;top:3px;background:#0a0a0a;color:#fff;border:2px solid #3d9bff}
.win{position:absolute;left:10px;top:50px;width:350px;height:250px;background:#0d1117;border:1px solid #2b3a55;border-radius:18px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.5)}
.win-b{display:flex;gap:8px;padding:14px;background:#151b26}.win-b span{width:12px;height:12px;border-radius:50%;background:#ff5f57}.win-b span:nth-child(2){background:#febc2e}.win-b span:nth-child(3){background:#28c840}
code{display:block;padding:20px 24px;font:500 19px/1.6 'JetBrains Mono',monospace;color:#cbd5e1}code em{color:#3d9bff;font-style:normal}code u{color:#fbbf24;text-decoration:none}code s{color:#34d399;text-decoration:none}
.phone{position:absolute;right:20px;top:150px;width:150px;height:270px;border-radius:28px;background:#fff;padding:12px;box-shadow:0 30px 60px rgba(0,0,0,.5)}
.ph-s{height:100%;border-radius:18px;background:linear-gradient(180deg,#0878F5 0 34%,#eef4ff 34%);padding:14px;display:flex;flex-direction:column;gap:9px}.ph-s i{height:9px;border-radius:5px;background:rgba(255,255,255,.8);width:80%}.ph-s b{margin-top:auto;height:44px;border-radius:12px;background:#dbe5f3}.ph-s b+b{margin-top:0}
.chart{position:absolute;left:40px;top:60px;width:380px;height:260px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.18);border-radius:22px;padding:24px}
.bars{position:absolute;left:24px;right:24px;bottom:24px;top:24px;display:flex;align-items:flex-end;gap:16px}.bars span{flex:1;border-radius:10px 10px 4px 4px;background:linear-gradient(180deg,#3d9bff,#0878F5)}
.line{position:absolute;left:30px;right:30px;top:30px;width:320px}
.search-bar{position:absolute;left:0;bottom:40px;width:440px;background:#fff;color:#0a0a0a;border-radius:16px;padding:16px 18px;font-size:18px;font-weight:600;box-shadow:0 20px 40px rgba(0,0,0,.45)}.search-bar span{float:right;color:#0878F5;font-weight:800}
"""

async def main():
    posts = A + B
    os.makedirs(os.path.join(OUT, "blog", "images"), exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        pg = await b.new_page(viewport={"width": 1200, "height": 630})
        for i, post in enumerate(posts):
            title = post.get("cover_title") or post["title"].split(":")[0]
            html = f"""<html><head><link href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet"><style>{CSS}</style></head>
<body><div class="bg"></div><div class="grid"></div><div class="ring"></div><div class="ring2" style="transform:rotate({-28 + (i % 4) * 9}deg)"></div>
<div class="left"><span class="cat">{post['category']}</span><h1>{title}</h1>
<div class="foot"><img src="{b64(logod)}"/><span>cognisoftllc.com/blog</span></div></div>
<div class="art">{ART[post['category']]}</div></body></html>"""
            await pg.set_content(html)
            await pg.wait_for_timeout(900 if i == 0 else 250)
            png = await pg.screenshot()
            im = Image.open(io.BytesIO(png)).convert("RGB")
            im.save(os.path.join(OUT, "blog", "images", post["slug"] + ".jpg"), "JPEG", quality=84, optimize=True, progressive=True)
            print("cover", post["slug"])
        await b.close()

asyncio.run(main())

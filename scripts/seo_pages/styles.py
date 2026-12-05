"""The one stylesheet of every static page (substance, hub, list, glossary). build.py writes it once as
out/<config.SITE_CSS_DIR>/<FILE> (content-hashed name) and layout.head links HREF, so pages share one cached file.

Values: the app's design tokens (frontend/public/chemip/tokens.css, linked as config.TOKENS_CSS right after this style)
are the single source. FALLBACK repeats only the token names this CSS reads, as plain sRGB approximations, so a page
still looks right if tokens.css fails to load; tokens.css comes later in <head> and wins whenever it loads.
Layout values (widths, gutters) are LAYOUT below. Nothing else in the generator writes a colour or a size.
"""
from __future__ import annotations

import hashlib

import config

# token names = tokens.css; values = sRGB approximations of its light-theme oklch values (fallback only)
FALLBACK = (
    ":root{--bg-sunken:#f4f5f7;--bg-elevated:#fff;--fg:#1a1d23;--fg-muted:#5c636d;--fg-subtle:#878d96;"
    "--border:#e3e5e9;--border-strong:#c9cdd3;--accent:#2a62c9;--accent-soft:#e9effb;--accent-ink:#1e3f85;"
    "--on-accent:#fff;--hazard:#dc5430;--hazard-soft:#fcebe5;--hazard-ink:#87290f;--warn:#d8a31d;--warn-soft:#fbf3de;"
    "--warn-ink:#6e510b;--r-2:4px;--r-3:8px;"
    "--font-body:system-ui,-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;"
    "--font-mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}"
)

# page-layout values (4px rhythm); not design tokens of the app
LAYOUT = ":root{--wmax:1200px;--wnarrow:880px;--gut:24px;--toc:256px}"

_CSS = """
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg-sunken);color:var(--fg);font:15px/1.65 var(--font-body);word-break:keep-all;
overflow-wrap:anywhere;-webkit-font-smoothing:antialiased}
a{color:var(--accent-ink);text-underline-offset:2px;text-decoration-thickness:1px}
.mono{font-family:var(--font-mono)}[hidden]{display:none!important}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.site-h{background:var(--bg-elevated);border-bottom:1px solid var(--border)}
.site-h-in{max-width:var(--wmax);margin:0 auto;padding:16px var(--gut);display:flex;align-items:center;gap:24px}
.brand{display:inline-flex;align-items:center;gap:8px;color:var(--fg);text-decoration:none;font-weight:700;
letter-spacing:-.02em;font-size:21px;white-space:nowrap}
.brand .mark{width:32px;height:32px;border-radius:8px;background:var(--fg);color:var(--bg-elevated);display:grid;
place-items:center;font:700 14px/1 var(--font-mono);letter-spacing:0}
.brand-sub{font:500 12.5px/1 var(--font-mono);color:var(--fg-subtle);letter-spacing:.08em}
.sbox{flex:1;min-width:160px;max-width:520px;display:flex;align-items:center;gap:8px;border:1px solid var(--border-strong);
border-radius:var(--r-3);background:var(--bg-elevated);padding:3px 3px 3px 12px}
.sbox:focus-within{border-color:var(--accent);outline:3px solid var(--accent-soft)}
.sbox input,.filter input{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;font-size:16px;
color:var(--fg);padding:8px 0}
.sbox button{border:0;border-radius:6px;background:var(--fg);color:var(--bg-elevated);font:600 15px/1 var(--font-body);
padding:11px 18px;cursor:pointer}
.site-nav{display:flex;gap:2px;margin-left:auto}
.site-nav a{color:var(--fg-muted);text-decoration:none;font-size:16px;font-weight:500;padding:8px 12px;border-radius:6px;white-space:nowrap}
.site-nav a:hover{background:var(--bg-sunken);color:var(--fg)}
.langsw{margin:0}.langsw a{display:inline-block;font:500 14px/1 var(--font-mono);border:1px solid var(--border);
border-radius:999px;padding:9px 14px;color:var(--fg-muted);text-decoration:none;white-space:nowrap}
.langsw a:hover{border-color:var(--border-strong);color:var(--fg)}
.wrap{max-width:var(--wmax);margin:0 auto;padding:20px var(--gut) 56px}.wrap.narrow{max-width:var(--wnarrow)}
nav.crumb{font-size:14px;color:var(--fg-subtle);margin:0 0 14px}nav.crumb a{color:var(--fg-muted);text-decoration:none}
nav.crumb a:hover{color:var(--fg)}
.card{background:var(--bg-elevated);border:1px solid var(--border);border-radius:var(--r-3);padding:24px 28px;margin:0 0 16px}
.eyebrow{font:500 11.5px/1.4 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--fg-subtle);margin:0}
h1{font-size:40px;line-height:1.12;letter-spacing:-.035em;margin:8px 0 0;font-weight:750}
h1 .en{display:block;font-size:18px;line-height:1.4;letter-spacing:-.01em;font-weight:500;color:var(--fg-muted);margin-top:8px}
h2{font-size:20px;line-height:1.3;letter-spacing:-.02em;margin:0 0 16px;font-weight:700;scroll-margin-top:16px}
h2 .sub{font-size:13px;font-weight:400;letter-spacing:0;color:var(--fg-subtle);margin-left:6px}
h3{font-size:14.5px;line-height:1.4;margin:22px 0 6px;font-weight:650}
.lead{font-size:16px;line-height:1.75;margin:20px 0 0;max-width:80ch}
.meta{color:var(--fg-muted);font-size:14px;margin:12px 0 0}.meta a{color:var(--fg-muted);text-decoration:none}
.hero{padding:32px}.hero-top{display:flex;justify-content:space-between;align-items:flex-start;gap:24px}
.hero .meta .mono{color:var(--fg);font-size:15px;font-weight:500;background:var(--bg-sunken);border:1px solid var(--border);
border-radius:var(--r-2);padding:2px 8px;margin-left:4px}
.hz{display:flex;flex-direction:column;align-items:flex-end;gap:10px;flex:none}
.sig{display:inline-flex;align-items:center;gap:7px;font-weight:700;font-size:13px;border-radius:999px;padding:4px 12px;
border:1px solid var(--border);background:var(--bg-sunken);white-space:nowrap}
.sig::before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor}
.sig.danger{background:var(--hazard-soft);color:var(--hazard-ink);border-color:var(--hazard-soft)}
.sig.warn{background:var(--warn-soft);color:var(--warn-ink);border-color:var(--warn-soft)}
.pics{display:flex;gap:4px;list-style:none;margin:0;padding:0}.pics img{width:52px;height:52px;display:block}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:1px;background:var(--border);border:1px solid var(--border);
border-radius:var(--r-3);overflow:hidden;list-style:none;margin:24px 0 0;padding:0}
.stats li{background:var(--bg-elevated)}
.stats a,.stats span.t{display:block;height:100%;padding:14px 16px;text-decoration:none;color:inherit}
.stats a:hover{background:var(--bg-sunken)}
.stat-v{display:block;font:600 26px/1.1 var(--font-mono);letter-spacing:-.03em}.stat-v i{font-style:normal;color:var(--fg-subtle);font-weight:400}
.stat-l{display:block;margin-top:6px;font-size:12.5px;line-height:1.4;color:var(--fg-muted)}
.stats .zero .stat-v{color:var(--fg-subtle)}
.ctas{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:24px 0 0}
.btn,.cta{display:inline-flex;align-items:baseline;flex-wrap:wrap;gap:4px 8px;border-radius:var(--r-3);padding:11px 18px;
font-weight:600;font-size:15px;line-height:1.35;text-decoration:none;border:1px solid var(--border-strong);color:var(--fg);
background:var(--bg-elevated)}
.btn.primary,.cta{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.btn.primary::after,.cta::after{content:"→"}.btn:hover{border-color:var(--fg-subtle)}.btn.primary:hover,.cta:hover{filter:brightness(1.1)}
.btn-note{font-weight:400;font-size:13px;opacity:.85}
.cols{display:grid;grid-template-columns:var(--toc) minmax(0,1fr);gap:24px;align-items:start}
.toc{position:sticky;top:24px;font-size:16px;padding-top:4px}.toc .eyebrow{margin:0 0 12px;font-size:13px}
.toc ol{list-style:none;margin:0;padding:0;border-left:2px solid var(--border)}
.toc a{display:flex;justify-content:space-between;gap:8px;padding:8px 0 8px 16px;margin-left:-2px;
border-left:2px solid transparent;color:var(--fg-muted);text-decoration:none}
.toc a:hover{color:var(--fg);border-left-color:var(--fg)}.toc .n{font:13.5px/1.6 var(--font-mono);color:var(--fg-subtle)}
.rows{list-style:none;margin:0;padding:0}
.rows>li{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 16px;padding:9px 0;
border-bottom:1px solid var(--border)}.rows>li:last-child{border-bottom:0}
.r-main{flex:1 1 300px;min-width:0}.r-meta{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 12px;font-size:12.5px;color:var(--fg-muted)}
.rows a{text-decoration:none}.rows a:hover{text-decoration:underline}
.r-sub{display:block;font-size:13px;line-height:1.55;color:var(--fg-muted);margin-top:3px}
.date{white-space:nowrap}.date .mono{color:var(--fg);margin-left:4px}
.srclink{font-size:12px;color:var(--fg-muted);text-decoration:none;border:1px solid var(--border);border-radius:var(--r-2);
padding:1px 7px;white-space:nowrap}.srclink::after{content:" ↗"}.srclink:hover{color:var(--accent-ink);border-color:var(--accent)}
.badge,.tag{display:inline-block;font-size:11.5px;font-weight:600;line-height:1.5;border-radius:var(--r-2);padding:1px 7px;
background:var(--bg-sunken);color:var(--fg-muted);border:1px solid var(--border);white-space:nowrap;vertical-align:1px}
.badge.acc{background:var(--accent-soft);color:var(--accent-ink);border-color:var(--accent-soft)}
.r-main strong{font-weight:600;margin-right:6px}
.grp{margin-top:22px}.grp:first-of-type{margin-top:4px}
.grp>h3{margin:0 0 2px;padding-bottom:6px;border-bottom:1px solid var(--fg);display:flex;align-items:center;gap:8px}
.jc{font:600 11px/1 var(--font-mono);background:var(--fg);color:var(--bg-elevated);border-radius:var(--r-2);padding:4px 6px;
min-width:30px;text-align:center;letter-spacing:.02em}
.chips{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:6px 0;padding:0}
.chips li{background:var(--bg-sunken);border:1px solid var(--border);border-radius:999px;padding:2px 10px;font-size:13px}
.picto{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0}
.picto li{display:flex;align-items:center;gap:10px;border:1px solid var(--border);border-radius:var(--r-3);padding:6px 14px 6px 6px;font-size:13.5px}
.picto img{width:40px;height:40px;display:block}.picto .mono{font-size:12px;color:var(--fg-subtle)}
.hlist{list-style:none;margin:0;padding:0}.hlist li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:12px;padding:7px 0;
border-bottom:1px solid var(--border)}.hlist li:last-child{border-bottom:0}
.hlist .mono{font-weight:600;color:var(--hazard-ink);font-size:13.5px}
.hs .mono{font-weight:600;font-size:16px;letter-spacing:.02em;margin-right:10px}
.struct{display:flex;flex-wrap:wrap;align-items:center;gap:18px}
.struct img{width:240px;max-width:100%;height:auto;background:#fff;border:1px solid var(--border);border-radius:var(--r-3);flex:none}
.struct-ids{flex:1 1 260px;min-width:0}.struct-ids dl{margin:0;display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 12px}
.struct-ids dt{color:var(--fg-muted);font-size:13px}.struct-ids dd{margin:0;font-size:13px;overflow-wrap:anywhere}
.incidents .inc-sum{color:var(--fg);font-size:13.5px;margin-top:5px;overflow-wrap:anywhere}
.note{color:var(--fg-muted);font-size:13px;margin:12px 0 0}.sub{color:var(--fg-muted);font-size:13px}
.relgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px;list-style:none;margin:0;padding:0}
.relgrid li,.grid li{position:relative;border:1px solid var(--border);border-radius:var(--r-3);background:var(--bg-elevated)}
.relgrid li{padding:12px 14px}.relgrid li:hover,.grid li:hover{border-color:var(--fg-subtle)}
.relgrid a,.grid a{color:var(--fg);text-decoration:none;font-weight:600}.relgrid a::after,.grid a::after{content:"";position:absolute;inset:0}
.relgrid .mono{display:block;font-size:12px;color:var(--fg-subtle);margin-top:2px}
.quiet{padding:8px 4px 0;color:var(--fg-muted);font-size:13px}
.quiet h2{font:500 11.5px/1.4 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--fg-subtle);margin:0 0 8px}
.quiet ul{margin:0;padding-left:18px}.quiet a{color:var(--fg-muted)}
.pagefoot{border-top:1px solid var(--border);margin-top:16px;padding-top:12px;color:var(--fg-muted);font-size:13px}
.pagefoot p{margin:0 0 6px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px;list-style:none;margin:0 0 8px;padding:0}
.grid li{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:7px 12px;font-size:14px}
.grid a{font-weight:500}.grid .sub{font-size:11.5px;color:var(--fg-subtle);white-space:nowrap}
.lawgrid{columns:2 340px;column-gap:16px;margin-top:4px}
.lawgrid .grp{break-inside:avoid;border:1px solid var(--border);border-radius:var(--r-3);padding:12px 16px 6px;margin:0 0 16px}
.lawgrid .grp>h3{border-bottom-color:var(--border)}
.lawgrid .rows>li{padding:6px 0;font-size:14px}.lawgrid .sub{font-family:var(--font-mono);font-size:12px;white-space:nowrap}
.jump{display:flex;flex-wrap:wrap;gap:4px;margin:0 0 16px}
.jump a{display:grid;place-items:center;min-width:34px;height:34px;padding:0 8px;border:1px solid var(--border);border-radius:6px;
font:500 13px/1 var(--font-mono);text-decoration:none;color:var(--fg-muted);background:var(--bg-elevated)}
.jump a:hover{color:var(--fg);border-color:var(--fg-subtle)}
.inigrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:6px;margin-top:12px}
details.ini{border:1px solid var(--border);border-radius:6px;background:var(--bg-elevated)}details.ini[open]{grid-column:1/-1;border-color:var(--fg-subtle)}
details.ini>summary{cursor:pointer;padding:8px 10px;font:600 14px/1.2 var(--font-mono);color:var(--fg);list-style:none;
scroll-margin-top:16px;display:flex;justify-content:space-between;align-items:baseline}details.ini>summary::-webkit-details-marker{display:none}
details.ini>summary .sub{font-weight:400;font-size:11.5px}details.ini[open]>summary{color:var(--accent);border-bottom:1px solid var(--border)}
details.ini>.grid{margin:10px}
.hero h2#picks{margin-top:26px}.picks{margin-top:8px}.picks a{color:var(--fg);text-decoration:none}.picks li:hover{border-color:var(--fg-subtle)}
.hero .filter{margin:14px 0 4px;max-width:560px}
.cattiles{grid-template-columns:repeat(auto-fill,minmax(230px,1fr))}.cattiles li{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px}
.cattiles .sub{font-size:12px}.cattiles .r-sub{flex-basis:100%;display:block;font-size:12.5px;color:var(--fg-muted);
white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ini h3{font:600 13px/1 var(--font-mono);color:var(--fg-subtle);margin:20px 0 8px;scroll-margin-top:16px}
.filter{display:flex;align-items:center;gap:10px;border:1px solid var(--border-strong);border-radius:var(--r-3);
background:var(--bg-elevated);padding:4px 12px;margin:0 0 16px;max-width:460px}
.filter:focus-within{border-color:var(--accent);outline:3px solid var(--accent-soft)}
.filter label{font-size:12.5px;color:var(--fg-subtle);white-space:nowrap}
table{border-collapse:collapse;width:100%;font-size:14px}th,td{border-bottom:1px solid var(--border);padding:10px 8px;
text-align:left;vertical-align:top}thead th{font:500 11.5px/1.4 var(--font-mono);letter-spacing:.08em;text-transform:uppercase;
color:var(--fg-subtle)}tbody th{width:28%;color:var(--fg-muted);font-weight:500}td.mono{white-space:nowrap}
.prose h3 a{color:var(--fg)}.prose p{margin:8px 0}
.geo-en{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;background:var(--accent-soft);color:var(--accent-ink);
border-radius:var(--r-3);padding:8px 12px;margin:0 0 12px;font-size:14px}.geo-en a{font-weight:600}
.geo-en button{margin-left:auto;background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:0 4px}
.eyebrow .badge{letter-spacing:0;text-transform:none;margin-left:6px;font-family:var(--font-body)}
.clist{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:0 24px}
.clist li{padding:10px 0;border-bottom:1px solid var(--border);min-width:0}.clist a{font-weight:600;text-decoration:none}
.clist a:hover{text-decoration:underline}.cgrp h3{font:650 15px/1.4 var(--font-body);color:var(--fg);margin:24px 0 4px}
.cgrp h3 .sub{font-family:var(--font-mono);font-weight:400}.glabels a{font-family:var(--font-body)}
table.spec td,table.spec th{overflow-wrap:anywhere}table.spec tbody th{width:44%}table.spec .badge{margin-left:4px}
.opts{list-style:none;margin:0;padding:0}.opts li{padding:1px 0}
.fx{margin:0;padding:0 0 0 22px;font-size:14.5px}.fx li{white-space:pre-wrap;padding:5px 0;border-bottom:1px solid var(--border)}
.fx li:last-child,.bul li:last-child,.refs li:last-child{border-bottom:0}
.bul,.refs,.steps{margin:0;padding-left:20px}.bul li,.refs li,.steps li{padding:5px 0}.refs{font-size:14px;color:var(--fg-muted)}
.steps li::marker{font-family:var(--font-mono);color:var(--fg-subtle)}
.site-f{background:var(--bg-elevated);border-top:1px solid var(--border)}
.site-f-in{max-width:var(--wmax);margin:0 auto;padding:40px var(--gut) 28px;display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:32px}
.f-about{color:var(--fg-muted);font-size:13.5px;max-width:40ch;margin:12px 0 0}
.f-h{margin:0 0 10px;font:600 12px/1.4 var(--font-body);letter-spacing:.04em;text-transform:uppercase;color:var(--fg-subtle)}
.site-f-in a:not(.brand){display:block;padding:3px 0;font-size:13.5px;color:var(--fg-muted);text-decoration:none}
.site-f-in a:not(.brand):hover{color:var(--fg)}
.site-f-bot{max-width:var(--wmax);margin:0 auto;padding:16px var(--gut) 32px;display:flex;flex-wrap:wrap;justify-content:space-between;
gap:8px 24px;font:12.5px/1.6 var(--font-body);color:var(--fg-subtle)}.site-f-bot a{color:inherit}
.site-f-line{max-width:var(--wmax);margin:0 auto;padding:0 var(--gut)}.site-f-line::before{content:"";display:block;border-top:1px solid var(--border)}
@media (max-width:1360px){.site-h-in{gap:16px}.site-nav a{padding:8px 9px;font-size:15px}}
@media (max-width:900px){.cols{grid-template-columns:minmax(0,1fr);gap:0}
.toc{top:0;z-index:5;background:var(--bg-sunken);margin:0 calc(-1*var(--gut)) 12px;padding:8px var(--gut);border-bottom:1px solid var(--border)}
.toc{font-size:14px}.toc .eyebrow{display:none}.toc ol{display:flex;gap:6px;overflow-x:auto;border:0;scrollbar-width:none}
.toc a{white-space:nowrap;border:1px solid var(--border);border-radius:999px;padding:5px 12px;margin:0;background:var(--bg-elevated)}
.toc .n{display:none}h2{scroll-margin-top:64px}}
@media (max-width:760px){:root{--gut:16px}.site-h-in{flex-wrap:wrap;gap:10px}.langsw{margin-left:auto}
.brand{font-size:18px}.brand .mark{width:28px;height:28px;font-size:12px}.site-nav a{font-size:14.5px}
.sbox{order:3;flex-basis:100%;max-width:none}.site-nav{order:4;flex-basis:100%;margin:0 -8px;overflow-x:auto;scrollbar-width:none}
.card{padding:20px 16px}.hero{padding:22px 16px}h1{font-size:30px}.hero-top{flex-direction:column;gap:16px}
.hz{flex-direction:row;align-items:center;flex-wrap:wrap}.picto{display:grid;grid-template-columns:1fr 1fr}
.picto li{padding-right:8px;font-size:13px}.pics img{width:44px;height:44px}
.stats li:last-child:nth-child(odd){grid-column:1/-1}.stat-v{font-size:22px}
.btn,.cta{width:100%;justify-content:center}
.site-f-in{grid-template-columns:1fr 1fr;gap:24px}.f-brand{grid-column:1/-1}.lawgrid{columns:1}
.clist{grid-template-columns:minmax(0,1fr)}table.spec th,table.spec td{padding:8px 5px}}
"""

CSS = FALLBACK + LAYOUT + "".join(line.strip() for line in _CSS.strip().splitlines())

FILE = f"site.{hashlib.sha256(CSS.encode('utf-8')).hexdigest()[:10]}.css"
HREF = f"/{config.SITE_CSS_DIR}/{FILE}"

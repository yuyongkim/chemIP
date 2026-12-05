"""Substance-page rules of the shared static stylesheet (styles.CSS appends SUBSTANCE_CSS; one file is still written).

2026-12-06 design standard (design/CHEMIP_DESIGN_BENCHMARK_v1.md 4.1-4.7, 4.10, 4.13; task table 5.4 / 5.8): every rule is
scoped to the reading surface <div class="sp"> of render.py, so hub, list, glossary, calculator and tool pages are untouched.
Values are the app's tokens (frontend/public/chemip/tokens.css: --t-*, --s-*, --r-1..3, --link). The first :root block repeats
only the new token names as plain values, like styles.FALLBACK, for a page whose tokens.css failed to load (tokens.css is
linked after this stylesheet and wins whenever it loads).
"""
from __future__ import annotations

_FALLBACK = (
    ":root{--t-xs:12px;--t-sm:13px;--t-md:15px;--t-base:16px;--t-lg:19px;--t-xl:24px;--t-2xl:32px;"
    "--s-1:4px;--s-2:8px;--s-3:12px;--s-4:16px;--s-5:24px;--s-6:32px;--s-7:48px;--r-1:2px;--link:#1e3f85}"
)

_CSS = """
.sp{background:var(--bg-elevated);border:1px solid var(--border);border-radius:var(--r-3);padding:var(--s-6);min-width:0}
.sp a:focus-visible,.sp summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.sp-top{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--s-5)}
.sp-id{min-width:0}
.sp h1{font-size:var(--t-2xl);line-height:1.2;letter-spacing:-.02em;font-weight:700;margin:0}
.sp h1 .en{font-size:var(--t-lg);line-height:1.4;letter-spacing:0;font-weight:500;margin-top:var(--s-1)}
.sp .meta{font-size:var(--t-sm);margin:var(--s-2) 0 0}
.sp .meta .mono{font-size:var(--t-md);font-weight:600;color:var(--fg);background:var(--bg-sunken);border:1px solid var(--border);
border-radius:var(--r-1);padding:0 var(--s-2);margin-left:var(--s-1)}
.sp-side{display:flex;align-items:flex-start;gap:var(--s-4);flex:none}
.sp-hz{display:grid;justify-items:end;gap:var(--s-2)}
.sp .sig{border-radius:var(--r-1);padding:1px var(--s-2);font-size:var(--t-xs);font-weight:600;gap:0;border-color:var(--border);background:none}
.sp .sig::before{content:none}
.sp .sig.danger{background:var(--hazard-soft);color:var(--hazard-ink);border-color:transparent}
.sp .sig.warn{background:var(--warn-soft);color:var(--warn-ink);border-color:transparent}
.sp .pics{gap:var(--s-1);flex-wrap:wrap;justify-content:flex-end;max-width:180px}.sp .pics img{width:40px;height:40px}
.sp-struct{display:block;width:120px;height:auto;background:#fff;border:1px solid var(--border);border-radius:var(--r-3);padding:var(--s-1)}
.sp .lead{font-size:var(--t-base);line-height:1.7;margin:var(--s-5) 0 0;max-width:68ch}
.sp-src{margin:var(--s-4) 0 0;font-size:var(--t-xs);line-height:1.6;color:var(--fg-muted);overflow-wrap:anywhere}
.sp-src a{color:var(--fg-muted);text-decoration:underline}.sp-src a:hover{color:var(--fg)}
.sp-tally{list-style:none;margin:var(--s-5) 0 0;padding:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:var(--s-1) 0}
.sp-tally li{display:inline-flex;align-items:baseline}
.sp-tally li+li::before{content:"·";margin:0 var(--s-3);color:var(--fg-muted)}
.sp-tally a,.sp-tally .t{display:inline-flex;align-items:baseline;gap:var(--s-2);color:var(--fg);text-decoration:none}
.sp-tally .l{font-size:var(--t-sm);color:var(--fg-muted)}
.sp-tally b{font-size:var(--t-lg);font-weight:600;font-variant-numeric:tabular-nums}
.sp-tally a:hover .l{color:var(--link);text-decoration:underline}
.sp-tally .zero b{font-weight:500;color:var(--fg-muted)}
.sp .ctas{margin:var(--s-5) 0 0;gap:var(--s-2) var(--s-3)}
.sp .btn{align-items:center;min-height:40px;padding:0 var(--s-4);border-radius:var(--r-2);font-size:var(--t-md)}
.sp .btn:hover{border-color:var(--fg-muted)}.sp .btn.primary:hover{filter:none;background:var(--accent-ink);border-color:var(--accent-ink)}
.sp .cta-note{font-size:var(--t-sm);color:var(--fg-muted)}
.sp .cols{margin-top:var(--s-7);gap:var(--s-6)}
.sp .toc{font-size:var(--t-md);top:var(--s-5)}
.toc .toc-h{margin:0 0 var(--s-3);font-size:var(--t-sm);font-weight:600;color:var(--fg-muted)}
.sp .toc .n{font-family:var(--font-mono);font-size:var(--t-xs);color:var(--fg-muted)}
.toc-m{display:none}
.sp .sec{margin-top:var(--s-7);padding-top:var(--s-5);border-top:1px solid var(--border-strong);min-width:0}
.sp .content>.sec:first-child{margin-top:0}
.sp h2{font-size:var(--t-xl);line-height:1.3;letter-spacing:-.02em;margin:0 0 var(--s-4);font-weight:700}
.sp h2 .sub{font-size:var(--t-sm);color:var(--fg-muted);margin-left:var(--s-2)}
.sp h3{font-size:var(--t-lg);line-height:1.4;font-weight:600;margin:var(--s-5) 0 var(--s-2)}
.sp .rows>li{font-size:var(--t-md);padding:var(--s-2) 0}
.sp .r-sub{font-size:var(--t-sm)}.sp .r-meta{font-size:var(--t-sm)}
.sp .note{font-size:var(--t-sm);color:var(--fg-muted)}
.sp .badge,.sp .tag{border-radius:var(--r-1);font-size:var(--t-xs)}
.sp .srclink{border-radius:var(--r-1);font-size:var(--t-xs)}
.sp .jc{font-size:var(--t-xs);border-radius:var(--r-1)}
.sp .grp>h3{border-bottom:1px solid var(--border-strong);font-size:var(--t-md)}
.sp .chips{display:flex;flex-wrap:wrap;gap:var(--s-1) 0}
.sp .chips li{border:0;border-radius:0;background:none;padding:0;font-size:var(--t-md)}
.sp .chips li+li::before{content:"·";margin:0 var(--s-2);color:var(--fg-muted)}
.sp .picto li{border-radius:var(--r-2);font-size:var(--t-sm)}.sp .picto .mono{font-size:var(--t-xs);color:var(--fg-muted)}
.sp .hlist li{font-size:var(--t-md)}.sp .hlist .mono{font-size:var(--t-sm)}
.sp .hs .mono{font-size:var(--t-md)}
.sp .struct-ids dt,.sp .struct-ids dd{font-size:var(--t-sm)}
.sp .incidents .inc-sum{font-size:var(--t-sm)}
.sp .relgrid{display:flex;flex-wrap:wrap;align-items:baseline;gap:var(--s-1) 0}
.sp .relgrid li{position:static;border:0;border-radius:0;background:none;padding:0;font-size:var(--t-md)}
.sp .relgrid li+li::before{content:"·";margin:0 var(--s-2);color:var(--fg-muted)}
.sp .relgrid a{font-weight:500;color:var(--link);text-decoration:underline}.sp .relgrid a::after{content:none}
.sp .relgrid .mono{display:inline;margin:0 0 0 var(--s-1);font-size:var(--t-xs);color:var(--fg-muted)}
.sp .sp-sources ul{margin:0;padding-left:var(--s-5);font-size:var(--t-sm)}
.sp .pagefoot{font-size:var(--t-xs)}
@media (max-width:900px){.toc-d{display:none}
.toc-m{display:block;margin:0;border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
.toc-m>summary{display:flex;align-items:center;gap:var(--s-2);min-height:44px;cursor:pointer;list-style:none;font-size:var(--t-md);font-weight:600}
.toc-m>summary::-webkit-details-marker{display:none}
.toc-m ol{list-style:none;margin:0;padding:0 0 var(--s-2)}
.toc-m a{display:flex;justify-content:space-between;align-items:center;gap:var(--s-2);min-height:44px;border-top:1px solid var(--border);
color:var(--fg);text-decoration:none;font-size:var(--t-md)}
.toc-m .n{font-family:var(--font-mono);font-size:var(--t-xs);color:var(--fg-muted)}
.sp .cols{margin-top:var(--s-5)}}
@media (max-width:760px){.sp{padding:var(--s-5) var(--s-4)}.sp h1{font-size:var(--t-2xl)}.sp-top{flex-direction:column;gap:var(--s-4)}
.sp-hz{justify-items:start}.sp .pics{justify-content:flex-start}.sp .btn{min-height:44px}.sp .cta-note{flex-basis:100%}}
"""

SUBSTANCE_CSS = _FALLBACK + "".join(line.strip() for line in _CSS.strip().splitlines())

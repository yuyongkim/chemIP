import type { NextConfig } from "next";

const defaultBackendOrigin = "http://127.0.0.1:7011";
const rawBackendOrigin = process.env.BACKEND_ORIGIN ?? defaultBackendOrigin;

function resolveBackendOrigin(raw: string): string {
  try {
    const parsed = new URL(raw);
    if (!["http:", "https:"].includes(parsed.protocol)) {
      return defaultBackendOrigin;
    }
    return parsed.origin;
  } catch {
    return defaultBackendOrigin;
  }
}

const backendOrigin = resolveBackendOrigin(rawBackendOrigin);

const LEGACY_PAGES = ['/home', '/chemical/:path*', '/patents', '/guide', '/drugs', '/ghs', '/trade', '/docs'];

// 화면 주소와 옛 주소(공개 사이트: cloudflare/worker/src/config.js SITE_PATHS 의 APP·APP_ALIASES·MOVED_PREFIXES 와 같은 값).
const APP = '/';
const APP_ALIASES = ['/chemip', '/chemip/index.html', '/chemip/dist/index.html'];
const MOVED_PREFIXES: Array<[string, string]> = [['/chemip/cas', '/cas'], ['/chemip/en', '/en'], ['/chemip/glossary', '/glossary']];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "nedrug.mfds.go.kr" },
      { protocol: "http", hostname: "nedrug.mfds.go.kr" },
    ],
  },
  // /api 되넘김(rewrites) 대기 시간. 기본 30 s 면 질문하기(/api/assistant/ask, 백엔드 최대 약 75 s)가 중간에 끊긴다.
  // 백엔드(assistant_policy.py) < 85 s < Worker ASSISTANT.ORIGIN_TIMEOUT_MS 90 s < Cloudflare 100 s.
  experimental: { proxyTimeout: 85000 },
  // 고정 사본(vendor)과 화면 묶음(dist/app.js?v=해시)은 브라우저·Cloudflare 가 오래 들고 있게 한다.
  // 묶음은 내용이 바뀌면 ?v= 가 바뀌므로 오래 둬도 옛 화면이 남지 않는다.
  // 예전 Next 화면들(/home, /chemical …)은 지금 화면(/)과 내용이 겹친다. 그대로 열리되 검색엔진 색인에서는 뺀다.
  async headers() {
    return [
      ...LEGACY_PAGES.map(source => ({ source, headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }] })),
      { source: '/chemip/vendor/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
      { source: '/chemip/dist/app.js', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
  // 2026-11-29: 화면 주소가 /chemip → / 로 바뀌었다(공개 사이트와 같은 규칙: cloudflare/worker/src/config.js SITE_PATHS).
  // 옛 화면 주소·원본(개발용) 주소는 / 로, 물질 요약 /chemip/cas/<CAS> 는 /cas/<CAS> 로 301. 질의(?view= …)는 그대로 넘어간다.
  // 정적 파일(/chemip/dist/app.js, vendor/, data/, assets/ …)은 주소가 그대로다.
  async redirects() {
    return [
      ...APP_ALIASES.map(source => ({ source, destination: APP, statusCode: 301 as const })),
      ...MOVED_PREFIXES.map(([from, to]) => ({ source: `${from}/:path*`, destination: `${to}/:path*`, statusCode: 301 as const })),
    ];
  },
  async rewrites() {
    return {
      // 화면(/): 미리 번역한 dist/index.html(scripts/build_chemip.cjs). 그 화면은 <base href="/chemip/"> 라 화면 안 링크
      // ?view=… 는 /chemip/?view=… 로 가고 위 301 로 /?view=… 에 닿는다(PC 에서만 한 번 더 도는 길; 배포 화면은 base 가 /).
      beforeFiles: [{ source: APP, destination: '/chemip/dist/index.html' }],
      afterFiles: [
        {
          source: '/api/:path*',
          destination: `${backendOrigin}/api/:path*`,
        },
        // 물질별 특허 매핑 파일 — Cloudflare 에서는 Worker(R2)가, 이 PC 에서는 백엔드가 같은 주소로 내준다
        // (backend/api/routes/patent_mapping.py, 로컬 E:\dev-cache\chemip-patents\out\v1 읽기 전용).
        {
          source: '/data/v1/pat/:cas/:file',
          destination: `${backendOrigin}/data/v1/pat/:cas/:file`,
        },
        // 규제 목록·변경 알림 정적 파일(v1/reg/) — 배포에서는 Worker(R2), 이 PC 에서는 백엔드가 같은 주소로 내준다
        // (backend/api/routes/static_areas.py, 로컬 E:/dev-cache/chemip-static/out/v1 읽기 전용).
        {
          source: '/data/v1/reg/:path*',
          destination: `${backendOrigin}/data/v1/reg/:path*`,
        },
        // 노출기준 비교 정적 파일(v1/oel/<CAS>.json) — 배포에서는 Worker(R2), 이 PC 에서는 백엔드 static_areas.py 가 같은 주소로 내준다.
        {
          source: '/data/v1/oel/:file',
          destination: `${backendOrigin}/data/v1/oel/:file`,
        },
        // 비상대응 기준 정적 파일(v1/el/<CAS>.json, v1/el/index.json) — 배포는 Worker(R2), 이 PC 는 백엔드 static_areas.py.
        {
          source: '/data/v1/el/:file',
          destination: `${backendOrigin}/data/v1/el/:file`,
        },
        // 화학사고 소식 정적 파일(v1/feed/latest.json, v1/feed/by-cas/<CAS>.json) — 배포는 Worker(R2), 이 PC 는 백엔드 static_areas.py.
        {
          source: '/data/v1/feed/:path*',
          destination: `${backendOrigin}/data/v1/feed/:path*`,
        },
        // 물성·식별자(f)·관련 물질(rel)·PRTR 지도(prtr)·기술지침 본문 색인(gs)·공용 파일(g)·온도별 물성(tp)·국내 법령 말뭉치(law) — 배포는 Worker(R2), 이 PC 는 백엔드 static_areas.py.
        {
          source: '/data/v1/:area(f|rel|prtr|gs|g|tp|law)/:file',
          destination: `${backendOrigin}/data/v1/:area/:file`,
        },
      ],
    };
  },
};

export default nextConfig;

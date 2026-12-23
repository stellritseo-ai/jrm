export const ALLOWED_COUNTRIES = new Set(["US", "NP", "CA"]);

export interface GeoAccessResult {
  allowed: boolean;
  country: string | null;
}

/**
 * Extracts the visitor's ISO 3166-1 alpha-2 country code from trusted edge headers.
 * Prioritizes `x-vercel-ip-country` (set by Vercel Edge and non-spoofable on Vercel)
 * and falls back to `cf-ipcountry` / `x-country-code` / `geoip-country-code` when deployed behind Cloudflare or proxy GeoIP.
 */
export function getRequestCountry(request: Request): string | null {
  const raw =
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    request.headers.get("x-country-code") ??
    request.headers.get("geoip-country-code");

  if (!raw) return null;

  const normalized = raw.trim().toUpperCase();
  return normalized.length > 0 ? normalized : null;
}

/**
 * Allows traffic only from the United States (US), Nepal (NP), and Canada (CA).
 * - When a geo header is present, strictly allows only US, NP, and CA.
 * - On Vercel production, fail-closes external requests that lack a country header.
 * - In local development (no VERCEL env and no geo header), allows requests for testing.
 */
export function checkGeoAccess(request: Request): GeoAccessResult {
  const country = getRequestCountry(request);

  if (!country) {
    const isVercelProd = process.env.VERCEL === "1" || process.env.VERCEL_ENV === "production";
    const hasForwardedIp = Boolean(request.headers.get("x-forwarded-for"));
    if (isVercelProd && hasForwardedIp) {
      return { allowed: false, country: "UNKNOWN" };
    }
    return { allowed: true, country: null };
  }

  return {
    allowed: ALLOWED_COUNTRIES.has(country),
    country,
  };
}

function escapeHtml(value: string): string {
  return value.replace(/[^A-Z0-9_-]/gi, "");
}

export function renderGeoBlockedPage(country: string | null): string {
  const regionBadge = country
    ? `<div class="region-code">Detected Region: <strong>${escapeHtml(country)}</strong></div>`
    : "";

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Access Restricted | JRM Construction Landscaping Design</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, nofollow" />
    <style>
      * { box-sizing: border-box; }
      body {
        font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        background: #f4f3ef;
        color: #1c1917;
        display: grid;
        place-items: center;
        min-height: 100vh;
        margin: 0;
        padding: 1.5rem;
      }
      .card {
        max-width: 30rem;
        width: 100%;
        background: #fcfbf8;
        border: 1px solid #eae8e1;
        border-radius: 16px;
        padding: 2.5rem 2rem;
        text-align: center;
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.05);
      }
      .badge {
        display: inline-block;
        padding: 0.35rem 0.9rem;
        border-radius: 9999px;
        background: rgba(87, 122, 76, 0.12);
        border: 1px solid rgba(87, 122, 76, 0.25);
        color: #3d5636;
        font-size: 0.7rem;
        font-weight: 800;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        margin-bottom: 1.25rem;
      }
      h1 {
        font-family: Georgia, serif;
        font-size: 1.75rem;
        line-height: 1.25;
        margin: 0 0 0.75rem;
        color: #171717;
      }
      p {
        color: #525252;
        font-size: 0.95rem;
        line-height: 1.6;
        margin: 0 0 1.25rem;
      }
      .region-code {
        display: inline-block;
        font-size: 0.8rem;
        color: #57534e;
        background: #f4f3ef;
        border: 1px solid #e7e5e4;
        border-radius: 8px;
        padding: 0.4rem 0.85rem;
        margin-bottom: 1.25rem;
      }
      .hint {
        font-size: 0.82rem;
        color: #737373;
        border-top: 1px solid #eae8e1;
        padding-top: 1.25rem;
        margin-top: 0.5rem;
        margin-bottom: 0;
      }
      a {
        color: #3d5636;
        font-weight: 600;
        text-decoration: none;
      }
      a:hover { text-decoration: underline; }
    </style>
  </head>
  <body>
    <main class="card">
      <span class="badge">Access Restricted</span>
      <h1>Service Not Available in Your Region</h1>
      <p>
        JRM Construction Landscaping Design operates in San Antonio, Texas, and website access is restricted to authorized regions only.
      </p>
      ${regionBadge}
      <p class="hint">
        If you are located in the United States and using a VPN or proxy, please disable it and refresh. For immediate assistance, call <a href="tel:2109520613">(210) 952-0613</a>.
      </p>
    </main>
  </body>
</html>`;
}

export function createGeoBlockedResponse(
  request: Request,
  country: string | null,
): Response {
  const url = new URL(request.url);
  const accept = request.headers.get("accept") ?? "";
  const isApiOrJson =
    request.method !== "GET" && request.method !== "HEAD" ||
    url.pathname.startsWith("/_serverFn") ||
    url.pathname.startsWith("/api/") ||
    (accept.includes("application/json") && !accept.includes("text/html"));

  const baseHeaders: Record<string, string> = {
    "cache-control": "private, no-store, no-cache, must-revalidate",
    "x-robots-tag": "noindex, nofollow",
    vary: "x-vercel-ip-country, cf-ipcountry, x-country-code",
  };

  if (isApiOrJson) {
    return new Response(
      JSON.stringify({
        error: "Access restricted to authorized regions only.",
        code: "GEO_BLOCKED",
      }),
      {
        status: 403,
        headers: {
          ...baseHeaders,
          "content-type": "application/json; charset=utf-8",
        },
      },
    );
  }

  return new Response(renderGeoBlockedPage(country), {
    status: 403,
    headers: {
      ...baseHeaders,
      "content-type": "text/html; charset=utf-8",
    },
  });
}

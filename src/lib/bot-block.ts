export interface BotAccessResult {
  allowed: boolean;
  reason?: string;
}

// Search engines, AI search, social link previews, and site-auditing bots we explicitly allow.
const ALLOWED_BOT_PATTERNS: RegExp[] = [
  /googlebot/i,
  /google-inspectiontool/i,
  /googleother/i,
  /google-extended/i,
  /adsbot-google/i,
  /mediapartners-google/i,
  /storebot-google/i,
  /chrome-lighthouse/i,
  /pagespeed/i,
  /bingbot/i,
  /bingpreview/i,
  /msnbot/i,
  /oai-searchbot/i,
  /chatgpt-user/i,
  /gptbot/i,
  /perplexitybot/i,
  /perplexity-user/i,
  /claudebot/i,
  /claude-web/i,
  /anthropic-ai/i,
  /applebot/i,
  /duckduckbot/i,
  /facebookexternalhit/i,
  /twitterbot/i,
  /linkedinbot/i,
  /whatsapp/i,
  /slackbot/i,
  /discordbot/i,
  /telegrambot/i,
  /uptimerobot/i,
  /better stack/i,
  /pingdom/i,
  /statuscake/i,
];

// Aggressive scrapers, unwanted crawlers, vulnerability scanners, and automated HTTP abuse tools.
const BLOCKED_BOT_PATTERNS: Array<{ pattern: RegExp; reason: string }> = [
  { pattern: /ahrefsbot|semrushbot|mj12bot|dotbot|blexbot|megaindex|serpstatbot|rogerbot/i, reason: "Unwanted SEO scraper bot" },
  { pattern: /bytespider|petalbot|dataforseobot|barkrowler|seznambot|seekport|zoominfobot|imagesiftbot|velenpublicwebcrawler|webzio|timpibot|omgili|diffbot|ccbot|img2dataset/i, reason: "Unwanted crawler bot" },
  { pattern: /baiduspider|sogou|yandexbot|yandeximages|turnitinbot/i, reason: "Unwanted regional crawler" },
  { pattern: /sqlmap|nikto|nuclei|wpscan|dirbuster|gobuster|masscan|zgrab|nmap|acunetix|nessus|openvas|censys|shodan/i, reason: "Security scanner blocked" },
  { pattern: /scrapy|httrack|nutch|python-requests|python-urllib|aiohttp|httpx|libwww-perl|guzzlehttp|apache-httpclient|go-http-client/i, reason: "Automated scraper client blocked" },
  { pattern: /headlesschrome/i, reason: "Headless automation blocked" },
];

// Common exploit / scanner probe paths that should never reach TanStack SSR.
const BLOCKED_PROBE_PATHS: RegExp[] = [
  /^\/\.env(?:\.|$)/i,
  /^\/\.git(?:\/|$)/i,
  /^\/\.aws(?:\/|$)/i,
  /^\/\.ssh(?:\/|$)/i,
  /^\/\.ds_store$/i,
  /^\/wp-login\.php$/i,
  /^\/xmlrpc\.php$/i,
  /^\/wp-config/i,
  /^\/phpinfo/i,
  /^\/phpmyadmin/i,
  /^\/pma(?:\/|$)/i,
  /^\/admin\.php$/i,
  /^\/config\.php$/i,
  /^\/shell\.php$/i,
  /^\/eval-stdin\.php$/i,
  /^\/vendor\/phpunit/i,
  /^\/cgi-bin(?:\/|$)/i,
  /^\/actuator(?:\/|$)/i,
  /^\/solr(?:\/|$)/i,
  /^\/boaform(?:\/|$)/i,
];

/**
 * Checks whether an incoming request comes from an unwanted bot or scanner probe.
 */
export function checkBotAccess(request: Request, decodedPath?: string): BotAccessResult {
  const url = new URL(request.url);
  const pathname = decodedPath ?? url.pathname;

  for (const probePattern of BLOCKED_PROBE_PATHS) {
    if (probePattern.test(pathname)) {
      return { allowed: false, reason: "Blocked scanner probe path" };
    }
  }

  const ua = (request.headers.get("user-agent") ?? "").trim();

  // Allow localhost health/verification requests even without a browser User-Agent.
  const isLocalhost = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (!ua || ua.length < 6) {
    if (isLocalhost) return { allowed: true };
    return { allowed: false, reason: "Missing or invalid User-Agent" };
  }

  if (ALLOWED_BOT_PATTERNS.some((pattern) => pattern.test(ua))) {
    return { allowed: true };
  }

  for (const { pattern, reason } of BLOCKED_BOT_PATTERNS) {
    if (pattern.test(ua)) {
      return { allowed: false, reason };
    }
  }

  return { allowed: true };
}

export function createBotBlockedResponse(request: Request): Response {
  const url = new URL(request.url);
  const accept = request.headers.get("accept") ?? "";
  const isJson =
    (request.method !== "GET" && request.method !== "HEAD") ||
    url.pathname.startsWith("/_serverFn") ||
    url.pathname.startsWith("/api/") ||
    (accept.includes("application/json") && !accept.includes("text/html"));

  const headers: Record<string, string> = {
    "cache-control": "private, no-store, no-cache, must-revalidate",
    "x-robots-tag": "noindex, nofollow",
    vary: "user-agent",
  };

  if (isJson) {
    return new Response(
      JSON.stringify({
        error: "Automated bot traffic is not permitted.",
        code: "BOT_BLOCKED",
      }),
      {
        status: 403,
        headers: {
          ...headers,
          "content-type": "application/json; charset=utf-8",
        },
      },
    );
  }

  return new Response("Forbidden", {
    status: 403,
    headers: {
      ...headers,
      "content-type": "text/plain; charset=utf-8",
    },
  });
}

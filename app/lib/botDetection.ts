// Lista de patrones conocidos de bots, crawlers, scrapers y monitores.
// Si querés agregar uno nuevo, sumalo acá.
const BOT_UA_PATTERNS: RegExp[] = [
  // Buscadores
  /googlebot/i,
  /bingbot/i,
  /slurp/i,            // Yahoo
  /duckduckbot/i,
  /baiduspider/i,
  /yandex/i,
  /sogou/i,
  /exabot/i,

  // SEO / marketing crawlers
  /ahrefsbot/i,
  /semrushbot/i,
  /mj12bot/i,
  /dotbot/i,
  /rogerbot/i,
  /screaming frog/i,
  /sitebulb/i,
  /serpstatbot/i,

  // Redes sociales / previews
  /facebookexternalhit/i,
  /facebot/i,
  /twitterbot/i,
  /linkedinbot/i,
  /whatsapp/i,
  /slackbot/i,
  /telegrambot/i,
  /discordbot/i,
  /pinterestbot/i,

  // Bots de IA / scrapers
  /gptbot/i,
  /chatgpt/i,
  /claudebot/i,
  /anthropic/i,
  /perplexitybot/i,
  /ccbot/i,            // Common Crawl
  /meta-externalagent/i,
  /bytespider/i,       // TikTok
  /amazonbot/i,
  /applebot/i,
  /youbot/i,
  /oai-searchbot/i,

  // Uptime monitors / health checks
  /uptimerobot/i,
  /pingdom/i,
  /statuscake/i,
  /vercel/i,           // Vercel edge health checks
  /newrelic/i,
  /datadog/i,
  /better.?uptime/i,
  /site24x7/i,

  // Scanners de seguridad
  /zgrab/i,
  /masscan/i,
  /nmap/i,
  /nikto/i,
  /sqlmap/i,
  /acunetix/i,
  /nessus/i,
  /burp/i,
  /zap/i,

  // Librerías HTTP comunes en scrapers
  /python-requests/i,
  /python-urllib/i,
  /aiohttp/i,
  /httpclient/i,
  /okhttp/i,
  /go-http-client/i,
  /java\//i,
  /libwww/i,
  /wget/i,
  /curl/i,
  /node-fetch/i,
  /axios/i,
  /postman/i,
  /insomnia/i,

  // Headless / automation
  /headlesschrome/i,
  /phantomjs/i,
  /puppeteer/i,
  /playwright/i,
  /selenium/i,
  /webdriver/i,

  // Catch-all genéricos
  /bot[\s\/\-]/i,
  /crawler/i,
  /spider/i,
  /scraper/i,
  /scrape/i,
  /scanner/i,
  /checker/i,
  /monitoring/i,
  /fetch/i,
];

export const isBotUserAgent = (userAgent: string | null | undefined): boolean => {
  if (!userAgent || userAgent.trim() === "" || userAgent === "unknown") {
    // Sin UA = muy probable bot/script
    return true;
  }

  return BOT_UA_PATTERNS.some((pattern) => pattern.test(userAgent));
};

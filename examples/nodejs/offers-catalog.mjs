// Get every seller's offer by catalog ID with the ScrapeBadger Google Shopping Scraper API.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/offers-catalog.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/google/google-shopping/offers

const params = new URLSearchParams({
  catalog_id: '17755277695162489284',
  gl: 'us',
});

const response = await fetch(`https://scrapebadger.com/v1/google/shopping/offers?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(180000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));

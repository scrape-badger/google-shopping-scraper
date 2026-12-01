// Search products with the ScrapeBadger Google Shopping Scraper API.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/search.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/google/google-shopping/search-products

const params = new URLSearchParams({
  q: 'noise cancelling headphones',
  gl: 'us',
});

const response = await fetch(`https://scrapebadger.com/v1/google/shopping/search?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));

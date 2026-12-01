// Search products in another country with the ScrapeBadger Google Shopping Scraper API.
//
// The same kind of search on Google Shopping UK. Set `gl` to get that country's stores,
// with prices in its currency.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/search-uk.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/google/google-shopping/search-products

const params = new URLSearchParams({
  q: 'bean to cup coffee machine',
  gl: 'gb',
});

const response = await fetch(`https://scrapebadger.com/v1/google/shopping/search?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));

// Get product details with offers with the ScrapeBadger Google Shopping Scraper API.
//
// Takes the `gpcid` of a Shopping search result as `product_id`, and the search query
// that found it as `q`.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/product-detail.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/google/google-products/immersive-product-detail

const params = new URLSearchParams({
  product_id: '13110626285338664899',
  q: 'noise cancelling headphones',
  gl: 'us',
  include_offers: 'true',
});

const response = await fetch(`https://scrapebadger.com/v1/google/products/detail?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));

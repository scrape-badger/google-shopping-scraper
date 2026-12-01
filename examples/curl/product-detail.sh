#!/usr/bin/env bash
# Get product details with offers with the ScrapeBadger Google Shopping Scraper API.
# Takes the `gpcid` of a Shopping search result as `product_id`, and the search query
# that found it as `q`.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/product-detail.sh
# Docs: https://docs.scrapebadger.com/api-reference/google/google-products/immersive-product-detail

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/google/products/detail" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'product_id=13110626285338664899' \
  --data-urlencode 'q=noise cancelling headphones' \
  --data-urlencode 'gl=us' \
  --data-urlencode 'include_offers=true'

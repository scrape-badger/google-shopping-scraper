#!/usr/bin/env bash
# Search products with the ScrapeBadger Google Shopping Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/search.sh
# Docs: https://docs.scrapebadger.com/api-reference/google/google-shopping/search-products

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/google/shopping/search" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'q=noise cancelling headphones' \
  --data-urlencode 'gl=us'

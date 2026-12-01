#!/usr/bin/env bash
# Search products in another country with the ScrapeBadger Google Shopping Scraper API.
# The same kind of search on Google Shopping UK. Set `gl` to get that country's stores,
# with prices in its currency.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/search-uk.sh
# Docs: https://docs.scrapebadger.com/api-reference/google/google-shopping/search-products

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/google/shopping/search" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'q=bean to cup coffee machine' \
  --data-urlencode 'gl=gb'

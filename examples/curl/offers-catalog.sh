#!/usr/bin/env bash
# Get every seller's offer by catalog ID with the ScrapeBadger Google Shopping Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/offers-catalog.sh
# Docs: https://docs.scrapebadger.com/api-reference/google/google-shopping/offers

curl -sS --max-time 180 -G "https://scrapebadger.com/v1/google/shopping/offers" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'catalog_id=17755277695162489284' \
  --data-urlencode 'gl=us'

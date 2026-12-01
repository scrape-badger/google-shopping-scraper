"""Search products in another country with the ScrapeBadger Google Shopping Scraper API.

The same kind of search on Google Shopping UK. Set `gl` to get that country's stores,
with prices in its currency.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/search-uk.py
Docs: https://docs.scrapebadger.com/api-reference/google/google-shopping/search-products
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/google/shopping/search",
    headers={"X-API-Key": API_KEY},
    params={
        "q": "bean to cup coffee machine",
        "gl": "gb",
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))

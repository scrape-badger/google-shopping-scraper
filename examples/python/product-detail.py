"""Get product details with offers with the ScrapeBadger Google Shopping Scraper API.

Takes the `gpcid` of a Shopping search result as `product_id`, and the search query that
found it as `q`.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/product-detail.py
Docs: https://docs.scrapebadger.com/api-reference/google/google-products/immersive-product-detail
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/google/products/detail",
    headers={"X-API-Key": API_KEY},
    params={
        "product_id": "13110626285338664899",
        "q": "noise cancelling headphones",
        "gl": "us",
        "include_offers": True,
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))

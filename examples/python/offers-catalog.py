"""Get every seller's offer by catalog ID with the ScrapeBadger Google Shopping Scraper API.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/offers-catalog.py
Docs: https://docs.scrapebadger.com/api-reference/google/google-shopping/offers
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/google/shopping/offers",
    headers={"X-API-Key": API_KEY},
    params={
        "catalog_id": "17755277695162489284",
        "gl": "us",
    },
    timeout=180,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))

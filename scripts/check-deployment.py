#!/usr/bin/env python3
"""Check all published sitemap pages, with bounded retries."""
import time
import urllib.request
import xml.etree.ElementTree as ET
from urllib.parse import urlsplit

ORIGIN = "https://docs.openauthcert.org"
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}

def fetch(url, html=False):
    for attempt in range(5):
        try:
            with urllib.request.urlopen(url, timeout=30) as response:
                if response.status != 200 or urlsplit(response.url).netloc != urlsplit(ORIGIN).netloc:
                    raise ValueError("Unexpected response or redirect")
                if html and response.headers.get_content_type() != "text/html":
                    raise ValueError("Expected HTML")
                data = response.read()
                if not data:
                    raise ValueError("Empty response")
                return data
        except Exception as exc:
            if attempt == 4:
                raise RuntimeError(f"Failed: {url}") from exc
            time.sleep(5)

root = ET.fromstring(fetch(ORIGIN + "/sitemap.xml"))
urls = {node.text for node in root.findall("s:url/s:loc", NS) if node.text}
if not urls:
    raise SystemExit("Empty or unsupported sitemap")
for url in sorted(urls):
    parsed = urlsplit(url)
    if parsed.scheme != "https" or parsed.netloc != urlsplit(ORIGIN).netloc:
        raise SystemExit(f"Unexpected sitemap URL: {url}")
    fetch(url, html=True)
    print(f"OK {url}")
print(f"Checked {len(urls)} pages")

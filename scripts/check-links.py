from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote, urljoin
import sys

root = Path("docs/.vitepress/dist").resolve()
class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.links = []
        self.feed(path.read_text(encoding="utf-8"))
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])

pages = {p: Page(p) for p in root.rglob("*.html")}
errors = []
for p, page in pages.items():
    base = "/" + p.relative_to(root).as_posix()
    for href in page.links:
        u = urlsplit(urljoin("https://docs.openauthcert.org" + base, href))
        if u.scheme != "https" or u.netloc != "docs.openauthcert.org":
            continue
        target = root / unquote(u.path).lstrip("/")
        candidates = [target, target / "index.html", target.with_suffix(".html")] if target != root else [root / "index.html"]
        found = next((x for x in candidates if x.is_file()), None)
        if found is None:
            errors.append(f"{base}: missing {href}")
        elif u.fragment and found in pages and unquote(u.fragment) not in pages[found].ids:
            errors.append(f"{base}: missing anchor {href}")
print(f"Checked {len(pages)} HTML pages; {len(errors)} errors")
for error in errors:
    print(error)
sys.exit(bool(errors) or not pages)

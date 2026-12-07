from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit, unquote

root = Path("docs/.vitepress/dist")
class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids, self.links = set(), []
        self.feed(path.read_text(encoding="utf-8"))
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"): self.ids.add(a["id"])
        if tag == "a" and a.get("href"): self.links.append(a["href"])

pages = {p.relative_to(root).as_posix(): Page(p) for p in root.rglob("*.html")}
assert pages, "No generated pages"
errors = []
for name, page in pages.items():
    for href in page.links:
        u = urlsplit(urljoin("https://docs.openauthcert.org/" + name, href))
        if u.scheme != "https" or u.netloc != "docs.openauthcert.org": continue
        path = unquote(u.path).lstrip("/")
        candidates = [path, path.rstrip("/") + "/index.html", path.rstrip("/") + ".html"] if path else ["index.html"]
        target = next((p for p in candidates if p in pages), None)
        if target is None:
            if not any((root / p).is_file() for p in candidates):
                errors.append(f"{name}: missing target {href}")
        elif u.fragment and unquote(u.fragment) not in pages[target].ids:
            errors.append(f"{name}: missing anchor {href}")
if errors:
    raise SystemExit("\n".join(sorted(set(errors))))
print(f"Validated internal links and anchors across {len(pages)} HTML pages")

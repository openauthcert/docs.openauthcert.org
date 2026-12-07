import urllib.request
import time
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

origin = "https://docs.openauthcert.org/"
routes = [str(p.relative_to("docs")).removesuffix(".md") for p in Path("docs").rglob("*.md") if ".vitepress" not in p.parts]
def check(route):
    path = route.removesuffix("/index") + "/" if route.endswith("/index") else "" if route == "index" else route + ".html"
    for attempt in range(5):
        try:
            with urllib.request.urlopen(origin + path, timeout=20) as response:
                if response.status == 200 and "text/html" in response.headers.get("Content-Type", "") and response.read(100):
                    return
        except Exception as exc:
            print(f"{path}: {exc}")
        time.sleep(10)
    raise RuntimeError(f"Deployment check failed: {path}")
with ThreadPoolExecutor(max_workers=4) as pool:
    list(pool.map(check, routes))
print(f"Checked {len(routes)} public pages")

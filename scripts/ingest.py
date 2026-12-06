import hashlib
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]

class CanonText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.heading = False
        self.started = False
        self.finished = False
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if tag == "h1":
            self.heading = True
            self.started = True
        if dict(attrs).get("class") in {"pagetop", "footer"}:
            self.finished = True

    def handle_data(self, text):
        if self.started and not self.finished and text.strip():
            self.parts.append(text)

def chunks(text):
    words = re.sub(r"\s+", " ", text).strip().split()
    if len(words) < 24:
        return
    for offset in range(0, len(words), 120):
        yield " ".join(words[offset:offset + 150])
        if offset + 150 >= len(words):
            break

manifest = json.loads((ROOT / "data/sources.json").read_text(encoding="utf-8"))
rows, inventory = [], []
for source in manifest:
    path = ROOT / "data/manuals" / source["file"]
    if path.suffix == ".pdf":
        pdf = PdfReader(path)
        pages = [(i, pdf.pages[i-1].extract_text()) for lo, hi in source["ranges"] for i in range(lo, hi+1)]
    else:
        parser = CanonText()
        parser.feed(path.read_text(encoding="utf-8"))
        pages = [(None, " ".join(parser.parts))]
    used = []
    for page, text in pages:
        if source["key"] == "brother" and page == 190:
            # The PDF maps the displayed arrow glyphs to a and b in extracted text.
            text = text.replace("Press OK and a at the same time", "Press OK and the Up arrow key at the same time")
            text = text.replace("Press b to reset the drum counter", "Press the Down arrow key to reset the drum counter")
        for part, chunk in enumerate(chunks(text)):
            locator = f'{source["url"]}#page={page}' if page else source["url"]
            rows.append(dict(id=f'{source["key"]}-{page}-{part}', model=source["model"],
                             title=source["title"], page=page, url=locator, content=chunk))
            if page not in used:
                used.append(page)
    inventory.append(dict(key=source["key"], model=source["model"], title=source["title"],
                          url=source["url"], sha256=hashlib.sha256(path.read_bytes()).hexdigest(), pages=used))
assert sum(sum(p is not None for p in item["pages"]) for item in inventory) >= 25
assert all(item["pages"] for item in inventory)
(ROOT / "data/corpus.local.json").write_text(json.dumps(rows, ensure_ascii=False), encoding="utf-8")
(ROOT / "docs/acervo-validado.json").write_text(json.dumps(inventory, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f'{len(rows)} trechos de {len(inventory)} fontes.')

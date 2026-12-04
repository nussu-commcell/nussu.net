#!/usr/bin/env python3
"""Parse the saved HTML of every "This Week with NUSSU" issue as data (nothing in it is executed).

Reads  docs/research/broadcasts/<code>.html  (151 files, two layouts: the 2024 to Jan 2025 table layout and the
2025 on card layout) and writes docs/research/broadcast-issues.json:

  { "<code>": { "banner": url|null, "items": [
      { "section": "Events", "title": "...", "org": "...", "text": ["paragraph\nwith line breaks", ...],
        "images": [url, ...], "ctas": [{"label": "Sign up now", "url": "..."}] } ] } }

Text keeps line breaks ("\n"), @handles and dates. Inline links in the text are written [label](url) and bold **x**.
Run:  python3 -I scripts/parse-broadcast-html.py
"""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "docs" / "research" / "broadcasts"
OUT = ROOT / "docs" / "research" / "broadcast-issues.json"


def clean(t: str) -> str:
    """HTML whitespace rules: any run of whitespace is one space. Drops zero width and non-breaking spaces."""
    t = t.replace("‌", "").replace("​", "").replace(" ", " ").replace(" ", " ").replace(" ", " ")
    return re.sub(r"\s+", " ", t)


class P(HTMLParser):
    def __init__(self, code: str):
        super().__init__(convert_charrefs=True)
        self.code = code
        self.items: list[dict] = []
        self.section: str | None = None
        self.cur: dict | None = None
        self.banner: str | None = None
        self.in_sec_p = False
        self.sec_buf = ""
        self.mode = None  # 'title_p' | 'desc' | 'cta'
        self.title_buf = ""
        self.org_buf = ""
        self.span_depth = 0
        self.desc_tag = None
        self.desc_depth = 0
        self.desc_buf = ""
        self.link_stack: list[dict] = []
        self.cta: dict | None = None
        self.links_open = False
        self.pending = None  # 'title' | 'org' | 'desc' after an old-layout comment
        self.stop = False
        self.in_title = False
        self.page_title = ""
        self.a_href = None
        self.route = None  # 'title' | 'org' inside a black article card

    # ---- items
    def new_item(self):
        self.close_item()
        self.cur = {"section": self.section or "", "title": "", "org": "", "text": [], "images": [], "ctas": []}

    def ensure(self):
        if self.cur is None:
            self.new_item()
        return self.cur

    def close_item(self):
        c = self.cur
        if c is not None and (c["title"] or c["text"] or c["images"]):
            self.items.append(c)
        self.cur = None
        self.links_open = False

    # ---- events
    def handle_comment(self, data):
        d = data.strip()
        if self.stop:
            return
        if d.startswith("EVENT TITLE"):
            self.ensure()
            self.pending = "title"
        elif d.startswith("ORGANIZATION"):
            self.ensure()
            self.pending = "org"
        elif d.startswith("EVENT LONG DESCRIPTION"):
            self.ensure()
            self.pending = "desc"
        elif d == "LINKS":
            self.links_open = True
        elif d in ("SPACERS", "FOOTER"):
            self.close_item()
        elif d.startswith("talent connect") or d.startswith("request form"):
            self.close_item()
            self.stop = True

    def handle_starttag(self, tag, attrs):
        if self.stop:
            return
        a = {k: (v or "") for k, v in attrs}
        style = re.sub(r"\s+", " ", a.get("style", ""))
        if tag == "title":
            self.in_title = True

        if self.mode == "desc":
            if tag == self.desc_tag:
                self.desc_depth += 1
            if tag == "br":
                self.desc_buf += "\n"
            elif tag == "a":
                self.link_stack.append({"href": a.get("href", ""), "start": len(self.desc_buf)})
            elif tag == "button" and self.link_stack:
                self.link_stack[-1]["cta"] = True
            elif tag in ("b", "strong", "bold"):
                self.desc_buf += "**"
            elif tag == "li":
                self.desc_buf += "\n- "
            return
        if self.mode == "title_p":
            if tag == "span":
                self.span_depth += 1
            return

        if tag == "table" and "background-color: black" in style:  # black article card (The Ridge, 2025)
            self.new_item()
            return
        if tag == "span" and "color: white" in style:
            if "font-size: 30px" in style:
                self.ensure()
                self.route = "title"
                return
            if "font-size: 15px" in style:
                self.ensure()
                self.route = "org"
                return
            if "font-size: 20px" in style and self.cur is not None:
                self.start_desc("span")
                return
        if tag == "img":
            src = a.get("src", "")
            if re.search(r"/edm_images/\d{6}/", src):
                if not self.items and self.banner is None and (a.get("id") == "top" or re.search(rf"/{self.code}\.(png|jpe?g|webp)$", src)):
                    self.banner = src
                else:
                    c = self.ensure()
                    if not c["title"] and c["images"] and c["ctas"]:  # poster-only cards, no title cell
                        self.new_item()
                        c = self.cur
                    c["images"].append(src)
            elif "sunny_2" in src or "Penguin" in a.get("alt", ""):
                self.close_item()
                self.stop = True
            return
        if tag == "p" and "font-size: 24px" in style and "#0e4d82" in style:
            self.close_item()
            self.in_sec_p = True
            self.sec_buf = ""
            return
        if tag == "td" and "background-color" in style and "border-radius: 30px" in style:
            self.new_item()
            return
        if tag == "p" and "font-size: x-large" in style:
            self.ensure()
            self.mode = "title_p"
            self.title_buf = self.org_buf = ""
            self.span_depth = 0
            return
        if tag == "div" and "font-size: medium" in style and "font-weight: 400" in style:
            self.ensure()
            self.start_desc("div")
            return
        if tag == "p" and (self.pending == "desc" or ("font-size: medium" in style and "font-weight: 400" in style)):
            self.start_desc("p")
            return
        if tag == "button" and self.a_href and self.cur is not None and self.cta is None:
            self.cta = {"label": "", "url": self.a_href.strip()}
            self.mode = "cta"
            return
        if tag == "a" and self.cur is not None:
            href = a.get("href", "")
            self.a_href = href if href and not href.startswith("#") else None
            button = "display: inline-block" in style and "background-color" in style
            if href and not href.startswith("#") and (button or self.links_open):
                self.cta = {"label": "", "url": href.strip()}
                self.mode = "cta"

    def start_desc(self, tag):
        self.mode = "desc"
        self.desc_tag = tag
        self.desc_depth = 1
        self.desc_buf = ""
        self.link_stack = []
        self.pending = None

    def handle_endtag(self, tag):
        if self.stop:
            return
        if self.route and tag == "span":
            self.route = None
            return
        if tag == "title":
            self.in_title = False
        if self.in_sec_p and tag == "p":
            self.in_sec_p = False
            name = clean(self.sec_buf).strip()
            # the issue's own name (Week 12, Exam Week 1) is set in the same 24px blue: not a section
            issue_name = re.fullmatch(r"(Vacation |Recess |Reading |Exam )?Week( \d+)?|Recess Week|Reading Week", name, re.I)
            if name and not issue_name and name != clean(self.page_title).strip():
                self.section = re.sub(r"^This Week'?s?\s+", "", name, flags=re.I)
            return
        if self.mode == "title_p":
            if tag == "span":
                self.span_depth -= 1
            elif tag == "p":
                self.cur["title"] = clean(self.title_buf).strip()
                self.cur["org"] = clean(self.org_buf).strip()
                self.mode = None
            return
        if self.mode == "desc":
            if tag == "a" and self.link_stack:
                l = self.link_stack.pop()
                label = self.desc_buf[l["start"]:]
                href = l["href"]
                if l.get("cta") and href.strip():
                    self.desc_buf = self.desc_buf[: l["start"]]
                    lab = re.sub(r"\s*→\s*$", "", label.replace("**", "").strip()).strip()
                    if lab and self.cur is not None:
                        self.cur["ctas"].append({"label": lab, "url": href.strip()})
                elif href and not href.startswith("#") and label.strip():
                    trail = " " if label.endswith(" ") else ""
                    self.desc_buf = self.desc_buf[: l["start"]] + f"[{label.strip()}]({href})" + trail
            elif tag in ("b", "strong", "bold"):
                self.desc_buf += "**"
            elif tag == self.desc_tag:
                self.desc_depth -= 1
                if self.desc_depth == 0:
                    self.finish_desc()
            return
        if tag == "a":
            self.a_href = None
        if self.mode == "cta" and tag == "a":
            if self.cta and self.cur is not None:
                label = re.sub(r"\s*→\s*$", "", clean(self.cta["label"]).strip()).strip()
                if label and label.lower() != "back to top":
                    self.cur["ctas"].append({"label": label, "url": self.cta["url"]})
            self.cta = None
            self.mode = None

    def finish_desc(self):
        lines = [re.sub(r" +", " ", l).strip() for l in self.desc_buf.split("\n")]
        paras, buf = [], []
        for l in lines:
            if l:
                buf.append(l)
            elif buf:
                paras.append("\n".join(buf))
                buf = []
        if buf:
            paras.append("\n".join(buf))
        # empty bold pairs and stray spaces inside bold markers
        paras = [re.sub(r"\*\*\s*\*\*", "", p).strip() for p in paras]
        self.ensure()["text"].extend(p for p in paras if p)
        self.mode = None

    def handle_data(self, data):
        if self.in_title:
            self.page_title += data
            return
        if self.stop:
            return
        if self.route and self.cur is not None:
            k = "title" if self.route == "title" else "org"
            self.cur[k] = (self.cur[k] + " " + clean(data).strip()).strip()
        elif self.in_sec_p:
            self.sec_buf += data
        elif self.mode == "title_p":
            if self.span_depth > 0:
                self.org_buf += data
            else:
                self.title_buf += data
        elif self.mode == "desc":
            self.desc_buf += clean(data)
        elif self.mode == "cta" and self.cta is not None:
            self.cta["label"] += data
        elif self.pending in ("title", "org") and data.strip():
            t = clean(data).strip()
            c = self.ensure()
            if self.pending == "title":
                c["title"] = t
            else:
                c["org"] = t
            self.pending = None


def parse(code: str):
    html = (SRC / f"{code}.html").read_text(encoding="utf-8", errors="replace")
    p = P(code)
    p.feed(html)
    p.close()
    p.close_item()
    return {"banner": p.banner, "items": p.items}


def main():
    out = {f.stem: parse(f.stem) for f in sorted(SRC.glob("*.html"))}
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    n = sum(len(v["items"]) for v in out.values())
    print(f"{len(out)} issues, {n} items -> {OUT}", file=sys.stderr)


if __name__ == "__main__":
    main()

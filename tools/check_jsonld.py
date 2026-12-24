#!/usr/bin/env python3
"""Check the JSON-LD of every page listed in sitemap.xml.

Run from the repository root:  python3 tools/check_jsonld.py
Exit code 0 when every page passes, 1 otherwise.

Checks per page:
- exactly one <script type="application/ld+json">, inside <head>, valid JSON;
- a BreadcrumbList whose items have consecutive positions, a name and an
  absolute https://lowbitlab.github.io/ URL, the last item being the page;
- no rating or review data anywhere (aggregateRating, review, ratingValue...);
- FAQPage: every question and answer text appears word for word in the
  visible text of the page;
- HowTo: every step (and section name) appears word for word in the visible
  text; no totalTime, estimatedCost, tool or supply;
- Product: name, url, offers.price, offers.priceCurrency, offers.availability
  and offers.url; a price above 0 must be visible on the page as "<price> USD";
  one product URL has one price across the whole site.

Images (added 24 Dec 2026): every https://img.itch.zone/ URL in a page (og:image,
JSON-LD image, visible <img>) must still answer 200 or 206. itch.io kills the old
URL when a cover is replaced, so a cover change on the store breaks the guides.
Fix: put the product page's current og:image instead. Skip with --offline.
"""
import html
import json
import os
import re
import sys
import urllib.request

SITE = "https://lowbitlab.github.io/"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

FORBIDDEN_KEYS = {"aggregateRating", "review", "reviews", "reviewRating", "ratingValue",
                  "ratingCount", "reviewCount", "bestRating", "worstRating"}
FORBIDDEN_TYPES = {"Review", "AggregateRating", "Rating"}
HOWTO_FORBIDDEN = {"totalTime", "estimatedCost", "tool", "supply", "prepTime", "performTime"}

BLOCK = r"(?:p|li|ul|ol|h[1-6]|td|th|tr|table|thead|tbody|div|section|figure|figcaption|header|footer|main|nav|br|dt|dd|dl|blockquote|pre|summary|details|label|button|option|select)"


def visible_text(fragment):
    """Text a reader sees: scripts and styles removed, block tags become spaces,
    inline tags disappear, entities decoded, whitespace collapsed."""
    s = re.sub(r"<(script|style|template|noscript)\b[^>]*>.*?</\1>", " ", fragment, flags=re.S | re.I)
    s = re.sub(r"<!--.*?-->", " ", s, flags=re.S)
    s = re.sub(r"</?" + BLOCK + r"\b[^>]*>", " ", s, flags=re.I)
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s)
    return re.sub(r"\s+", " ", s).strip()


def norm(t):
    return re.sub(r"\s+", " ", html.unescape(t)).strip()


def page_file(loc):
    path = loc[len(SITE):]
    return os.path.join(ROOT, path, "index.html") if path else os.path.join(ROOT, "index.html")


def walk(o):
    if isinstance(o, dict):
        yield o
        for v in o.values():
            yield from walk(v)
    elif isinstance(o, list):
        for v in o:
            yield from walk(v)


def check_page(loc, prices):
    errs = []
    f = page_file(loc)
    if not os.path.exists(f):
        return [f"missing file {f}"]
    s = open(f, encoding="utf-8").read()
    head_end = s.find("</head>")
    scripts = list(re.finditer(r'<script type="application/ld\+json">(.*?)</script>', s, re.S))
    if len(scripts) != 1:
        errs.append(f"{len(scripts)} JSON-LD blocks (expected 1)")
    if not scripts:
        return errs
    if any(m.start() > head_end for m in scripts):
        errs.append("JSON-LD outside <head>")
    try:
        data = json.loads(scripts[0].group(1))
    except ValueError as e:
        return errs + [f"invalid JSON: {e}"]
    if data.get("@context") != "https://schema.org":
        errs.append("@context is not https://schema.org")
    nodes = data.get("@graph", [data])
    body = s[s.find("<body"):]
    vis = visible_text(body)

    for o in walk(data):
        bad = FORBIDDEN_KEYS & set(o)
        if bad:
            errs.append(f"forbidden key(s) {sorted(bad)}")
        t = o.get("@type")
        if t in FORBIDDEN_TYPES or (isinstance(t, list) and FORBIDDEN_TYPES & set(t)):
            errs.append(f"forbidden type {t}")

    types = [n.get("@type") for n in nodes]
    crumbs = [n for n in nodes if n.get("@type") == "BreadcrumbList"]
    if len(crumbs) != 1:
        errs.append(f"{len(crumbs)} BreadcrumbList (expected 1)")
    else:
        items = crumbs[0].get("itemListElement", [])
        if not items:
            errs.append("BreadcrumbList has no items")
        for i, it in enumerate(items, 1):
            if it.get("@type") != "ListItem" or it.get("position") != i:
                errs.append(f"breadcrumb item {i}: bad @type or position")
            if not norm(it.get("name", "")):
                errs.append(f"breadcrumb item {i}: no name")
            if not str(it.get("item", "")).startswith(SITE):
                errs.append(f"breadcrumb item {i}: item is not an absolute {SITE} URL")
        if items and items[-1].get("item") != loc:
            errs.append("last breadcrumb item is not the page URL")

    for n in nodes:
        t = n.get("@type")
        if t == "FAQPage":
            qs = n.get("mainEntity", [])
            if not qs:
                errs.append("FAQPage without questions")
            for q in qs:
                name = norm(q.get("name", ""))
                ans = norm(q.get("acceptedAnswer", {}).get("text", ""))
                if q.get("@type") != "Question" or not name or not ans:
                    errs.append("FAQ question incomplete")
                    continue
                if name not in vis:
                    errs.append(f"FAQ question not visible: {name[:60]}")
                if ans not in vis:
                    errs.append(f"FAQ answer not visible: {ans[:60]}")
        if t == "HowTo":
            bad = HOWTO_FORBIDDEN & set(n)
            if bad:
                errs.append(f"HowTo has {sorted(bad)}")
            steps = n.get("step", [])
            if not steps:
                errs.append("HowTo without steps")
            for st in steps:
                if st.get("@type") == "HowToSection":
                    if norm(st.get("name", "")) not in vis:
                        errs.append(f"HowTo section not visible: {st.get('name', '')[:60]}")
                    subs = st.get("itemListElement", [])
                    if not subs:
                        errs.append("HowToSection without steps")
                else:
                    subs = [st]
                for x in subs:
                    if x.get("@type") != "HowToStep" or not norm(x.get("text", "")):
                        errs.append("HowTo step incomplete")
                        continue
                    for k in ("name", "text"):
                        if k in x and norm(x[k]) not in vis:
                            errs.append(f"HowTo step {k} not visible: {x[k][:60]}")
        if t == "Product":
            o = n.get("offers", {})
            for k, v in (("name", n.get("name")), ("url", n.get("url")), ("offers.price", o.get("price")),
                         ("offers.priceCurrency", o.get("priceCurrency")),
                         ("offers.availability", o.get("availability")), ("offers.url", o.get("url"))):
                if v in (None, ""):
                    errs.append(f"Product {n.get('name')}: missing {k}")
            price = str(o.get("price", ""))
            if not re.fullmatch(r"\d+(\.\d\d)?", price):
                errs.append(f"Product {n.get('name')}: bad price {price!r}")
            elif float(price) > 0 and f"{price} USD" not in vis:
                errs.append(f"Product {n.get('name')}: price {price} USD not visible on the page")
            prices.setdefault(n.get("url"), set()).add(price)
    if loc == SITE:
        for need in ("WebSite", "Organization"):
            if need not in types:
                errs.append(f"home page without {need}")
    return errs


ITCH_IMG = re.compile(r"https://img\.itch\.zone/[^\"'\s<>)]+")


def image_status(url, cache):
    """HTTP status of an itch image, fetching only its first byte."""
    if url not in cache:
        req = urllib.request.Request(url, headers={"Range": "bytes=0-0", "User-Agent": "Mozilla/5.0 lowbitlab-site-check"})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                cache[url] = r.status
        except urllib.error.HTTPError as e:
            cache[url] = e.code
        except Exception as e:  # network down: report, do not hide
            cache[url] = f"error {type(e).__name__}"
    return cache[url]


def check_images(loc, cache):
    errs = []
    with open(page_file(loc), encoding="utf-8") as fh:
        src = fh.read()
    for url in sorted(set(ITCH_IMG.findall(src))):
        st = image_status(url, cache)
        if st not in (200, 206):
            errs.append(f"dead itch image ({st}): {url}")
    return errs


def main():
    offline = "--offline" in sys.argv[1:]
    img_cache = {}
    sm = open(os.path.join(ROOT, "sitemap.xml"), encoding="utf-8").read()
    locs = re.findall(r"<loc>([^<]+)</loc>", sm)
    prices, failed = {}, 0
    for loc in locs:
        errs = check_page(loc, prices)
        if not offline:
            errs += check_images(loc, img_cache)
        if errs:
            failed += 1
            for e in errs:
                print(f"FAIL {loc}: {e}")
    for url, ps in prices.items():
        if len(ps) > 1:
            failed += 1
            print(f"FAIL {url}: different prices across pages {sorted(ps)}")
    print(f"{len(locs)} pages checked, {failed} with errors"
          + (" (images not checked: --offline)" if offline else f", {len(img_cache)} itch images checked"))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

"""Verify the course tree as served from a GitHub Pages project subdirectory."""
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
from xml.etree import ElementTree
import html
import json
import re
import os
import sys
import collections

ROOT = Path(__file__).resolve().parents[1]
LANGUAGES = 'ar de el en es fa fr he hi id it ja ko nl pl pt ru sw tr zh'.split()
COURSE = 'gold'
BASE = 'https://mondiversi.github.io/mondiversi-' + COURSE + '/'
FILES = {path.relative_to(ROOT).as_posix() for folder, dirs, files in os.walk(ROOT)
         if '.git' not in Path(folder).parts for path in (Path(folder) / f for f in files)}
DOWNLOAD = 'https://www.mondiversi.me/files/'
issues = collections.Counter()
downloads = set()
pages = 0


def check_url(link, context, base):
    link = html.unescape(link).strip()
    if not link or link.startswith(('#', 'data:', 'mailto:', 'tel:')):
        return
    url = urljoin(base, link)
    if url.startswith(DOWNLOAD):
        downloads.add(url)
    if url.startswith(BASE):
        name = unquote(urlsplit(url[len(BASE):]).path)
        if not name or name.endswith('/'):
            name += 'index.html'
        if name not in FILES:
            issues['Missing ' + name + ' in ' + context.split('/')[-1]] += 1
    elif url.startswith('https://mondiversi.github.io/'):
        issues['Outside project directory ' + url] += 1


for name in sorted(FILES):
    if name.endswith(('.ods', '.zip', '.xlsx', '.sql', '.env')):
        issues['Unexpected attachment ' + name] += 1
    if not name.endswith(('.html', '.css', '.js', '.xml', '.json')):
        continue
    text = (ROOT / name).read_text(encoding='utf-8')
    if 'assets/documents/' in text or 'https://www.mondiversi.me/' + COURSE + '/' in text:
        issues['Old site or local attachment ' + name] += 1
    if name.endswith('.html'):
        base = BASE + name
        tag = re.search(r'<base href="([^"]+)"', text)
        if tag:
            check_url(tag[1], name, base)
            base = urljoin(base, tag[1])
            text = text.replace(tag[0], "", 1)
        for url in re.findall(r'\b(?:href|src|poster)="([^"]+)"', text):
            check_url(url, name, base)
        for url in re.findall(r'<meta (?:name|property)="(?:twitter|og):image" content="([^"]+)"', text):
            check_url(url, name, base)
        if name != '404.html':
            pages += 1
            if 'rel="canonical"' not in text or 'hreflang=' not in text:
                issues['Missing discovery links ' + name] += 1
    if name.endswith('.css'):
        for link in re.findall(r"""url\(["']?([^)'"]+)""", text):
            check_url(link, name, BASE + name)
for node in ElementTree.parse(ROOT / 'sitemap.xml').iter():
    if node.tag.endswith('}loc'):
        check_url(node.text, 'sitemap.xml', BASE)
for code in LANGUAGES:
    if code + '/index.html' not in FILES:
        issues['Missing language ' + code] += 1
    raw = (ROOT / 'assets/locales' / (code + '.js')).read_text(encoding='utf-8')
    data = json.loads(raw.split('=', 1)[1].strip().rstrip(';'))
    paths = {d['path'] for d in data['docs']}
    if (len(paths) != 14 or sum(p.endswith('.ods') for p in paths) != 10
            or any(not p.startswith(DOWNLOAD) for p in paths)):
        issues['Invalid resource list ' + code] += 1
    for article in data['pages'].values():
        name = code + '/' + article['slug'] + '.html'
        if name not in FILES:
            issues['Missing article ' + name] += 1
        for src in re.findall(r'\b(?:href|src)="([^"]+)"', article['body']):
            check_url(src, name, BASE)
if len(downloads) != 14:
    issues['Unexpected resource URLs in course'] += 1
if issues:
    for error, count in issues.most_common(15):
        print(f'{count} × {error}')
    sys.exit(f'{sum(issues.values())} issues')
print(f'{COURSE}: {pages} pages, {len(LANGUAGES)} languages, {len(downloads)} external resources. Checks passed.')

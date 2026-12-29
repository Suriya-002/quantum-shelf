#!/usr/bin/env python3
"""Checks to run after build.py and before pushing.

    python tools/check.py

1. every link and every #anchor in docs/ leads somewhere
2. every page has exactly one h1
3. no Markdown got through unconverted
4. the lessons keep to the writing rules that a script can check
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).parent.parent
DOCS = ROOT / 'docs'

# notes/writing-guide.md has the reasons; this is only the part a script can catch
WORDS_TO_AVOID = ('just simply obviously clearly delve leverage robust seamless unlock holistic synergy utilize '
                  'crucial pivotal tapestry journey empower streamline deliberately genuine genuinely honestly '
                  'straightforward').split()

problems = []


def ids_in(path, cache={}):
    if path not in cache:
        cache[path] = set(re.findall(r'\bid="([^"]+)"', path.read_text(encoding='utf-8')))
    return cache[path]


pages = sorted(DOCS.rglob('*.html'))
for page in pages:
    text = page.read_text(encoding='utf-8')
    name = page.relative_to(DOCS)

    for link in re.findall(r'(?:href|src)="([^"]+)"', text):
        if link.startswith(('http', 'mailto:', 'data:')):
            continue
        file, _, anchor = link.partition('#')
        target = (page.parent / file).resolve() if file else page
        if not target.exists():
            problems.append(f'{name}: link to missing file {link}')
        elif anchor and target.suffix == '.html' and anchor not in ids_in(target):
            problems.append(f'{name}: no #{anchor} in {target.relative_to(DOCS)}')

    if len(re.findall(r'<h1[ >]', text)) != 1:
        problems.append(f'{name}: needs exactly one h1')

    body = re.sub(r'<[^>]+>', ' ', text.split('<main>')[1].split('</main>')[0])
    for leftover in (':::', '@@', '**', '^'):
        if leftover in body:
            problems.append(f'{name}: unconverted "{leftover}"')

for source in sorted(list((ROOT / 'content').rglob('*.md')) + list((ROOT / 'sitemap').glob('*.md'))):
    text = source.read_text(encoding='utf-8')
    name = source.relative_to(ROOT)
    if '—' in text or '–' in text:
        problems.append(f'{name}: has a long dash')
    for word in WORDS_TO_AVOID:
        for line in text.splitlines():
            if re.search(rf'\b{word}\b', line, flags=re.I):
                problems.append(f'{name}: "{word}" in: {line[:70]}')

print(f'{len(pages)} pages checked')
if problems:
    print('\n'.join(problems))
    sys.exit(f'{len(problems)} problems')
print('all good')

#!/usr/bin/env python3
"""Checks to run after build.py and before pushing.

    python tools/check.py

1. every link and every #anchor in docs/ leads somewhere, and the fingerprint on a theme file is that of the file
2. every page has exactly one h1
3. no Markdown got through unconverted
4. the lessons keep to the writing rules that a script can check
5. every formula number that a page points to, such as (7) or (T4), is a formula on that page
"""
import hashlib
import re
import sys
from pathlib import Path

ROOT = Path(__file__).parent.parent
DOCS = ROOT / 'docs'

# notes/writing-guide.md has the reasons; this is only the part a script can catch
WORDS_TO_AVOID = ('just simply obviously clearly delve leverage robust seamless unlock holistic synergy utilize '
                  'crucial pivotal tapestry journey empower streamline deliberately genuine genuinely honestly '
                  'straightforward really').split()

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
        file, _, mark = file.partition('?')          # theme files carry ?v= and a fingerprint of their content
        target = (page.parent / file).resolve() if file else page
        if not target.exists():
            problems.append(f'{name}: link to missing file {link}')
        elif mark and mark != 'v=' + hashlib.sha256(target.read_bytes()).hexdigest()[:8]:
            problems.append(f'{name}: the fingerprint on {link} is not that of the file')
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

# a page's formulas are the numbered slips in its tools.md and maths parts; its text may only point to those
for folder in sorted({source.parent for source in (ROOT / 'content').rglob('tools.md')}
                     | {source.parent.parent for source in (ROOT / 'content').rglob('maths/part-*.md')}):
    files = [f for f in [folder / 'tools.md', *sorted(folder.glob('maths/part-*.md')),
                         *sorted(folder.glob('examples/part-*.md')), *sorted(folder.glob('practice/part-*.md'))] if f.exists()]
    numbered = set()
    for f in files:
        for label in re.findall(r'^>.*…\s*\((\w+)\)$', f.read_text(encoding='utf-8'), flags=re.M):
            if label in numbered:
                problems.append(f'{f.relative_to(ROOT)}: formula ({label}) is numbered twice on this page')
            numbered.add(label)
    for f in files:
        for line in f.read_text(encoding='utf-8').splitlines():
            for label in re.findall(r'(?<!\w)\((\d{1,3}|T\d\w?)\)', re.sub(r'…\s*\(\w+\)$', '', line)):
                if label not in numbered:
                    problems.append(f'{f.relative_to(ROOT)}: points to ({label}), which is not a formula on this page: {line[:60]}')

print(f'{len(pages)} pages checked')
if problems:
    print('\n'.join(problems))
    sys.exit(f'{len(problems)} problems')
print('all good')

#!/usr/bin/env python3
"""Build the site into docs/.

    python build.py

sitemap/ says which shelves and pages exist and what each one is planned to hold.
content/ holds the lessons that are written. A page with nothing in content/ still
gets built, showing its plan.
"""
import base64
import hashlib
import html
import posixpath
import re
import shutil
from pathlib import Path

import markdown

import stage

ROOT = Path(__file__).parent
OUT = ROOT / 'docs'
SITE = 'The Quantum Shelf'
TAGLINE = 'Quantum, from the ground up'

# the five sections of every page, in reading order
SECTIONS = [
    ('concepts', 'Concepts'),
    ('tools', 'Maths you need first'),
    ('maths', 'The maths'),
    ('examples', 'Worked examples'),
    ('practice', 'Practice'),
]
ORDER_NOTES = [
    ('Concepts', 'The whole idea, told as a small story in plain words. No symbols and no formulas.'),
    ('Maths you need first', 'Every tool the topic uses, taught from school level before it is used.'),
    ('The maths of the topic', 'Every formula built from its first line to its last, one operation per line.'),
    ('Worked examples', 'Real numbers put through every formula, with every step shown.'),
    ('Practice sums and a test', 'Full solutions, then all the results on one sheet.'),
]
ARROW = ('<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" '
         'stroke-linecap="round" stroke-linejoin="round"><path d="M4 12H20M13 5l7 7-7 7"/></svg>')


# ---------------------------------------------------------------- text

SUP = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ', '0123456789n')
SUB = str.maketrans('₀₁₂₃₄₅₆₇₈₉₊₋', '0123456789+−')
md = markdown.Markdown(extensions=['tables', 'smarty'],
                       extension_configs={'smarty': {'smart_dashes': False, 'smart_ellipses': False}})


def slug(text):
    text = text.lower().replace("'", '').replace('"', '')
    return re.sub(r'[^a-z0-9]+', '-', text).strip('-')


def table_of_numbers(m):
    """[[1, 0; 0, 1]] is a table of numbers between brackets: commas between the columns, semicolons between the rows."""
    rows = [[cell.strip() for cell in row.split(',')] for row in m.group(1).split(';')]
    assert len({len(row) for row in rows}) == 1, f'rows of different lengths in {m.group(0)}'
    words = '; '.join(', '.join(re.sub(r'<[^>]+>', '', cell) for cell in row) for row in rows)
    cells = ''.join(f'<i>{cell}</i>' for row in rows for cell in row)
    return f'<span class="mx" role="img" aria-label="{words}" style="--c:{len(rows[0])}">{cells}</span>'


def marks(text):
    """2^k, 2^(m + n), x², log₂ and E_a become real superscripts and subscripts, and [[a, b; c, d]] becomes a table of numbers."""
    # |0⟩, ⟨0| and |0⟩⟨0| stay in one piece, and their bar is not taken for the edge of a column in a Markdown table
    text = re.sub(r'(?:⟨[^|⟨⟩\n]{1,9}\|(?:[^|⟨⟩\n]{1,9}⟩)?|\|[^|⟨⟩\n]{1,9}⟩)+',
                  lambda m: '<span class="ket">' + m.group().replace('|', '&#124;') + '</span>', text)
    text = text.replace('min-entropy', '<span class="ket">min-entropy</span>')        # no line ends after its hyphen
    text = re.sub(r'\^\(((?:[^()]|\([^()]*\))+)\)', r'<sup>\1</sup>', text)     # the power may hold one pair of brackets, as in 2^(n × h(f))
    text = re.sub(r'\^([A-Za-z0-9]+(?:\.\d+)?)', r'<sup>\1</sup>', text)
    text = re.sub(r'[⁰¹²³⁴-⁹ⁿ]+', lambda m: '<sup>' + m.group().translate(SUP) + '</sup>', text)
    text = re.sub(r'[₀-₉₊₋]+', lambda m: '<sub>' + m.group().translate(SUB) + '</sub>', text)
    text = re.sub(r'(?<![A-Za-z0-9_])([A-Za-z])_([A-Za-z]{1,2})(?![A-Za-z0-9_])', r'\1<sub>\2</sub>', text)     # E_a and c_ab
    return re.sub(r'\[\[([^\[\]]+)\]\]', table_of_numbers, text)


def plain(text):
    """Text that is safe to put anywhere in a page, attributes included. The apostrophe becomes a round one, as in the lessons."""
    return html.escape(text).replace('&#x27;', '’')


def inline(text):
    """One line of Markdown, without the wrapping <p>."""
    out = to_html(re.sub(r'^([+*-]|\d+\.) ', r'\\\1 ', text))        # a line such as "+ × − = −" is no list
    return re.sub(r'^<p>(.*)</p>$', r'\1', out, flags=re.S)


def to_html(text, found=None):
    """Markdown to HTML. A line starting with > is a formula on a slip of graph paper;
    one that ends in a dotted leader and (3) is numbered, and is added to `found`."""
    lines, n = [], 0
    for line in marks(text).splitlines():
        if not line.startswith('>'):
            lines.append(line)
            continue
        body = line[1:].strip()
        m = re.match(r'(.*?)\s*…+\s*\((\w+)\)$', body)
        n += 1
        side = ' odd' if n % 2 == 0 else ''
        if m:
            body, label = m.groups()
            if found is not None:
                found.append((label, body))
            lines += ['', f'<div class="slip{side}" id="r-{label}"><span>{body}</span><b>({label})</b></div>', '']
        else:
            lines += ['', f'<div class="slip{side}"><span>{body}</span></div>', '']
    md.reset()
    out = md.convert('\n'.join(lines))
    out = out.replace('<table>', '<div class="table-box"><table>').replace('</table>', '</table></div>')
    return out.replace('<p>Answer: ', '<p class="answer"><b>Answer</b> ')


def headed(page_html):
    """Give every h2 an id, pull 'Step 3 · ...' apart, and return the outline for the rail."""
    outline = []

    def fix(m):
        what, title = m.groups()
        if what == ' class="heads"':            # the name of a part of a long derivation: it heads the steps after it
            outline.append(title)
            return m.group()
        numbered = re.match(r'(Step|Tool|Lesson|Example|Worked example) (\d+) · (.+)', title, flags=re.S)
        if numbered:
            kind, n, rest = numbered.groups()
            anchor = f'{kind.lower().split()[-1]}-{n}'
            outline.append((anchor, n, rest))
            return f'<h2 id="{anchor}"><i>{kind} {n}</i><span>{rest}</span></h2>'
        given = re.match(r' id="([\w-]+)"', what)
        anchor = given.group(1) if given else slug(re.sub(r'<[^>]+>', '', title))
        outline.append((anchor, '', title))
        return f'<h2 id="{anchor}">{title}</h2>'

    return re.sub(r'<h2( class="heads"| id="[\w-]+"|)>(.*?)</h2>', fix, page_html, flags=re.S), outline


def read(path):
    """A content file: optional 'key: value' lines between --- marks, then the text."""
    text = path.read_text(encoding='utf-8')
    meta = {}
    if text.startswith('---\n'):
        top, text = text[4:].split('\n---\n', 1)
        for line in top.splitlines():
            if ':' in line:
                key, value = line.split(':', 1)
                meta[key.strip()] = value.strip()
    return meta, text.strip()


def take_block(text, name):
    """Cut a ':::name ... :::' block out of the text and return (text, lines of the block)."""
    m = re.search(rf'^::: {name}\n(.*?)^:::\n?', text, flags=re.S | re.M)
    if not m:
        return text, []
    return (text[:m.start()] + text[m.end():]).strip(), m.group(1).strip().splitlines()


def short(title):
    return re.split(r', |: ', title)[0]


def take_scenes(text):
    """Swap every '::: scene NAME' line for a marker and return (text, the names in order)."""
    line = re.compile(r'^::: scene (\w+)$', flags=re.M)
    return line.sub(r'@@scene \1@@', text), line.findall(text)


# ---------------------------------------------------------------- the map

def read_shelf(path):
    lines = path.read_text(encoding='utf-8').splitlines()
    count, blurb = lines[1].split(' · ', 1)
    shelf = {'title': plain(lines[0][2:]), 'slug': slug(lines[0][2:]), 'count': plain(count), 'blurb': plain(blurb), 'pages': []}
    page = None
    for line in lines[2:]:
        if line.startswith('## '):
            title = line[3:].strip()
            coded = re.match(r'([A-D]\d+) (.+)', title)
            page = {'name': plain(title), 'slug': slug(title), 'code': coded.group(1) if coded else '',
                    'title': plain(coded.group(2) if coded else title), 'lists': {}, 'shelf': shelf}
            shelf['pages'].append(page)
        elif line.startswith('- '):
            label, items = line[2:].split(': ', 1)
            page['lists'][label] = items.split(' · ')
        elif ': ' in line and page:
            key, value = line.split(': ', 1)
            page[key] = plain(value)
    return shelf


def load(page):
    """Read whatever is written for this page under content/."""
    folder = ROOT / 'content' / page['shelf']['slug'] / page['slug']
    page.update(lessons=[], check=None, intro='', tools=None, toolkit=[], maths=[], examples=[], practice=[], rules=[], rule_tool={})
    if not folder.exists():
        return

    if (folder / 'concepts').exists():
        for path in sorted((folder / 'concepts').glob('[0-9]*.*'), key=lambda p: int(p.name.split('-')[0])):
            meta, text = read(path)
            if path.suffix == '.html':
                page['lessons'].append(moved(meta, text))
                continue
            text, words = take_block(text, 'words')
            text, scenes = take_scenes(text)
            text, steps = stage.take_steps(text, inline)
            page['lessons'].append({'title': plain(meta['title']), 'html': to_html(text),
                                    'words': [w.split(': ', 1) for w in words], 'scenes': scenes, 'steps': steps})
        if (folder / 'concepts' / 'intro.md').exists():
            page['intro'] = to_html(read(folder / 'concepts' / 'intro.md')[1])
        elif (folder / 'concepts' / 'intro.html').exists():
            meta, text = read(folder / 'concepts' / 'intro.html')
            page['intro'], page['intro_drawings'] = framed(text), meta.get('drawings', '').split()
        if (folder / 'concepts' / 'check.md').exists():
            page['check'] = read(folder / 'concepts' / 'check.md')[1]

    if (folder / 'tools.html').exists():
        meta, text = read(folder / 'tools.html')
        body, outline = headed(text)
        page['tools'] = {'html': body, 'outline': outline, 'stamp': meta['stamp'], 'list': meta.get('outline', ''), 'kit': meta.get('kit', ''), 'styles': ('machines.css',)}
    if (folder / 'tools.md').exists():
        meta, text = read(folder / 'tools.md')
        body, outline = headed(to_html(text, page['rules']))
        page['tools'] = {'html': body, 'outline': outline}
        tool = 0                               # which tool each numbered rule sits under
        for line in text.splitlines():
            heading = re.match(r'## Tool (\d+) ·', line)
            rule = re.match(r'>.*…\s*\((\w+)\)$', line)
            if heading:
                tool = int(heading.group(1))
            elif rule:
                page['rule_tool'][rule.group(1)] = tool

    for path in sorted((folder / 'toolkit').glob('part-*.html'), key=part_number):        # tools that have a lesson of their own each
        meta, text = read(path)
        page['toolkit'].append(moved_part(part_number(path), meta, text) | {'mark': meta.get('mark', ''), 'stamp': meta['stamp']})

    for kind in ('maths', 'examples', 'practice'):
        for path in sorted((folder / kind).glob('part-*.*'), key=part_number):
            meta, text = read(path)
            if path.suffix == '.html':
                page[kind].append(moved_part(part_number(path), meta, text))
                continue
            text, scenes = take_scenes(text)
            text, steps = stage.take_steps(text, inline)
            part = {'n': part_number(path), 'title': plain(meta.get('title', '')), 'results': [], 'scenes': scenes, 'steps': steps,
                    'tools': int(meta['tools']) if 'tools' in meta else None}     # the last tool the part needs, if it says
            if kind == 'practice':
                text = sums_with_solutions(text)
            part['html'], part['outline'] = headed(to_html(text, part['results']))
            page[kind].append(part)


def moved(meta, text):
    """A lesson of one of the guides about the machines. Its text is finished HTML, and its drawings only need
    the board they hang on. The guides number and group their steps themselves."""
    return {'title': meta['title'], 'html': framed(text), 'words': [], 'scenes': [], 'steps': [], 'mark': meta.get('mark', ''),
            'terms': re.findall(r'<dt[^>]*>(.*?)</dt>\s*<dd[^>]*>(.*?)</dd>', text, flags=re.S),      # the word list of a guide
            'stamp': meta['stamp'], 'group': meta.get('group', ''), 'before': meta.get('before', ''),
            'drawings': meta.get('drawings', '').split(), 'room': meta.get('room', '')}


def moved_part(n, meta, text):
    """A part of the maths, the examples or the practice of a course that moved in as finished HTML."""
    body, outline = headed(framed(text))
    results = re.findall(r'<div class="slip[^"]*" id="r-(\w+)"><span>(.*?)</span><b>\(', body, flags=re.S)
    return {'n': n, 'title': meta['title'], 'lesson': meta.get('lesson', ''), 'html': body, 'outline': outline, 'results': results, 'tools': None,
            'scenes': [], 'steps': [], 'drawings': meta.get('drawings', '').split(), 'room': meta.get('room', ''), 'styles': styles_of(meta)}


def styles_of(meta):
    return ('machines.css', 'room.css') if meta.get('room') else ('machines.css',)


def moves(part):
    """The scripts that a page with drawings needs: flat ones (drawings), or one in 3D (room)."""
    if part.get('room'):
        return ('scenes/room.js', f'drawings/{part["room"].split("/")[0]}/kit.js', f'drawings/{part["room"]}.js')
    return ('scenes/drawing.js', *(f'drawings/{name}.js' for name in part['drawings'])) if part.get('drawings') else ()


def framed(text):
    """Hang every drawing on the board. One with steps is a scene; one without is a still picture. And keep formulas apart."""
    def board(m):
        scene = ' data-scene="drawing"' if 'data-drawing' in m.group(1) else ''
        return (f'<figure{scene}{m.group(1)}>{m.group(2) or ""}<div class="scene"><div class="scene-box slab"><div class="stage board">'
                f'<div class="drawn">{m.group(3)}</div></div></div></div>')
    def apart(m):                            # several formulas on one line, with a wide gap between them
        parts = re.split(r' {3,}', m.group(1))
        return m.group() if len(parts) == 1 else '<p class="formula">' + ' '.join(f'<span class="lone">{part}</span>' for part in parts) + '</p>'
    text = re.sub(r'<p class="formula">(.*?)</p>', apart, text, flags=re.S)
    return re.sub(r'<figure([^>]*)>\s*(<p class="fig-tag">.*?</p>)?\s*(<svg\b.*?</svg>)', board, text, flags=re.S)


def part_number(path):
    return int(path.stem.split('-')[1])


def sums_with_solutions(text):
    """Practice files list the sums, then the solutions. On the page each solution
    sits folded under its own sum."""
    m = re.search(r'^## Practice sums\n(.*?)^## Solutions\n(.*?)(?=^## |\Z)', text, flags=re.S | re.M)
    if not m:
        return text
    sums = re.findall(r'^\d+\. (.+)$', m.group(1), flags=re.M)
    answers = re.findall(r'^\d+\. (.+)$', m.group(2), flags=re.M)
    assert len(sums) == len(answers), 'every practice sum needs a solution'
    items = ''.join(
        f'<li><p>{inline(q)}</p><details><summary class="tag">Solution</summary><p>{inline(a)}</p></details></li>\n'
        for q, a in zip(sums, answers))
    return text[:m.start()] + f'## Practice sums\n\n<ol class="asks">\n{items}</ol>\n\n' + text[m.end():]


def status(page):
    if page['slug'] == 'glossary':
        return 'Live'
    if not (page['lessons'] or page['tools'] or page['maths']):
        return 'Planned'
    parts = len(page['lists'].get('Maths parts', []))
    return 'Written' if page['lessons'] and parts and len(page['maths']) == parts else 'Part written'


def first_file(page, key):
    """The file a section starts on, or its place on the front sheet when nothing is written."""
    if key == 'concepts' and page['lessons']:
        return 'concepts-1.html'
    if key == 'tools' and page['tools']:
        return 'tools.html'
    if key in ('maths', 'examples', 'practice') and page[key]:
        return f'{key}-{page[key][0]["n"]}.html'
    return f'index.html#{key}'


# ---------------------------------------------------------------- page parts

def theme(root, name, seen={}):
    """The address of a file in theme/, with a short fingerprint of what is in it.

    A browser keeps a stylesheet or a script for a while after a visit. The fingerprint
    changes when the file does, so a page never runs with an older copy of them.
    """
    if name not in seen:
        seen[name] = hashlib.sha256((OUT / 'theme' / name).read_bytes()).hexdigest()[:8]
    return f'{root}theme/{name}?v={seen[name]}'


def frame(root, title, body, lesson=None, scripts=(), styles=()):
    refs = ''.join(f'<a href="{root}reference/{slug(name)}/index.html">{name}</a>'
                   for name in ('Glossary', 'Stories from history', 'Sources', 'Books and courses', 'Downloads'))
    here = f' data-lesson="{lesson[0]}" data-path="{lesson[1]}"' if lesson else ''
    extra = ''.join(f'<script src="{theme(root, s)}"></script>\n' for s in scripts)
    looks = ''.join(f'<link rel="stylesheet" href="{theme(root, s)}">\n' for s in styles)
    name = SITE if title == SITE else f'{title} · {SITE}'
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{name}</title>
<meta name="description" content="{TAGLINE}. Ten shelves, from the basics to error correction and hardware.">
<link rel="icon" href="{root}theme/img/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{theme(root, 'fonts.css')}">
<link rel="stylesheet" href="{theme(root, 'site.css')}">
{looks}</head>
<body data-root="{root}"{here}>
<div class="page">
<header class="top wrap">
<a class="sign slab" href="{root}index.html">{SITE}</a>
<nav aria-label="Main">
<a class="tag" href="{root}index.html#shelves">Shelves</a>
<a class="tag" href="{root}reference/glossary/index.html">Glossary</a>
<a class="tag" href="{root}reference/stories-from-history/index.html">Stories from history</a>
<a class="tag" href="{root}reference/sources/index.html">Sources</a>
</nav>
<a class="btn slab resume" data-resume hidden><span>Continue</span> {ARROW}</a>
</header>
<main>
{body}
</main>
<footer class="foot">
<div class="wrap"><b>Reference shelf</b>{refs}</div>
</footer>
</div>
<script src="{theme(root, 'site.js')}"></script>
{extra}</body>
</html>
'''


def crumbs(trail):
    """trail is a list of (text, href); the last one has no href."""
    sep = '<span aria-hidden="true">›</span>'
    links = sep.join(f'<a href="{href}">{text}</a>' if href else f'<span>{text}</span>' for text, href in trail)
    return f'<nav class="crumbs" aria-label="Where you are">{links}</nav>'


def label(page):
    return f'{page["code"]} · {page["title"]}' if page['code'] else page['title']


def tabs(page, active):
    out = ''
    for n, (key, name) in enumerate(SECTIONS, 1):
        current = ' aria-current="page"' if key == active else ''
        out += f'<a href="{first_file(page, key)}"{current}><i>{n}</i>{name}</a>'
    return f'<nav class="tabs" aria-label="Sections of this page">{out}</nav>'


def rail(title, items, more=''):
    """items: (number, text, href, current), or a single text that heads the items after it."""
    rows = ''
    for item in items:
        if isinstance(item, str):
            rows += f'<li class="heads">{item}</li>'
            continue
        n, text, href, current = item
        mark = ' aria-current="true"' if current else ''
        rows += f'<li><a href="{href}"{mark}><i>{n}</i>{text}</a></li>'
    return (f'<aside class="rail"><div class="rail-box slab"><p>{title}</p>'
            f'<ol>{rows}{more}</ol></div></aside>')


def sheet(stamp, kicker, title, body, pager=''):
    mark = f'<span class="stamp">{stamp}</span>' if stamp else ''
    return (f'<div class="sheet"><article class="paper">{mark}\n<p class="kicker">{kicker}</p>\n'
            f'<h1>{title}</h1>\n{body}\n{pager}</article></div>')


def pager(back, on):
    """back and on are (text, href); on is the red one with the arrow."""
    left = f'<a class="btn slab" href="{back[1]}">{back[0]}</a>' if back else '<span></span>'
    right = f'<a class="btn go slab" href="{on[1]}">{on[0]} {ARROW}</a>' if on else ''
    return f'<div class="pager">{left}{right}</div>'


def results_side(title, groups, spy=False):
    """groups: (heading, file, [(label, formula)])."""
    out = ''
    for heading, file, found in groups:
        if not found:
            continue
        if heading:
            out += f'<p>{heading}</p>'
        rows = ''.join(f'<li><a href="{file}#r-{name}"><span>{formula}</span><i>({name})</i></a></li>'
                       for name, formula in found)
        out += f'<ul>{rows}</ul>'
    if not out:
        return ''
    watch = ' data-spy' if spy else ''
    return f'<aside class="side results"{watch}><p>{title}</p>{out}</aside>'


def page_shell(page, root, last, inner):
    shelf = page['shelf']
    trail = [(shelf['title'], '../index.html'), (f'{page["code"]} {page["title"]}'.strip(), 'index.html'), (last, None)]
    return (f'<div class="where wrap">{crumbs(trail)}<p class="title">{label(page)}</p></div>\n'
            f'<div class="cols wrap">\n{inner}\n</div>')


def scene_html(name):
    part = (ROOT / 'theme' / 'scenes' / f'{name}.html').read_text(encoding='utf-8')
    return re.sub(r'\{\{([\w-]+)\}\}', lambda m: (ROOT / 'theme' / 'cast' / f'{m.group(1)}.svg').read_text().strip(), part)


def put_scenes(text, names, steps=()):
    """Put each scene where its marker stands. Returns (text, the scripts the page then needs)."""
    for name in names:
        text = text.replace(f'<p>@@scene {name}@@</p>', scene_html(name))
    for n, figure in enumerate(steps, 1):      # the scenes that are written in the text file, which share one script
        text = text.replace(f'<p>@@steps {n}@@</p>', figure)
    return text, tuple(f'scenes/{name}.js' for name in dict.fromkeys(names + ['steps'] * bool(steps)))


# ---------------------------------------------------------------- pages

def write(path, text):
    path = OUT / path
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding='utf-8')


def build_home(shelves):
    boxes = ''
    for n, shelf in enumerate(shelves):
        start = '<span class="slip-stamp"><span class="stamp">Start here</span></span>' if n == 0 else ''
        boxes += (f'<div><a class="box" href="{shelf["slug"]}/index.html"><b>{shelf["title"]}</b>'
                  f'<i>{shelf["count"]}</i><span>{shelf["blurb"]}</span>{start}</a><div class="plank"></div></div>\n')
    notes = ''.join(f'<li class="card"><h3><span class="num">{n}</span>{name}</h3><p>{what}</p></li>\n'
                    for n, (name, what) in enumerate(ORDER_NOTES, 1))
    body = f'''<section class="hero wrap">
<div class="hero-words">
<h1>{TAGLINE}</h1>
<p>Ten shelves, from the basics to error correction and hardware. Every idea is told as a small story first, and the maths comes after it, one line at a time.</p>
<div class="btns"><a class="btn go slab" href="basics/index.html">Start with the basics {ARROW}</a><a class="btn slab" data-resume hidden><span>Continue</span></a></div>
</div>
<div class="hero-scene">{scene_html('lockers')}</div>
</section>
<section class="band wrap" id="shelves">
<h2>The ten shelves</h2>
<p>Everything on the site sits in one of these ten boxes.</p>
<div class="shelf">
{boxes}</div>
</section>
<section class="band wrap" style="padding-top:26px">
<h2>Every page follows the same order</h2>
<p>The story comes first. The maths waits in its own sections.</p>
<ol class="cards">
{notes}</ol>
</section>'''
    write('index.html', frame('', SITE, body))


def build_shelf(shelf):
    cards = ''
    for page in shelf['pages']:
        lists = page['lists']
        items = lists.get('Concepts') or next(iter(lists.values()), [])
        about = marks(plain(' · '.join(items)).replace(' (built)', '')) or page.get('note', '')
        code = f'<small>{page["code"]}</small> ' if page['code'] else ''
        state = status(page)
        quiet = ' quiet' if state == 'Planned' else ''
        cards += (f'<li><a class="card" href="{page["slug"]}/index.html"><b>{code}{page["title"]}</b>'
                  f'<p>{about}</p><span class="stamp{quiet}">{state}</span></a></li>\n')
    body = f'''<div class="where wrap">{crumbs([('Shelves', '../index.html#shelves'), (shelf['title'], None)])}
<h1>{shelf['title']}</h1>
<p class="lead">{shelf['count'].capitalize()}. {shelf['blurb']}.</p>
<ul class="files">
{cards}</ul>
</div>'''
    write(f'{shelf["slug"]}/index.html', frame('../', shelf['title'], body))


def planned(items):
    """A list from the sitemap, shown as lines that are not written yet."""
    rows = ''
    for item in items:
        m = re.match(r'(\d[\d.a-z]*(?: (?:to|and) \d\w*)?) (.+)', item)
        n, text = m.groups() if m else ('', item)
        rows += f'<li class="todo"><i>{n}</i><span>{marks(plain(text))}</span></li>'
    return f'<ol class="toc">{rows}</ol>'


def still_to_come(items):
    """What the site map plans next to the things it marks as built."""
    rest = [item for item in items if not item.endswith(' (built)')]
    return '<p class="kicker">Planned, not written yet</p>' + planned(rest) if rest and len(rest) < len(items) else ''


def build_front(page):
    """The front sheet of a page: its five sections and what is in each."""
    lists, folder = page['lists'], f'{page["shelf"]["slug"]}/{page["slug"]}'
    todo = '<p class="kicker">Planned, not written yet</p>'
    parts_planned = lists.get('Maths parts', [])
    blocks = {}

    if page['lessons']:
        rows = ''.join(row if row.startswith('<li>') else f'<li class="heads">{row}</li>' for row in grouped(
            page['lessons'], lambda n, lesson: f'<li><i>{lesson.get("mark", n)}</i><a href="concepts-{n}.html">{lesson["title"]}</a></li>'))
        if page['check']:
            rows += '<li><i></i><a href="check.html">Check yourself</a></li>'
        blocks['concepts'] = page['intro'] + f'<ol class="toc">{rows}</ol>' + still_to_come(lists.get('Concepts', []))
    elif 'Concepts' in lists:
        blocks['concepts'] = todo + planned(lists['Concepts'])

    if page['tools']:
        rows = ''.join(f'<li><i>{n}</i><a href="tools.html#{anchor}">{text}</a></li>' for anchor, n, text in page['tools']['outline'])
        if page['toolkit']:
            kit = (f'<li class="heads">{page["tools"]["kit"]}</li>'
                   + ''.join(f'<li><i>{part["mark"]}</i><a href="toolkit-{part["n"]}.html">{part["title"]}</a></li>' for part in page['toolkit']))
            rows = kit + f'<li class="heads">{page["tools"]["list"]}</li>{rows}' if page['tools']['list'] else kit
        blocks['tools'] = f'<ol class="toc">{rows}</ol>'
    elif 'Maths you need first' in lists:
        blocks['tools'] = todo + planned(lists['Maths you need first'])

    if page['maths'] or parts_planned:
        written = {part['n']: part for part in page['maths']}
        rows = ''
        for n in range(1, max(len(parts_planned), len(written)) + 1):
            if n in written:
                rows += f'<li><i>{n}</i><a href="maths-{n}.html">{written[n]["title"]}</a></li>'
            elif n <= len(parts_planned):
                text = re.sub(r'^\d+ ', '', parts_planned[n - 1])
                rows += f'<li class="todo"><i>{n}</i><span>{marks(plain(text))}</span><small>planned</small></li>'
        blocks['maths'] = f'<ol class="toc">{rows}</ol>' + still_to_come(lists.get('Maths', []))
    else:
        topic = lists.get('Maths of the topic') or lists.get('Maths')
        if topic:
            blocks['maths'] = todo + planned(topic)

    for kind in ('examples', 'practice'):
        if page[kind]:
            rows = ''.join(f'<li><i>{part["n"]}</i><a href="{kind}-{part["n"]}.html">{part["title"]}</a></li>' for part in page[kind])
            blocks[kind] = f'<ol class="toc">{rows}</ol>'

    extra = ''.join(f'<h2>{name}</h2>' + planned(items) for name, items in lists.items()
                    if name not in ('Concepts', 'Maths you need first', 'Maths of the topic', 'Maths', 'Maths parts'))
    inner, items = '', []
    for n, (key, name) in enumerate(SECTIONS, 1):
        if key not in blocks and (key in ('concepts', 'maths') or 'maths' not in blocks):
            continue
        body = blocks.get(key, '<p class="kicker">Comes with the maths</p>')
        inner += f'<h2 class="sec" id="{key}"><span class="num">{n}</span>{name}</h2>\n{body}\n'
        items.append((n, name, f'#{key}', False))

    notes = ''
    if 'note' in page:
        notes += f'<p>{page["note"]}</p>'
    if not inner and not extra and not notes:
        notes = '<p>Nothing is written here yet.</p>'

    side = rail('On this page', items) if items else ''
    main = sheet(status(page), page['shelf']['title'], label(page), notes + inner + extra)
    trail = [(page['shelf']['title'], '../index.html'), (page['name'], None)]
    body = (f'<div class="where wrap">{crumbs(trail)}</div>\n'
            f'<div class="cols front wrap">\n{side}\n<div class="mid">{main}</div>\n</div>')
    drawn = page.get('intro_drawings')         # an opening that moved in as finished HTML has looks of its own, and may have a drawing
    scripts = ('scenes/drawing.js', *(f'drawings/{name}.js' for name in drawn)) if drawn else ()
    write(f'{folder}/index.html', frame('../../', page['name'], body, scripts=scripts, styles=() if drawn is None else ('machines.css',)))


def grouped(lessons, item):
    """One item per lesson, with the name of the group before the first lesson of each group."""
    out, group = [], ''
    for n, lesson in enumerate(lessons, 1):
        if lesson.get('before'):               # a part of the guide that stands in another section
            out.append(lesson['before'])
        if lesson.get('group', '') != group:
            group = lesson['group']
            out.append(group)
        out.append(item(n, lesson))
    return out


def bare(title):
    return re.sub(r'<[^>]+>', '', title)


def plain_quotes(text):
    return text.replace('"', '&quot;')


def called(n, lesson):
    """How a button names a lesson: 'Lesson 3: Two bits', or as the guide itself numbers it."""
    if 'stamp' not in lesson:
        return f'Lesson {n}: {short(lesson["title"])}'
    step = re.match(r'(Step \w+) of|(Lesson \w+)$', lesson['stamp'])
    return (f'{step.group(1) or step.group(2)}: ' if step else '') + short(lesson['title'])


def build_lessons(page):
    folder = f'{page["shelf"]["slug"]}/{page["slug"]}'
    lessons, total = page['lessons'], len(page['lessons'])
    after = (('Check yourself', 'check.html') if page['check'] else ('Maths you need first', 'tools.html') if page['tools']
             else (f'All of {page["code"] or page["title"]}', 'index.html'))
    for n, lesson in enumerate(lessons, 1):
        items = grouped(lessons, lambda i, other: (other.get('mark', i), other['title'], f'concepts-{i}.html', i == n))
        more = '<li class="more"><a href="check.html">Check yourself</a></li>' if page['check'] else ''
        back = (called(n - 1, lessons[n - 2]), f'concepts-{n - 1}.html') if n > 1 else (f'All of {page["code"] or page["title"]}', 'index.html')
        on = (called(n + 1, lessons[n]), f'concepts-{n + 1}.html') if n < total else after
        text, scripts = put_scenes(lesson['html'], lesson['scenes'], lesson['steps'])
        scripts += moves(lesson)
        styles = styles_of(lesson) if 'stamp' in lesson else ()
        words = ''.join(f'<li class="word"><b>{w}</b><span>{inline(meaning)}</span></li>' for w, meaning in lesson['words'])
        side = f'<aside class="side"><p>Words in this lesson</p><ul>{words}</ul></aside>' if words else ''
        inner = (rail('Lessons in Concepts', items, more) + '\n<div class="mid">' + tabs(page, 'concepts')
                 + sheet(lesson.get('stamp') or f'Lesson {n} of {total}', 'Concepts', lesson['title'], text, pager(back, on)) + '</div>\n' + side)
        place = f'lesson {n}' if 'stamp' not in lesson else bare(called(n, lesson))
        where = (plain_quotes(f'{page["code"] or page["title"]}, {place}'), f'{folder}/concepts-{n}.html')
        write(f'{folder}/concepts-{n}.html',
              frame('../../', f'{bare(lesson["title"])} · {page["name"]}', page_shell(page, '../../', 'Concepts', inner), where, scripts, styles))

    if page['check']:
        asks = ''
        for item in re.findall(r'^\d+\. (.+)$', page['check'], flags=re.M):
            cut = item.rfind('?') + 1          # the question ends at its last question mark
            asks += (f'<li><p>{inline(item[:cut])}</p><details><summary class="tag">Show the answer</summary>'
                     f'<p>{inline(item[cut:].strip())}</p></details></li>\n')
        items = [(i, other['title'], f'concepts-{i}.html', False) for i, other in enumerate(lessons, 1)]
        more = '<li class="more"><a href="check.html" aria-current="true">Check yourself</a></li>'
        nxt = next((name, first_file(page, key)) for key, name in SECTIONS[1:] + [('', '')] if not key or '#' not in first_file(page, key))
        on = nxt if nxt[0] else (f'All of {page["code"] or page["title"]}', 'index.html')
        back = (f'Lesson {total}: {short(lessons[-1]["title"])}', f'concepts-{total}.html')
        inner = (rail('Lessons in Concepts', items, more) + '\n<div class="mid">' + tabs(page, 'concepts')
                 + sheet('Check', 'Concepts', 'Check yourself', f'<p>Answer each one in your head first, then open the answer.</p><ol class="asks">\n{asks}</ol>', pager(back, on)) + '</div>')
        write(f'{folder}/check.html', frame('../../', f'Check yourself · {page["name"]}', page_shell(page, '../../', 'Concepts', inner)))


def toolname(part):
    return (f'{part["stamp"].split(" of ")[0]}: ' if part['mark'] else '') + short(part['title'])


def build_maths(page):
    folder = f'{page["shelf"]["slug"]}/{page["slug"]}'
    home = (f'All of {page["code"] or page["title"]}', 'index.html')

    if page['tools']:
        tools = page['tools']
        items = [(n, text, f'#{anchor}', False) for anchor, n, text in tools['outline']]
        back = ('Check yourself', 'check.html') if page['check'] else home
        on = ('The maths', first_file(page, 'maths')) if page['maths'] else home
        heads, kit = tools.get('list', 'Tools'), page['toolkit']
        if kit:                                # the lessons of the toolkit stand on pages of their own, after this one
            listed = lambda now: [(part['mark'], part['title'], f'toolkit-{part["n"]}.html', part['n'] == now) for part in kit]
            tools['html'] = tools['html'].replace('<p>@@toolkit@@</p>', '@@toolkit@@').replace('@@toolkit@@', '<ol class="toc">' + ''.join(
                f'<li><i>{mark}</i><a href="{file}">{name}</a></li>' for mark, name, file, _ in listed(0)) + '</ol>')
            items = [*listed(0), heads, *items[1:]] if heads else listed(0)
            heads, on = tools['kit'], (toolname(kit[0]), 'toolkit-1.html')
            for i, part in enumerate(kit):
                before = (toolname(kit[i - 1]), f'toolkit-{i}.html') if i else ('Maths you need first', 'tools.html')
                after = (toolname(kit[i + 1]), f'toolkit-{i + 2}.html') if i + 1 < len(kit) else ('The maths', first_file(page, 'maths')) if page['maths'] else home
                inner = (rail(tools['kit'], listed(part['n'])) + '\n<div class="mid">' + tabs(page, 'tools')
                         + sheet(part['stamp'], 'Maths you need first', part['title'], part['html'], pager(before, after)) + '</div>\n'
                         + results_side('Results so far', [('', f'toolkit-{part["n"]}.html', part['results'])], spy=True))
                write(f'{folder}/toolkit-{part["n"]}.html', frame('../../', f'{bare(part["title"])} · {page["name"]}', page_shell(page, '../../', 'Maths you need first', inner), scripts=moves(part), styles=part['styles']))
        count = len(tools['outline'])
        inner = (rail(heads, items) + '\n<div class="mid">' + tabs(page, 'tools')
                 + sheet(tools.get('stamp', f'{count} tools'), 'Before the maths', 'Maths you need first', tools['html'], pager(back, on)) + '</div>\n'
                 + results_side('Rules so far', [('', 'tools.html', page['rules'])], spy=True))
        write(f'{folder}/tools.html', frame('../../', f'Maths you need first · {page["name"]}', page_shell(page, '../../', 'Maths you need first', inner), styles=tools.get('styles', ())))

    total = len(page['lists'].get('Maths parts', [])) or len(page['maths'])
    names = {'maths': 'The maths', 'examples': 'Worked examples', 'practice': 'Practice'}
    for kind in names:
        for part in page[kind]:
            n = part['n']
            maths = next((p for p in page['maths'] if p['n'] == n), None)
            title = part['title'] or (maths['title'] if maths else names[kind])
            stamp = f'Part {n} of {total}' if total > 1 else f'Part {n}'
            results = ('' if kind == 'maths' else f'Results of part {n}', f'maths-{n}.html', maths['results'] if maths else [])
            # a part can name the last tool it needs (tools: 4 at its top); without that, every rule is listed
            last = maths['tools'] if maths and maths['tools'] else float('inf')
            rules = ('Rules from the tools', 'tools.html', [r for r in page['rules'] if page['rule_tool'].get(r[0], 0) <= last])
            if kind == 'maths':
                back = ('Maths you need first', 'tools.html') if page['tools'] else home
                on = ('Worked examples', f'examples-{n}.html') if any(p['n'] == n for p in page['examples']) else home
                side = results_side('Results so far', [results], spy=True)
                heading = f'Steps in part {n}'
            elif kind == 'examples':
                back = ('The maths', f'maths-{n}.html')
                on = ('Practice', f'practice-{n}.html') if any(p['n'] == n for p in page['practice']) else home
                side = results_side('Keep these in view', [results, rules])
                heading = f'Examples in part {n}'
            else:
                back = ('Worked examples', f'examples-{n}.html')
                next_part = any(p['n'] == n + 1 for p in page['maths'])     # the practice of one part leads on to the next
                on = (f'The maths, part {n + 1}', f'maths-{n + 1}.html') if next_part else home
                side = results_side('Keep these in view', [results, rules])
                heading = f'Practice, part {n}'
            items = [item if isinstance(item, str) else (item[1], item[2], f'#{item[0]}', False) for item in part['outline']]
            body, scripts = put_scenes(part['html'], part['scenes'], part['steps'])
            scripts += moves(part)
            inner = (rail(heading, items) + '\n<div class="mid">' + tabs(page, kind)
                     + sheet(stamp, f'{names[kind]} · {part["lesson"]}' if part.get('lesson') else names[kind], title, body, pager(back, on)) + '</div>\n' + side)
            write(f'{folder}/{kind}-{n}.html', frame('../../', f'{names[kind]}, part {n} · {page["name"]}',
                                                     page_shell(page, '../../', names[kind], inner), scripts=scripts, styles=part.get('styles', ())))


def build_glossary(page, shelves):
    """Every word of every lesson and of every guide, by its first letter. A word that several pages explain stands once, with all their lines."""
    words = {}
    def add(word, meaning, where, href):
        words.setdefault(re.sub(r'<[^>]+>', '', word).lower(), [re.sub('^[a-z]', lambda m: m.group().upper(), word), []])[1].append(f'<dd>{meaning} <a href="{href}">{where}</a></dd>')
    for shelf in shelves:
        for other in shelf['pages']:
            home = f'../../{shelf["slug"]}/{other["slug"]}/'
            for n, lesson in enumerate(other.get('lessons', []), 1):
                for word, meaning in lesson['words']:
                    add(word, inline(meaning), f'{other["code"] or other["title"]}, lesson {n}', f'{home}concepts-{n}.html')
                for word, meaning in lesson.get('terms', []):
                    meaning = re.sub(r'href="(?!http)([^"]+)"', lambda m: f'href="{posixpath.normpath(home + m.group(1))}"', meaning)
                    add(word, meaning, other['title'], f'{home}concepts-{n}.html')
    letters = {}
    for key in sorted(words, key=lambda k: (not k[0].isalpha() or k[0] > 'z', k)):          # signs, numbers and Greek letters come last
        letters.setdefault(key[0].upper() if 'a' <= key[0] <= 'z' else 'Signs', []).append(words[key])
    used, body = set(), ''
    for letter, entries in letters.items():
        rows = ''
        for word, lines in entries:
            name = slug(re.sub(r'<[^>]+>', '', word)) or 'sign'
            while name in used:
                name += '-2'
            used.add(name)
            rows += f'<dt id="{name}">{word}</dt>{"".join(lines)}\n'
        body += f'<h2 id="letter-{letter.lower()}">{letter}</h2>\n<dl class="gloss">\n{rows}</dl>\n'
    jump = ''.join(f'<a href="#letter-{letter.lower()}">{letter}</a>' for letter in letters)
    body = (f'<p>{len(words)} words so far. Each one links back to the page that explains it.</p>\n'
            f'<nav class="az" aria-label="First letters">{jump}</nav>\n{body}')
    trail = [('Reference', '../index.html'), ('Glossary', None)]
    main = (f'<div class="where wrap">{crumbs(trail)}</div>\n<div class="cols front wrap"><div class="mid">'
            + sheet('', 'Reference', 'Glossary', body) + '</div></div>')
    write('reference/glossary/index.html', frame('../../', 'Glossary', main))


def main():
    shelves = [read_shelf(path) for path in sorted((ROOT / 'sitemap').glob('*.md'))]
    if OUT.exists():
        shutil.rmtree(OUT)
    shutil.copytree(ROOT / 'theme', OUT / 'theme', ignore=shutil.ignore_patterns('*.html', 'cast'))
    (OUT / '.nojekyll').write_text('')      # tells GitHub Pages to serve the files as they are

    # Browsers refuse to load a mask image from a folder opened straight off the disk,
    # and a missing mask hides the stamp it should only wear down. Inlining it avoids that.
    ink = base64.b64encode((ROOT / 'theme' / 'img' / 'ink.png').read_bytes()).decode()
    with open(OUT / 'theme' / 'site.css', 'a', encoding='utf-8') as css:
        css.write(f'\n:root {{ --worn: url("data:image/png;base64,{ink}"); }}\n')
    (OUT / 'theme' / 'img' / 'ink.png').unlink()

    pages = [page for shelf in shelves for page in shelf['pages']]
    for page in pages:
        load(page)
    build_home(shelves)
    for shelf in shelves:
        build_shelf(shelf)
    for page in pages:
        if page['slug'] == 'glossary':
            build_glossary(page, shelves)
            continue
        build_front(page)
        build_lessons(page)
        build_maths(page)
    print(f'{len(list(OUT.rglob("*.html")))} pages in {OUT.name}/')


if __name__ == '__main__':
    main()

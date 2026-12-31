"""Draw the scenes that are written in the text files.

An examples file has one '::: steps' block under the opening paragraph of each example.
The block lists the pieces of the scene, one per line: the step in which the piece comes
onto the stage, what it is, where it stands and what is on it. Step 0 is the question,
1, 2, 3 and so on are the numbered lines of the example, and A is the answer.
A lesson or a maths part can hold a '::: story' block, which is the same thing with
steps of its own, counted from 0, and no lines to follow.
notes/writing-guide.md has a list of all the pieces.

Places and sizes are in cqi, hundredths of the width of the scene, so a scene keeps its
proportions on a phone. The inside of a stage is 86.8 cqi wide.
"""
import math
import re
from pathlib import Path

CAST = Path(__file__).parent / 'theme' / 'cast'
TILE = 6.6           # how high a number tile is
GAP = .8             # between two tiles
EDGE = 1.8           # from the bracket of a table to its first tile
BADGE = 4.8          # how wide the round badge of an error is
DIAL = '<svg viewBox="0 0 24 16"><path d="M3 14a9 9 0 0 1 18 0M12 14l6-9"/></svg>'


def cqi(**sizes):
    """left=3, top=4.5 as inline style."""
    return ';'.join(f'{name}:{value:.2f}'.rstrip('0').rstrip('.') + 'cqi' for name, value in sizes.items())


def number(text):
    return float(text.replace('−', '-').replace(',', ''))


def spots(text):
    """'46 4 36 26/3.5' as four numbers and the whole that the last of them stands for, which is 1 if it is not given."""
    text, _, whole = text.partition('/')
    return *map(float, text.split()), float(whole or 1)


def tile_width(cells):
    """Wide enough for the longest number in a column, on a phone as well."""
    return max(6.2, 2 * max(len(re.sub(r'[ .]', '', c)) + c.count('.') * .5 + c.count(' ') * .4 for c in cells) + 2.8)


class Piece:
    """One thing on the stage, with the time it comes and the time it goes."""

    def __init__(self, look, style='', inner='', start=None, end=None, kids=(), tag='span'):
        self.look, self.style, self.inner, self.tag = look, style, inner, tag
        self.start, self.end = start, end      # (step, pose within the step); end is None for a piece that stays
        self.kids = list(kids)
        self.lit = []                          # (colour, start, end)
        self.cells = {}                        # the parts of it that a 'lit' line can name

    def everything(self):
        yield self
        for kid in self.kids:
            yield from kid.everything()


class Scene:
    def __init__(self, high, block, last, text, story=False):
        self.high, self.last, self.text, self.story = high, last, text, story
        self.pieces, self.named = [], {}
        self.sums, self.says, self.note, self.caption = [], {}, None, ''
        self.ball = self.scale = self.venn = self.circuit = None
        for line in block:
            if line.startswith('cap '):
                self.caption = text(line[4:])
                continue
            when, kind, rest = (line.split(' ', 2) + [''])[:3]
            kind, _, name = kind.partition('#')
            start, end = self.time(when)
            made = getattr(self, 'add_' + kind)(rest, start, end)
            if name:
                self.named[name] = made
        steps = list(range(self.last + 1))
        assert sorted(self.says) == steps, f'steps {steps} need a line each, found {sorted(self.says)}: {block[:2]}'

    # ---------------------------------------------------------------- times

    def time(self, when):
        """'3' is from step 3 on, '3-5' is steps 3 to 5, '3.2' is the second move after the start of step 3."""
        def one(text, ending):
            step, _, pose = text.partition('.')
            step = self.last if step == 'A' else int(step)
            return step, int(pose) if pose else (math.inf if ending else 0)
        first, dash, second = when.partition('-')
        return one(first, False), one(second, True) if dash else None

    def poses(self):
        times = {(step, 0) for step in range(self.last + 1)}
        for piece in self.all_pieces():
            times |= {piece.start} if piece.start else set()
            times |= {start for _, start, _ in piece.lit}
        return sorted(times)

    def all_pieces(self):
        for piece in self.pieces + self.sums + ([self.note] if self.note else []):
            yield from piece.everything()

    # ---------------------------------------------------------------- drawing

    def html(self, number_on_page):
        poses = self.poses()
        final = len(poses) - 1

        def span(start, end):
            first = poses.index(start)
            until = max(i for i, t in enumerate(poses) if t <= end) if end else final
            return first, until

        def draw(piece):
            look, data = piece.look, ''
            if piece.start:
                first, until = span(piece.start, piece.end)
                data += f' data-on="{first}"' if until == final else f' data-on="{first} {until}"'
                look += '' if until == final else ' hide'
            if piece.lit:
                ranges = [(colour, *span(start, end)) for colour, start, end in piece.lit]
                data += ' data-lit="' + ' '.join(f'{colour}:{a}:{b}' for colour, a, b in ranges) + '"'
                look += ''.join(f' lit-{colour}' for colour, a, b in ranges if b == final)
            style = f' style="{piece.style}"' if piece.style else ''
            inner = piece.inner + ''.join(draw(kid) for kid in piece.kids)
            return f'<{piece.tag} class="{look.strip()}"{data}{style}>{inner}</{piece.tag}>'

        stops = [max(i for i, t in enumerate(poses) if t[0] == step) for step in range(self.last + 1)]
        says = ''.join(f'<li>{self.says[step]}</li>' for step in range(self.last + 1))
        note = draw(self.note) if self.note else ''
        sums = ''.join(draw(p) for p in self.sums)
        sums = f'<div class="k-sums" aria-hidden="true">{sums}</div>\n' if sums else ''
        kind = ' data-story' if self.story else ''
        return (f'<figure data-scene="steps"{kind} id="scene-{number_on_page}" data-stops="{" ".join(map(str, stops))}">\n'
                f'<div class="scene">\n<div class="scene-box slab">\n<div class="stage flat">\n'
                f'<div class="kit" aria-hidden="true" style="height:{self.high}cqi">\n'
                + '\n'.join(draw(p) for p in self.pieces)
                + f'\n</div>\n{sums}</div>\n</div>\n{note}\n</div>\n<ol class="script" hidden>{says}</ol>\n'
                + (f'<figcaption>{self.caption}</figcaption>\n' if self.caption else '') + '</figure>')

    def add(self, *args, **more):
        piece = Piece(*args, **more)
        self.pieces.append(piece)
        return piece

    def lettering(self, text):
        """Text for the middle of a piece. A piece centres each of its parts by itself, so a text with marks in it goes in as one part."""
        out = self.text(text)
        return f'<span>{out}</span>' if '<' in out else out

    def place(self, text):
        """'12' is a left edge, '~12' a middle and '<12' a right edge."""
        side = {'~': ' k-mid', '<': ' k-end'}.get(text[0], '')
        return (float(text[1:]) if side else float(text)), side

    # ---------------------------------------------------------------- words, signs and slips

    def add_says(self, rest, start, end):
        self.says[start[0]] = rest

    def add_note(self, rest, start, end):
        self.note = Piece('scene-note', inner=self.text(rest), start=start, end=end)

    def add_sum(self, rest, start, end):
        """The line of the example that is being worked out, on the slip under the picture."""
        self.sums.append(Piece('k-sum', inner=self.lettering(rest), start=start, end=end or (start[0], math.inf)))

    def add_word(self, rest, start, end, look='k-word'):
        x, y, text = rest.split(' ', 2)
        x, side = self.place(x)
        return self.add(look + side, cqi(left=x, top=float(y)), self.text(text), start, end)

    def add_card(self, rest, start, end):
        return self.add_word(rest, start, end, 'k-card')

    def add_sign(self, rest, start, end):
        return self.add_word('~' + rest, start, end, 'k-sign')

    def add_box(self, rest, start, end):
        x, y, w, h, colour, text = (rest.split(' ', 5) + [''])[:6]
        return self.add(f'k-box c-{colour}', cqi(left=float(x), top=float(y), width=float(w), height=float(h)), self.lettering(text), start, end)

    def add_who(self, rest, start, end):
        x, y, w, name = rest.split(' ')
        return self.add('k-who', cqi(left=float(x), top=float(y), width=float(w)), (CAST / f'{name}.svg').read_text(encoding='utf-8').strip(), start, end)

    # ---------------------------------------------------------------- qubits, strings of letters and circuits

    def add_disc(self, rest, start, end):
        """disc X Y SIZE colour [text]: a qubit of a code. X and Y are its middle."""
        x, y, size, colour, text = (rest.split(' ', 4) + [''])[:5]
        x, y, size = float(x), float(y), float(size)
        return self.add(f'k-disc c-{colour}', cqi(left=x - size / 2, top=y - size / 2, width=size, height=size), self.lettering(text), start, end)

    def badge(self, x, y, text, colour, start, end):
        return self.add('k-badge' + (' repair' if colour == 'g' else ''), cqi(left=x, top=y, width=BADGE, height=BADGE), self.lettering(text), start, end)

    def add_badge(self, rest, start, end):
        """badge X Y TEXT [g]: a small round badge for an error, or a green one for a repair. X and Y are its middle."""
        x, y, text, colour = (rest.split(' ') + ['r'])[:4]
        return self.badge(float(x), float(y), text, colour, start, end)

    def add_strings(self, rest, start, end):
        """strings X Y SIZE/GAP | XZZXI ; 2:IXZZX: rows of letters or bits. A space in a row leaves a wider gap."""
        spot, rows = rest.split(' | ', 1)
        x, *spot = spot.split(' ')
        y, size, gap = spots(' '.join(spot))
        rows = rows.split(' ; ')
        x, side = self.place(x)
        if side:
            letters = re.sub(r'^[\dA][\d.A-]*:', '', rows[0])
            wide = len(letters.replace(' ', '')) * (size + gap) - gap + letters.count(' ') * 1.6
            x -= wide / 2 if side == ' k-mid' else wide
        whole = Piece('')
        for r, row in enumerate(rows, 1):
            at = re.match(r'([\dA][\d.A-]*):', row)
            begin, stop = self.time(at.group(1)) if at else (start, end)
            left, kids = 0, []
            for letter in row[at.end():] if at else row:
                if letter == ' ':
                    left += 1.6
                    continue
                kids.append(Piece(f'k-let l-{letter.lower()}', cqi(left=left, top=0, width=size, height=size), letter, tag='i'))
                whole.cells[f'{r}.{len(kids)}'] = kids[-1]
                left += size + gap
            whole.cells[str(r)] = self.add('k-row', cqi(left=x, top=y + (r - 1) * (size + gap), width=left - gap, height=size), '', begin, stop, kids)
        return whole

    def add_wires(self, rest, start, end):
        """wires X Y WIDTH GAP COLUMNS | name ; name: one line for each qubit of a circuit, and time runs to the right."""
        spot, names = rest.split(' | ', 1)
        x, y, w, gap, cols = map(float, spot.split(' '))
        self.circuit = lambda col, row: (x + w * (float(col) - .5) / cols, y + gap * (float(row) - 1))
        for r, name in enumerate(names.split(' ; ')):
            self.add('k-wire', cqi(left=x, top=y + gap * r, width=w), start=start, end=end)
            if name != '-':
                self.add_word(f'<{x - 1:.2f} {y + gap * r - 1.65:.2f} {name}', start, end)

    def add_gate(self, rest, start, end):
        """gate COLUMN ROW TEXT [colour]: a box on a wire, or over several wires if ROW is something like 1-3."""
        col, row, text, colour = (rest.split(' ') + ['y'])[:4]
        first, _, final = row.partition('-')
        x, y = self.circuit(col, first)
        low = self.circuit(col, final or first)[1]
        wide = max(6.2, 1.9 * len(text) + 2)
        return self.add(f'k-box c-{colour}', cqi(left=x - wide / 2, top=y - 2.9, width=wide, height=low - y + 5.8), self.lettering(text), start, end)

    def add_cnot(self, rest, start, end):
        """cnot COLUMN CONTROL TARGET, the last two as numbers of wires."""
        col, control, target = rest.split(' ')
        x, y = self.circuit(col, control)
        goal = self.circuit(col, target)[1]
        top = min(y, goal)
        return self.add('k-cnot', cqi(left=x, top=top), '', start, end, [
            Piece('k-down', cqi(top=0, height=abs(goal - y)), tag='i'), Piece('k-ctl', cqi(top=y - top), tag='i'), Piece('k-tgt', cqi(top=goal - top), tag='i')])

    def add_read(self, rest, start, end):
        """read COLUMN ROW [answer]: a reading along Z, with a dial on it or with the answer that came out."""
        col, row, *answer = rest.split(' ')
        x, y = self.circuit(col, row)
        return self.add('k-box c-i' + ('' if answer else ' k-dial'), cqi(left=x - 3.1, top=y - 2.9, width=6.2, height=5.8), answer[0] if answer else DIAL, start, end)

    def add_flaw(self, rest, start, end):
        """flaw COLUMN ROW TEXT [g]: a badge on a wire."""
        col, row, text, colour = (rest.split(' ') + ['r'])[:4]
        return self.badge(*self.circuit(col, row), text, colour, start, end)

    # ---------------------------------------------------------------- tables of numbers

    def table_size(self, rows, width=None):
        widths = [width or tile_width(col) for col in zip(*rows)]
        return widths, sum(widths) + GAP * (len(widths) - 1) + 2 * EDGE, len(rows) * (TILE + GAP) - GAP

    def draw_table(self, x, y, cells, start, end, one_by_one=False, width=None, label=''):
        rows = [[c.strip() for c in row.split(',')] for row in cells.split(';')]
        widths, w, h = self.table_size(rows, width)
        table = self.add('k-tab', cqi(left=x, top=y, width=w, height=h), start=start, end=end)
        for r, row in enumerate(rows):
            for c, cell in enumerate(row):
                left = EDGE + sum(widths[:c]) + GAP * c
                tile = Piece('k-tile', cqi(left=left, top=r * (TILE + GAP), width=widths[c]), self.lettering(cell), tag='i')
                if one_by_one:
                    tile.start = start[0], start[1] + 1 + len(table.cells)
                    tile.end = end
                table.cells[f'{r + 1}{c + 1}'] = tile
                table.kids.append(tile)
        if label:
            self.add('k-word k-mid', cqi(left=x + w / 2, top=y - 4.3), self.text(label), start, end)
        return table, w

    def add_tab(self, rest, start, end):
        """tab X Y [[a, b; c, d]] [seq] [w=10] [| label]"""
        x, y, cells, more, label = re.fullmatch(r'(\S+) (\S+) \[\[(.+?)\]\]((?: seq| w=[\d.]+)*)(?: \| (.+))?', rest).groups()
        width = re.search(r'w=([\d.]+)', more)
        return self.draw_table(float(x), float(y), cells, start, end, 'seq' in more, float(width.group(1)) if width else None, label)[0]

    def add_eq(self, rest, start, end):
        """eq X Y [[..]]"label" + [[..]]#name = [[..]]@3: tables in a row, landing one after the other."""
        x, y, line = rest.split(' ', 2)
        parts = re.findall(r'\[\[(.+?)\]\](?:#(\w+))?(?:"([^"]*)")?(?:@(\S+))?|([^\[]+)', line)
        x, side = self.place(x)
        signs = lambda s: 3.4 + 2.1 * len(s.strip())
        if side:
            total = sum(self.table_size([[c.strip() for c in r.split(',')] for r in cells.split(';')])[1] if cells else signs(sign)
                        for cells, _, _, _, sign in parts)
            x -= total / 2 if side == ' k-mid' else total
        pose, waiting, when = 0, None, (start, end)
        for cells, name, label, at, sign in parts:
            if not cells:
                waiting = sign
                continue
            if at:
                when, pose = self.time(at), 0
            now = when[0][0], when[0][1] + pose
            if waiting:
                w = signs(waiting)
                rows = cells.count(';') + 1
                self.add('k-sign k-mid', cqi(left=x + w / 2, top=float(y) + (rows * (TILE + GAP) - GAP) / 2 - 2.6), self.text(waiting.strip()), now, when[1])
                x += w
                waiting = None
            table, w = self.draw_table(x, float(y), cells, now, when[1], label=label)
            if name:
                self.named[name] = table
            x += w
            pose += 1

    def add_lit(self, rest, start, end):
        """lit NAME [colour] [which cells or parts]: they get a coloured ground or a frame, by default in this step only."""
        words = rest.split()
        target = self.named[words[0]]
        colour = words[1] if len(words) > 1 and words[1].isalpha() else 'y'
        chosen = [w for w in words[1:] if not w.isalpha()] or list(target.cells)
        for piece in [target.cells[key] for key in chosen] or [target]:
            piece.lit.append((colour, start, end or (start[0], math.inf)))

    # ---------------------------------------------------------------- bars, columns and rows of tiles

    def part(self, text, start, end):
        """'4:0.25 b text': from step 4 on, a value, its colour and what is written on it."""
        at = re.match(r'([\dA][\d.A-]*):', text)
        if at:
            text = text[at.end():]
            start, end = self.time(at.group(1))
        value, colour, words = (text.split(' ', 2) + [None])[:3]
        words = value if words is None else words
        return number(value), colour, '' if words == '-' else words, start, end

    def add_bar(self, rest, start, end):
        """bar X Y WIDTH[/WHOLE] | name | 0.75 y ; 0.25 b"""
        spot, *name, parts = rest.split(' | ')
        x, y, w, whole = spots(spot)
        if name:
            self.add('k-word', cqi(left=x, top=y), self.text(name[0]), start, end)
            y += 3.6
        bar = self.add('k-rail', cqi(left=x, top=y, width=w), start=start, end=end)
        for n, part in enumerate(parts.split(' ; '), 1):
            value, colour, words, begin, stop = self.part(part, start, end)
            size = w * value / whole
            fits = 1.9 * len(words) + 1 < size
            kids = [Piece('k-out', inner=self.text(words))] if words and not fits else []
            bar.cells[str(n)] = self.add(f'k-part c-{colour}', cqi(left=x, top=y, width=size), self.lettering(words) if fits else '', begin, stop, kids)
            x += size
        return bar

    def add_cols(self, rest, start, end):
        """cols X Y WIDTH HIGH/WHOLE | 0.64 y 0.64 / 1 ; ...: columns on a floor, with the value above and a name below."""
        spot, parts = rest.split(' | ', 1)
        x, y, w, h, whole = spots(spot)
        parts = parts.split(' ; ')
        each = (w - 1.6 * (len(parts) - 1)) / len(parts)
        floor = self.add('k-floor', cqi(left=x - .8, top=y + h, width=w + 1.6), start=start, end=end)
        for n, part in enumerate(parts, 1):
            part, _, name = part.partition(' / ')
            value, colour, words, begin, stop = self.part(part, start, end)
            left, size = x + (n - 1) * (each + 1.6), h * value / whole
            floor.cells[str(n)] = self.add(f'k-col c-{colour}', cqi(left=left, top=y + h - size, width=each, height=size), '', begin, stop,
                                           [Piece('k-top', inner=self.text(words))] if words else [])
            if name:
                self.add('k-word k-mid', cqi(left=left + each / 2, top=y + h + 1.1), self.text(name), start, end)
        return floor

    def add_blocks(self, rest, start, end):
        """blocks X Y WIDTH HIGH/WHOLE | chance bits colour [text] ; ...: as wide as the chance and as high as the bits."""
        spot, parts = rest.split(' | ', 1)
        x, y, w, h, whole = spots(spot)
        for n, part in enumerate(parts.split(' ; ')):
            chance, bits = part.split(' ', 1)
            value, colour, words, _, _ = self.part(bits, start, end)
            wide, size = w * number(chance), h * value / whole
            self.add(f'k-col c-{colour}', cqi(left=x, top=y + h - size, width=wide, height=size), '',
                     (start[0], start[1] + n), end, [Piece('k-top', inner=self.text(words))] if words else [])
            x += wide

    def add_dots(self, rest, start, end):
        """dots X Y COLUMNS SIZE/GAP | y8 r1: the same as grid with round ones, for qubits."""
        return self.add_grid(rest, start, end, 'k-dot round')

    def add_grid(self, rest, start, end, look='k-dot'):
        """grid X Y COLUMNS SIZE/GAP | y8 b2: small tiles in rows, here eight yellow ones and two blue ones."""
        spot, letters = rest.split(' | ')
        x, y, cols, size, gap = spots(spot)
        cols = int(cols)
        colours = [c for c, times in re.findall(r'([a-z_])(\d+)', letters) for _ in range(int(times))]
        rows = math.ceil(len(colours) / cols)
        kids = [Piece(f'{look} c-{colour}', cqi(left=n % cols * (size + gap), top=n // cols * (size + gap), width=size, height=size), tag='i')
                for n, colour in enumerate(colours)]
        self.add('k-grid', cqi(left=x, top=y, width=cols * (size + gap) - gap, height=rows * (size + gap) - gap), start=start, end=end, kids=kids)

    def add_pair(self, rest, start, end):
        """pair X Y WIDTH linked|loose: two qubits, joined by a bar when they are a perfect pair."""
        x, y, w, how = rest.split(' ')
        return self.add(f'k-pair {how}', cqi(left=float(x), top=float(y), width=float(w)), start=start, end=end)

    def add_pairs(self, rest, start, end):
        """pairs X Y COLUMNS | linked8 loose2: that many pairs, in rows."""
        spot, kinds = rest.split(' | ')
        x, y, cols = spot.split(' ')
        each = [how for how, times in re.findall(r'([a-z]+)(\d+)', kinds) for _ in range(int(times))]
        for n, how in enumerate(each):
            self.add_pair(f'{float(x) + n % int(cols) * 8.2:.2f} {float(y) + n // int(cols) * 5:.2f} 6.6 {how}', start, end)

    # ---------------------------------------------------------------- lines and scales

    def line(self, look, x1, y1, x2, y2, start, end):
        long, turn = math.hypot(x2 - x1, y2 - y1), math.degrees(math.atan2(y2 - y1, x2 - x1))
        return self.add(look, cqi(left=x1, top=y1, width=long) + f';--t:{turn:.2f}deg', start=start, end=end)

    def add_stick(self, rest, start, end):
        """stick X1 Y1 X2 Y2 [colour] [dash] [thick]"""
        x1, y1, x2, y2, *look = rest.split(' ')
        kinds = [c for c in look if c in ('dash', 'thick')]
        colour = next((c for c in look if c not in kinds), 'p')
        return self.line(' '.join(['k-stick', f'c-{colour}', *kinds]), float(x1), float(y1), float(x2), float(y2), start, end)

    def add_wedge(self, rest, start, end):
        x, y, w, h, colour = rest.split(' ')
        return self.add(f'k-wedge c-{colour}', cqi(left=float(x), top=float(y), width=float(w), height=float(h)), start=start, end=end)

    def add_scale(self, rest, start, end):
        """scale X Y WIDTH LOW HIGH | 0 0.5 1: a line with numbers under it."""
        spot, ticks = rest.split(' | ')
        x, y, w, low, high = map(number, spot.split(' '))
        self.scale = lambda v: x + w * (v - low) / (high - low), y
        self.add('k-floor', cqi(left=x, top=y, width=w), start=start, end=end)
        for tick in ticks.split(' '):
            self.add('k-tick', cqi(left=self.scale[0](number(tick)), top=y), f'<b>{tick}</b>', start, end)

    def add_mark(self, rest, start, end):
        """mark VALUE HEIGHT colour text: a flag on the last scale, HEIGHT above the line."""
        value, up, colour, text = (rest.split(' ', 3) + [''])[:4]
        x, y = self.scale[0](number(value)), self.scale[1]
        return self.add(f'k-flag c-{colour}', cqi(left=x, top=y - float(up), height=float(up)), start=start, end=end,
                        kids=[Piece('k-card k-mid', inner=self.text(text))] if text else [])

    # ---------------------------------------------------------------- the three circles of the Hamming code

    PLACES = {'m1': (-10.8, 27.3), 'm2': (10.8, 27.3), 'm3': (0, 46), 'm4': (0, 33.3), 'c1': (0, 8), 'c2': (-21, 46), 'c3': (21, 46)}

    def add_venn(self, rest, start, end):
        """venn X Y SIZE: the three circles, 64 wide and 60 high at size 1. A 'lit' line can name the circles 1, 2 and 3."""
        x, y, size = map(float, rest.split(' '))
        self.venn = x + 32 * size, y, size
        whole = Piece('')
        for n, (dx, dy, colour) in enumerate(((0, 20, 'y'), (-12, 40, 'l'), (12, 40, 'g')), 1):
            whole.cells[str(n)] = self.add(f'k-circle c-{colour}', cqi(left=x + (32 + dx - 20) * size, top=y + (dy - 20) * size,
                                                                       width=40 * size, height=40 * size), start=start, end=end)
        return whole

    def add_bit(self, rest, start, end):
        """bit PLACE VALUE: a bit in the last three circles. m1 to m4 are the message bits and c1 to c3 the check bits."""
        place, value = rest.split(' ')
        x, y, size = self.venn
        dx, dy = self.PLACES[place]
        wide = 7.4 * size
        return self.add('k-bit' + (' check' if place[0] == 'c' else ''),
                        cqi(left=x + dx * size - wide / 2, top=y + dy * size - wide / 2, width=wide, height=wide), value, start, end)

    def add_qubit(self, rest, start, end):
        """qubit PLACE TEXT [colour]: a qubit at one of the seven places of the last three circles."""
        place, text, colour = (rest.split(' ') + ['y'])[:3]
        x, y, size = self.venn
        dx, dy = self.PLACES[place]
        return self.add_disc(f'{x + dx * size:.2f} {y + dy * size:.2f} {8 * size:.2f} {colour} {text}', start, end)

    def add_fault(self, rest, start, end):
        """fault PLACE TEXT [g]: a badge on the qubit at that place of the three circles."""
        place, text, colour = (rest.split(' ') + ['r'])[:3]
        x, y, size = self.venn
        dx, dy = self.PLACES[place]
        return self.badge(x + (dx + 5.2) * size, y + (dy - 4.6) * size, text, colour, start, end)

    # ---------------------------------------------------------------- the ball of states, from the front

    def add_ball(self, rest, start, end):
        """ball X Y RADIUS: 0 at the top, 1 at the bottom, plus at the right, minus at the left."""
        x, y, r = map(float, rest.split(' '))
        self.ball = x, y, r
        self.add('k-ball', cqi(left=x - r, top=y - r, width=2 * r, height=2 * r), start=start, end=end)
        for name, dx, dy in (('0', 0, -1), ('1', 0, 1), ('+', 1, 0), ('−', -1, 0)):
            self.add('k-pole', cqi(left=x + dx * r, top=y + dy * r), name, start, end)

    def add_map(self, rest, start, end):
        """map X Y RADIUS: a square from -1 to 1 for two scores. Everything that goes on a ball can go on it."""
        x, y, r = map(float, rest.split(' '))
        self.ball = x, y, r
        return self.add('k-map', cqi(left=x - r, top=y - r, width=2 * r, height=2 * r), start=start, end=end)

    def spot(self, x, z):
        cx, cy, r = self.ball
        return cx + number(x) * r, cy - number(z) * r

    def add_arrow(self, rest, start, end):
        """arrow X Z [colour]: from the centre of the last ball. It stops short of a pole, so that the head can be seen."""
        x, z, colour = (rest.split(' ') + ['p'])[:3]
        cx, cy, r = self.ball
        tip = self.spot(x, z)
        long = math.dist((cx, cy), tip)
        if min(math.dist(tip, (cx + dx * r, cy + dy * r)) for dx, dy in ((0, 1), (0, -1), (1, 0), (-1, 0))) < 1.2:
            long -= 2.4
        turn = math.degrees(math.atan2(tip[1] - cy, tip[0] - cx))
        return self.add(f'k-arr c-{colour}', cqi(left=cx, top=cy, width=max(long - 2.6, 0)) + f';--t:{turn:.2f}deg', start=start, end=end)

    def add_seg(self, rest, start, end):
        """seg X1 Z1 X2 Z2 [colour]: a straight line between two points of the ball."""
        x1, z1, x2, z2, colour = (rest.split(' ') + ['r'])[:5]
        return self.line(f'k-stick c-{colour}', *self.spot(x1, z1), *self.spot(x2, z2), start, end)

    def add_axis(self, rest, start, end):
        """axis X Z: the direction of a reading, as a dashed line through the centre."""
        x, z = map(number, rest.split(' '))
        size = math.hypot(x, z) / 1.12
        return self.line('k-stick c-p dash', *self.spot(str(-x / size), str(-z / size)), *self.spot(str(x / size), str(z / size)), start, end)

    def add_shadow(self, rest, start, end):
        """shadow X Z LONG [colour]: what an arrow throws on the direction (X, Z)."""
        x, z, long, colour = (rest.split(' ') + ['r'])[:4]
        x, z, long = number(x), number(z), number(long)
        size = math.hypot(x, z)
        return self.line(f'k-stick thick c-{colour}', *self.spot('0', '0'), *self.spot(str(x / size * long), str(z / size * long)), start, end)

    def add_tip(self, rest, start, end):
        x, z, colour = (rest.split(' ') + ['r'])[:3]
        left, top = self.spot(x, z)
        return self.add(f'k-tip c-{colour}', cqi(left=left, top=top), start=start, end=end)

    def add_ring(self, rest, start, end):
        cx, cy, r = self.ball
        r *= number(rest)
        return self.add('k-ring', cqi(left=cx - r, top=cy - r, width=2 * r, height=2 * r), start=start, end=end)

    def add_diamond(self, rest, start, end):
        cx, cy, r = self.ball
        return self.add('k-diamond', cqi(left=cx - r, top=cy - r, width=2 * r, height=2 * r), start=start, end=end)


def take_steps(text, inline):
    """Swap every '::: steps' and '::: story' block for a marker. Returns (text, the figures in order)."""
    figures = []

    def swap(m):
        kind, high = m.group(1), float(m.group(2))
        block = [line.strip() for line in m.group(3).splitlines() if line.strip()]
        if kind == 'story':                    # it ends with the last step that has a line
            last = max(int(n) for n in re.findall(r'^(\d+) says ', '\n'.join(block), flags=re.M))
        else:                                  # the numbered lines up to the answer, and the answer itself
            rest = text[m.end():]
            rest = rest[:re.search(r'^Answer: ', rest, flags=re.M).start()]
            last = len(re.findall(r'^\d+\. ', rest, flags=re.M)) + 1
        try:
            figures.append(Scene(high, block, last, inline, kind == 'story').html(len(figures) + 1))
        except Exception as problem:
            raise SystemExit(f'{kind} block {len(figures) + 1} ({block[0][:60]} ...): {type(problem).__name__}: {problem}') from problem
        return f'@@steps {len(figures)}@@\n'

    return re.sub(r'^::: (steps|story) ([\d.]+)\n(.*?)^:::$\n?', swap, text, flags=re.S | re.M), figures

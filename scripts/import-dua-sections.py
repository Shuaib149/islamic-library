"""Import the five supplied collections without rewriting their prayer text.

Safe to rerun: replaces only these five collections, retaining older entries.
Input files in sources/ preserve the attachments exactly.
"""
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parent.parent
SPEC = [
    ('praises-of-allah', 'Praises of Allah', 30, 'Glorifying Allah with words of praise.'),
    ('salawat', 'Salawāt', 9, 'Sending blessings upon the Prophet ﷺ.'),
    ('sunnah', 'Sunnah Duas', 75, 'Supplications of the Prophet ﷺ for everyday needs.'),
    ('istighfar', 'Istighfār', 19, 'Seeking Allah’s forgiveness throughout the day.'),
    ('tahajjud', 'Tahajjud', 12, 'Supplications for the last part of the night.'),
]

def group_for(slug, number):
    if slug == 'praises-of-allah':
        return 'From the Quran' if number <= 5 else 'Calling upon Allah' if number >= 29 else 'Praise and glorification'
    if slug == 'salawat':
        return 'Blessings upon the Prophet ﷺ'
    if slug == 'istighfar':
        return 'From the Quran' if number <= 9 else 'From the Sunnah'
    if slug == 'tahajjud':
        return ('Upon waking' if number <= 2 else 'Opening supplications' if number <= 6 else
                'Seeking protection' if number == 7 else 'Rukuʿ' if number <= 9 else
                'Sujud' if number <= 11 else 'After Witr')
    return ('Forgiveness and mercy' if number <= 10 else 'The Hereafter' if number <= 21 else
            'Faith and steadfastness' if number <= 29 else 'Comprehensive supplications' if number <= 43 else
            'Guidance and knowledge' if number <= 50 else 'Purification and protection' if number <= 69 else
            'Everyday goodness')


def parse(slug, expected):
    raw = (ROOT / 'sources' / f'{slug}-supplied.txt').read_text()
    headings = list(re.finditer(r'^(\d+)\. (.+)$', raw, re.M))
    assert [int(h[1]) for h in headings] == list(range(1, expected + 1)), slug
    result = []
    for i, heading in enumerate(headings):
        number = int(heading[1])
        body = raw[heading.end():headings[i + 1].start() if i + 1 < len(headings) else len(raw)].strip()
        paragraphs = re.split(r'\n\s*\n', body)
        first = paragraphs[0].splitlines()
        arabic = []
        while first and re.search(r'[\u0621-\u064a]', first[0]):
            arabic.append(first.pop(0))
        assert arabic and first, (slug, number)
        blocks = [{'type': 'arabic', 'text': '\n'.join(arabic)},
                  {'type': 'transliteration', 'text': '\n'.join(first)}]
        if slug == 'tahajjud' and number == 1:
            # This long passage has ten supplied transliteration paragraphs and
            # eleven translation paragraphs, followed by its reference.
            assert len(paragraphs) == 22 and paragraphs[10].startswith('Indeed,')
            blocks.extend({'type': 'transliteration', 'text': p} for p in paragraphs[1:10])
            blocks.extend({'type': 'meaning', 'text': p} for p in paragraphs[10:-1])
        else:
            assert len(paragraphs) == 3, (slug, number, len(paragraphs))
            blocks.append({'type': 'meaning', 'text': paragraphs[1]})
        reference_lines = paragraphs[-1].splitlines()
        if reference_lines[0].startswith('Repeat '):
            blocks.append({'type': 'instruction', 'text': reference_lines.pop(0)})
        blocks.append({'type': 'source', 'text': '\n'.join(reference_lines)})
        normalized = lambda text: re.sub(r'\s+', ' ', text).strip()
        assert normalized('\n'.join(b['text'] for b in blocks)) == normalized(body), (slug, number, 'text lost')
        result.append(dict(id=f'{slug}-{number:02}', collection=slug, number=number,
                           title=heading[2], titleKind='supplied', group=group_for(slug, number),
                           blocks=blocks, notes=[], links=[], original=body))
    return result


def main():
    target = ROOT / 'dua-collections-data.js'
    text = target.read_text()
    prefix = text[:text.index('=') + 1]
    data = json.loads(text[len(prefix):].strip().rstrip(';'))
    ids = {spec[0] for spec in SPEC}
    data['collections'] = [c for c in data['collections'] if c['id'] not in ids]
    data['entries'] = [e for e in data['entries'] if e['collection'] not in ids]
    for slug, title, count, description in SPEC:
        data['collections'].append(dict(id=slug, title=title, count=count, description=description,
                                        source=f'./sources/{slug}-supplied.txt'))
        entries = parse(slug, count)
        data['entries'].extend(entries)
        print(f'{title}: {len(entries)} entries; all supplied prayer text preserved')
    assert len({e['id'] for e in data['entries']}) == len(data['entries'])
    target.write_text(prefix + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')

if __name__ == '__main__':
    main()

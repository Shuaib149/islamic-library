"""Build the parent Stories cards from stories-data.js; every story requires an image."""
from pathlib import Path
import html
import json
import re

ROOT = Path(__file__).resolve().parents[1]

def escape(value):
    return html.escape(value, quote=True)

def build():
    data = (ROOT / 'stories-data.js').read_text()
    stories = json.loads(data.split('window.STORIES_DATA=', 1)[1].rstrip(';\n'))
    cards = []
    for story in stories:
        image = story['image']
        if not image['alt'].strip() or not (ROOT / image['src']).is_file():
            raise ValueError(f"A related local image and description are required: {story['title']}")
        position = image.get('position', '0 0')
        sizing = ';background-size:cover' if image.get('layout') == 'single' else ''
        if not re.fullmatch(r'(?:0|100%) (?:0|100%)', position):
            raise ValueError('Use a quadrant from the supplied story illustration')
        href = story['href'].split('#')[0]
        cards.append(
            f'<a class="story-card" href="{escape(href)}">'
            f'<div class="story-card-image" role="img" aria-label="{escape(image["alt"])}" '
            f'style="background-image:url(\'{escape(image["src"])}\');background-position:{position}{sizing}"></div>'
            f'<small>{escape(story["topic"])}</small><h3>{escape(story["title"])}</h3>'
            f'<p>{escape(story["summary"])}</p><span>Read story →</span></a>'
        )
    page = ROOT / 'stories.html'
    original = page.read_text()
    updated, count = re.subn(
        r'<nav class="stories-grid"[^>]*>.*?</nav>',
        lambda _: '<nav class="stories-grid" aria-label="Choose a story">' + ''.join(cards) + '</nav>',
        original, count=1, flags=re.S,
    )
    if count != 1:
        raise ValueError('Stories card grid was not found')
    page.write_text(updated)
    print(f'Built {len(cards)} illustrated story cards')

if __name__ == '__main__':
    build()

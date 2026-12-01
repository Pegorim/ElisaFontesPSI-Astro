"""Generate web delivery copies, preserving original cover photographs (requires Pillow)."""
from pathlib import Path
import json
import re
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
OUTPUT = PUBLIC / 'images/blog-optimized'
OUTPUT.mkdir(parents=True, exist_ok=True)
metadata = {}
original_bytes = 0
optimized_bytes = 0

for article in sorted((ROOT / 'src/content/blog').glob('*.md')):
    text = article.read_text()
    match = re.search(r'^image:\s*"(/images/[^"\n]+)"', text, re.M)
    if not match:
        continue
    current = match.group(1)
    # A second run still reads the untouched JPEG, never recompresses the WebP.
    original = PUBLIC / current.lstrip('/')
    if original.parent == OUTPUT:
        original = PUBLIC / 'images' / (original.stem + '.jpg')
    url = '/images/blog-optimized/' + original.stem + '.webp'
    output = PUBLIC / url.lstrip('/')
    if url not in metadata:
        with Image.open(original) as image:
            image = ImageOps.exif_transpose(image).convert('RGB')
            if image.width > 1200:
                image = image.resize((1200, round(image.height * 1200 / image.width)), Image.Resampling.LANCZOS)
            image.save(output, 'WEBP', quality=82, method=6)
            metadata[url] = {'width': image.width, 'height': image.height}
        original_bytes += original.stat().st_size
        optimized_bytes += output.stat().st_size
    article.write_text(text[:match.start(1)] + url + text[match.end(1):])

(ROOT / 'src/data/blogImages.json').write_text(json.dumps(metadata, indent=2) + '\n')
print(json.dumps({'images': len(metadata), 'originalBytes': original_bytes,
                  'optimizedBytes': optimized_bytes,
                  'reductionPercent': round(100 * (1 - optimized_bytes / original_bytes), 1)}))

#!/usr/bin/env python3
"""Rebuild public/fonts/WenKai-UI.woff2 from the full LXGW WenKai Regular font.

The portal uses WenKai for Chinese headings, navigation and the Chinese part of
handwritten titles. Only the characters that appear in the portal source are
kept, so every heading renders in one face instead of falling back glyph by
glyph to whatever Kai or sans font the device has.

Run again after adding new Chinese text to src/:
  pip install fonttools brotli
  curl -LO https://github.com/lxgw/LxgwWenKai/releases/download/v1.530/LXGWWenKai-Regular.ttf
  python3 scripts/subset-wenkai.py LXGWWenKai-Regular.ttf
"""
import pathlib, re, sys
from fontTools import subset

root = pathlib.Path(__file__).resolve().parent.parent
# 单词的例句用正文字体，不进子集。
sources = [p for p in (root / 'src').rglob('*') if p.suffix in {'.js', '.jsx', '.json'} and p.name != 'mots-exemples.js'] + [root / 'index.html']
cjk = re.compile(r'[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]')
chars = set(chr(c) for c in range(0x20, 0x7f)) | set('·…—–‘’“”')
for path in sources:
    chars |= set(cjk.findall(path.read_text(encoding='utf-8')))

options = subset.Options()
options.flavor = 'woff2'
options.layout_features = ['*']
options.name_IDs = ['*']
options.notdef_outline = True
font = subset.load_font(sys.argv[1], options)
subsetter = subset.Subsetter(options)
subsetter.populate(text=''.join(sorted(chars)))
subsetter.subset(font)
out = root / 'public/fonts/WenKai-UI.woff2'
subset.save_font(font, str(out), options)
print(f'{len(chars)} characters -> {out.relative_to(root)} ({out.stat().st_size // 1024} KB)')

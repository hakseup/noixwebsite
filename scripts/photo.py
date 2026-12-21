#!/usr/bin/env python3
"""从 Unsplash 下载一张实拍图，压成 webp，并把作者和出处写进 src/articles/photos.json。

  pip install pillow
  python3 scripts/photo.py pyramide-louvre 1567942585146-33d62b775db0 \
      --author "Mika Baumeister" --page https://unsplash.com/photos/... \
      --title "卢浮宫金字塔" --zh "图注里的一句说明" [--tag 资料图] [--pos "center 40%"]

编号是图片地址 images.unsplash.com/photo-<编号> 里的那一段，作者和页面地址从 Unsplash 的搜索页上看。
不要用标着 Unsplash+ 的图（要付费）。写图注前先打开图片看一眼。
"""
import argparse, io, json, pathlib, urllib.request
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA, OUT = ROOT / 'src/articles/photos.json', ROOT / 'public/images/news'

parser = argparse.ArgumentParser()
parser.add_argument('key')
parser.add_argument('id')
for option in ('--author', '--page', '--title', '--zh'):
    parser.add_argument(option, required=True)
parser.add_argument('--tag', default='资料图')
parser.add_argument('--pos', default='center')
args = parser.parse_args()

with urllib.request.urlopen(f'https://images.unsplash.com/photo-{args.id}?w=1600&q=85&fm=jpg', timeout=60) as response:
    image = Image.open(io.BytesIO(response.read())).convert('RGB')
image.thumbnail((1400, 1400))
image.save(OUT / f'{args.key}.webp', quality=78, method=6)
data = json.loads(DATA.read_text(encoding='utf-8'))
data[args.key] = {'src': f'/images/news/{args.key}.webp', 'pos': args.pos, 'tag': args.tag, 'title': args.title, 'zh': args.zh,
                  'author': args.author, 'license': 'Unsplash License', 'site': '', 'url': args.page}
DATA.write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(args.key, image.size)

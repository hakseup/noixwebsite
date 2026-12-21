#!/usr/bin/env python3
"""手绘头图的画笔。新文章的头图：写一个临时脚本，导入这里的函数拼一张 900×380 的 SVG，再用 save() 存进 src/articles/art.js。

  import sys; sys.path.insert(0, 'scripts')
  from hero_art import *
  save('velo', svg('插画：雨中骑车的人', '#dbe6f2', ci(100, 100, 40, Y), person(200, 200, O, SK[0])))

rc 矩形、ci 圆、pa 路径、tx 手写字、gr 分组、person 小人。风格：深色描边、纸感色块、画面有一个能一眼看懂的比喻。
"""
import json, pathlib, subprocess
INK='#262a3d';O='#d9552c';G='#2f7a4e';B='#3c6797';R='#c4543f';Y='#f2c14e';P='#72557e';CR='#fffdf8';PE='#f7d7bf';MI='#c9e2d6'
SK=['#f1c9a5','#e0b089','#c98f5b','#f6d3b5']
def rc(x,y,w,h,f,r=0,s=INK,sw=2.5,e=''): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{s}" stroke-width="{sw}" {e}/>'
def ci(x,y,r,f,s=INK,sw=2.5,e=''): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" stroke="{s}" stroke-width="{sw}" {e}/>'
def pa(d,f='none',s=INK,sw=2.5,e=''): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" {e}/>'
def tx(x,y,t,z=24,f=INK,a='middle',e=''): return f'<text x="{x}" y="{y}" text-anchor="{a}" font-size="{z}" fill="{f}" class="hs" {e}>{t}</text>'
def gr(t,*c): return f'<g transform="{t}">'+''.join(c)+'</g>'
def svg(lab,bg,*c): return f'<svg viewBox="0 0 900 380" role="img" aria-label="{lab}" preserveAspectRatio="xMidYMid slice"><rect width="900" height="380" fill="{bg}"/>'+''.join(c)+'</svg>'
def person(x,y,c,sk,k=1,hair='#3b2a24',face=True):
    return gr(f'translate({x} {y}) scale({k})',pa('M-34 92Q-36 34 0 32Q36 34 34 92Z',c),ci(0,8,23,sk),pa('M-24 6Q-26 -22 0 -21Q26 -22 24 6Q12 -8 0 -7Q-12 -8 -24 6Z',hair),(ci(-8,10,1.8,INK,INK,0)+ci(8,10,1.8,INK,INK,0)+pa('M-6 18Q0 22 6 18',sw=2)) if face else '')
ROOT = pathlib.Path(__file__).resolve().parent.parent
def save(key, drawing):
    file = ROOT / 'src/articles/art.js'
    art = json.loads(subprocess.run(['node', '--input-type=module', '-e', "import {HERO_ART} from './src/articles/art.js';console.log(JSON.stringify(HERO_ART))"], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    art[key] = drawing
    file.write_text('// 长文手绘头图（编辑部绘制，静态 SVG，900×380，文字用 .hs 套手写体）。用 scripts/hero_art.py 添加。\nexport const HERO_ART=' + json.dumps(art, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')

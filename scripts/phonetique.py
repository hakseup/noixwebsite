#!/usr/bin/env python3
"""给站内词典的单词生成音标 → scripts/phonetique.tsv（每行「单词<Tab>音标」），构建词典时由 build-lexique.mjs 读入。
词典内容有变化时才需要重新运行：
  pip install espeakng-loader
  node scripts/lexique-mots.mjs | python3 scripts/phonetique.py
「单词」板块自己的音标在 src/mots-exemples.js 里，逐个校对过，不用这个文件。
"""
import ctypes, json, pathlib, re, sys
import espeakng_loader

OUT = pathlib.Path(__file__).resolve().parent / 'phonetique.tsv'
lib = ctypes.CDLL(espeakng_loader.get_library_path())
assert lib.espeak_Initialize(2, 0, str(pathlib.Path(espeakng_loader.get_data_path()).parent).encode(), 0) > 0
assert lib.espeak_SetVoiceByName(b'fr') == 0
phonemes = lib.espeak_TextToPhonemes
phonemes.restype, phonemes.argtypes = ctypes.c_char_p, [ctypes.POINTER(ctypes.c_char_p), ctypes.c_int, ctypes.c_int]

# espeak 读错的常用词。
FIX = dict(line.split() for line in '''fils fis
dos do
week-end wikɛnd
jury ʒyʁi
insipide ɛ̃sipid
express ɛkspʁɛs
football futbol
footballeur futbolœʁ
basket-ball baskɛtbol
volley-ball vɔlɛbol
parking paʁkiŋ
marketing maʁkətiŋ
shopping ʃɔpiŋ
pressing pʁesiŋ
building bildiŋ
meeting mitiŋ
leader lidœʁ
e-mail imɛl
mail mɛl
burn-out bœʁnawt
business biznɛs
baby-sitter bebisitœʁ
stress stʁɛs
steward stiwaʁt
ferry feʁi
scooter skutœʁ
scrabble skʁabl
webcam wɛbkam
wifi wifi
copyright kɔpiʁajt
country kuntʁi
fitness fitnɛs
viking vikiŋ
cookie kuki
pays pei
dépaysement depeizmɑ̃
payer peje
essayer eseje
étayer eteje
médecin medsɛ̃
chef-d'œuvre ʃɛdœvʁ
restauration ʁɛstɔʁasjɔ̃
intelligence ɛ̃teliʒɑ̃s
adolescent adɔlesɑ̃
adolescente adɔlesɑ̃t
blessure blesyʁ
cdi sedei'''.split('\n'))
ARTICLE = re.compile(r"^(?:(?:le|la|les|un|une) |l')")

def raw(text):
    p, out = ctypes.c_char_p(text.encode()), []
    while p.value:
        out.append((phonemes(ctypes.byref(p), 1, 2) or b'').decode())
    return ' '.join(out)

def open_o(word, ipa):
    """espeak 把词中的 o 都标成 [o]；按拼写还原：au、eau、ô 和 -ose、-otion 读 [o]，其他不在词尾的 o 读 [ɔ]。"""
    letters = [m for m in re.finditer(r"eau|au|ô|oo|œu?|o(?:u|i|y(?=[aeiouyéè])|in|[nm](?![aeiouyéèêâîhnm]))|o", word) if m[0] in ('eau', 'au', 'ô', 'oo', 'o')]
    sounds = [m.start() for m in re.finditer(r'[oɔ](?!\u0303)', ipa)]
    if len(letters) != len(sounds):
        return ipa
    out = list(ipa)
    for m, i in zip(letters, sounds):
        if m[0] == 'o' and i < len(ipa) - 1 and not re.match(r's[aeiouyéè]|tion', word[m.end():]):
            out[i] = 'ɔ'
    return ''.join(out)

def ipa(text):
    word = ARTICLE.sub('', text.lower().replace('’', "'"))
    if ' ' in word:
        return ' '.join(filter(None, map(ipa, word.split()))) if any(w in FIX for w in word.split()) else convert(word)
    return FIX.get(word) or convert(word)

def convert(word):
    s = raw(word)
    if '(' in s:  # 被当成了英语词；多半是因为 th，还不行就不标
        s = raw(word.replace('th', 't'))
        if '(' in s:
            return ''
    s = re.sub(r'[ˈˌː-]', '', s)
    s = re.sub(r'y(?=i)', 'ɥ', s)
    if 'gn' in word:
        s = s.replace('nj', 'ɲ')
    s = re.sub(r'(?<![bcdfɡgkptv][ʁl])y(?=[aeɛiɑøœ])', 'ɥ', s).replace('ɔ̃n ', 'ɔ̃ n').replace('g', 'ɡ')
    return ' '.join(open_o(w, p) for w, p in zip(word.split(), s.split())) if len(word.split()) == len(s.split()) else s

if __name__ == '__main__':
    words = json.load(sys.stdin)
    lines = [f'{w}\t{p}' for w in words if (p := ipa(w))]
    OUT.write_text('\n'.join(lines) + '\n')
    print(len(lines), '/', len(words))

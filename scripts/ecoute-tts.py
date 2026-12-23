#!/usr/bin/env python3
"""生成站内所有法语发音：
  1.「听一听」整期音频 → public/ecouter/ 和 src/ecoutes-audio.json
  2. 单词、每日一句、文章逐段朗读 → public/voix/（文本清单来自 scripts/voix-textes.mjs）

只生成缺少的或文稿改过的，并清掉不再用到的录音，可以重复运行。
  pip install "sherpa-onnx==1.12.40" numpy      # 固定版本：2.x 去掉了法语音素转换，读不了
  python3 scripts/ecoute-tts.py                 # 模型首次运行时自动从 GitHub 下载到 ~/.cache/noix-tts（约 480 MB）
需要 ffmpeg 和 node。声音：女声 Kokoro ff_siwis（Apache 2.0，SIWIS 录音 CC BY 4.0），男声 Supertonic 3。
"""
import hashlib, json, multiprocessing, os, pathlib, re, subprocess, sys, tarfile, urllib.request
import numpy as np
import sherpa_onnx as so

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT, META, VOIX = ROOT / 'public/ecouter', ROOT / 'src/ecoutes-audio.json', ROOT / 'public/voix'
CACHE = pathlib.Path.home() / '.cache/noix-tts'
BASE = 'https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/'
KOKORO, SUPERTONIC = 'kokoro-multi-lang-v1_0', 'sherpa-onnx-supertonic-3-tts-int8-2026-05-11'
# 声音名 → (模型, 说话人编号, 语速)。名字写在 ecoutes-texts.js 的 voices 里。
VOICES = {'siwis': (KOKORO, 30, 0.9), 'pierre': (SUPERTONIC, 7, 0.95)}
PAUSE, RATE = 0.65, 24000
# 单独读一个词时开头和结尾容易含糊，所以放在引导语后面读，再从停顿处截下来。
LEAD, LEAD_SPEEDS = 'Répétez après moi ; ', (0.9, 0.93, 0.87)

LETTERS = dict(zip('ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'a bé cé dé euh effe gé ache i ji ka elle emme enne o pé ku erre esse té u vé double-vé ixe i-grec zède'.split()))
ORDINALS = {'XIX': 'dix-neuvième', 'XX': 'vingtième', 'XXI': 'vingt-et-unième', 'XVIII': 'dix-huitième', 'XVII': 'dix-septième', 'XVI': 'seizième', 'XV': 'quinzième'}

def acronym(m):
    word = m.group(0)
    if len(word) >= 4 and re.search('[AEIOUY]', word) and not re.search('[^AEIOUY]{3}', word) and word != 'RATP':
        return word.capitalize()  # VOST、INSEE、UNESCO 按单词读
    return ' '.join(LETTERS[c] for c in word)

def spoken(text):
    """把数字、缩写、符号改成读得出来的写法。"""
    text = re.sub(r'\[\[(.+?)\|.+?\]\]|\{\{\?.+?\}\}', lambda m: m.group(1) or '', text)
    text = text.replace('加油', 'djia-yo')
    text = re.sub(r'\s*[(（][^)）]*[)）]|[\u3000-\u9fff\uff00-\uffef]+', '', text).replace('’', "'")
    text = re.sub(r'[«»"“”]', '', text)
    text = re.sub(r'(?<=\d)[\s\u00a0\u202f](?=\d{3}\b)', '', text)
    text = re.sub(r'\b1er\b', 'premier', text)
    text = re.sub(r'\b1re\b', 'première', text)
    text = re.sub(r'\b([XVI]{2,})e\b', lambda m: ORDINALS.get(m.group(1), m.group(0)), text)
    text = re.sub(r'(?<=\d)[\s\u00a0\u202f]?h(?=[\s\u00a0\u202f]?\d|\b)', ' heures', text)
    text = re.sub(r'(?<=\d)\.(?=\d)', ' point ', text)
    text = re.sub(r'\b([A-Z])(\d+)\b', lambda m: LETTERS[m.group(1)] + ' ' + m.group(2), text)
    text = re.sub(r'\b[A-Z]{2,}\b', acronym, text)
    text = text.replace('€', ' euros').replace('%', ' pour cent').replace(' / ', ', ').replace('+', ' ')
    return re.sub(r'\s+', ' ', text).strip()

def model(name, cache={}):
    if name not in cache:
        p, config = str(CACHE / name) + '/', so.OfflineTtsModelConfig(num_threads=1)
        if name == KOKORO:
            config.kokoro = so.OfflineTtsKokoroModelConfig(model=p + 'model.onnx', voices=p + 'voices.bin', tokens=p + 'tokens.txt', data_dir=p + 'espeak-ng-data', lang='fr')
        else:
            parts = {k: p + k + '.int8.onnx' for k in ('duration_predictor', 'text_encoder', 'vector_estimator', 'vocoder')}
            config.supertonic = so.OfflineTtsSupertonicModelConfig(**parts, tts_json=p + 'tts.json', unicode_indexer=p + 'unicode_indexer.bin', voice_style=p + 'voice.bin')
        cache[name] = so.OfflineTts(so.OfflineTtsConfig(model=config))
    return cache[name]

def download():
    CACHE.mkdir(parents=True, exist_ok=True)
    for name in (KOKORO, SUPERTONIC):
        if not (CACHE / name).exists():
            archive = CACHE / (name + '.tar.bz2')
            urllib.request.urlretrieve(BASE + archive.name, archive)
            with tarfile.open(archive) as tar:
                tar.extractall(CACHE, filter='data')
            archive.unlink()

def polish(x, sr):
    """去掉首尾静音，统一响度。"""
    loud = np.flatnonzero(np.abs(x) > 0.01 * np.abs(x).max())
    x = x[max(0, loud[0] - int(sr * 0.05)):loud[-1] + int(sr * 0.12)]
    rms = np.sqrt(np.mean(x[np.abs(x) > 0.02 * np.abs(x).max()] ** 2))
    return x * min(0.12 / rms, 0.89 / np.abs(x).max())

def say(text, voice, speed=None):
    """读一段，返回 (采样率, 去掉首尾静音并统一响度的波形)。"""
    name, sid, default = VOICES[voice]
    text = spoken(text)
    if text[-1] not in '.!?…':
        text += '.'
    if name == KOKORO:
        audio = model(name).generate(text, sid=sid, speed=speed or default)
    else:
        config = so.GenerationConfig()
        config.sid, config.speed, config.num_steps = sid, speed or default, 8
        config.extra['lang'] = 'fr'
        audio = model(name).generate(text, config)
    x, sr = np.array(audio.samples, dtype=np.float32), audio.sample_rate
    assert len(x) > sr * 0.1, 'silence : ' + text
    return sr, polish(x, sr)

def level(x, sr):
    """每 10 毫秒的响度。"""
    hop = sr // 100
    frames = x[:len(x) // hop * hop].reshape(-1, hop)
    return np.sqrt((frames ** 2).mean(1))

def lead_end(speed, cache={}):
    """引导语单独读时在第几帧结束。"""
    if speed not in cache:
        audio = model(KOKORO).generate(LEAD.strip(' ;') + '.', sid=VOICES['siwis'][1], speed=speed)
        loud = level(np.array(audio.samples, dtype=np.float32), audio.sample_rate)
        cache[speed] = int(np.flatnonzero(loud > 0.05 * loud.max())[-1])
    return cache[speed]

def say_word(text):
    """读一个词或短语：找引导语后面的停顿，截出后半段；停顿不清楚就换个语速，实在不行单独读。"""
    text = spoken(text)
    for speed in LEAD_SPEEDS:
        audio = model(KOKORO).generate(LEAD + text + ('' if text[-1] in '.!?…' else '.'), sid=VOICES['siwis'][1], speed=speed)
        x, sr = np.array(audio.samples, dtype=np.float32), audio.sample_rate
        loud, end = level(x, sr), lead_end(speed)
        quiet = loud < 0.03 * loud.max()
        # 停顿必须紧跟在引导语之后开始：更晚的安静处多半是词里 p、t、k 的闭塞，不能在那里截。
        cut = start = None
        for i in range(end - 30, len(loud)):
            if quiet[i] and start is None:
                start = i
            if not quiet[i] and start is not None:
                if i - start >= 5 and start <= end + 6:
                    cut = i
                    break
                start = None
        if cut:
            x = polish(x[max(0, cut * sr // 100 - int(sr * 0.05)):], sr)
            if len(x) / sr > 0.17 + 0.045 * len(text):
                return sr, x
    return say(text, 'siwis', 1.0)

def write_mp3(x, sr, target, bitrate, rate=RATE):
    target.parent.mkdir(parents=True, exist_ok=True)
    part = target.with_suffix('.part')  # 中断时不留下半个文件
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-ar', str(rate), '-b:a', bitrate, '-f', 'mp3', str(part)], input=x.astype(np.float32).tobytes(), check=True)
    part.replace(target)

def make_clip(clip):
    sr, x = say_word(clip['text']) if clip['slow'] else say(clip['text'], 'siwis')
    write_mp3(np.concatenate([np.zeros(int(sr * 0.05), dtype=np.float32), x, np.zeros(int(sr * (0.1 if clip['slow'] else 0.5)), dtype=np.float32)]), sr, ROOT / ('public' + clip['path']), '40k' if clip['slow'] else '48k')

def node(*args):
    return json.loads(subprocess.run(['node', *args], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

def ecoutes():
    meta = json.loads(META.read_text()) if META.exists() else {}
    for item in node('--input-type=module', '-e', "import {ECOUTES_TEXTS} from './src/ecoutes-texts.js';console.log(JSON.stringify(ECOUTES_TEXTS))"):
        voices = item.get('voices') or ['siwis']
        key = hashlib.sha256(json.dumps([[p[0] for p in item['body']], [VOICES[v] for v in voices], PAUSE]).encode()).hexdigest()[:12]
        target = OUT / (item['id'] + '.mp3')
        if meta.get(item['id'], {}).get('key') == key and target.exists():
            continue
        rate, chunks, starts, total = 44100, [], [], 0
        for i, para in enumerate(item['body']):
            sr, x = say(para[0], voices[i % len(voices)])
            if sr != rate:
                raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-ar', str(rate), '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
                x = np.frombuffer(raw, dtype=np.float32)
            starts.append(round(total / rate, 2))
            chunks += [x, np.zeros(int(rate * PAUSE), dtype=np.float32)]
            total += len(chunks[-2]) + len(chunks[-1])
        write_mp3(np.concatenate(chunks), rate, target, '80k', rate)
        meta[item['id']] = {'key': key, 'seconds': round(total / rate, 1), 'starts': starts}
        print(item['id'], meta[item['id']]['seconds'], 's', flush=True)
    META.write_text(json.dumps(meta, ensure_ascii=False, indent=1) + '\n')

def main():
    download()
    ecoutes()
    clips = node('scripts/voix-textes.mjs')
    wanted = {ROOT / ('public' + c['path']) for c in clips}
    todo = [c for c in clips if not (ROOT / ('public' + c['path'])).exists()]
    with multiprocessing.get_context('spawn').Pool(min(os.cpu_count(), len(todo) or 1)) as pool:
        for n, _ in enumerate(pool.imap_unordered(make_clip, todo, chunksize=4), 1):
            if n % 200 == 0 or n == len(todo):
                print(f'voix {n}/{len(todo)}', flush=True)
    for old in VOIX.rglob('*'):
        if old.is_file() and old not in wanted:
            old.unlink()

if __name__ == '__main__':
    sys.exit(main())

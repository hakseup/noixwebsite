#!/usr/bin/env python3
"""给「听一听」生成站内音频（法语合成语音），写入 public/ecouter/ 和 src/ecoutes-audio.json。

只生成还没有音频、或文稿改过的条目，可以重复运行。
  pip install piper-tts numpy
  python3 scripts/ecoute-tts.py            # 语音模型首次运行时自动从 GitHub 下载到 ~/.cache/noix-tts
需要 ffmpeg 和 node。声音模型：Piper fr_FR siwis（CC BY 4.0）、upmc pierre（CC BY-SA 4.0）。
"""
import hashlib, json, pathlib, re, subprocess, sys, tarfile, urllib.request
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT, META = ROOT / 'public/ecouter', ROOT / 'src/ecoutes-audio.json'
CACHE = pathlib.Path.home() / '.cache/noix-tts'
BASE = 'https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/'
VOICES = {'siwis': ('vits-piper-fr_FR-siwis-medium', 0), 'pierre': ('vits-piper-fr_FR-upmc-medium', 1)}
SPEED, PAUSE = 0.92, 0.65

def voice(name, cache={}):
    model, speaker = VOICES[name]
    if model not in cache:
        folder = CACHE / model
        if not folder.exists():
            CACHE.mkdir(parents=True, exist_ok=True)
            archive = CACHE / (model + '.tar.bz2')
            urllib.request.urlretrieve(BASE + archive.name, archive)
            with tarfile.open(archive) as tar:
                tar.extractall(CACHE, filter='data')
            archive.unlink()
        cache[model] = PiperVoice.load(next(folder.glob('*.onnx')))
    return cache[model], speaker

def spoken(text):
    text = re.sub(r'\[\[(.+?)\|.+?\]\]|\{\{\?.+?\}\}', lambda m: m.group(1) or '', text)
    text = re.sub(r'(?<=\d)[\s\u00a0\u202f](?=\d{3}\b)', '', text)
    return text.replace('«', '').replace('»', '').replace('’', "'").replace('€', 'euros').replace('%', 'pour cent').strip()

def main():
    source = subprocess.run(['node', '--input-type=module', '-e', "import {ECOUTES_TEXTS} from './src/ecoutes-texts.js';console.log(JSON.stringify(ECOUTES_TEXTS))"], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    meta = json.loads(META.read_text()) if META.exists() else {}
    OUT.mkdir(parents=True, exist_ok=True)
    for item in json.loads(source):
        key = hashlib.sha256(json.dumps([[p[0] for p in item['body']], item.get('voices'), SPEED, PAUSE]).encode()).hexdigest()[:12]
        target = OUT / (item['id'] + '.mp3')
        if meta.get(item['id'], {}).get('key') == key and target.exists():
            continue
        rate, chunks, starts, total = 22050, [], [], 0
        voices = item.get('voices') or ['siwis']
        for i, para in enumerate(item['body']):
            tts, speaker = voice(voices[i % len(voices)])
            config = SynthesisConfig(speaker_id=speaker, length_scale=1 / SPEED)
            parts = [c for c in tts.synthesize(spoken(para[0]), config)]
            assert parts and all(c.sample_rate == rate for c in parts), item['id']
            gap = np.zeros(int(rate * 0.2), dtype=np.float32)
            samples = np.concatenate([x for c in parts for x in (c.audio_float_array, gap)])
            starts.append(round(total / rate, 2))
            chunks += [samples, np.zeros(int(rate * PAUSE), dtype=np.float32)]
            total += len(chunks[-2]) + len(chunks[-1])
        pcm = np.concatenate(chunks)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(rate), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-17:TP=-1.5', '-ar', '44100', '-b:a', '64k', str(target)], input=pcm.tobytes(), check=True)
        meta[item['id']] = {'key': key, 'seconds': round(total / rate, 1), 'starts': starts}
        print(item['id'], meta[item['id']]['seconds'], 's')
    META.write_text(json.dumps(meta, ensure_ascii=False, indent=1) + '\n')

if __name__ == '__main__':
    sys.exit(main())

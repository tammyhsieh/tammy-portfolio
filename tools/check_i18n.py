#!/usr/bin/env python3
"""找出只改了中文或只改了英文的段落。  --ok：把目前內容記為已同步"""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
lock = root / 'tools' / 'i18n.lock.json'
S = r'"((?:[^"\\]|\\.)*)"'

def pairs():
    html = (root / 'index.html').read_text(encoding='utf-8')
    js = (root / 'js' / 'projects.js').read_text(encoding='utf-8')
    out = re.findall(r'<t-zh>(.*?)</t-zh>\s*<t-en>(.*?)</t-en>', html, re.S)
    out += re.findall(r'"?\bzh"?\s*:\s*' + S + r'\s*,\s*"?en"?\s*:\s*' + S, js)
    return [[z.strip(), e.strip()] for z, e in out]

now = pairs()
if '--ok' in sys.argv or not lock.exists():
    lock.write_text(json.dumps(now, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'已記錄 {len(now)} 組中英文字。'); sys.exit()
old = json.loads(lock.read_text(encoding='utf-8'))
seen = {tuple(p) for p in old}
old_zh = {z: e for z, e in old}; old_en = {e: z for z, e in old}
bad = 0
for z, e in now:
    if (z, e) in seen: continue
    if e in old_en and old_en[e] != z:
        print(f'中文改了，英文還沒改\n  中：{z}\n  英：{e}\n'); bad += 1
    elif z in old_zh and old_zh[z] != e:
        print(f'英文改了，中文還沒改\n  英：{e}\n  中：{z}\n'); bad += 1
print(f'{bad} 段需要同步。' if bad else '中英文已同步。（改好後用 --ok 記錄）')
sys.exit(1 if bad else 0)

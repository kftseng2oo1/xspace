import asyncio, json, os, edge_tts
os.makedirs('voice', exist_ok=True)
L = json.load(open('lines.json', encoding='utf-8'))
async def one(k, v):
    f = f'voice/{k}.mp3'
    for i in range(5):
        try:
            await edge_tts.Communicate(v['text'], 'zh-TW-HsiaoChenNeural', rate=v['rate']).save(f)
            if os.path.getsize(f) > 2000: return
        except Exception as e: print(k, e)
        await asyncio.sleep(3 * (i + 1))
    raise SystemExit('failed ' + k)
async def main():
    for k, v in L.items(): await one(k, v)
asyncio.run(main())
for f in os.listdir('voice'):
    if f[:-4] not in L: os.remove('voice/' + f)

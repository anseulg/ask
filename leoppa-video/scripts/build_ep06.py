"""EP06 build: TTS narration -> timeline (src/data/ep06.json) -> SRT/script files.
Run:  python3 scripts/build_ep06.py   (needs edge-tts + ffmpeg; uses $HTTPS_PROXY)
Audio mix is built afterwards by scripts/mix_ep06.py.
"""
import json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
from ep06_data import LEVELS, Q, INTRO, OUTRO, END, SCORES, line_q, line_a

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NAR = f'{ROOT}/public/audio/narration/ep06'
FPS = 30
os.makedirs(NAR, exist_ok=True)


def tts(key, text):
    mp3, wav = f'{NAR}/{key}.mp3', f'{NAR}/{key}.wav'
    if not os.path.exists(wav):
        for _ in range(3):
            r = subprocess.run(['edge-tts', '--voice', 'ko-KR-SunHiNeural', '--rate=+28%', '--pitch=+3Hz',
                                '--text', text, '--write-media', mp3, '--proxy', os.environ.get('HTTPS_PROXY', '')],
                               capture_output=True, text=True)
            if r.returncode == 0:
                break
        else:
            raise SystemExit(f'TTS failed for {key}: {r.stderr[-300:]}')
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mp3, '-af',
                        'silenceremove=start_periods=1:start_threshold=-45dB,areverse,'
                        'silenceremove=start_periods=1:start_threshold=-45dB,areverse',
                        '-ac', '1', '-ar', '44100', wav], check=True)
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav],
                             capture_output=True, text=True).stdout)
    return round(d, 3)


scenes, lines = [], []
t = 0.0


def add_line(key, ko, en, start):
    d = tts(key, ko)
    lines.append(dict(key=key, ko=ko, en=en, start=round(start, 3), dur=d, end=round(start + d, 3)))
    return start + d


def scene(sid, kind, start, end, **kw):
    s = dict(scene_id=sid, kind=kind, start=round(start, 3), end=round(end, 3),
             start_frame=round(start * FPS), duration_frames=round(end * FPS) - round(start * FPS), **kw)
    scenes.append(s)
    return end


# ---- intro (hook within the first seconds) ----
e = add_line('intro1', *INTRO[0], t + 0.15)
e = add_line('intro2', *INTRO[1], e + 0.25)
t = scene('intro', 'intro', 0, e + 0.4, narration_ko=' '.join(x[0] for x in INTRO),
          subtitle_en=' '.join(x[1] for x in INTRO), transition='whoosh', camera_motion='slow push-in',
          visual_description='Five first-form cards fan out and flip to question marks; 20-question counter; Leo reacts.')

qi = 0
for lv in LEVELS:
    s0 = t
    e = add_line(f"level_{lv['id']}", lv['vo_ko'], lv['en_sub'], s0 + 0.3)
    t = scene(f"level_{lv['id']}", 'level', s0, e + 0.5, level=lv['id'], narration_ko=lv['vo_ko'], subtitle_en=lv['en_sub'],
              transition='sub drop', camera_motion='scale pop', visual_description=f"Full-screen {lv['en']} level card")
    for q in [q for q in Q if q['level'] == lv['id']]:
        qi += 1
        s0 = t
        qko, qen = line_q(qi, q)
        ako, aen = line_a(q)
        qe = add_line(f'q{qi:02d}_ask', qko, qen, s0 + 0.2)
        cd0 = qe + 0.2
        cd1 = cd0 + 5.0
        ae = add_line(f'q{qi:02d}_answer', ako, aen, cd1 + 0.25)
        t = scene(f'q{qi:02d}', 'question', s0, ae + 0.7, n=qi, level=lv['id'], type=q['type'],
                  chain_ko=q['chain_ko'], chain_en=q['chain_en'], countdown=[round(cd0, 3), round(cd1, 3)],
                  reveal=round(cd1, 3), narration_ko=f'{qko} {ako}', subtitle_en=f'{qen} {aen}', note=q.get('note', ''),
                  transition='whoosh', camera_motion='card flip on reveal',
                  visual_description=f"Q{qi}: {q['chain_en'][0]} card, 5-second countdown, reveal {q['chain_en'][-1]} with evolution chain")

s0 = t
e = add_line('outro1', *OUTRO[0], s0 + 0.3)
e = add_line('outro2', *OUTRO[1], e + 0.25)
t = scene('outro', 'outro', s0, e + 0.5, scores=SCORES, narration_ko=' '.join(x[0] for x in OUTRO),
          subtitle_en=' '.join(x[1] for x in OUTRO), next_ko='포켓몬 타입 상성 퀴즈', next_en='Pokémon Type Matchup Quiz',
          transition='whoosh', camera_motion='score rows slide in', visual_description='Score categories board + next episode teaser')
s0 = t
e = add_line('end', *END, s0 + 0.3)
t = scene('end', 'end', s0, max(e + 1.7, s0 + 6.0), narration_ko=END[0], subtitle_en=END[1], transition='impact',
          camera_motion='magazine cover build', visual_description='Signature magazine-cover ending')

total = round(t, 3)
SFX = {'intro': 'sub drop + shimmer', 'level': 'whoosh + sub drop', 'question': 'whoosh, soft sub pulses x5 (countdown), whoosh + sub drop + shimmer (reveal)',
       'outro': 'whoosh + rising plucks', 'end': 'sub drop, soft plucks on like/subscribe, shimmer bell, badge hit'}
for s in scenes:
    s['asset_ids'] = ['common-leo-3d', 'common-logo', 'font-dohyeon', 'font-montserrat', 'ep06-mix'] + (['ep06-quiz-card-vector'] if s['kind'] in ('intro', 'question') else [])
    s['overlay_text'] = {'intro': '첫 모습만 보고 / 최종 진화형 맞히기! / 20문제 EASY > EXPERT', 'level': s.get('level', '').upper(),
                         'question': f"{s.get('chain_ko', [''])[0]}의 최종 진화형은? / 정답 {s.get('chain_ko', [''])[-1]}",
                         'outro': '내 점수는? / NEXT EPISODE', 'end': '레오빠 LeoPpa / 좋아요 / 구독중 / 알림 설정! / 오빤 레오빠 스타일!'}[s['kind']]
    s['background_music'] = 'original procedural groove, 112 BPM, Am-F-C-G (scripts/mix_ep06.py)'
    s['sound_effect'] = SFX[s['kind']]
    s['image_generation_prompt'] = 'N/A: built from original vector graphics in Remotion (no franchise artwork).'
    s['video_generation_prompt'] = 'N/A: motion is rendered in Remotion.'
data = dict(fps=FPS, width=1920, height=1080, total=total, durationInFrames=round(total * FPS), scenes=scenes, lines=lines)
json.dump(data, open(f'{ROOT}/src/data/ep06.json', 'w'), ensure_ascii=False, indent=1)


def ts(x):
    ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'


for lang in ('ko', 'en'):
    with open(f'{ROOT}/subtitles/EP06_subtitles_{lang}.srt', 'w') as f:
        for i, L in enumerate(lines, 1):
            f.write(f"{i}\n{ts(L['start'])} --> {ts(L['end'] + 0.3)}\n{L[lang]}\n\n")
for lang, title in (('ko', 'EP06 포켓몬 진화 퀴즈 전체 대본 (한국어)'), ('en', 'EP06 Pokémon Evolution Quiz Full Script (English)')):
    with open(f'{ROOT}/research/EP06_script_{lang}.md', 'w') as f:
        f.write(f'# {title}\n\n')
        for L in lines:
            f.write(f"- `{ts(L['start'])[:8]}` {L[lang]}\n")
print('total', total, 's =', round(total / 60, 2), 'min;', len(scenes), 'scenes;', len(lines), 'lines')

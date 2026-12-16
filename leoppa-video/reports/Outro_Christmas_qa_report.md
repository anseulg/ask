# LeoPpa Christmas Outro: QA report

Output: `output/LeoPpa_Christmas_Outro_20s.mp4` (local render; `output/` is not committed)
Composition: `src/episodes/Outro.tsx` (`Outro-Christmas`), render with `npm run render:outro -- --browser-executable=$BROWSER`

## Spec check (measured on the rendered file)
| Item | Required | Measured |
|---|---|---|
| Resolution / fps | 1920x1080, 30 fps | 1920x1080, 30/1 |
| Duration | 20 s | 20.01 s (600 frames) |
| Video | H.264, yuv420p | H.264 High, yuv420p, bt709 |
| Audio | AAC 48 kHz | AAC-LC 48 kHz stereo 192 kbps |
| Loudness | -14 LUFS, <= -2 dBTP (owner guideline) | -14.0 LUFS, -2.0 dBTP |
| faststart | yes | moov before mdat: yes |
| Upload size | <= 25 MB | 5.8 MB |

## Timeline
| Time | Frames | Event |
|---|---|---|
| 0-1 s | 0-34 | Golden Christmas light sweep reveals the scene (cut from the main video) + whoosh/twinkle |
| 1-2 s | 30-48 | LeoPpa wordmark scale-up (0.55 -> 1) + branded bell sting + sub drop |
| 2-3 s | 60-90 | Leo's original photo rises in (opacity + 70 px slide only); both video slots fade/scale in, **locked from frame 90** |
| 3-4 s | 90-128 | "오빤 레오빠 스타일!" per-syllable pop with overshoot, sparkle burst; voice-over starts at 3.0 s |
| 4-5 s | 120-160 | "SEE YOU IN THE NEXT VIDEO!" red pill + 구독 -> 구독중 ✓ press, bell ring, 알림 설정! |
| 5-20 s | 150-599 | Stable end screen: snowfall, breathing bokeh and fairy lights, gentle sheen over the gold frames at 6 s, 11 s and 16 s |

Voice-over: 3.00-6.18 s (edge-tts ko-KR-SunHiNeural +28 %, +3 Hz). Music ducked -7 dB under it. 13.8 s of tail after the last line.
Subtitles: KO/EN 2-line block at y=810-910 in the right panel (3.00-4.75 s, 4.75-6.60 s); SRT files: `subtitles/Outro_Christmas_ko.srt`, `subtitles/Outro_Christmas_en.srt`.

## YouTube Studio end-screen placement (1920x1080 frame)
End screen window: the whole 20 s outro (Studio allows 5-20 s; start the elements at 0:03 of the outro or later).
| Element | Box (px) | Left / top / width (% of frame) |
|---|---|---|
| Video 1 | x 780-1280, y 262-543 | 40.6 % / 24.3 % / 26.0 % |
| Video 2 | x 1320-1820, y 262-543 | 68.8 % / 24.3 % / 26.0 % |
| Subscribe (circle) | centre (1055, 745), d 86 | 54.9 % / 69.0 % centre |
The slots and the subscribe circle never move after frame 90; snow and sheen pass over them only.

## Checks
- Leo's face: original photo pixels; background removed only (BiRefNet `birefnet-general-lite`); no warp, scale, retouch or motion after the reveal (static from frame 84).
- y=950-1080 (CC/progress bar zone): no text or graphics; only Leo's cape and background.
- 0 px overlap between logo, Leo, slogan, slots, pill, subscribe row and subtitles (guide overlay: `output/Outro_endscreen_guides.png`).
- 1-second review sheet: `output/review.jpg` (20 frames). No broken glyphs (□), no emoji, no `·`, no typos.
- Rights: music, bells and SFX are synthesized in code (`scripts/mix_outro.py`), no samples or existing recordings; the thumbnail's card art is not used; logo and photo are channel-owned.
- Privacy: this repository is public, so Leo's real photo and its cutout are gitignored and never committed. No real name appears anywhere.

## Pending / owner decisions
- If the owner records Leo's real voice for the line, replace `public/audio/narration/outro_vo.wav` and re-run `mix_outro.py` + `master.sh` (or use the voice-free mix `public/audio/outro_mix_novo.wav`).
- YouTube AI label: real photo plus synthetic TTS voice; check whether disclosure is required (owner guideline section 6).

# EP06 QA report: 30-second preview (2026-12-13)

File: `output/EP06_preview.mp4`. Verified with ffprobe: 1920x1080, 30 fps, H.264 + AAC 48 kHz, 30.0 s, 18.4 MB.
Review sheet (1 frame per second, 30 tiles): `output/EP06_preview_review.jpg`.

| Check | Result |
|---|---|
| Fonts readable (DoHyeon / Montserrat) | PASS: every Korean and English string rendered; no □ boxes |
| Middle dot `·` / arrow glyphs | PASS: none used. Arrows are drawn as SVG chevrons |
| Emoji | PASS: none. Thumb, bell and check icons are SVG vectors |
| Text and subject overlap | PASS: card x185~635, panel x760~1400, Leo x≥1440, subtitles y810~910 |
| Bottom UI zone y950~1080 | PASS: background only |
| Image cropping / repeats | PASS: each question has its own color, emblem and flip; nothing repeated |
| Subtitle sync | PASS: driven by the measured TTS timings in `src/data/ep06.json` |
| Countdown accuracy | PASS: 5, 4, 3, 2, 1, then the reveal; the progress pips match the question number |
| Audio, full mix | PASS: -14.1 LUFS integrated, -2.0 dBTP (the 30-s excerpt measures -15.1 LUFS because of the intro) |
| Ticks / clicks | PASS: the countdown uses soft sub pulses |
| Real names / faces / source credits | PASS: none |

## Open items before the full export
1. Ending: the V-sign hand was removed at the owner's request. The "오빤 레오빠 스타일!" badge now sits at the right end of the bottom black bar, clear of Leo and above y=950. A real 3D V-pose render (prompt in prompts/EP06_image_prompts.md) is still PENDING if the owner wants it later. Ending re-laid out wide (scripts/build_end_bg.py): headline/logo/20 QUESTIONS/buttons fill the cream panel x90~940, Leo moved to the centre of the red panel.
2. File size: the preview is 18.4 MB per 30 s. The full 4:16 cut needs CRF / bitrate tuning to stay at or under 25 MB. Plan: two-pass at about 0.6 Mbps video, since flat graphics compress well. Check the result visually.
3. TTS (edge-tts, Microsoft neural voice): confirm the terms of service before monetized use, or replace it with a licensed TTS such as ElevenLabs on a paid plan.
4. Benchmark research is blocked (YouTube is not reachable).

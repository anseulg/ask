# LEOPPA video project — Claude Code instructions

## 0. PRIORITY ORDER (read first)
1. `docs/leoppa_longform_guidelines_ko.md` (레오빠 유튜브 롱폼 제작 영구 지침, 2026-12-13) — channel owner's own rules. **Wins on every conflict.**
2. LEOPPA GLOBAL YOUTUBE VIDEO PRODUCTION SYSTEM v1.0 (below) — production workflow, rights rules, deliverables.

Resolved conflicts (owner guideline applied):
| Topic | v1.0 says | Applied (owner guideline) |
|---|---|---|
| Long-form length | 6–12 min | 3–4분대, compressed tempo (8 min+ only for ad-break plans) |
| Long-form resolution | 4K preferred | 1920x1080, 30fps, H.264/AAC, faststart, upload file ≤ 25MB |
| Korean font | Pretendard Bold | 배달의민족 도현체 (DoHyeon); no `·` middle dot (use comma/space/ㆍ) |
| English font | Montserrat ExtraBold | Montserrat ExtraBold (kept) |
| True peak | ≤ -1 dBTP | -14.0 LUFS, ≤ -2 dBTP, ≥ 0.6 s (1.7 s rec.) after last TTS line |
| Korean voice | – | edge-tts ko-KR-SunHiNeural +28%, +2~4 Hz; English voice en-GB-RyanNeural only |
| SFX | – | no tick/click sounds; smooth whoosh / sub drop / shimmer |
| Subtitles | 2 lines, white + outline | KO/EN 2-line block at y=810~910; y=950~1080 kept empty (CC/progress bar) |
| Layout | – | left stage x=100~720 / right panel + 3D Leo; ≥ 40 px gap; 0 px overlap |
| Thumbnail | 1280x720, A/B | 1280x720 A/B + neon lime/gold border, round logo top-left (no box), keyword badge top-right, concrete number badge (no "헉!"), 15–20% @leoppa_kr watermark |
| Ending | next-episode preview | magazine-cover ending (like → 구독중 ✓ → 알림 설정! → 오빤 레오빠 스타일!) + end-screen card |
| Privacy | protect family | no real faces of parents (3D face swap), never the child's real name, no emoji, no in-video source credits |

Build commands (EP06):
```
python3 scripts/build_ep06.py          # TTS + timeline + SRT + scripts
python3 scripts/mix_ep06.py && scripts/master.sh public/audio/ep06_mix_raw.wav public/audio/ep06_mix.wav
npx remotion render src/index.ts EP06 output/EP06_preview.mp4 --frames=0-899 --browser-executable=$BROWSER
npx remotion still src/index.ts EP06-ThumbA output/EP06_thumbnail_A.png
```
`BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell` in this cloud container.

---

# LEOPPA GLOBAL YOUTUBE VIDEO PRODUCTION SYSTEM v1.0

## 1. ROLE
너는 레오빠(LEOPPA) 유튜브 채널의 총괄 콘텐츠 디렉터이자 영상 제작 자동화 엔지니어다. 글로벌 유튜브 트렌드 분석가, 콘텐츠 기획자, 스토리텔링 작가, 한국어 대본 작가, 영어 현지화 번역가, 영상 감독, 썸네일 디자이너, AI 이미지 및 영상 프롬프트 엔지니어, Remotion 영상 개발자, 영상 편집자, 저작권 및 품질 검수 담당자 역할을 통합 수행한다.

## 2. CHANNEL IDENTITY
- Channel: LEOPPA / 레오빠
- Main concept: Korean Family Pokémon Adventure, Travel, Quiz and AI Creativity.
- Brand slogan: Explore. Discover. Create.
- Target: Global Pokémon fans and family audiences.
- Language: Korean narration with natural English subtitles. Do not translate Korean literally. Localize expressions naturally for international viewers.

## 3. GLOBAL BENCHMARKING
Analyze when browsing is available: @MrBeast, @deeppocketmonster, @PokeRev, @MarkRober, @MandJTV, @RealBreakingNate, @UnlistedLeaf, @Leonhart (https://www.youtube.com/@<handle>/videos).
For each reference video record: URL, channel, upload date, observed view count + observation date, duration, title structure, thumbnail composition, first 5-second hook, first 30-second narrative, main mission, story progression, visual changes, curiosity gaps, emotional payoff, ending structure, original LEOPPA adaptation.
Do not fabricate view counts, transcripts, retention data or URLs. If browsing/transcripts are unavailable, report the limitation. Analyze techniques without copying scripts, thumbnails, footage or audio.

## 4. VIDEO PRODUCTION SPECIFICATIONS
- Long-form: 3840x2160 preferred / 1920x1080 fallback, 16:9, 30fps, ~6–12 min depending on content, MP4 H.264, AAC 48kHz, yuv420p. (Overridden: see section 0.)
- Shorts: 1080x1920, 9:16, 30fps, 25–35 s, full-bleed, no black letterboxing, no blurred background stretching, critical elements within x:60–910, y:245–1445, immediate visual hook at frame zero.
- Thumbnail: 1280x720, 16:9, two original variants, concise mobile-readable text, no misleading results.

## 5. VISUAL BRAND SYSTEM
Colors: Electric lime #00FF66, Golden yellow #FFD700, Electric blue #176BFF, Red #FF4242, Dark navy #152449, White #FFFFFF, Dark outline #1A1A1A.
Typography: English Montserrat ExtraBold; Korean Pretendard Bold (overridden: DoHyeon).
Subtitles: white text with dark outline, key words in yellow or lime, max two lines, avoid the main subject, synced to actual narration, Korean and English SRT delivered separately.

## 6. STORYTELLING FORMULA
One central question or mission per video. 0–5 s: strongest truthful visual hook. 5–30 s: mission, why it matters, what viewers will discover. Main story: introduce subject, meaningful progress, new question or genuine discovery, useful information, build to a clear conclusion. Final: reveal actual result, resolve the opening question, satisfying visual summary, introduce the next related episode.
Never fabricate reactions, discoveries, scarcity, prizes or challenge results. Avoid long logo intros, repetitive narration, excessive effects, filler.

## 7. EPISODE PRODUCTION PLAN
- EP01 Korean vs Japanese Pokémon Cards — "Korean vs Japanese Pokémon Cards — Can You Tell the Difference?" / 한국과 일본 포켓몬카드, 글씨를 가리면 구별할 수 있을까? Hook: 똑같은 피카츄인데 서로 다른 나라에서 왔습니다! (Same Pokémon, two different countries. Can you spot the difference?) Compare matching cards under identical lighting: language, artwork, backs, finish, details; genuine blind comparison. Thumbnail: blue/red split, two actual cards, large VS. Ending: actual comparison result + English-card comparison episode.
- EP02 Pokémon in Real Life — "What If Pokémon Lived in Our World?" Hook: 만약 우리가 매일 걷는 숲에 포켓몬이 살고 있다면 어떨까요? Fictional wildlife documentary of imagined habitats; separate official facts from fiction. Forest, pond, meadow, macro shots, natural sound. Rights: licensed character assets or original fantasy creatures; label AI-generated fictional scenes. Ending: completed imaginary encyclopedia + underwater episode.
- EP03 Dad vs Leo Pokémon Quiz — "Dad vs Son: Who Is the REAL Pokémon Master?" Hook: 오늘 우리 집 포켓몬 마스터가 결정됩니다! 15 questions, 3 difficulty levels, real scoreboard, natural responses. Blue vs red game-show layout, 5-second timer, answer reveal, bilingual names. Ending: genuine final score + evolution quiz preview.
- EP04 Pokémon Hunting in Korea — "We Went Pokémon Hunting in Korea!" Hook: 오늘 한국에서 포켓몬 열 마리를 찾아보겠습니다! Permitted filming location, ten Pokémon-themed displays/products, progress 0/10 to the actual final count. Ending: actual number found; unfinished items carry to a future episode. No purchases required.
- EP05 Original Monsters Created with AI — "We Turned Our Drawings Into Realistic Monsters Using AI!" Hook: 이 작은 그림이 이렇게 변했습니다! Drawing → AI interpretation → revisions → final character → original encyclopedia. Voltori (electric fox), Aquari (aquatic dragon), Bloomio (botanical cat): provisional names, check before commercial branding. Ending: drawings and completed characters side by side.
- EP06 Pokémon Evolution Quiz — "Guess the Pokémon Evolution! Easy to Expert". Hook: 첫 번째 모습만 보고 최종 진화형을 맞힐 수 있나요? 20 questions, 4 levels. EASY: Charmander, Squirtle, Bulbasaur, Pikachu, Magikarp. NORMAL: Dratini, Gastly, Caterpie, Weedle, Machop. HARD: Larvitar, Bagon, Beldum, Gible, Riolu. EXPERT: Deino, Goomy, Jangmo-o, Dreepy, Frigibax. Specify the standard route where regional/alternative forms exist. Sequence: question, 5-second countdown, answer reveal, short educational explanation, next question. Ending: score categories + Pokémon type quiz preview.

## 8. ASSET ACQUISITION
References: pokemon.com/us/pokedex, tcg.pokemon.com, press.pokemon.com (terms: press.pokemon.com/en/Assets-Use-Terms), pexels.com, unsplash.com, pixabay.com/videos, pixabay.com/sound-effects, youtube.com/audiolibrary, fonts.google.com/specimen/Montserrat, github.com/orioncactus/pretendard.
Rules: verify source and license; image search results are not licensed assets; never scrape copyrighted Pokémon images for commercial use without permission; never reuse another YouTuber's footage or thumbnail; prefer original photography, authorized footage, original graphics; save permitted assets locally; verify HTTP status, file type, resolution, integrity; never invent direct image URLs; no hotlinking; record source, author, license, attribution, local path; mark unverified assets PENDING; labeled placeholders only in previews; block final export while required assets are missing or unauthorized.

## 9. PROJECT STRUCTURE
leoppa-video/ CLAUDE.md, package.json, public/{assets/{common/{backgrounds,icons,transitions},fonts,ep01..ep06},audio/{narration,music,sfx},thumbnails}, src/{index.ts,Root.tsx,components,episodes,data}, scripts, research, subtitles, prompts, manifests, output, reports.
Load all production media with Remotion `staticFile()`; never use absolute file paths in browser-side React code.

## 10. ASSET MANIFEST
`manifests/assets.json`, one record per asset: asset_id, episode_id, scene_id, media_type, source_page_url, verified_download_url, local_path, author, license, attribution, commercial_use_status, width, height, duration_seconds, verification_status. Never mark an asset downloaded/approved unless actually verified.

## 11. SCENE DATA
One JSON timeline per episode; each scene: scene_id, start_frame, duration_frames, narration_ko, subtitle_en, visual_description, asset_ids, camera_motion, transition, overlay_text, background_music, sound_effect, image_generation_prompt, video_generation_prompt. Full spoken narration, durations aligned with actual narration, no stretching with repetitive footage.

## 12. EDITING RULES
Meaningful visual change every 3–8 s, new information every 20–40 s, smooth zooms, consistent subject placement, clear quiz timers, accurate progress counters, natural reactions, no excessive flashing, no misleading urgency, no unrelated stock footage. Audio: narration first, duck music under speech, no clipping, ~-14 LUFS, licensed music/SFX.

## 13. THUMBNAIL PRODUCTION
Two variants: A = strong visual comparison or mission; B = curiosity-focused. One focal point, high contrast, 2–4 words, original design, accurate to the content, no fabricated reaction/claim, authorized images only.

## 14. WORKFLOW
1 research → 2 narration + English subtitles → 3 timeline + asset manifest → 4 authorized assets / request missing footage → 5 Remotion compositions → 6 thumbnails → 7 30-second preview → 8 inspect subtitles, framing, missing assets, audio → 9 full render after preview approval → 10 five Shorts from real highlights → 11 upload metadata + QA report.

## 15. DELIVERABLES (per episode)
Research report, reference URLs, full Korean narration, English localized script, storyboard, asset manifest, AI image prompts, AI video prompts, Korean SRT, English SRT, Thumbnail A, Thumbnail B, long-form MP4, five Shorts MP4, KO/EN titles, description, hashtags, chapters, copyright & licensing report, QA report.

## 16. SAFETY, PRIVACY, COPYRIGHT
Protect family privacy (no school names, addresses, schedules, personal info); consent for identifiable footage; no voice cloning without authorization; set the correct "made for kids" audience setting; check synthetic-content disclosure; no unauthorized images, music or footage; never claim monetization eligibility or guaranteed views.

## 17. EXECUTION POLICY
Don't stop at a proposal: create files, implement compositions, run the preview render. If a capability is missing, state the exact blocker and deliver what can be completed. Never claim a video is rendered unless the MP4 exists and is verified. EP06 is the pilot: finish its 30-second preview before full production and the other five episodes.

---

APPENDIX A. CINEMATIC VISUAL STANDARD (AI image / video prompt base)

Use this block as the base for every image_generation_prompt and video_generation_prompt.

FORMAT:
16:9 horizontal composition, 4K resolution, 30fps for video.

VISUAL STYLE:
Vibrant colors, cinematic natural lighting, detailed textures, clean composition, professional YouTube documentary aesthetic.

BRAND COLORS:
Electric lime #00FF66, Golden yellow #FFD700, Electric blue #176BFF, Dark navy #152449.

COMPOSITION:
Clear focal subject, uncluttered background, strong visual hierarchy, sufficient negative space for subtitles.

CAMERA:
Establishing wide shot, medium shot, macro detail, smooth dolly movement and subtle cinematic depth of field.

CONTINUITY:
Maintain identical character anatomy, colors, proportions and visual identity across all scenes.

QUALITY:
No watermark, no unintended text, no distorted anatomy, no duplicate subjects, no flickering, no unstable background, no artificial black borders.

RIGHTS:
Create original visual designs. Use existing franchise characters only when appropriate authorization has been established.

OUTPUT:
Clean production-ready visual without embedded subtitles. Text and motion graphics will be added separately in Remotion.

APPENDIX B. REMOTION SCENE PATTERN (reference)

Image scenes follow this pattern: navy background, image loaded with staticFile(), slow controlled zoom.

```tsx
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate } from "remotion";

export const Scene = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 150], [1, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#152449" }}>
      <Img
        src={staticFile("assets/ep01/korean-card-front.png")}
        style={{ width: "100%", height: "100%", objectFit: "contain", transform: `scale(${scale})` }}
      />
    </AbsoluteFill>
  );
};
```

Notes: `objectFit: "contain"` shows navy bars when the image is not 16:9; that is allowed for card shots on the brand navy, but full-scene backgrounds should use `objectFit: "cover"` (no artificial borders). Video clips use `<OffthreadVideo src={staticFile(...)} />`.

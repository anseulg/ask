---
name: steve-jobs-keynote
description: Craft high-impact product launch keynotes, pitch decks, and visual HTML presentations inspired by Steve Jobs and Apple keynote storytelling. Use when asked to create a keynote deck, product reveal slides, investor pitch presentation, bento-grid slides, or rewrite a cluttered bullet-heavy deck into a visual-first narrative.
license: MIT
metadata:
  author: needsbuilder
  collection: master-souls
  domain: presentation-slides
  inspired_by: "Steve Jobs & Apple Keynote (Unofficial)"
  version: "1.0.0"
---

# Steve Jobs Keynote Presentation Craft

> **Unofficial / Inspired by Steve Jobs & Apple Keynote**: This skill is an independent, community-authored guide distilled from publicly documented presentation principles and visual design craft. It is not affiliated with, endorsed by, or reproducing proprietary assets from Apple Inc. or the Estate of Steve Jobs.

Transform product announcements, pitch decks, and technical demos into clear, visual-first keynote presentations where every slide carries one unforgettable idea and the presenter remains the story.

## 1. Core Philosophy

1. **One Slide, One Message (Hard Word Ceiling)**: A slide is a visual billboard, never a teleprompter. Keep every slide strictly under 65 words total (target 15 to 55 words on content slides, 8 to 20 words on stark Title and Closing reveals), max 4 bullets (`<li>`), and zero walls of prose. If a slide holds two distinct claims, split it into two slides.
2. **Three-Act Villain-to-Hero Arc**: Never open with a feature checklist or company history. Establish a concrete, relatable antagonist first (the broken status quo, latency, friction, or wasted hours), introduce the hero breakthrough with a single crisp positioning sentence, prove it through bespoke visual evidence and three focused pillars, and close with one resonant takeaway (or a genuine "One More Thing" climax).
3. **Visual Focal Rule (55%+ Bespoke Centerpiece)**: Every non-title slide MUST devote at least **55% of its canvas** to a single bespoke, high-craft inline SVG centerpiece (such as an architectural data-boundary diagram, live waveform-to-doc pipeline, sleek hardware/UI device frame, dramatic proportional bar contrast, or colossal typographic reveal on an obsidian `#0B0C10` stage). Enforce Big / Medium / Small typographic scale contrast: Giant Hero (`72px` to `176px`), Medium Anchor (`28px` to `44px`), and Small Whisper caption (`14px` to `18px`, max one line). Never let the 65-word ceiling excuse sparse "filler icon-caption bento tiles" that waste space on a tiny 24px icon and two words.
4. **Rule of Three and Human-Scale Numbers**: Human working memory holds three items effortlessly and forgets seven immediately. Group features, chapters, and proof points into sets of three. Never leave raw abstract numbers unexplained; translate metrics into lived human reality ("1,000 songs in your pocket" or "before you finish blinking", not "5 GB solid-state storage" or "0.3s p50").
5. **Theatrical Light / Dark Alternation & 60:30:10 Discipline**: Give the deck authentic Apple Keynote stage lighting by alternating **Light Editorial Canvas (`#F5F6F8`)** and **Dark Obsidian Stage (`#0B0C10` with subtle radial ambient spotlight glow)** across the 5-slide arc (e.g., Dark Opening -> Light Problem -> Dark Colossal Metric -> Light Architectural Bento -> Dark Closing). Hold a strict 60:30:10 color budget on light slides (60% `#F5F6F8` canvas, 30% `#FFFFFF` primary diagram surfaces paired with one `#0B0C10` dark anchor tile, and <= 10% single restrained accent color `#0071E3`) with soft elevation shadows.

## 2. Step-by-Step Execution Workflow

Match the user's language in every slide, speaker note, and summary. When authoring Korean decks, always apply `word-break: keep-all` and balanced line breaks so Korean words never split awkwardly mid-syllable.

### Step 1: Extract the One-Line Headline and Antagonist
Before drafting slides, establish four inputs from the user's brief (infer responsibly from provided context or ask concise clarifying questions if critical facts are missing):
- **Audience and stakes**: Who is in the room, and what decision or belief should change?
- **The Villain**: What specific pain, inefficiency, or outdated workaround are we defeating?
- **The Twitter-Length Positioning Line**: One sentence under 140 characters defining the breakthrough.
- **The Visual Proof & Hero Number**: One anchor metric translated into human scale plus the concrete system flow, architecture boundary, or product view you will draw as a bespoke SVG centerpiece.

### Step 2: Lock Visual Reference & Storyboard with Stage Lighting
- **MANDATORY VISUAL REFERENCE LOCK**: Open and visually inspect `assets/reference-sheet.png` before drafting. Replicate its exact 5-slide Dark Obsidian (`#0B0C10`) / Light Editorial (`#F5F6F8`) alternation, 60:30:10 color ratio, Big/Medium/Small typographic scale (`88-140px` / `48-64px` / `<= 20px`), and 65%+ bespoke SVG centerpiece density (never tiny-icon filler cards).
- Load `references/slide-archetypes.md` and map each beat of the story to one of the 8 proven slide archetypes (Title Reveal, Villain Tension, Giant Number Stat, Three-Pillar Comparison, Bento Architecture Showcase, Dramatic Contrast, Live Demo / Product Hero, One More Thing Climax).
- Write a sequential slide list first: `[Slide #] [Stage: Dark/Light] [Archetype] - [Single Takeaway] - [55%+ Bespoke Visual Centerpiece]`.
- Alternate **Dark Obsidian Stage (`#0B0C10`)** and **Light Editorial Canvas (`#F5F6F8`)** across key emotional beats so no two consecutive slides share identical density or flat lighting.

### Step 3: Draft Copy and Contrast Against Master Examples
Review `references/annotated-examples.md` before writing final copy. Strip corporate jargon, passive verbs, and multi-clause sentences.
- Headline budget: 3 to 7 words max per slide headline.
- Slide copy budget: 15 to 55 words target (hard cap 65 words, <= 4 bullets). Put explanatory detail into visual architecture diagrams and presenter notes rather than prose cards.
- Separate spoken narrative into presenter notes; never dump speaker script onto the slide canvas.

### Step 4: Build the Self-Contained 16:9 HTML Deck
Start from `assets/keynote-deck-template.html` as the structural, lighting, and typographic baseline.
- Lock each slide to an explicit 16:9 canvas (`1280px x 720px`) with `@page { size: 1280px 720px; margin: 0; }` and `break-after: page` for crisp PDF export.
- Use zero external CDNs so the file renders deterministically offline. Use a crisp system sans-serif stack with optional local `Paperlogy` font-face fallback for Korean typography.
- Craft bespoke inline SVG centerpieces occupying at least 55% of every non-title slide (data-boundary pipelines, waveform-to-doc flows, hardware/UI device bezels, scaled proportional bar contrasts with threshold markers) rather than generic stock clipart or sparse 24px icon-caption tiles.
- Keep `overflow: hidden` on `.slide` only after confirming content fits comfortably with generous breathing room (at least `48px` outer padding).

### Step 5: Verify Structure, Word Density, and Overflow
Run the bundled zero-dependency verifier before delivering or exporting to PDF:

```bash
node scripts/check-slide-overflow.mjs <path-to-deck.html>
```

If a headless Chromium or Playwright environment is available, also inspect live DOM bounds (`slide.scrollHeight <= slide.clientHeight`) and visually inspect rendered PNG/PDF pages to verify zero clipping, crisp contrast, and balanced whitespace.

### Step 6: Self-Score and Polish
Score the finished deck against Section 4 below. If the total score is under 85/100, revise the weakest slides and re-run `scripts/check-slide-overflow.mjs` before presenting the final deck.

## 3. Banned AI Slop Patterns

| Banned AI Slop Pattern | Why It Fails | Master Keynote Replacement |
| :--- | :--- | :--- |
| **Bullet Walls (5+ bullets per slide)** | Forces the audience to read instead of listen; destroys visual memory. | Max 3 to 4 items, expressed via a bespoke visual diagram, comparison columns, or split across separate slides. |
| **Filler Icon-Caption Bento Tiles (tiny 24px icon + 2 words)** | Wastes canvas space on sparse, generic cards when trying to stay under the word cap; looks hollow next to real visual storytelling. | Devote 55%+ of the Bento canvas to one high-craft bespoke inline SVG centerpiece (architecture boundary, live pipeline, or UI mockup) paired with 1 dark obsidian anchor stat tile and 1 restrained proof tile. |
| **Thick Colored `border-left` Accent Bars** | Classic auto-generated template fingerprint that clutters cards and adds zero meaning. | Clean white rounded tiles (`#FFFFFF`) on an off-white canvas (`#F5F6F8`) or crisp obsidian surfaces (`#0B0C10`) separated by soft elevation shadows and whitespace. |
| **1px Black Wireframe Boxes Everywhere** | Feels like an engineering spec or tax form rather than an executive keynote. | Borderless soft-shadow surfaces or ultra-subtle `1px solid rgba(20, 21, 24, 0.08)` hairlines only where needed. |
| **Rainbow Pill Badges and Numbered Circles** | Visually noisy, breaks color restraint, and makes every item scream for equal attention. | One restrained accent color (`10%` budget), plain typographic hierarchy, and at most one subtle monochrome pill per slide. |
| **ALL-CAPS Kicker Clutter Above Every Card** | Adds visual fatigue and steals attention from the actual message. | Let size, weight, and spacing carry hierarchy; reserve micro-labels strictly for slide chapter markers. |
| **Raw Abstract Numbers Without Context** | "4.2ms p99" or "128GB" means nothing emotionally to decision-makers. | Pair the giant number with a 1-line human translation ("Faster than a human blink", "30 days of 4K footage") and a proportional visual bar. |
| **Generic Purple/Neon Mesh Gradients** | Instantly signals low-effort AI output and lowers legibility. | Alternate calm Light Editorial (`#F5F6F8`) with Dark Obsidian Stage (`#0B0C10` + subtle radial spotlight glow) and one intentional accent hue (`#0071E3`). |

## 4. Self-Scoring Rubric

Evaluate every completed deck out of 100 points before finalizing. **Pass threshold: 85/100.** Any score below 85 requires targeted revision and re-verification.

| Criterion | Weight | Scoring Benchmark |
| :--- | :---: | :--- |
| **1. One-Slide-One-Message Clarity** | 25 pts | Every slide communicates a single unmistakable takeaway in under 3 seconds; all slides stay within word (target 15-55, hard cap 65) and bullet (`<= 4`) limits (`check-slide-overflow.mjs` passes with 0 failures). |
| **2. Narrative Arc & Theatrical Stage Pacing** | 20 pts | Clear 3-act progression (antagonist status quo -> crisp positioning reveal -> bespoke visual proof -> memorable closing/climax) with intentional Light Editorial (`#F5F6F8`) and Dark Obsidian (`#0B0C10`) stage alternation. |
| **3. Visual Focal Rule & 60:30:10 Craft** | 20 pts | Every non-title slide devotes at least 55% of canvas area to a bespoke, high-craft inline SVG centerpiece; sharp Big/Medium/Small scale contrast; zero filler tiny-icon bento tiles, zero thick `border-left`, zero rainbow badges. |
| **4. Concrete Numbers & Rule of Three** | 20 pts | Key claims backed by human-translated metrics, proportional visual comparisons, and crisp groupings of three; zero vague adjectives ("revolutionary", "seamless", "synergistic") without proof. |
| **5. Print/PDF & Typography Readiness** | 15 pts | Self-contained 16:9 HTML (`1280x720`), zero CDN dependencies, zero text overflow, `word-break: keep-all` for Korean text, and clean `@page` PDF rendering. |

**Mandatory Rewrite Rule**: If any single slide exceeds 65 words, contains more than 4 list items, falls back to sparse tiny-icon filler cards instead of a 55%+ bespoke visual centerpiece, uses banned CSS slop, or triggers a visual overflow, fix that slide immediately before delivering the presentation.

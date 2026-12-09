# Annotated Before / After Keynote Examples

Study these two full transformations before drafting slides. Every annotation explains the exact structural and visual decision that removes AI slop and restores keynote clarity.

---

## Example 1: Product Launch Metric Slide (Performance Reveal)

### Before: Generic AI Slop Slide (FAIL - 104 words, 6 bullets, cluttered styling)

> **Title:** KEY PERFORMANCE METRICS & TECHNICAL BENCHMARKS
> **Subtitle:** How Our Next-Generation Cloud Sync Engine Delivers Seamless, Revolutionary Speed
>
> - Our proprietary distributed delta-sync engine leverages cutting-edge WebSocket compression to reduce payload overhead across global edge regions by 84.3%.
> - Enterprise teams experience significantly faster cold-start workspace loading times, dropping from an industry average of 4.8 seconds down to 0.3 seconds.
> - Zero-conflict CRDT merging guarantees 99.99% reliability even when multiple teammates edit the same canvas simultaneously offline.
> - Optimized memory allocation reduces browser RAM consumption by 62% on older laptops.
> - End-to-end AES-256 encryption runs natively in WebAssembly with negligible CPU latency.
> - Ready to deploy across iOS, macOS, Windows, and Web with one click.

**Why This Fails (Slop Audit):**
1. **ALL-CAPS Topic Header**: "KEY PERFORMANCE METRICS & TECHNICAL BENCHMARKS" states a category, not a message.
2. **Empty Adjectives**: "Next-Generation", "Seamless", "Revolutionary", and "cutting-edge" burn words without proving anything.
3. **Six Competing Claims**: Sync speed, cold-start time, CRDT reliability, RAM usage, encryption, and cross-platform support all fight for attention on one slide. The audience remembers zero of them.
4. **Raw Tech Specs Without Human Scale**: "84.3% payload overhead reduction" and "0.3 seconds" require mental translation while the speaker is talking.

---

### After: Jobs Keynote Rewrite (PASS - 19 words, Obsidian Giant Number Stat Archetype)

```text
[Slide Stage: Dark Obsidian #0B0C10 with subtle radial spotlight glow]

Whisper label (14px, muted silver): BREAKTHROUGH SPEED
Giant Metric (176px, #2997FF):      16x
Human Anchor (36px, #FFFFFF):       Open a 200-page workspace before you finish blinking.
Proportional Contrast Panel (SVG):  Time scale: 0s | 1s | 2s | 3s | 4s | 5s
                                    Legacy Cloud Suite: [============================] 4.8s
                                    Pulse 2.0 Engine:   [==] 0.3s  | Human blink (0.35s)
Footnote (14px, muted silver):      Median cold-start load across 1,000 production workspaces.
```

**Line-by-Line Annotations:**
- **`BREAKTHROUGH SPEED`** (2 words, quiet slate): Quiet chapter marker on a dark obsidian stage; never screams in a colored pill badge.
- **`16x`** (`176px` luminous accent blue): Converts `4.8s -> 0.3s` into a visceral multiplier the audience grasps in half a second.
- **`Open a 200-page workspace before you finish blinking.`** (8 words): Translates `0.3 seconds` into physical human reality, visually reinforced by the `0.35s` human blink marker right inside the SVG bar chart.
- **Full-Width Proportional Bar SVG (55%+ visual focal weight)**: Replaces a 35-word bullet explaining the benchmark with a scaled two-bar visual ratio that proves the 16x gap instantly.
- **What happened to the other 5 bullets?** CRDT reliability, data boundaries, and edge latency move to the Bento Architecture Showcase on the next slide, or stay in speaker notes for Q&A. One slide, one knockout punch.

---

## Example 2: Architecture & Feature Showcase (Bento Blueprint Rewrite)

### Before: Generic AI Slop Slide (FAIL - 88 words, thick left borders, rainbow badges, or sparse tiny-icon cards)

> **Title:** Platform Features Overview
>
> `[NEW! Green Pill]` `|thick blue border-left|` **AI-Powered Smart Automation** - Automate your repetitive workflows seamlessly with intelligent routing, custom triggers, and real-time notifications for your whole team.
>
> `[SECURITY! Purple Pill]` `|thick purple border-left|` **Enterprise-Grade Security** - SOC 2 Type II certified with SSO, audit logs, and granular role-based access control built in from day one.
>
> `[FAST! Orange Pill]` `|thick orange border-left|` **Global Edge Infrastructure** - Deployed across 40+ regions worldwide to ensure ultra-low latency and high availability for distributed teams.
>
> `[INTEGRATIONS! Teal Pill]` `|thick teal border-left|` **100+ Native Integrations** - Connect effortlessly with Slack, GitHub, Jira, Linear, and your existing data warehouse.

**Why This Fails (Slop Audit):**
1. **Four Thick `border-left` Bars + Four Rainbow Pills**: Classic LLM card template clutter. Four different neon colors destroy visual hierarchy; nothing feels primary.
2. **Equal Visual Weight Across Every Box**: A stacked 4-row card list forces linear reading just like a bullet list in disguise.
3. **Trap to Avoid - Filler Tiny-Icon Bento Tiles**: Cutting the copy down to 3 sparse boxes ("SOC 2 Type II", "Offline first", "100+ tools") with tiny 24px icons passes the word limit but looks hollow and unconvincing. Replace sparse filler cards with one genuine architectural centerpiece diagram.

---

### After: Jobs Keynote Rewrite (PASS - 40 words, 60:30:10 Bento Architecture Showcase)

```text
[Slide Stage: Light Editorial Canvas #F5F6F8]
[Slide Header: 40px, #141518]
Built for teams that ship daily.

[Asymmetric 12-Column Bento Grid]

+-----------------------------------------------+-----------------------+
| PURE WHITE ARCHITECTURAL CENTERPIECE (#FFFFFF)| DARK OBSIDIAN ANCHOR  |
| 8 columns x full height (62%+ visual area)    | (#0B0C10), 4 columns  |
|                                               |                       |
| Local-First Delta Boundary                    | 99.99%                |
| [Bespoke Inline SVG Pipeline Diagram:]        | Zero-conflict sync    |
|  Local Device (Input -> CRDT -> SQLite)       | CRDT auto-merge       |
|       |--- <4ms local loop                    | [Subtle pulse SVG]    |
|       ===> [E2E AES-256 Sync Gate] ===>       +-----------------------+
|  40 Edge Regions (US / EU / AP -> Audit Log)  | ACCENT TILE (#0071E3) |
|                                               | 4 columns             |
| 0ms UI block | Offline auto-merge | SOC 2 II  |                       |
|                                               | 28ms                  |
|                                               | Global edge p95       |
|                                               | 40 regions, native API|
+-----------------------------------------------+-----------------------+
```

**Line-by-Line Annotations:**
- **Active Headline ("Built for teams that ship daily.")**: Replaces the dead topic label ("Platform Features Overview") with a crisp positioning promise.
- **62%+ Bespoke SVG Architecture Centerpiece (8 Columns, Full Height)**: Shows *how* local-first speed, E2E encryption, offline auto-merge, and 40 edge regions connect in one glanceable pipeline instead of scattering 2-word filler cards across the bottom row.
- **Single Dark Obsidian Anchor Tile (`#0B0C10`)**: Gives the eye a high-contrast reliability proof anchor (`99.99%`) on the right column.
- **Single Accent Proof Tile (`#0071E3`)**: Holds the 10% color budget strictly to one latency metric (`28ms Global edge p95`), eliminating rainbow pill badges entirely.
- **Clean Elevation Over Borders**: Pure white rounded tiles (`border-radius: 24px`) with subtle soft shadows replace thick colored `border-left` strips and 1px black wireframes.

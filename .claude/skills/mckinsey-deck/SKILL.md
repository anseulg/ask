---
name: mckinsey-deck
description: Build rigorous, executive-ready consulting decks and strategy presentations inspired by McKinsey & Company frameworks. Use when asked to create a strategy deck, board presentation, executive summary slides, SCQA storyline, MECE breakdown, waterfall bridge exhibit, or rewrite a vague corporate presentation with Action Titles and data-backed proof.
license: MIT
metadata:
  author: needsbuilder
  collection: master-souls
  domain: presentation-slides
  inspired_by: "McKinsey & Company Consulting Decks (Unofficial)"
  version: "1.1.0"
---

# McKinsey-Style Consulting Deck Craft

> **Unofficial / Inspired by McKinsey & Company Consulting Decks**: This skill is an independent, community-authored guide distilled from publicly documented management consulting communication methods (Pyramid Principle, SCQA, MECE, and exhibit-led slide design). It is not affiliated with, endorsed by, or reproducing proprietary assets from McKinsey & Company.

Turn messy research, financial data, and strategic options into board-ready presentations where an executive can read only the slide titles in 90 seconds and grasp the full recommendation, proof, and execution plan.

## 1. Core Philosophy

1. **Pyramid Principle and Answer-First**: Never make an executive wait until slide 12 to learn the recommendation. State the governing conclusion and quantified impact on Slide 1, then unfold the supporting arguments underneath in logical layers.
2. **Action Titles Carry the Full Takeaway**: Every content slide header must be a complete, falsifiable claim with a verb and a concrete implication (typically 8 to 18 words, minimum 5 words), never a static topic label like "Market Overview" or "Agenda". Reading only the Action Titles in sequence (the dot-dash test) must tell the entire story coherently.
3. **SCQA Storyline Architecture**: Structure the executive narrative around four disciplined beats: **Situation** (uncontroversial shared baseline), **Complication** (the change, threat, or gap creating urgency), **Question** (the exact decision the executive must make), and **Answer** (the recommended strategy and quantified upside).
4. **MECE Decomposition**: Every categorization, value tree, root-cause diagnosis, and action plan must be **Mutually Exclusive** (zero overlap between buckets) and **Collectively Exhaustive** (zero blind spots or missing drivers). Never mix dimensions like "Enterprise", "North America", and "Marketing" in the same row.
5. **Exhibit-Driven Proof with Partner Visual Density**: Claims earn credibility through balanced, full-bleed Partner-grade exhibits (bridges, ranked bars, decomposition tables, 2x2 matrices, phased roadmaps) with anchored Hero Stat Callouts (`+540 bps`, `$4.6M`, `74%`) directly above each exhibit, legible `12px-14px` directly labeled SVG typography, consulting navy (`#0B3D91`) focus contrast against muted gray context, a 3-column hairline So-What Synthesis Strip, and explicit `Source:` attribution with units.

## 2. Step-by-Step Execution Workflow

Match the user's language across all Action Titles, exhibits, takeaways, and footnotes. For Korean decks, always include `word-break: keep-all` and crisp tabular numbers (`font-variant-numeric: tabular-nums`) so tables and titles align cleanly.

### Step 1: Lock Visual Reference & Synthesize the SCQA Spine
- **MANDATORY VISUAL REFERENCE LOCK**: Open and visually inspect `assets/reference-sheet.png` before designing a single slide. Replicate its exact Partner 16:9 vertical zone proportions (`14%` Action Title, `10%` anchored Hero Callouts, `56%` dual MECE SVG exhibits with delta brackets, `12%` 3-column hairline So-What strip, `8%` source footer) and Consulting Navy (`#0B3D91`) vs neutral gray color discipline.
- Read `references/scqa-and-mece.md` and lock down:
- **Governing Answer**: One crisp sentence combining the recommendation, quantified target, and time horizon (e.g., "Consolidating three regional warehouses and repricing low-margin SKUs unlocks $14.2M in EBITDA within 12 months").
- **SCQA Frame**: Confirm Situation, Complication, Question, and Answer with zero fluff.
- **MECE Logic Tree**: Break the Governing Answer into 2 to 4 mutually exclusive, collectively exhaustive supporting arguments.

### Step 2: Write the Dot-Dash Storyboard
Draft the full deck as a numbered list of Action Titles alone before writing body text:
1. Read only the Action Titles from Slide 1 to the last slide.
2. Confirm each title builds logically on the previous one using "therefore" or "because" connectors.
3. Eliminate or rewrite any title that merely names a topic without stating a conclusion.

### Step 3: Match Every Claim to the Right Exhibit
Load `references/chart-selection-guide.md` and choose the exact visual form for each slide's analytical message:
- **Bridge / Waterfall**: Explaining how a baseline transforms into a target (`Starting EBITDA -> +Price -> +Cost Cuts -> Target EBITDA`).
- **Ranked Horizontal Bar**: Comparing magnitude across segments, products, or competitors.
- **Stacked Composition / Marimekko**: Showing share of total across categories.
- **Structured MECE Table**: Comparing levers across impact, effort, owner, and timeline.
- **2x2 Prioritization Matrix or Phased Gantt Roadmap**: Sequencing execution decisions.

### Step 4: Build the Self-Contained 16:9 HTML Deck (Partner Grid Architecture)
Start from `assets/mckinsey-deck-template.html` as the layout and typographic baseline:
- **Fixed 16:9 Printable Canvas**: `1280px x 720px` stacked slides with `@page { size: 1280px 720px; margin: 0; }` for crisp print-to-PDF delivery.
- **Executive Monochrome Palette**: Pure white background (`#FFFFFF`), deep ink (`#111827`), neutral grays (`#374151`, `#6B7280`, `#E5E7EB`), thin `1px` hairlines, and a single restrained consulting navy accent (`#0B3D91` + `#EEF3FA` soft wash).
- **Balanced Full-Bleed Partner Grid (Zero Dead Whitespace)**: Fill each slide proportionally across the `1280px` canvas using either a balanced dual-exhibit grid (e.g., `6.5fr / 5.5fr` waterfall + ranked contribution split) or a full-bleed table/roadmap paired with a 3-cell metric strip. Never leave awkward empty dead zones beside narrow charts.
- **Anchored Hero Stat Callout Above Every Exhibit**: Anchor a bold tabular-nums metric (`+540 bps`, `$4.6M`, `74%`, `61%`) directly above each exhibit paired with its explicit title and units (`$M`, `%`, `bps`).
- **Legible Inline SVG Craft**: Zero external CDNs; author all charts as crisp inline SVG using **`12px` to `14px`** chart typography, direct value labels, crisp callout boxes, and spanning delta arrows/brackets.
- **3-Column Hairline So-What Synthesis Strip + Subtle `Source:` Footer**: Finish every exhibit slide with a tight 3-column hairline takeaway strip summarizing executive implications, followed by a subtle `Source:` footer naming data provenance, scope, and currency/units.
- **Printable Purity (Zero Floating UI Controls)**: Strictly **forbid** interactive floating presentation widgets (`Prev` / `Next` / `Present` pill buttons, `<button>`, `<nav>`, or `position: fixed` toolbars) inside printable 16:9 HTML decks. They pollute boardroom PDFs and collide with slide footers.
- **Word Density Ceiling**: Keep prose tight and scannable (target `<= 180` words per slide; hard ceiling `220` words).

### Step 5: Verify Deck Structure and Dot-Dash Flow
Run the bundled zero-dependency, class-agnostic verifier before exporting to PDF or delivering:

```bash
node scripts/check-deck-structure.mjs <path-to-deck.html>
```

The verifier inspects any valid HTML deck fairly without requiring private class names: it reads each slide's Action Title from `.action-title`, `<h1>`, or `<h2>`; detects exhibits via `.exhibit`, `<svg>`, or `<table>`; verifies source attribution via `.slide-source`, `<footer>`, or visible `Source:` text; checks word density (`> 180` warn, `> 220` fail); and rejects floating `Prev / Next / Present` nav controls and thick `border-left` slop (`3px+`). Inspect the printed Dot-Dash Storyline to confirm the titles alone form a complete board argument.

### Step 6: Self-Score and Refine
Grade the deck against Section 4 below. If the score is under 85/100, tighten weak Action Titles, eliminate dead whitespace, add missing hero callouts or sources/units, and re-run `scripts/check-deck-structure.mjs`.

## 3. Banned AI Slop Patterns

| Banned AI Slop Pattern | Why It Fails Executive Scrutiny | Master Consulting Replacement |
| :--- | :--- | :--- |
| **Topic-Label Titles ("Market Overview", "Agenda", "Next Steps")** | Wastes the highest-attention real estate on the slide and forces the reader to hunt for the point. | Complete Action Title (`>= 5` words) with verb and quantified takeaway ("Enterprise churn rose 420 bps as mid-market onboarding stalled"). |
| **Non-MECE Overlapping Buckets** | Mixes causes with symptoms or regions with products, undermining analytical rigor. | Strict MECE tree on a single dimension per level (e.g., Price vs. Volume vs. Mix, or Acquire vs. Retain vs. Expand). |
| **Dead Whitespace & Micro-Labeled Charts** | Narrow charts floating in empty white voids with unreadable sub-11px labels look unfinished and weaken authority. | Balanced full-bleed Partner grid (dual-exhibit or full-width exhibit + hero strip), anchored Hero Stat Callouts (`+540 bps`, `$4.6M`, `74%`), `12px-14px` SVG typography, crisp callout boxes, and delta arrows. |
| **Floating Presentation UI Buttons (`Prev / Next / Present`)** | Interactive navigation pills and `<nav>` / `<button>` toolbars overlap slide footers and break clean print-to-PDF board packs. | Clean stacked 16:9 `@page` slides with zero `<button>`, `<nav>`, or `position: fixed` interactive chrome. |
| **Decorative Icon Cards Instead of Exhibits** | Three generic rocket/gear icons with vague blurbs prove nothing to a CFO or board. | Data-backed inline SVG chart, bridge, or structured MECE table with explicit numbers, units, and a 3-column hairline So-What Synthesis Strip. |
| **Missing Sources, Units, and Timeframes** | Unattributed numbers trigger immediate pushback and stall executive decisions. | Explicit units in every header/axis (`$M`, `%`, `FY25-FY26`) plus a subtle `Source:` footer on every exhibit slide. |
| **Thick Colored `border-left` Bars (`3px+`) & Rainbow Badges** | Generic LLM styling that cheapens board materials and breaks visual hierarchy. | Crisp `1px` horizontal hairlines, clean white space, muted gray baseline, and one navy accent (`#0B3D91`) strictly for the focal data point. |
| **Unsubstantiated Recommendations ("Optimize Operations")** | Vague verbs without owner, quantified impact, or timeline cannot be executed. | Specific lever, dollar/percentage impact, accountable owner, and quarter-by-quarter milestone. |

## 4. Self-Scoring Rubric

Score the completed presentation out of 100 points before delivery. **Pass threshold: 85/100.** Revise any failing dimension before presenting.

| Criterion | Weight | Scoring Benchmark |
| :--- | :---: | :--- |
| **1. Answer-First & Dot-Dash Storyline** | 25 pts | Slide 1 gives the complete SCQA answer; reading every Action Title (`.action-title`, `<h1>`, or `<h2>`) in sequence tells a complete, logical, falsifiable executive argument (`check-deck-structure.mjs` passes with 0 errors). |
| **2. MECE Rigor & Analytical Depth** | 20 pts | Every breakdown, lever table, and issue tree is mutually exclusive and collectively exhaustive with clear root causes and no overlapping buckets. |
| **3. Partner Exhibit Craft & Visual Balance** | 20 pts | Balanced full-bleed Partner grid with zero dead whitespace, anchored Hero Stat Callouts directly above each exhibit, legible `12px-14px` directly labeled SVG typography with callout boxes/delta arrows, navy-vs-gray focus contrast, and a 3-column hairline So-What Synthesis Strip. |
| **4. Source, Unit & Actionability Discipline** | 20 pts | Every exhibit slide includes a subtle `Source:` footer, explicit units/timeframes, concise scannable copy (`<= 180` words target), and concrete recommendations tied to impact, owner, and timeline. |
| **5. Executive Monochrome Design & Print Hygiene** | 15 pts | Self-contained 16:9 HTML (`1280x720`), zero CDN, zero floating `Prev / Next / Present` UI controls, zero thick `border-left` (`3px+`) slop or rainbow pills, clean `1px` hairlines, `word-break: keep-all`, and zero overflow. |

**Mandatory Rewrite Rule**: If any content slide uses a generic topic label as its title, leaves awkward dead whitespace without anchored exhibits, omits `Source:` attribution, embeds floating `Prev / Next / Present` controls, or exceeds 220 words, rewrite that slide and re-run `scripts/check-deck-structure.mjs` before finalizing.

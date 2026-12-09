---
name: amazon-6pager
description: Write high-precision Amazon-style Working Backwards 6-Page Narrative Decision Memos, PR/FAQs, and print-ready monochrome reading documents. Use when the user asks for a 6-pager, PR/FAQ, Working Backwards doc, executive decision memo, product proposal narrative, or wants to convert a bullet-heavy slide deck into prose.
license: MIT
metadata:
  author: needsbuilder
  collection: master-souls
  domain: planning-writing
  inspired_by: "Amazon Working Backwards 6-Pager & PR/FAQ (Unofficial)"
  version: "1.0.0"
---

# Amazon 6-Pager & Working Backwards PR/FAQ

> **Unofficial / Inspired by Amazon Working Backwards 6-Pager & PR/FAQ**: This skill is an independent, community-authored guide distilled from publicly documented principles of Amazon's narrative memo and Working Backwards practices. It is not affiliated with, endorsed by, or reproducing proprietary assets from Amazon.

## 1. Core Philosophy

1. **Narrative Prose Forces Clear Thinking**: Complete, subject-verb-object sentences expose causal gaps that PowerPoint bullets hide. Every argument must walk the reader from cause to mechanism to measurable outcome in continuous paragraphs. Lists are permitted only for short, structured enumerations such as ordered Tenets or compact data tables, never as a substitute for reasoning.
2. **Work Backwards From the Customer**: Start from the finished customer experience before discussing engineering architecture, staffing, or milestones. If the customer problem and relief cannot be explained in one plain-language Press Release paragraph that a non-expert immediately grasps, the proposal is not ready to build.
3. **High-Precision Metrics Over Weasel Words**: Ban vague qualifiers such as "significantly", "many", "soon", "various", or "best-in-class". Anchor every claim to a baseline, a target, a denominator, a calendar date, and a single-threaded owner.
4. **Honest Tenets and Explicit Trade-Offs**: State 3 to 5 ordered tenets that break real ties when goals collide. Name what the team will explicitly not build, surface the sharpest failure modes before reviewers ask, and distinguish reversible two-way doors from irreversible one-way doors.
5. **Respect the 6-Page Ceiling Plus Unlimited Appendix**: The core decision narrative must fit cleanly within 6 pages (roughly 2,400 to 3,600 words of crisp prose) so a leadership team can read it silently in 20 minutes. Supporting data tables, architecture diagrams, sensitivity models, and raw research belong in an Appendix after the core narrative.

## 2. Step-by-Step Execution Workflow

Always write the deliverable in the user's language while preserving these exact structural standards.

1. **Determine Mode and Gather Hard Facts**:
   - Select one of three modes based on the user's goal:
     - **6-Pager Narrative Decision Memo** (strategy reviews, annual operating plans, architecture shifts, resource asks).
     - **PR/FAQ Working Backwards Doc** (new products, major feature launches, new business lines).
     - **Combined Executive Package** (1-page Press Release + 6-Pager Narrative + Hard Internal FAQs).
   - Extract the target customer, baseline metrics, deadline, constraints, and exact decision being requested ("The Ask"). If concrete numbers are missing from the prompt, state explicit modeling assumptions in a compact Assumptions note rather than inserting vague qualifiers or unfinished placeholders.

2. **Lock Visual Reference & Load Craft Guides**:
   - **MANDATORY VISUAL REFERENCE LOCK**: Open and visually inspect `assets/reference-sheet.png` before writing. Match its exact Page 1 Executive Reading Masthead (4-column hairline metadata grid, uniform 1px `#F8F8F7` Decision Ask frame with zero thick left bar, non-wrapping 4-column `Before -> Target` strip), `0%`-bullet `15px / 1.65` editorial prose density, Controllable Input vs. Output table, and 8-part PR/FAQ sequence.
   - Read `references/six-pager-and-prfaq-guide.md` for exact section-by-section anatomy, word budgets, tenet tests, and the Weasel-Word Replacement Table.
   - Read `references/annotated-examples.md` to calibrate narrative density, customer-first PR tone, and brutal Internal FAQ rigor before drafting.

3. **Draft Section by Section in Continuous Narrative Prose**:
   - For a **6-Pager Narrative Decision Memo**, write six tight sections plus an Appendix:
     1. **Introduction & Context**: State the decision requested on page 1, why it matters now, and the core tension.
     2. **Goals & Success Metrics**: Define quantitative input and output metrics with baselines, targets, dates, and owners.
     3. **Tenets**: List 3 to 5 ranked tie-breaking principles (whose opposites a smart person could still defend).
     4. **Current State & Lessons Learned**: Diagnose what happened since the last review, citing root causes and honest misses without spin.
     5. **Strategic Plan & Trade-Offs**: Explain the chosen mechanism in full prose, what alternatives were rejected, and what scope is explicitly cut.
     6. **Risks, Mitigations & The Ask**: Name the top 3 to 5 ways this plan fails, the concrete mitigation for each, and the exact approval or headcount needed.
     7. **Appendix**: Move dense financial tables, survey cuts, and system diagrams below the 6-page boundary.
   - For a **PR/FAQ Working Backwards Doc**, draft:
     1. **1-Page Press Release**: Heading, Subhead, Dateline, Summary Paragraph, Customer Problem, Solution, Executive Quote, How to Get Started, Customer Quote, and Call to Action.
     2. **External FAQs**: Practical questions a skeptical customer or journalist would ask (pricing, setup time, limitations, migration).
     3. **Internal FAQs**: Hard executive questions covering unit economics, dependencies, cannibalization, staffing, legal or security risk, and pre-mortem failure modes.

4. **Render Printable Monochrome Executive Monograph (When Requested)**:
   - When the user asks for an HTML, printable, or PDF-ready artifact, build a self-contained monochrome HTML document modeled directly on `assets/six-pager-template.html` with a crisp *Stripe Press / The Economist* executive monograph aesthetic.
   - **Executive Reading Masthead (Page 1 Above Section 1)**: Amazon bans bullet-point lists as a crutch for prose, not a clean executive reading anchor. Open every printable HTML 6-Pager with three restrained structural elements before Section 1 prose begins:
     - **Editorial Title & Hairline Metadata Grid**: Crisp sans-serif title paired with a 4-column hairline metadata row (`Author`, `Review Date`, `Decision Owners`, `Status`).
     - **Restrained Decision Ask Frame**: Subtle `#F8F8F7` tinted box with a uniform thin `1px solid #D4D4D8` border (never a thick `border-left` accent bar) containing **2 crisp complete sentences** stating the exact funding or decision requested, the deadline, and the single-threaded owner.
     - **4-Column Headline Metrics Strip**: Compact baseline-to-target summary row with thin 1px hairlines summarizing the four core shifts before Section 1 begins. Enforce `white-space: nowrap` and `font-variant-numeric: tabular-nums` on every metric value (such as `$420K -> $110K`, `6h 18m -> < 45m`, or `19.3% -> < 3.5%`) so numbers never wrap awkwardly across two lines on screen or print.
   - **Monograph Typography & Print Discipline**: Use dignified body typography (`14.5px` to `15px`, `line-height: 1.65`) pairing crisp sans headings with readable editorial serif (or refined humanist sans) body prose, generous margins, white sheet background (`#FFFFFF`), dark ink (`#111111`), neutral secondary gray (`#555555`), hairline 1px dividers (`#D4D4D8`), clean hairline tables with `tabular-nums`, `word-break: keep-all`, and `@page` A4 print styles. Never add thick `border-left` bars, rainbow badges, pills, or decorative gradients.
   - **Strict 0% Bullet Prose Discipline**: Keep **0% bullet-point prose** across all narrative sections below the masthead and **0 weasel words** anywhere in the document.

5. **Run Automated Narrative Audit**:
   - Save the drafted Markdown or HTML file and execute the bundled verifier:
     ```bash
     node scripts/check-narrative-density.mjs <path-to-draft.html-or-md>
     ```
   - Inspect the report for bullet-to-prose ratio failures, unquantified weasel words, and core word-budget overflows. Revise until the script exits with code `0`.

6. **Run the Section 4 Self-Scoring Rubric**:
   - Score the finished document strictly against all five criteria below before delivering it to the user.

## 3. Banned AI Slop Patterns

| Banned AI Slop Pattern | Why It Fails in a Reading Room | Master-Grade Replacement |
| :--- | :--- | :--- |
| **Bullet-point soup disguised as a memo** | Lets vague fragments masquerade as logic and hides missing causal links. | Write full narrative paragraphs connecting problem, mechanism, and metric; reserve tables for dense multi-column figures. |
| **Weasel words and corporate filler** ("significantly improved", "vast majority", "best-in-class", "leverage synergies", "soon") | Signals the author does not know the actual numbers or dates. | Replace every qualifier with exact quantities, denominators, baselines, and calendar dates (e.g., "reduced p95 latency from 840 ms to 210 ms across 1.4M daily requests by Q3 2026"). |
| **Solution-first engineering specs** | Describes APIs, models, or microservices without proving a customer suffers enough to switch. | Lead with the specific customer pain, quantified wasted time or money, and the exact before-and-after customer experience. |
| **Happy-path risk hiding** | Presents only upside projections and buries dependencies or cannibalization. | Dedicate a section or hard Internal FAQ to unit economics under downside volume, cannibalization, and concrete pre-mortem triggers. |
| **Jargon-heavy fake Press Releases** | Reads like an internal sprint review ("Our AI-powered orchestration engine leverages...") instead of news a customer cares about. | Write the PR in plain everyday speech focused on what the customer can finally do in minutes instead of days. |
| **Platitude tenets** ("We put customers first", "We value quality") | Nobody would argue the opposite, so the tenet cannot resolve a real roadmap conflict. | Write falsifiable tie-breakers ("We prefer a 24-hour accurate answer over an instant estimate that fails audit"). |
| **Unanchored wall-of-text first page or loud decorative callouts** | Jumping straight into cramped small-type paragraphs obscures the decision ask, while thick colored `border-left` bars and rainbow pills look like generic slide slop. | Open printable HTML memos with a monochrome Executive Reading Masthead: hairline metadata grid, 1px `#F8F8F7` Decision Ask frame (2 sentences), and `nowrap` 4-column Baseline -> Target strip above dignified `14.5px-15px` prose. |

## 4. Self-Scoring Rubric

Score the completed document out of 100 points before showing it to the user. **Pass threshold: 85/100**, with **no single criterion below 15/20**. If the draft falls short, rewrite the weak sections and re-run `scripts/check-narrative-density.mjs` before final delivery.

| Criterion | Weight | Full-Marks Standard (18-20 pts) |
| :--- | :---: | :--- |
| **1. Narrative Prose Discipline** | 20 | Continuous, logically connected prose throughout; bullets remain strictly below 25% of text blocks; passes `check-narrative-density.mjs` with zero bullet-ratio failures. |
| **2. Customer-Backwards Clarity** | 20 | Customer pain is concrete, quantified, and free of internal jargon; a reader outside the team understands what changes for the customer within 60 seconds. |
| **3. Quantitative Precision & Zero Weasel Words** | 20 | Every major claim carries a baseline, target, denominator, date, or explicit modeling assumption; zero unquantified weasel words detected. |
| **4. Trade-Off Honesty, Tenets & Hard FAQs** | 20 | Tenets genuinely resolve trade-offs; rejected alternatives, non-goals, unit economics, and real failure modes are confronted directly without spin. |
| **5. Structural Economy & Decision Readiness** | 20 | The Ask is crystal clear on page 1 (anchored by the Executive Reading Masthead, Decision Ask frame, and 4-column Headline Metrics Strip in HTML deliverables) and restated at the end; core narrative respects the 6-page ceiling (<= 3,600 words) with dense details cleanly parked in the Appendix. |

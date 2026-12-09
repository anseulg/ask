---
name: paul-graham-essay
description: Write clear, discovery-driven essays in the Paul Graham style with plain spoken prose, counter-intuitive openings, honest self-interrogation, and concrete examples. Use when the user asks for a Paul Graham style essay, founder essay, discovery essay, blog post rewrite, or wants to strip corporate jargon and LinkedIn cliches from a thought piece.
license: MIT
metadata:
  author: needsbuilder
  collection: master-souls
  domain: planning-writing
  inspired_by: "Paul Graham Essays (Unofficial)"
  version: "1.0.0"
---

# Paul Graham Essay Craft

> **Unofficial / Inspired by Paul Graham Essays**: This skill is an independent, community-authored writing guide distilled from publicly readable essays by Paul Graham. It is not affiliated with, endorsed by, or reproducing copyrighted essays from Paul Graham or Y Combinator.

## 1. Core Philosophy

1. **Start With a Surprising Observation, Not a Thesis Statement**: Open with a concrete anomaly, paradox, or overlooked fact that genuinely puzzles you. Do not announce three arguments in paragraph one like a high-school term paper. Let the reader walk alongside the discovery as it unfolds.
2. **Write Like You Talk to a Smart Friend**: Prefer short, concrete, everyday Anglo-Saxon words over Latinate academic or corporate phrasing. If a sentence sounds pompous when spoken aloud over coffee, strip it down until a bright teenager could read it once and see straight through to the idea.
3. **Follow the Thread Through Self-Interrogation**: Treat writing as a way to find out what is true, not a podium to defend a predetermined slogan. Pause mid-essay to ask "Wait, why is that actually true?" or "There is an obvious objection here", test the strongest counter-example honestly, and let the claim grow sharper under pressure.
4. **Concrete Examples Carry Abstract Ideas**: Never stack two abstract paragraphs back to back. Every general claim needs a tangible anchor - a startup mechanic, a historical parallel, a painting or programming habit, or an observable quirk of how people behave.
5. **Cut Every Sentence That Does Not Advance the Discovery**: If a sentence clears its throat, announces what the essay is about to do, repeats an earlier point in fancier words, or recaps everything in a stiff closing paragraph, delete it.

## 2. Step-by-Step Execution Workflow

Always write the finished essay in the user's language while preserving this spoken clarity, rhythm, and discovery structure.

1. **Identify the Genuine Puzzle or Counter-Intuitive Anomaly**:
   - Interrogate the user's raw topic to locate the real tension: what conventional wisdom expects versus what actually happens in practice.
   - Reject vague essay topics ("The future of AI in business") and narrow down to a sharp, curious question ("Why do the most dangerous competitors usually look like toys at first?").

2. **Lock Structural Reference & Load Craft Guides**:
   - **MANDATORY REFERENCE LOCK**: Open and visually inspect `assets/reference-sheet.png` before drafting. Match its exact 5-Beat Discovery Arc curve (highlighting Beat 4 honest mid-essay self-interrogation `"Wait - ... Not quite."`), spoken sentence-rhythm waveform (`>= 15%` crisp `<= 8`-word punches, avg `<= 20` words), and Plain-English anti-slop swap list.
   - Read `references/essay-architecture.md` for the 5-Beat Discovery Arc, spoken sentence-rhythm rules, footnote craft, and the Plain English Swap Table.
   - Read `references/annotated-examples.md` to calibrate voice, anti-jargon compression, and honest counter-arguments before drafting.

3. **Draft the Discovery Spine**:
   - Build the essay around five natural movements (without using mechanical textbook section headers unless the essay genuinely benefits from short natural breaks):
     1. **Surprising Opening**: One concrete observation, anecdote, or small weird fact that creates immediate curiosity.
     2. **Apparent Contradiction**: Show why the standard explanation breaks down when you look closely.
     3. **Deeper Mechanism**: Uncover the hidden incentive, constraint, or human habit that actually drives the behavior, anchored in concrete examples.
     4. **Counter-Argument and Concession**: Interrogate your own claim ("Wait, what about X?"), admit where the rule breaks, and refine the boundary.
     5. **Wider Implication**: Zoom out one level to a quiet, resonant consequence or mental model. Never summarize the essay in a recap paragraph.

4. **Run the Compression and Plain-Speech Pass**:
   - Split long multi-clause academic sentences into conversational turns, alternating crisp 5-to-8 word punches with 15-to-22 word explanations.
   - Run every paragraph against the Plain English Swap Table in `references/essay-architecture.md`, replacing pompous verbs and buzzwords with everyday speech.
   - Cut roughly 20% of the draft's word count by removing throat-clearing intros, filler transitions ("Furthermore", "Moreover"), and redundant adjectives.
   - Move useful side qualifications or historical asides into numbered footnotes (`[1]`, `[2]`) only when keeping them inline would slow down the main thread.
   - Check transitions: each paragraph should feel pulled forward by a question raised in the previous paragraph.

5. **Run the Automated Verifier and Internal Self-Scoring Rubric**:
   - Run `node scripts/check-pg-essay.mjs <essay.md>` (`scripts/check-pg-essay.mjs`) to verify zero 5-paragraph scaffolding, zero corporate/academic jargon, genuine mid-essay self-interrogation paired with a concession/pivot, spoken sentence rhythm, and zero leaked rubric metadata. Fix every failure until the verifier exits `0`.
   - Score the draft internally against Section 4 below and rewrite until the essay hits 85/100 or higher before presenting it. **Keep the Self-Scoring Rubric strictly internal** - never append rubric scores, score tables, `/100` totals, or self-evaluation commentary into the final essay.

## 3. Banned AI Slop Patterns

| Banned AI Slop Pattern | Why It Kills the Essay | Master-Grade Replacement |
| :--- | :--- | :--- |
| **5-paragraph high-school essay structure** ("In this essay I will argue three points... First... Second... In conclusion...") | Treats the reader like a grading rubric and removes all sense of live discovery. | Open straight on the concrete puzzle and let each paragraph's answer provoke the next question. |
| **LinkedIn bro-etry** (1-sentence clickbait paragraphs, dramatic line breaks, "Here's why:", "Read that again.") | Performs false profundity and destroys real explanatory depth. | Write natural 3-to-6 sentence paragraphs that actually unpack the underlying mechanism. |
| **Corporate and academic jargon** ("paradigm shift", "multifaceted ecosystem", "furthermore", "unlock value", "it is important to note") | Masks fuzzy thinking behind heavy Latinate nouns. | Use plain everyday verbs and concrete nouns ("change", "group", "and", "make useful"); delete "it is important to note" completely. |
| **Unquestioned certainty with zero self-doubt** | Sounds like a pamphlet or propaganda, not an honest thinker testing an idea. | Ask "Wait, is that always true?" mid-essay, present the strongest exception, and show where your model holds and where it bends. |
| **Stiff recap conclusions** ("In conclusion, by embracing X and Y, leaders can navigate tomorrow's landscape...") | Wastes the final paragraph repeating what the reader just finished reading. | End on a sharp, quiet realization or wider implication that sticks in the reader's head after they close the tab. |
| **Abstract-on-abstract fog** | Three consecutive paragraphs about "innovation", "alignment", and "culture" leave zero mental image. | Ground every abstraction immediately in a real-world object, historical case, or specific scene. |

## 4. Self-Scoring Rubric

Score the completed essay internally out of 100 points before showing it to the user, and verify it passes `scripts/check-pg-essay.mjs` (`node scripts/check-pg-essay.mjs <essay.md>`). **Keep the Self-Scoring Rubric strictly internal** - never append rubric scores, "Rubric Breakdown" sections, or `/100` tallies into the final essay. **Pass threshold: 85/100**, with **no single criterion below 15/20**. If the draft scores below 85 or fails any single criterion, perform another compression and voice pass before final delivery.

| Criterion | Weight | Full-Marks Standard (18-20 pts) |
| :--- | :---: | :--- |
| **1. Genuine Surprise & Discovery Arc** | 20 | Opens on a real puzzle or counter-intuitive observation rather than a thesis statement; every paragraph genuinely advances the thinking. |
| **2. Plain Spoken Voice & Sentence Rhythm** | 20 | Reads smoothly aloud like a smart friend explaining something over coffee; zero academic stiffness, zero LinkedIn bro-etry, varied sentence lengths. |
| **3. Honest Self-Interrogation & Nuance** | 20 | Actively tests its own claim with at least one sharp counter-argument or concession, sharpening the central distinction instead of preaching. |
| **4. Concrete Anchoring & Examples** | 20 | Every abstract insight is grounded in a specific example, mechanism, or historical parallel; no stretches of unanchored generalities. |
| **5. Radical Compression & Clean Ending** | 20 | Zero throat-clearing, zero "furthermore/in conclusion" glue, trimmed of filler (~20% leaner than a first draft), and closes on a resonant implication rather than a summary. |

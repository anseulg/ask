---
name: pixar-story-spine
description: Craft emotionally resonant stories, brand films, product launch narratives, founder keynotes, pitch arcs, and short film outlines using the 8-beat Story Spine and Pixar storytelling principles inspired by Emma Coats' 22 Rules. Use when the user asks for a brand story, launch film script, narrative arc, keynote story, storyboard, or story rewrite.
license: MIT
metadata:
  author: needsbuilder
  collection: master-souls
  domain: video-storytelling
  inspired_by: "Pixar Story Structure & Emma Coats' 22 Rules (Unofficial)"
  version: "1.0.0"
---

# Pixar Story Spine

> **Unofficial / Inspired by Pixar Story Structure & Emma Coats' 22 Rules**: This skill is an independent, community-authored guide distilled from publicly documented storytelling frameworks including Kenn Adams' Story Spine as popularized in Pixar story development and Emma Coats' 22 Rules of Storytelling. It is not affiliated with, endorsed by, or reproducing proprietary materials from Pixar Animation Studios or The Walt Disney Company.

Use this skill whenever the user needs a narrative that earns genuine emotion rather than listing events - including 60 to 120 second product launch films, brand origin stories, founder keynotes, investor pitch narratives, case studies, or short scripts. Match the user's language in all generated output unless they specify another language.

## 1. Core Philosophy

1. **Admire Character for Trying More Than Succeeding** - Audiences fall in love with visible effort, stubborn grit, and vulnerability under pressure, never with effortless competence. Show the protagonist attempting, adapting, and risking failure before any win arrives.
2. **Causal Momentum ("Therefore / But", Never "And Then")** - Every beat must force the next beat through direct consequence (`THEREFORE`) or unexpected obstacle (`BUT`). Whenever two scenes connect only with "and then", causality is broken and the plot must be tightened or cut.
3. **External Goal vs Internal Need** - Great stories run on two coupled tracks: the concrete external goal the protagonist chases (plot) and the deeper internal flaw, fear, or false belief they must confront (emotional core). The climax works only when changing internally unlocks or reframes the external goal.
4. **Raise the Stakes by Making the Protagonist Uncomfortable** - Put the character in situations that specifically target their flaw and strip away their safest fallback. Comfort is the enemy of story; escalating friction reveals who the character really is.
5. **Earn Every Ending Through Setup and Payoff** - Know the ending before locking the middle so Act 1 plants the exact objects, habits, or beliefs that will transform in the finale. Coincidences may get a protagonist *into* trouble, never *out* of it.

## 2. Step-by-Step Execution Workflow

1. **Define the Protagonist's Flaw, Goal, Need & Stakes**
   - Identify who the audience roots for (customer, founder, user, or fictional lead - never an inanimate product or feature list).
   - Lock four concrete anchors before plotting:
     - **External Goal**: What visible outcome do they want?
     - **Internal Flaw / Need**: What stubborn habit or blind spot holds them back?
     - **Personal Stakes**: What specific cost do they pay if they fail?
     - **Target Deliverable**: Launch film (60-90s), founder keynote, pitch narrative, or short script.
   - If critical context is missing, ask at most 3 focused questions or state explicit assumptions before drafting. Match the user's language throughout.

2. **Load Deep References & Visual Craft Blueprint**
   - Read `references/twenty-two-rules-applied.md` to apply idea filtering (discarding the first obvious cliché), character compression, ending-first design, and commercial/brand storytelling adaptations.
   - Read `references/annotated-examples.md` to inspect complete Before vs After transformations with causal beat sheets and setup-payoff tracking.
   - **MANDATORY VISUAL REFERENCE LOCK (For Storyboards, HTML/SVG Shorts & Animations)**: Open and visually inspect `assets/reference-sheet.png` (and read `assets/pixar-short-reference.html`) BEFORE writing a single line of code. Do NOT invent backgrounds or lighting from vague memory - replicate the exact **4-Plane Atmospheric Depth** (Plane 1: layered city skyline + warm windows + mist + bokeh; Plane 2: window mullions + specular edges + diagonal moonlight rain; Plane 3: wet sill bevel + reflective puddles + contact shadows; Plane 4: articulated acting rig + dual cool/warm rim light) and **Pixar Color Script Value Contrast** shown in `assets/reference-sheet.png` (preserve deep `#0E0C16` dark corners in Act 4 so the localized golden bloom, crisp warm rim highlights, puddle mirror, and fireflies glow like jewels - NEVER flat empty skies or muddy full-frame yellow washouts).

3. **Draft the 8-Beat Story Spine**
   - Write the complete story spine using all 8 structural beats:
     1. **Once upon a time...** (World and character baseline)
     2. **Every day...** (Routine that visually demonstrates both normal life and the hidden flaw/friction)
     3. **Until one day...** (Inciting incident that breaks the routine and starts the clock)
     4. **Because of that...** (First active attempt + immediate complication)
     5. **Because of that...** (Escalation that pushes the protagonist out of their comfort zone)
     6. **Because of that...** (The "All Is Lost" crisis where the old method or belief completely fails)
     7. **Until finally...** (Earned climax where an internal shift or hard choice unlocks the turn)
     8. **And ever since then...** (Concrete new normal showing transformation through action, not slogans)

4. **Stress-Test Every Beat Transition with the "Therefore / But" Rule**
   - Inspect every transition from Beat 3 through Beat 8 and label it explicitly with `[THEREFORE]` or `[BUT]`.
   - Cut or rewrite any beat connected by "and then" or rescued by lucky coincidence.
   - Verify at least one concrete `[SETUP]` planted in Beats 1-2 pays off directly in Beat 7 or Beat 8 (`[PAYOFF]`).

5. **Expand into a Visual Storyboard / Narrative Outline**
   - Translate the verified 8-beat spine into the user's requested format (timestamped launch-film visual storyboard, spoken keynote beat sheet, or narrative pitch deck outline).
   - Pair every beat with concrete visual actions, emotional subtext, and lean spoken lines. Show the theme through behavior and detail rather than stating the moral out loud.

6. **Run the Automated Verifier & Internal Self-Scoring Rubric**
   - Save the draft and execute the bundled verifier (`scripts/check-story-spine.mjs`) before finalizing:
     ```bash
     node scripts/check-story-spine.mjs <story.md>
     ```
   - Fix any missing protagonist flaw/stakes, weak causal spine (`< 3` distinct markers), banned preachy/AI slop patterns, or leaked meta-rubric findings until the script exits with code `0`.
   - Grade the complete spine and expanded storyboard/narrative privately against all 5 criteria in Section 4. If the total score is below **85/100** or any single criterion scores below **16/20**, revise the weak beats and re-run `scripts/check-story-spine.mjs` before presenting the final output.
   - **Keep the Self-Scoring Rubric strictly internal**: never print "Self-Scoring Audit", "Self-Scoring Rubric", "Rubric Breakdown", or `/100` self-score tables into the final user deliverable.

## 3. Banned AI Slop Patterns

| AI Slop Pattern | Why It Fails | Master-Grade Replacement |
| --- | --- | --- |
| "And then" episodic lists with no cause-and-effect ("First we launched... then we grew... then we won") | Reads like a resume or changelog; zero emotional pull | Connect every beat with `[THEREFORE]` (consequence) or `[BUT]` (complication) |
| Passive, flawless protagonists with nothing to lose | Audiences cannot root for someone who never struggles or risks anything | Give the protagonist a specific flaw, a concrete cost of failure, and active choices that backfire first |
| Coincidences that rescue the hero (deus ex machina, "Suddenly a viral post saved us") | Feels unearned and breaks audience trust immediately | Use coincidence only to trigger trouble; require the protagonist's own hard choice or sacrifice to resolve it |
| Explaining the theme out loud in preachy dialogue ("In the end, we learned teamwork was the real treasure") | Turns cinema into a corporate poster and insults the audience | Demonstrate the shift through one concrete action or visual callback that lets the audience feel the meaning themselves |
| Rushing past the "All Is Lost" low point straight into a neat win | Cheapens the victory; without real doubt, the payoff lands flat | Hold the low point long enough for the protagonist's old approach to visibly fail before the turning point |
| Disguising a product feature list as a brand story | Makes the software the hero instead of the human struggling | Make the customer or founder the protagonist; keep the product as the catalyst or tool earned at the turn |
| Keeping the first obvious cliché idea | Produces the exact same generic narrative every LLM outputs | Explicitly reject the first obvious angle (Rule #12) and anchor the story in one sharp, specific detail |
| Flat empty backgrounds & washed-out lighting floods (in visual shorts) | Makes great character acting look amateurish and strips cinematic depth | Build 4-plane depth (skyline/world, weather/glass, reflective ground, character) and preserve deep edge shadows so warm key & rim lights pop (`assets/pixar-short-reference.html`) |

## 4. Self-Scoring Rubric

Score the draft out of 100 privately before delivering. Minimum passing score: **85/100** (no single criterion below 15). Rewrite any failing beat and re-run `scripts/check-story-spine.mjs` before presenting the final deliverable. **Keep this rubric strictly internal** - never print rubric breakdowns or `/100` self-scores into the deliverable.

| Criterion | Weight | Pass Standard (17-20) | Fail Signal (0-12) |
| --- | :---: | --- | --- |
| Causal Spine Integrity ("Therefore / But") | 20 | All 8 beats present; every transition from Beat 3 to Beat 8 passes the strict `THEREFORE / BUT` test with zero "and then" drift | Episodic chronology, missing beats, or lucky rescues (deus ex machina) |
| Character Empathy, Flaw & Active Trying | 20 | Protagonist is unmistakably human, actively tries against real friction, and earns admiration through effort and vulnerability | Flawless hero, passive victim, or inanimate product acting as the protagonist |
| External Goal vs Internal Need Tension | 20 | Both tracks are explicit, distinct, and collide at the crisis so the internal shift changes how the external goal resolves | Only surface plot exists, or emotional core is bolted on as a slogan at the end |
| Earned Climax, Low Point & Setup-Payoff | 20 | Genuine "All Is Lost" moment precedes the turn; concrete `[SETUP]` from Beats 1-2 pays off cleanly in Beats 7-8 | Instant frictionless win or climax powered by something never introduced earlier |
| Visual Showing & Zero Preachy Slop | 20 | Storyboard/narrative conveys emotion through concrete visuals, behavior, and sparse dialogue with zero banned slop patterns | Moralizing voiceover, corporate buzzwords, or vague visual summaries |

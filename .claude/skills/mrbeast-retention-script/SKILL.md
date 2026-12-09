---
name: mrbeast-retention-script
description: Write high-retention YouTube video packaging, timestamped retention maps, and two-column spoken/visual scripts using principles inspired by MrBeast (Jimmy Donaldson). Use when the user asks for a YouTube script, retention rewrite, video hook, title and thumbnail packaging, pacing audit, or viral video structure.
license: MIT
metadata:
  author: needsbuilder
  collection: master-souls
  domain: video-storytelling
  inspired_by: "MrBeast / Jimmy Donaldson YouTube Craft (Unofficial)"
  version: "1.0.0"
---

# MrBeast Retention Script

> **Unofficial / Inspired by MrBeast / Jimmy Donaldson YouTube Craft**: This skill is an independent, community-authored guide distilled from publicly discussed YouTube packaging, pacing, and audience-retention principles. It is not affiliated with, endorsed by, or reproducing proprietary scripts or assets from MrBeast or Beast Industries.

Use this skill whenever the user wants to plan, write, or rewrite a YouTube video (challenge, build log, explainer, documentary, essay, or product demo) engineered for click-through rate (CTR) and average percentage viewed (AVP). Match the user's language in all generated output unless they specify another language.

## 1. Core Philosophy

1. **Packaging Comes First** - Lock the Idea, Title, and Thumbnail before writing a single word of script. If a viewer scrolling a mobile feed cannot grasp the concept and feel curiosity tension in under one second, no amount of clever scripting will save the video.
2. **The Click-to-Payoff Contract** - The first 5 seconds must visually and verbally confirm the exact promise of the title and thumbnail with zero friction. No channel greetings, no logos, and no backstory until the viewer knows they clicked the exact video they were promised.
3. **Escalating Stakes & Open Loops** - Every act must either raise the consequence of failure, tighten the constraint, or plant an unresolved question (an open loop) before closing the previous one. When viewers can predict what happens next, they leave.
4. **The 30-Second Pattern Reset** - Kill dead air before attention decays. Every 20 to 30 seconds, shift at least one dimension: camera angle, energy level, physical location, visual proof, or sub-goal. Never let a static talking head explain what a visual cut can prove in two seconds.
5. **Abrupt High-Energy Ending** - Deliver the climax payoff and cut immediately, or hand off directly into the next video via a binge bridge. Never signal that the video is ending ("so in conclusion", "thanks for watching") because telegraphed outros trigger instant drop-off and drag down retention.

## 2. Step-by-Step Execution Workflow

1. **Extract Premise, Proof & Constraints**
   - Identify the target audience, core topic or challenge, real-world proof or payoff available, target runtime, and tone (high-energy challenge vs retention-engineered explainer).
   - If the user has not provided the actual payoff, stakes, or runtime, ask at most 3 concrete questions or state explicit assumptions before proceeding.
   - Respond in the user's language across packaging, beat maps, scripts, and annotations.

2. **Lock Packaging First (3 Title + Thumbnail Pairs)**
   - Before scripting, produce 3 distinct Title/Thumbnail pairs.
   - For each pair, specify:
     - **Title** (target under 50 characters so mobile never truncates the punchline).
     - **Thumbnail Concept** (strictly 3 focal elements max, zero text repeated verbatim from the title).
     - **Click Gap & Curiosity Tension** (the exact unanswered question pulling the click).
   - Recommend the strongest pair and explain why it wins on clarity and stakes.

3. **Lock Visual Reference & Load Deep Playbooks**
   - **MANDATORY REFERENCE LOCK**: Open and visually inspect `assets/reference-sheet.png` before scripting. Match its exact 3-element thumbnail wireframe (`<= 2` micro-text words, zero title repetition, `<= 45` char mobile title), minute-by-minute retention curve (`0:00-0:05` lock, `<= 30s` pattern resets, `48%` mid-video twist, abrupt climax cut), and nested Macro/Meso/Micro open-loop pacing.
   - Read `references/pacing-and-hooks.md` for thumbnail composition rules, first-5-second hook templates, open-loop nesting, and the retention-drop diagnostic checklist.
   - Read `references/annotated-examples.md` to calibrate density, timestamp granularity, visual cues, and spoken-word compression before drafting.

4. **Script the First 5 to 15 Seconds (Click Validation + Payoff Stake)**
   - **0:00-0:05 (Immediate Match)**: Frame 1 visually mirrors the thumbnail. The opening sentence states the exact premise out loud in plain words.
   - **0:05-0:15 (Stakes + Macro Open Loop)**: Show the final target, countdown, or penalty so the viewer knows what they are waiting to see resolved at the end.

5. **Build the Beat-by-Beat Retention Map**
   - Lay out the full video structure with explicit timestamps:
     - `0:00-0:05`: Click-to-Payoff Validation
     - `0:05-0:30`: Premise Lock + First Escalation
     - `Every 20-30s`: Named Pattern Resets (new proof, angle, sub-challenge, or complication)
     - `45%-65% Mark`: Mid-Video Twist or Reversal (the original plan breaks or a deeper truth flips the premise)
     - `Final 10%-15%`: Climax Payoff (closes the macro open loop at peak tension)
     - `Last 3-8 Seconds`: Abrupt Cut or Binge Bridge (zero outro fluff)
   - Explicitly tag `[OPEN LOOP]` and `[PAYOFF]` markers to prove no gap stays empty.

6. **Write the Two-Column Script, Strip Fluff & Run the Automated Verifier**
   - Format the full script as a production-ready two-column table:
     - Column 1: **Timestamp + Visual / Edit / SFX Cue**
     - Column 2: **Spoken Script + Pacing / Energy Note**
   - Run a ruthless cut pass: delete every greeting, transition cliché, repeated explanation, and line that merely narrates what is already visible on screen.
   - Save the draft and execute the bundled verifier (`scripts/check-retention-script.mjs`) before finalizing:
     ```bash
     node scripts/check-retention-script.mjs <script.md>
     ```
   - Fix any title-length (`<= 50` chars), beat-pacing (`>= 10` timestamps, max gap `<= 45s`), intro/outro slop, AI buzzword, or leaked meta-rubric failures until the script exits with code `0`.

7. **Run the Section 4 Self-Scoring Rubric (Strictly Internal)**
   - Grade the completed packaging, beat map, and two-column script privately against all 5 criteria below.
   - If the total score is below **85/100** or any single criterion scores below **16/20**, rewrite the weak sections and re-run `scripts/check-retention-script.mjs` before presenting the final output.
   - **Keep the Self-Scoring Rubric strictly internal**: never append "Self-Scoring Audit", "Self-Scoring Rubric", "Rubric Breakdown", or `/100` score tables into the final user deliverable.

## 3. Banned AI Slop Patterns

| AI Slop Pattern | Why It Kills Retention | Master-Grade Replacement |
| --- | --- | --- |
| "Hey guys, welcome back to my channel!" | Burns the highest-drop 0:00-0:05 window on zero value | Open mid-action on frame 1 matching the thumbnail and premise |
| Slow throat-clearing backstories before the premise starts | Forces viewers to wait 45 seconds to confirm what the video is about | State the premise and stakes in 10 seconds; weave backstory only when tension demands it |
| Repeating what the viewer already saw on screen ("As you can see here, I am opening the laptop...") | Creates redundant drag and signals amateur pacing | Let the visual carry the literal action while the voice carries stakes, conflict, or consequence |
| Flat energy across acts with no escalation ("First... Second... Third...") | Turns the video into a predictable checklist with a downward retention slope | Escalate difficulty, cost, time pressure, or insight shock value in every act |
| Long "like, comment, subscribe, hit the bell" outro monologues | Signals "video is over" early, causing a cliff drop in the retention graph | Deliver the payoff at peak energy and cut cold, or bridge straight into a related next video |
| Clickbait titles that never pay off in the video | Destroys return viewers and trains the algorithm to suppress future uploads | Make the title bold and specific, then visibly deliver (or honestly invert) that exact promise on camera |
| Empty transition phrases ("Now let's move on to the next part") | Gives the brain an exit cue to click another video in the sidebar | Close a micro-loop only while opening the next complication ("That fixed speed, until the server bill hit $400") |

## 4. Self-Scoring Rubric

Score the draft out of 100 privately before delivering. Minimum passing score: **85/100** (no single criterion below 15). Rewrite any failing beat and re-run `scripts/check-retention-script.mjs` before showing the final script. **Keep this rubric strictly internal** - never append "Self-Scoring Audit", "Rubric Breakdown", or `/100` score tables into the final deliverable.

| Criterion | Weight | Pass Standard (17-20) | Fail Signal (0-12) |
| --- | :---: | --- | --- |
| Packaging & Click-to-Payoff Contract | 20 | 3 sharp Title/Thumbnail pairs (<50 chars, <=3 visual elements), and 0:00-0:05 visibly validates the chosen pair | Vague or truncated title, cluttered thumbnail, or opening fails to match the click promise |
| First-15-Second Hook Velocity | 20 | Zero greeting or throat-clearing; premise, visual proof, and final stake lock within 15 seconds | Spends 15+ seconds introducing the channel, topic history, or definitions |
| Escalation, Open Loops & 30-Second Resets | 20 | Distinct pattern reset every 20-30s, nested open loops, and a genuine mid-video twist or reversal | Flat energy, predictable linear list, or dead stretches longer than 30 seconds |
| Visual-Verbal Tightness & Zero Fluff | 20 | Two-column script pairs concrete visuals with compressed speech; voice never duplicates what eyes already see | Wall-of-text monologue, vague "[B-roll here]" placeholders, or redundant narration |
| Climax Delivery & Abrupt Ending | 20 | Macro loop pays off at peak energy and cuts cleanly (or binge-bridges) within 3-8 seconds of climax | Telegraphed wrap-up, rambling summary, or multi-sentence subscribe outro |

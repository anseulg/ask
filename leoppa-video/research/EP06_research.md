# EP06 Research Report: Pokémon Evolution Quiz (2026-12-13)

## Benchmark status: LIMITED
- youtube.com is not reachable from this production environment (network policy), and no transcript access exists.
- One web search for popular "guess the Pokémon evolution" quiz videos returned no video with a verifiable view count. Results included only the pokemon.com evolutions-quiz article, Snapchat topic pages, and vidIQ stat pages for two MandJTV videos whose contents could not be opened.
- **No reference URLs, view counts, upload dates or durations are recorded here, because none could be verified.** None were invented.
- To finish STEP 1: allow youtube.com (or paste each reference video's URL plus a screenshot of its title, views and date). The table below can then be filled in.

| Video URL | Channel | Upload date | Views (observed, date) | Duration | Title structure | Thumbnail | 5-s hook | 30-s narrative | Ending |
|---|---|---|---|---|---|---|---|---|---|
| PENDING | | | | | | | | | |

## Format decisions (general quiz-video craft, not copied from any channel)
- Hook inside 5 s: the cards cycle and then flip to a "?" mystery card, with a 20문제 counter shown on screen.
- Clear rules: 4 levels × 5 questions, a 5-second countdown ring, and a progress bar of 20 pips that is always accurate.
- Every question gets a new visual: a different type color and emblem, and a card flip on the reveal.
- Short educational facts only where the method is special (stone, trade, rain, friendship). Plain chains are shown on screen as chips.
- Payoff: a score-category board. The ending previews the next episode, "포켓몬 타입 상성 퀴즈".

## Fact base (standard evolution lines; regional forms noted)
Every answer chain is in `scripts/ep06_data.py`. Notes:
- Pikachu → Raichu uses a Thunder Stone. Pichu is the baby form. An Alolan Raichu also exists, but the standard Raichu is used.
- Sliggoo → Goodra requires leveling up in the rain. Hisuian Sliggoo and Goodra exist in Legends: Arceus, but the standard line is used.
- Haunter → Gengar and Machoke → Machamp evolve by trade.
- Riolu → Lucario evolves on level-up with high friendship during the day.
- Check against pokemon.com/us/pokedex before publishing. Korean names follow the official Korean localization.

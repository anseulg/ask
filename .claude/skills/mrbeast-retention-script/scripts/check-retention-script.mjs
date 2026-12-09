#!/usr/bin/env node
/**
 * MrBeast Retention Script Verifier (Zero-Dependency, Node.js >= 18)
 *
 * Checks a Markdown YouTube packaging & retention script for:
 *  1. Title Packaging: at least one title option <= 50 characters
 *  2. Zero banned YouTube intro slop and zero banned outro decay
 *  3. Timestamped beat pacing: >= 10 distinct M:SS timestamps and max consecutive gap <= 45s
 *  4. Zero banned AI buzzwords
 *  5. Zero leaked internal meta-rubric ("Rubric Breakdown", "Self-Scoring", "/100" score lines)
 *
 * Usage:
 *   node scripts/check-retention-script.mjs <path-to-md>
 */

import fs from 'node:fs';
import path from 'node:path';

const MAX_TITLE_CHARS = 50;
const MIN_DISTINCT_TIMESTAMPS = 10;
const MAX_BEAT_GAP_SECONDS = 45;

const INTRO_SLOP_PATTERNS = [
  { label: 'hey guys', regex: /\bhey\s+guys\b/gi },
  { label: 'welcome back to my channel', regex: /\bwelcome\s+back\s+to\s+(?:my|the)\s+channel\b/gi },
  {
    label: "in today's video we're going to",
    regex: /\bin\s+today's\s+video,?\s+we(?:'re|\s+are)\s+going\s+to\b/gi,
  },
  { label: 'smash that like button', regex: /\bsmash\s+that\s+like\s+button\b/gi },
];

const OUTRO_DECAY_PATTERNS = [
  { label: 'thanks for watching', regex: /\b(?:thanks|thank\s+you)(?:\s+so\s+much)?\s+for\s+watching\b/gi },
  { label: 'like, comment, and subscribe', regex: /\blike,?\s+comment,?\s+and\s+subscribe\b/gi },
  { label: 'see you in the next', regex: /\bsee\s+you\s+in\s+the\s+next\b/gi },
];

const BANNED_BUZZWORD_PATTERNS = [
  { label: 'unlock', regex: /\bunlock\b/gi },
  { label: 'elevate', regex: /\belevate\b/gi },
  { label: 'supercharge', regex: /\bsupercharge\b/gi },
  { label: 'game-changer', regex: /\bgame[- ]changer\b/gi },
  { label: 'seamless', regex: /\bseamless(?:ly)?\b/gi },
  { label: 'cutting-edge', regex: /\bcutting[- ]edge\b/gi },
  { label: 'synergy', regex: /\bsynerg(?:y|ies)\b/gi },
];

const LEAKED_RUBRIC_PATTERNS = [
  { label: 'Rubric Breakdown', regex: /\brubric\s+breakdown\b/gi },
  { label: 'Self-Scoring', regex: /\bself[- ]scoring\b/gi },
  { label: 'Rubric Evaluation', regex: /\brubric\s+evaluation\b/gi },
  { label: '/100 score line', regex: /\b\d{1,3}\s*\/\s*100\b/g },
];

function normalizeText(str) {
  return str.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
}

function stripFrontmatter(raw) {
  return raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
}

function cleanTitleText(raw) {
  let s = raw.trim();
  // Remove trailing character-count annotations like "*(44 chars)*" or "(44 characters - ...)"
  s = s.replace(/\s*\*?\(\s*\d+\s*char(?:acter)?s?(?:\s*[-:,\u2013\u2014][^)]*)?\)\*?\s*$/i, '');
  s = s.replace(/\s*\[\s*\d+\s*char(?:acter)?s?[^\]]*\]\s*$/i, '');
  s = s.replace(/\s*(?:-|\u2013|\u2014|\/)\s*\d+\s*char(?:acter)?s?\s*$/i, '');
  s = s.trim();

  // Iteratively strip balanced outer markdown/quote wrappers
  let prev = '';
  while (s !== prev) {
    prev = s;
    if ((s.startsWith('**') && s.endsWith('**')) || (s.startsWith('__') && s.endsWith('__'))) {
      s = s.slice(2, -2).trim();
    } else if (
      (s.startsWith('`') && s.endsWith('`')) ||
      (s.startsWith('"') && s.endsWith('"')) ||
      (s.startsWith("'") && s.endsWith("'")) ||
      (s.startsWith('*') && s.endsWith('*') && !s.startsWith('**'))
    ) {
      s = s.slice(1, -1).trim();
    }
  }

  // Run one more pass in case char count sat inside/outside quotes
  s = s.replace(/\s*\*?\(\s*\d+\s*char(?:acter)?s?(?:\s*[-:,\u2013\u2014][^)]*)?\)\*?\s*$/i, '').trim();
  return s;
}

function extractTitleOptions(lines) {
  const candidates = [];
  const seen = new Set();
  let inCodeBlock = false;
  let inTitleSection = false;

  const addCandidate = (rawVal, lineNumber) => {
    const cleaned = cleanTitleText(rawVal);
    if (cleaned.length < 4) return;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    candidates.push({ title: cleaned, length: cleaned.length, line: lineNumber });
  };

  for (let i = 0; i < lines.length; i += 1) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (/^```/.test(trimmed)) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock || !trimmed) continue;

    const headingMatch = trimmed.match(/^#{1,6}\s+(.+)$/);
    if (headingMatch) {
      const heading = headingMatch[1].trim();
      const mentionsTitle = /\btitle(?:s|\s+(?:ideas|options|candidates|variations|concepts|picks))?\b/i.test(
        heading
      );
      const mentionsThumbnail = /\bthumbnail\b/i.test(heading);
      inTitleSection = mentionsTitle && !mentionsThumbnail;
      continue;
    }

    // Pattern A: Explicit "Title:" label anywhere (e.g., "- **Title**: `...`", "**Title:** ...", "> **Title**: ...")
    const strippedPrefix = trimmed.replace(/^(?:>\s*)?(?:[-*+]|\d+[.)])\s+/, '').replace(/^>\s*/, '');
    const explicitLabelA = strippedPrefix.match(
      /^(?:\*\*|__)?(?:(?:Option\s+[A-Z0-9]+|Recommended|Winning|Final|Video|Primary)\s+)?Title(?:\s*(?:#?\d+|[A-Z]))?(?:\*\*|__)?\s*:\s*(.+)$/i
    );
    const explicitLabelB = strippedPrefix.match(
      /^(?:\*\*|__)(?:(?:Option\s+[A-Z0-9]+|Recommended|Winning|Final|Video|Primary)\s+)?Title(?:\s*(?:#?\d+|[A-Z]))?:\s*(?:\*\*|__)\s*(.+)$/i
    );
    const explicitMatch = explicitLabelA || explicitLabelB;
    if (explicitMatch) {
      addCandidate(explicitMatch[1], i + 1);
      continue;
    }

    // Pattern B: Top-level numbered or bulleted title lines inside a dedicated Title section
    if (inTitleSection) {
      const indent = rawLine.length - rawLine.trimStart().length;
      if (indent <= 1) {
        const listMatch = trimmed.match(/^(?:\d+[.)]|[-*+])\s+(.+)$/);
        if (listMatch) {
          const item = listMatch[1].trim();
          // Skip sub-metadata or italic-only rationale lines
          if (
            /^(?:\*\*|__)?(?:Recommended|Thumbnail|Click\s+Gap|Why\s+it\s+works|Note|Hook|Target|Format)\b/i.test(
              item
            )
          ) {
            continue;
          }
          if (/^\*[^*].*\*$/.test(item)) {
            continue;
          }
          addCandidate(item, i + 1);
        }
      }
    }
  }

  return candidates;
}

function toSeconds(minStr, secStr) {
  return Number.parseInt(minStr, 10) * 60 + Number.parseInt(secStr, 10);
}

function formatSeconds(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function extractBeatTimestamps(lines) {
  const beatSeconds = new Set();
  const fallbackSeconds = new Set();
  let inCodeBlock = false;

  // Match M:SS or MM:SS that is NOT part of HH:MM:SS and NOT followed by AM/PM
  const rangeRegex =
    /(?<![:\d$])(\d{1,2}):([0-5]\d)(?![:\d])(?!\s*(?:[ap]\.?m\.?)\b)\s*(?:-|\u2013|\u2014|to)\s*(\d{1,2}):([0-5]\d)(?![:\d])(?!\s*(?:[ap]\.?m\.?)\b)/gi;
  const bracketRegex =
    /[\[(]\s*(?<![:\d$])(\d{1,2}):([0-5]\d)(?![:\d])(?!\s*(?:[ap]\.?m\.?)\b)\s*[\])]/gi;
  const lineStartRegex =
    /^(?:[|>*+#\s-]|(?:\d+[.)]\s*))*(?:\*\*|__|`)?(?<![:\d$])(\d{1,2}):([0-5]\d)(?![:\d])(?!\s*(?:[ap]\.?m\.?)\b)/i;
  const standaloneRegex =
    /(?<![:\d$])(\d{1,2}):([0-5]\d)(?![:\d])(?!\s*(?:[ap]\.?m\.?)\b)/gi;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (/^```/.test(trimmed)) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock || !trimmed) continue;

    let m;
    rangeRegex.lastIndex = 0;
    while ((m = rangeRegex.exec(trimmed)) !== null) {
      const s1 = toSeconds(m[1], m[2]);
      const s2 = toSeconds(m[3], m[4]);
      if (s1 <= 3599) beatSeconds.add(s1);
      if (s2 <= 3599) beatSeconds.add(s2);
    }

    bracketRegex.lastIndex = 0;
    while ((m = bracketRegex.exec(trimmed)) !== null) {
      const s = toSeconds(m[1], m[2]);
      if (s <= 3599) beatSeconds.add(s);
    }

    const startMatch = trimmed.match(lineStartRegex);
    if (startMatch) {
      const s = toSeconds(startMatch[1], startMatch[2]);
      if (s <= 3599) beatSeconds.add(s);
    }

    standaloneRegex.lastIndex = 0;
    while ((m = standaloneRegex.exec(trimmed)) !== null) {
      const s = toSeconds(m[1], m[2]);
      if (s <= 3599) fallbackSeconds.add(s);
    }
  }

  const chosen = beatSeconds.size >= 2 ? beatSeconds : fallbackSeconds;
  const sorted = [...chosen].sort((a, b) => a - b);

  let maxGap = 0;
  let maxGapPair = null;
  for (let i = 1; i < sorted.length; i += 1) {
    const gap = sorted[i] - sorted[i - 1];
    if (gap > maxGap) {
      maxGap = gap;
      maxGapPair = [sorted[i - 1], sorted[i]];
    }
  }

  return {
    timestamps: sorted,
    count: sorted.length,
    maxGap,
    maxGapPair,
    usedFallback: beatSeconds.size < 2,
  };
}

function scanPatternsByLine(lines, patterns) {
  const hits = [];
  for (let i = 0; i < lines.length; i += 1) {
    const line = normalizeText(lines[i]);
    for (const { label, regex } of patterns) {
      regex.lastIndex = 0;
      let m;
      while ((m = regex.exec(line)) !== null) {
        const start = Math.max(0, m.index - 45);
        const end = Math.min(line.length, m.index + m[0].length + 45);
        const snippet = line.slice(start, end).replace(/\s+/g, ' ').trim();
        hits.push({
          label,
          matched: m[0],
          line: i + 1,
          snippet,
        });
      }
    }
  }
  return hits;
}

function main() {
  const targetArg = process.argv[2];
  if (!targetArg) {
    console.error('Usage: node scripts/check-retention-script.mjs <path-to-md>');
    process.exit(1);
  }

  const targetPath = path.resolve(process.cwd(), targetArg);
  if (!fs.existsSync(targetPath)) {
    console.error(`ERROR: File not found: ${targetPath}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(targetPath, 'utf8');
  const content = stripFrontmatter(raw);
  const lines = content.split(/\r?\n/);

  const failures = [];

  // 1. Title Packaging check
  const titles = extractTitleOptions(lines);
  const passingTitles = titles.filter((t) => t.length <= MAX_TITLE_CHARS);
  const shortestTitle = titles.reduce(
    (best, curr) => (!best || curr.length < best.length ? curr : best),
    null
  );

  if (titles.length === 0) {
    failures.push(
      `Title packaging: No title options detected. Include at least one title option <= ${MAX_TITLE_CHARS} characters.`
    );
  } else if (passingTitles.length === 0) {
    failures.push(
      `Title packaging: 0 of ${titles.length} title option(s) are <= ${MAX_TITLE_CHARS} chars (shortest is ${shortestTitle.length} chars: "${shortestTitle.title}").`
    );
  }

  // 2. Banned YouTube intro slop & outro decay
  const introHits = scanPatternsByLine(lines, INTRO_SLOP_PATTERNS);
  if (introHits.length > 0) {
    failures.push(`YouTube intro slop: ${introHits.length} banned intro phrase(s) detected.`);
  }

  const outroHits = scanPatternsByLine(lines, OUTRO_DECAY_PATTERNS);
  if (outroHits.length > 0) {
    failures.push(`YouTube outro decay: ${outroHits.length} banned outro phrase(s) detected.`);
  }

  // 3. Timestamped beat pacing
  const pacing = extractBeatTimestamps(lines);
  if (pacing.count < MIN_DISTINCT_TIMESTAMPS) {
    failures.push(
      `Beat pacing: Only ${pacing.count} distinct M:SS timestamp(s) found (minimum ${MIN_DISTINCT_TIMESTAMPS} required for a full video script).`
    );
  }
  if (pacing.count >= 2 && pacing.maxGap > MAX_BEAT_GAP_SECONDS) {
    const [a, b] = pacing.maxGapPair;
    failures.push(
      `Beat pacing: Max consecutive timestamp gap is ${pacing.maxGap}s (${formatSeconds(a)} -> ${formatSeconds(b)}; limit <= ${MAX_BEAT_GAP_SECONDS}s).`
    );
  }

  // 4. Banned AI buzzwords
  const buzzwordHits = scanPatternsByLine(lines, BANNED_BUZZWORD_PATTERNS);
  if (buzzwordHits.length > 0) {
    failures.push(`Banned AI buzzwords: ${buzzwordHits.length} buzzword hit(s) detected.`);
  }

  // 5. Leaked internal meta-rubric
  const rubricHits = scanPatternsByLine(lines, LEAKED_RUBRIC_PATTERNS);
  if (rubricHits.length > 0) {
    failures.push(
      `Leaked internal meta-rubric: ${rubricHits.length} self-scoring/rubric leak(s) detected in final deliverable.`
    );
  }

  // Print structured report
  console.log('=== MrBeast Retention Script Audit ===');
  console.log(`File:                  ${targetPath}`);
  console.log(
    `Title options:         ${titles.length} found (${passingTitles.length} <= ${MAX_TITLE_CHARS} chars${
      shortestTitle ? `, shortest: ${shortestTitle.length} chars` : ''
    })`
  );
  if (titles.length > 0) {
    for (const t of titles) {
      const status = t.length <= MAX_TITLE_CHARS ? 'OK' : 'OVER';
      console.log(`  - [${status}] (${t.length} chars, L${t.line}) "${t.title}"`);
    }
  }

  const spanStr =
    pacing.count >= 2
      ? `${formatSeconds(pacing.timestamps[0])} -> ${formatSeconds(
          pacing.timestamps[pacing.timestamps.length - 1]
        )}`
      : 'n/a';
  const gapStr =
    pacing.maxGapPair !== null
      ? `${pacing.maxGap}s (${formatSeconds(pacing.maxGapPair[0])} -> ${formatSeconds(
          pacing.maxGapPair[1]
        )}; limit <= ${MAX_BEAT_GAP_SECONDS}s)`
      : 'n/a';
  console.log(
    `Beat timestamps:       ${pacing.count} distinct (min ${MIN_DISTINCT_TIMESTAMPS}), span ${spanStr}, max gap ${gapStr}`
  );
  console.log(`Intro slop hits:       ${introHits.length}`);
  console.log(`Outro decay hits:      ${outroHits.length}`);
  console.log(`AI buzzword hits:      ${buzzwordHits.length}`);
  console.log(`Meta-rubric leaks:     ${rubricHits.length}`);

  const printFindings = (heading, hits) => {
    if (hits.length === 0) return;
    console.log(`\n${heading}:`);
    for (const h of hits) {
      console.log(`  - [L${h.line}] (${h.label}) "${h.matched}" -> "...${h.snippet}..."`);
    }
  };

  printFindings('Intro Slop Findings', introHits);
  printFindings('Outro Decay Findings', outroHits);
  printFindings('Banned AI Buzzword Findings', buzzwordHits);
  printFindings('Leaked Meta-Rubric Findings', rubricHits);

  if (failures.length > 0) {
    console.log('\nFailures:');
    for (const f of failures) {
      console.log(`  [FAIL] ${f}`);
    }
    console.log('\nResult: FAIL');
    process.exit(1);
  }

  console.log('\nResult: PASS');
  process.exit(0);
}

main();

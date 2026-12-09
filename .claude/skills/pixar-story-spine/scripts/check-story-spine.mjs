#!/usr/bin/env node
/**
 * Pixar Story Spine Verifier (Zero-Dependency, Node.js >= 18)
 *
 * Checks a Markdown story outline, brand film script, or keynote narrative for:
 *  1. Protagonist internal flaw / false belief / internal need / fear / stakes explicitly defined
 *  2. Causal spine structure (>= 3 distinct causal markers from:
 *     therefore, but, because of that, until one day, until finally, ever since)
 *  3. Zero banned preachy / AI slop patterns
 *  4. Zero leaked internal meta-rubric ("Rubric Breakdown", "Self-Scoring", "/100" score lines)
 *
 * Usage:
 *   node scripts/check-story-spine.mjs <path-to-md>
 */

import fs from 'node:fs';
import path from 'node:path';

const MIN_CAUSAL_MARKERS = 3;

const TENSION_ANCHOR_PATTERNS = [
  { label: 'flaw', regex: /\b(?:internal\s+|character\s+|fatal\s+|hidden\s+)?flaw(?:s)?\b/gi },
  { label: 'false belief', regex: /\bfalse\s+belief(?:s)?\b/gi },
  { label: 'internal need', regex: /\binternal\s+need\b/gi },
  { label: 'fear', regex: /\bfear(?:s|ed|ing)?\b/gi },
  { label: 'stakes', regex: /\b(?:personal\s+|emotional\s+)?stakes\b/gi },
  { label: 'blind spot', regex: /\bblind\s+spot(?:s)?\b/gi },
  { label: 'emotional tension', regex: /\bemotional\s+(?:tension|core)\b/gi },
];

const CAUSAL_MARKER_PATTERNS = [
  { label: 'therefore', regex: /\btherefore\b/gi },
  { label: 'but', regex: /\bbut\b/gi },
  { label: 'because of that', regex: /\bbecause\s+of\s+that\b/gi },
  { label: 'until one day', regex: /\buntil\s+one\s+day\b/gi },
  { label: 'until finally', regex: /\buntil\s+finally\b/gi },
  { label: 'ever since', regex: /\bever\s+since\b/gi },
];

const BANNED_SLOP_PATTERNS = [
  { label: 'in the end,', regex: /\bin\s+the\s+end,/gi },
  { label: 'was the real treasure', regex: /\bwas\s+the\s+real\s+treasure\b/gi },
  { label: 'the lesson here is', regex: /\bthe\s+lesson\s+here\s+is\b/gi },
  { label: 'seamlessly empowers', regex: /\bseamlessly\s+empowers?\b/gi },
  { label: 'unlock', regex: /\bunlock\b/gi },
  { label: 'supercharge', regex: /\bsupercharge\b/gi },
  { label: 'game-changer', regex: /\bgame[- ]changer\b/gi },
  { label: 'seamless', regex: /\bseamless(?:ly)?\b(?!\s+empowers?\b)/gi },
  { label: 'elevate', regex: /\belevate\b/gi },
  { label: 'revolutionize', regex: /\brevolutionize\b/gi },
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

function countMarkerOccurrences(text, patterns) {
  const results = [];
  for (const { label, regex } of patterns) {
    regex.lastIndex = 0;
    const matches = text.match(regex);
    results.push({
      label,
      count: matches ? matches.length : 0,
    });
  }
  return results;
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
    console.error('Usage: node scripts/check-story-spine.mjs <path-to-md>');
    process.exit(1);
  }

  const targetPath = path.resolve(process.cwd(), targetArg);
  if (!fs.existsSync(targetPath)) {
    console.error(`ERROR: File not found: ${targetPath}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(targetPath, 'utf8');
  const content = stripFrontmatter(raw);
  const normalized = normalizeText(content);
  const lines = content.split(/\r?\n/);

  const failures = [];

  // 1. Protagonist flaw / false belief / internal need / fear / stakes check
  const tensionCounts = countMarkerOccurrences(normalized, TENSION_ANCHOR_PATTERNS);
  const foundTensionAnchors = tensionCounts.filter((item) => item.count > 0);
  if (foundTensionAnchors.length === 0) {
    failures.push(
      'Protagonist tension: No explicit flaw, false belief, internal need, fear, or stakes defined.'
    );
  }

  // 2. Causal spine structure (>= 3 distinct causal markers)
  const causalCounts = countMarkerOccurrences(normalized, CAUSAL_MARKER_PATTERNS);
  const foundCausalMarkers = causalCounts.filter((item) => item.count > 0);
  if (foundCausalMarkers.length < MIN_CAUSAL_MARKERS) {
    failures.push(
      `Causal spine: Only ${foundCausalMarkers.length} of ${CAUSAL_MARKER_PATTERNS.length} distinct causal markers found (minimum ${MIN_CAUSAL_MARKERS} required).`
    );
  }

  // 3. Banned preachy / AI slop patterns
  const slopHits = scanPatternsByLine(lines, BANNED_SLOP_PATTERNS);
  if (slopHits.length > 0) {
    failures.push(`Banned preachy/AI slop: ${slopHits.length} banned pattern(s) detected.`);
  }

  // 4. Zero leaked internal meta-rubric
  const rubricHits = scanPatternsByLine(lines, LEAKED_RUBRIC_PATTERNS);
  if (rubricHits.length > 0) {
    failures.push(
      `Leaked internal meta-rubric: ${rubricHits.length} self-scoring/rubric leak(s) detected in final deliverable.`
    );
  }

  // Print structured report
  console.log('=== Pixar Story Spine Audit ===');
  console.log(`File:                  ${targetPath}`);
  console.log(
    `Protagonist tension:   ${foundTensionAnchors.length} anchor(s) found (${
      foundTensionAnchors.length > 0
        ? foundTensionAnchors.map((a) => `${a.label}:${a.count}`).join(', ')
        : 'none'
    })`
  );
  console.log(
    `Causal spine markers:  ${foundCausalMarkers.length} / ${CAUSAL_MARKER_PATTERNS.length} distinct (min ${MIN_CAUSAL_MARKERS})`
  );
  for (const c of causalCounts) {
    const tag = c.count > 0 ? 'OK' : 'MISSING';
    console.log(`  - [${tag}] ${c.label}: ${c.count}`);
  }
  console.log(`Preachy/AI slop hits:  ${slopHits.length}`);
  console.log(`Meta-rubric leaks:     ${rubricHits.length}`);

  const printFindings = (heading, hits) => {
    if (hits.length === 0) return;
    console.log(`\n${heading}:`);
    for (const h of hits) {
      console.log(`  - [L${h.line}] (${h.label}) "${h.matched}" -> "...${h.snippet}..."`);
    }
  };

  printFindings('Preachy / AI Slop Findings', slopHits);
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

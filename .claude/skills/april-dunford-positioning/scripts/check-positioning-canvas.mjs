#!/usr/bin/env node
/**
 * April Dunford 5-Component Positioning Canvas Verifier (Zero-Dependency, Node.js >= 18)
 *
 * Audits a Markdown positioning deliverable for:
 *  1. Zero 1990s Mad-Libs positioning template ("For <target> who <need>, <product> is a <category> that ... Unlike").
 *  2. All 5 April Dunford components in strict dependency order:
 *     Competitive Alternatives -> Differentiated Capabilities / Unique Attributes
 *     -> Differentiated Value -> Target Customer / Best-Fit -> Market Category.
 *  3. Status-quo alternative awareness (manual, spreadsheet, ad-hoc, status quo, do nothing, hoping).
 *  4. Zero banned SaaS buzzwords (seamless, cutting-edge, synergy, revolutionize,
 *     game-changer, world-class, best-in-class).
 *  5. Zero leaked internal meta-rubric (Rubric Breakdown, Self-Scoring, /100 score lines).
 *
 * Usage:
 *   node scripts/check-positioning-canvas.mjs <path-to-md>
 */

import fs from 'node:fs';
import path from 'node:path';

const ANCHOR_PREFIX = '(?:(?:component|step|part|section)\\s*\\d+\\s*[:.\\-]?\\s*|\\d+[.):\\-]?\\s*)*';

const COMPONENTS = [
  {
    step: 1,
    name: 'Competitive Alternatives',
    regex: new RegExp(`^${ANCHOR_PREFIX}competitive\\s+alternatives?\\b`, 'i'),
  },
  {
    step: 2,
    name: 'Differentiated Capabilities / Unique Attributes',
    regex: new RegExp(
      `^${ANCHOR_PREFIX}(?:differentiated\\s+(?:capabilities|features)|unique\\s+(?:attributes|capabilities|features))\\b`,
      'i'
    ),
  },
  {
    step: 3,
    name: 'Differentiated Value',
    regex: new RegExp(
      `^${ANCHOR_PREFIX}(?:differentiated\\s+value|value\\s+themes?|unique\\s+value)\\b`,
      'i'
    ),
  },
  {
    step: 4,
    name: 'Target Customer / Best-Fit',
    regex: new RegExp(
      `^${ANCHOR_PREFIX}(?:target\\s+customers?(?:\\s+characteristics)?|best[- ]fit\\s+(?:customers?|buyers?|segments?))\\b`,
      'i'
    ),
  },
  {
    step: 5,
    name: 'Market Category',
    regex: new RegExp(`^${ANCHOR_PREFIX}market\\s+category\\b`, 'i'),
  },
];

const STATUS_QUO_PATTERNS = [
  { label: 'manual', regex: /\bmanual(?:ly)?\b/i },
  { label: 'spreadsheet', regex: /\b(?:spreadsheets?|excel)\b/i },
  { label: 'ad-hoc', regex: /\bad[- ]hoc\b/i },
  { label: 'status quo', regex: /\bstatus[- ]quo\b/i },
  { label: 'do nothing', regex: /\bdo(?:ing)?\s+nothing\b/i },
  { label: 'hoping', regex: /\bhoping\b/i },
];

const BANNED_BUZZWORD_PATTERNS = [
  { label: 'seamless', regex: /\bseamless(?:ly)?\b/gi },
  { label: 'cutting-edge', regex: /\bcutting[- ]edge\b/gi },
  { label: 'synergy', regex: /\bsynerg(?:y|ies)\b/gi },
  { label: 'revolutionize', regex: /\brevolutioniz(?:e|es|ed|ing)\b/gi },
  { label: 'game-changer', regex: /\bgame[- ]chang(?:er|ers|ing)\b/gi },
  { label: 'world-class', regex: /\bworld[- ]class\b/gi },
  { label: 'best-in-class', regex: /\bbest[- ]in[- ]class\b/gi },
];

const META_RUBRIC_PATTERNS = [
  { label: 'Rubric Breakdown', regex: /\brubric\s+breakdown\b/gi },
  { label: 'Self-Scoring', regex: /\bself[- ]scor(?:ing|e|ecard)\b/gi },
  { label: 'Slop Purge', regex: /\bslop\s+purge\b/gi },
  { label: 'Banned AI Slop Audit', regex: /\bbanned\s+ai\s+slop\s+(?:check|audit)\b/gi },
  { label: '/100 score line', regex: /\b\d{1,3}\s*\/\s*100\b/g },
];

function stripFrontmatter(raw) {
  return raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
}

function stripInlineMarkdown(str) {
  return str
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function makeSnippet(text, start, end) {
  const s = Math.max(0, start - 45);
  const e = Math.min(text.length, end + 45);
  return text.slice(s, e).replace(/\s+/g, ' ').trim();
}

/**
 * Detects the banned 1990s Mad-Libs positioning statement template:
 * - "**For** ... **who** ... **Unlike**"
 * - "For <target> who <need>, <product> is a <category> that ... Unlike ..."
 */
function detectMadLibsTemplate(text) {
  const hits = [];

  // 1. Bold-formatted multi-line or inline Mad-Libs ("**For** ... **who** ... **Unlike**")
  const boldMadLibsRe = /\*\*For\*\*[\s\S]{5,500}?\*\*who\*\*[\s\S]{5,700}?\*\*Unlike\*\*/gi;
  let m;
  while ((m = boldMadLibsRe.exec(text)) !== null) {
    hits.push({
      variant: 'bold-mad-libs',
      snippet: m[0].replace(/\s+/g, ' ').trim().slice(0, 160),
    });
  }

  // 2. Classic prose Mad-Libs ("For <target> who <need>, <product> is a/an/the <category> that ... Unlike")
  const plainText = text.replace(/\*\*/g, '').replace(/__/g, '');
  const proseMadLibsRe =
    /(?:^|[\n">])\s*For\s+[^.!?\n]{8,260}?\bwho\s+[^.!?\n]{8,300}?[,\n]\s*[^.!?\n]{2,160}?\bis\s+(?:a|an|the)\s+[^.!?\n]{4,220}?\bthat\b[\s\S]{8,400}?\bUnlike\b/gi;
  while ((m = proseMadLibsRe.exec(plainText)) !== null) {
    const snippet = m[0].replace(/\s+/g, ' ').trim().slice(0, 160);
    // Avoid duplicate reporting when already caught by bold variant
    const alreadyCaught = hits.some(
      (h) => h.snippet.slice(0, 40).toLowerCase() === snippet.slice(0, 40).toLowerCase()
    );
    if (!alreadyCaught) {
      hits.push({
        variant: 'prose-mad-libs',
        snippet,
      });
    }
  }

  return hits;
}

/**
 * Extracts structural anchors (headings, table first-column cells, and numbered bold headers)
 * and locates the first structural occurrence of each of the 5 Dunford components.
 */
function locateComponents(lines) {
  const anchors = [];

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i].trim();
    if (!raw) continue;

    // 1. Markdown headings (# .. ######)
    const headingMatch = raw.match(/^#{1,6}\s+(.+)$/);
    if (headingMatch) {
      anchors.push({
        line: i + 1,
        kind: 'heading',
        text: stripInlineMarkdown(headingMatch[1]),
      });
      continue;
    }

    // 2. Markdown table first-column cell (skip separator rows like | :--- |)
    if (raw.startsWith('|') && raw.includes('|', 1)) {
      const firstCell = raw.split('|')[1]?.trim() || '';
      if (firstCell && !/^:?-+:?$/.test(firstCell)) {
        anchors.push({
          line: i + 1,
          kind: 'table-row',
          text: stripInlineMarkdown(firstCell),
        });
      }
      continue;
    }

    // 3. Top-level numbered bold section header (e.g., "1. **Competitive Alternatives**")
    const numberedBold = raw.match(/^\d+\.\s+\*\*([^*\n]+)\*\*/);
    if (numberedBold) {
      anchors.push({
        line: i + 1,
        kind: 'numbered-header',
        text: stripInlineMarkdown(numberedBold[1]),
      });
      continue;
    }

    // 4. Standalone bold section line (e.g., "**1. Competitive Alternatives**")
    const standaloneBold = raw.match(/^\*\*([^*\n]+)\*\*:?\s*$/);
    if (standaloneBold) {
      anchors.push({
        line: i + 1,
        kind: 'bold-header',
        text: stripInlineMarkdown(standaloneBold[1]),
      });
    }
  }

  const found = COMPONENTS.map((comp) => {
    const match = anchors.find((a) => comp.regex.test(a.text));
    return {
      step: comp.step,
      name: comp.name,
      anchor: match || null,
    };
  });

  return found;
}

function findStatusQuoSignals(text) {
  const matched = [];
  for (const { label, regex } of STATUS_QUO_PATTERNS) {
    if (regex.test(text)) {
      matched.push(label);
    }
  }
  return matched;
}

function findPatternHits(text, patterns) {
  const hits = [];
  for (const { label, regex } of patterns) {
    const re = new RegExp(regex.source, regex.flags);
    let m;
    while ((m = re.exec(text)) !== null) {
      hits.push({
        label,
        match: m[0],
        snippet: makeSnippet(text, m.index, m.index + m[0].length),
      });
    }
  }
  return hits;
}

function main() {
  const targetArg = process.argv[2];
  if (!targetArg) {
    console.error('Usage: node scripts/check-positioning-canvas.mjs <path-to-md>');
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

  // 1. Banned 1990s Mad-Libs positioning template check
  const madLibsHits = detectMadLibsTemplate(content);
  if (madLibsHits.length > 0) {
    failures.push(
      `Banned 1990s Mad-Libs positioning template detected (${madLibsHits.length} occurrence(s)). Replace with April Dunford's 5-component canvas.`
    );
  }

  // 2. Strict 5-component presence and dependency order check
  const componentResults = locateComponents(lines);
  const missingComponents = componentResults.filter((c) => !c.anchor);
  if (missingComponents.length > 0) {
    failures.push(
      `Missing Dunford component(s): ${missingComponents.map((c) => `${c.step}. ${c.name}`).join(', ')}.`
    );
  } else {
    for (let i = 1; i < componentResults.length; i++) {
      const prev = componentResults[i - 1];
      const curr = componentResults[i];
      if (curr.anchor.line <= prev.anchor.line) {
        failures.push(
          `Component dependency order violated: "${curr.step}. ${curr.name}" (line ${curr.anchor.line}) must appear strictly after "${prev.step}. ${prev.name}" (line ${prev.anchor.line}).`
        );
      }
    }
  }

  // 3. Status-quo alternative awareness check
  const statusQuoSignals = findStatusQuoSignals(content);
  if (statusQuoSignals.length === 0) {
    failures.push(
      'Status-quo alternative awareness missing: no mention of manual workflows, spreadsheets, ad-hoc workarounds, status quo, doing nothing, or hoping.'
    );
  }

  // 4. Banned SaaS buzzwords check
  const buzzwordHits = findPatternHits(content, BANNED_BUZZWORD_PATTERNS);
  if (buzzwordHits.length > 0) {
    failures.push(
      `Banned SaaS buzzwords: Found ${buzzwordHits.length} banned buzzword occurrence(s).`
    );
  }

  // 5. Leaked internal meta-rubric check
  const metaRubricHits = findPatternHits(content, META_RUBRIC_PATTERNS);
  if (metaRubricHits.length > 0) {
    failures.push(
      `Leaked internal meta-rubric: Found ${metaRubricHits.length} internal audit/score artifact(s) that must stay strictly internal.`
    );
  }

  // Structured Report
  console.log('=== April Dunford Positioning Canvas Audit ===');
  console.log(`File:                  ${targetPath}`);
  console.log(`Mad-Libs template:     ${madLibsHits.length === 0 ? 'CLEAN (0)' : `DETECTED (${madLibsHits.length})`}`);
  console.log(
    `5-Component sequence:  ${componentResults.filter((c) => c.anchor).length}/5 present`
  );
  for (const c of componentResults) {
    if (c.anchor) {
      console.log(`  ${c.step}. ${c.name}: line ${c.anchor.line} (${c.anchor.kind}: "${c.anchor.text}")`);
    } else {
      console.log(`  ${c.step}. ${c.name}: MISSING`);
    }
  }
  console.log(
    `Status-quo awareness:  ${statusQuoSignals.length > 0 ? `FOUND (${statusQuoSignals.join(', ')})` : 'MISSING'}`
  );
  console.log(`Banned buzzwords:      ${buzzwordHits.length}`);
  console.log(`Leaked meta-rubric:    ${metaRubricHits.length}`);

  if (madLibsHits.length > 0) {
    console.log('\nMad-Libs Template Findings:');
    for (const hit of madLibsHits) {
      console.log(`  - [${hit.variant}] "${hit.snippet}..."`);
    }
  }

  if (buzzwordHits.length > 0) {
    console.log('\nBanned Buzzword Findings:');
    for (const hit of buzzwordHits) {
      console.log(`  - [${hit.label}] "${hit.match}" -> "...${hit.snippet}..."`);
    }
  }

  if (metaRubricHits.length > 0) {
    console.log('\nLeaked Meta-Rubric Findings:');
    for (const hit of metaRubricHits) {
      console.log(`  - [${hit.label}] "${hit.match}" -> "...${hit.snippet}..."`);
    }
  }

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

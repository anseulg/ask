#!/usr/bin/env node
/**
 * Paul Graham Essay Craft Verifier
 * Zero-dependency Node.js (>=18) CLI script auditing Markdown essays for:
 *   1. 5-paragraph school essay scaffolding
 *   2. Corporate and academic jargon
 *   3. Mid-essay self-interrogation / counter-argument presence
 *   4. Spoken sentence rhythm variety (short punches >= 15% and avg <= 20 words)
 *   5. Zero leaked internal meta-rubric
 *
 * Usage:
 *   node scripts/check-pg-essay.mjs <path-to-md>
 */

import fs from 'node:fs';
import path from 'node:path';

const MIN_SHORT_SENTENCE_RATIO = 0.15;
const SHORT_SENTENCE_MAX_WORDS = 8;
const MAX_AVG_SENTENCE_WORDS = 20;

const SCAFFOLDING_PATTERNS = [
  {
    label: 'three-reasons thesis',
    regex: /\bfor three (?:structural |main |key )?reasons\b/gi,
  },
  {
    label: 'In conclusion',
    regex: /\bin conclusion\b/gi,
  },
  {
    label: 'Furthermore',
    regex: /\bfurthermore\b/gi,
  },
  {
    label: 'Moreover',
    regex: /\bmoreover\b/gi,
  },
  {
    label: 'In this essay',
    regex: /\bin this essay\b/gi,
  },
];

const JARGON_PATTERNS = [
  { term: 'paradigm', regex: /\bparadigms?\b/gi },
  { term: 'multifaceted', regex: /\bmultifaceted\b/gi },
  { term: 'ecosystem', regex: /\becosystems?\b/gi },
  { term: 'leverage', regex: /\bleverag(?:e|ed|es|ing)\b/gi },
  { term: 'synergy', regex: /\bsynerg(?:y|ies)\b/gi },
  { term: 'delve', regex: /\bdelv(?:e|ed|es|ing)\b/gi },
  { term: 'tapestry', regex: /\btapestr(?:y|ies)\b/gi },
  { term: 'unprecedented', regex: /\bunprecedented\b/gi },
  { term: 'transformative', regex: /\btransformative\b/gi },
];

const CONCESSION_MARKERS = [
  'not quite',
  'wait',
  'except',
  'to be fair',
  'of course',
  'actually',
  'however',
  'still',
];

const LEAKED_RUBRIC_PATTERNS = [
  { label: 'Rubric Breakdown', regex: /\brubric\s+breakdown\b/gi },
  { label: 'Self-Scoring', regex: /\bself[- ]scoring\b/gi },
  { label: '/100 score', regex: /\/100\b/g },
];

const ABBREVIATIONS = new Set([
  'mr',
  'mrs',
  'ms',
  'dr',
  'prof',
  'sr',
  'jr',
  'vs',
  'etc',
  'fig',
  'no',
  'st',
  'inc',
  'ltd',
  'co',
]);

function countWords(text) {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned
    .split(/\s+/)
    .filter((token) => /[A-Za-z0-9\uAC00-\uD7A3]/.test(token)).length;
}

function stripInlineMarkdown(text) {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\[\^?\d+\]/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[*_~]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractBodyParagraphs(raw) {
  let content = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
  content = content.replace(/```[\s\S]*?```/g, '\n');

  const lines = content.split(/\r?\n/);
  const paragraphs = [];
  let buffer = [];

  const flush = () => {
    if (buffer.length === 0) return;
    const joined = buffer.join(' ').replace(/\s+/g, ' ').trim();
    buffer = [];
    if (!joined) return;
    // Skip footnote definition lines like "**[1]** ..." or "[^1]: ..."
    if (/^(?:\*\*\[\d+\]\*\*|\[\^\d+\]:|\[\d+\]\s+)/.test(joined)) return;
    const cleaned = stripInlineMarkdown(joined);
    if (cleaned) {
      paragraphs.push(cleaned);
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flush();
      continue;
    }
    if (/^#{1,6}\s+/.test(line) || /^[-*_]{3,}$/.test(line) || /^\|.*\|$/.test(line)) {
      flush();
      continue;
    }
    // Strip leading blockquote marker if present
    buffer.push(line.replace(/^>\s*/, ''));
  }
  flush();

  return paragraphs;
}

function splitParagraphIntoSentences(paragraph) {
  // Protect common abbreviations and decimal numbers from false sentence splits
  let safe = paragraph
    .replace(/\b(e\.g\.|i\.e\.|U\.S\.|U\.K\.)/gi, (m) => m.replace(/\./g, '\u0000'))
    .replace(/(\d)\.(\d)/g, '$1\u0000$2')
    .replace(/\.\.\./g, '\u0001');

  safe = safe.replace(/\b([A-Za-z]{2,4})\.(?=\s)/g, (match, word) => {
    if (ABBREVIATIONS.has(word.toLowerCase())) {
      return `${word}\u0000`;
    }
    return match;
  });

  const parts = safe
    .split(/(?<=[.!?])(?:["')\]]*)\s+/)
    .map((s) => s.replace(/\u0000/g, '.').replace(/\u0001/g, '...').trim())
    .filter((s) => countWords(s) > 0);

  return parts;
}

function findSnippet(text, index, length) {
  const start = Math.max(0, index - 45);
  const end = Math.min(text.length, index + length + 45);
  return text.slice(start, end).replace(/\s+/g, ' ').trim();
}

function scanPatterns(text, patterns) {
  const hits = [];
  for (const item of patterns) {
    const regex = new RegExp(item.regex.source, item.regex.flags);
    let match;
    while ((match = regex.exec(text)) !== null) {
      hits.push({
        label: item.label || item.term,
        match: match[0],
        snippet: findSnippet(text, match.index, match[0].length),
      });
    }
  }
  return hits;
}

function findConsecutiveOrdinalOpeners(paragraphs) {
  const sequences = [];
  for (let i = 0; i <= paragraphs.length - 3; i += 1) {
    const p1 = paragraphs[i];
    const p2 = paragraphs[i + 1];
    const p3 = paragraphs[i + 2];
    if (/^first\b[,:]/i.test(p1) && /^second\b[,:]/i.test(p2) && /^third\b[,:]/i.test(p3)) {
      sequences.push({
        startParagraph: i + 1,
        openers: [
          p1.slice(0, 48).trim(),
          p2.slice(0, 48).trim(),
          p3.slice(0, 48).trim(),
        ],
      });
    }
  }
  return sequences;
}

function findConcessionMarkers(bodyText) {
  const found = [];
  for (const marker of CONCESSION_MARKERS) {
    const escaped = marker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'gi');
    let match;
    while ((match = regex.exec(bodyText)) !== null) {
      found.push({
        marker,
        snippet: findSnippet(bodyText, match.index, match[0].length),
      });
    }
  }
  return found;
}

function main() {
  const targetArg = process.argv[2];
  if (!targetArg) {
    console.error('Usage: node scripts/check-pg-essay.mjs <path-to-md>');
    process.exit(1);
  }

  const targetPath = path.resolve(process.cwd(), targetArg);
  if (!fs.existsSync(targetPath)) {
    console.error(`ERROR: File not found: ${targetPath}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(targetPath, 'utf8');
  const paragraphs = extractBodyParagraphs(raw);
  const bodyText = paragraphs.join('\n\n');
  const sentences = paragraphs.flatMap((p) => splitParagraphIntoSentences(p));

  const failures = [];

  // 1. 5-paragraph school essay scaffolding
  const scaffoldingHits = scanPatterns(raw, SCAFFOLDING_PATTERNS);
  const consecutiveOrdinals = findConsecutiveOrdinalOpeners(paragraphs);
  if (scaffoldingHits.length > 0) {
    failures.push(
      `5-paragraph essay scaffolding detected (${scaffoldingHits.length} match(es)): ${scaffoldingHits.map((h) => `"${h.match}"`).join(', ')}.`
    );
  }
  if (consecutiveOrdinals.length > 0) {
    failures.push(
      `Consecutive ordinal paragraph openers ("First," + "Second," + "Third,") detected starting at paragraph ${consecutiveOrdinals[0].startParagraph}.`
    );
  }

  // 2. Corporate / academic jargon
  const jargonHits = scanPatterns(raw, JARGON_PATTERNS);
  if (jargonHits.length > 0) {
    const uniqueTerms = [...new Set(jargonHits.map((h) => h.label))];
    failures.push(
      `Corporate/academic jargon detected (${jargonHits.length} hit(s)): ${uniqueTerms.join(', ')}.`
    );
  }

  // 3. Mid-essay self-interrogation / counter-argument presence
  const bodyQuestions = sentences.filter((s) => /\?["')\]]*$/.test(s) && countWords(s) >= 3);
  const concessionHits = findConcessionMarkers(bodyText);
  if (bodyQuestions.length === 0) {
    failures.push(
      'Missing mid-essay self-interrogation: no genuine question ("?") found in body paragraphs.'
    );
  }
  if (concessionHits.length === 0) {
    failures.push(
      `Missing counter-argument / concession pivot marker in body (expected one of: ${CONCESSION_MARKERS.join(', ')}).`
    );
  }

  // 4. Sentence rhythm variety
  const sentenceWordCounts = sentences.map((s) => countWords(s));
  const totalSentences = sentenceWordCounts.length;
  const totalWords = sentenceWordCounts.reduce((acc, n) => acc + n, 0);
  const shortSentences = sentenceWordCounts.filter((n) => n <= SHORT_SENTENCE_MAX_WORDS).length;
  const shortRatio = totalSentences > 0 ? shortSentences / totalSentences : 0;
  const avgSentenceWords = totalSentences > 0 ? totalWords / totalSentences : 0;

  if (totalSentences === 0) {
    failures.push('No body sentences found to audit.');
  } else {
    if (shortRatio < MIN_SHORT_SENTENCE_RATIO) {
      failures.push(
        `Sentence rhythm too uniform: only ${(shortRatio * 100).toFixed(1)}% (${shortSentences}/${totalSentences}) of sentences are short punches (<= ${SHORT_SENTENCE_MAX_WORDS} words); require >= ${(MIN_SHORT_SENTENCE_RATIO * 100).toFixed(0)}%.`
      );
    }
    if (avgSentenceWords > MAX_AVG_SENTENCE_WORDS) {
      failures.push(
        `Average sentence length too high: ${avgSentenceWords.toFixed(1)} words/sentence (limit <= ${MAX_AVG_SENTENCE_WORDS} words for spoken cadence).`
      );
    }
  }

  // 5. Leaked internal meta-rubric
  const rubricLeakHits = scanPatterns(raw, LEAKED_RUBRIC_PATTERNS);
  if (rubricLeakHits.length > 0) {
    failures.push(
      `Leaked internal meta-rubric detected (${rubricLeakHits.length} hit(s)): ${rubricLeakHits.map((h) => `"${h.match}"`).join(', ')}. Keep Self-Scoring strictly internal.`
    );
  }

  // Print structured report
  console.log('=== Paul Graham Essay Craft Audit ===');
  console.log(`File:                  ${targetPath}`);
  console.log(`Body paragraphs:       ${paragraphs.length}`);
  console.log(`Body sentences:        ${totalSentences} (${totalWords} words)`);
  console.log(
    `Short punches (<=8w):  ${shortSentences}/${totalSentences} (${(shortRatio * 100).toFixed(1)}%; target >= 15.0%)`
  );
  console.log(
    `Avg sentence length:   ${avgSentenceWords.toFixed(1)} words (target <= ${MAX_AVG_SENTENCE_WORDS}.0)`
  );
  console.log(
    `Self-interrogation:    ${bodyQuestions.length} body question(s), ${concessionHits.length} concession/pivot marker(s)`
  );
  console.log(
    `Scaffolding hits:      ${scaffoldingHits.length} phrase(s), ${consecutiveOrdinals.length} First/Second/Third chain(s)`
  );
  console.log(`Jargon hits:           ${jargonHits.length}`);
  console.log(`Rubric leak hits:      ${rubricLeakHits.length}`);

  if (scaffoldingHits.length > 0) {
    console.log('\nScaffolding Findings:');
    for (const hit of scaffoldingHits) {
      console.log(`  - [${hit.label}] "${hit.match}" -> "...${hit.snippet}..."`);
    }
  }

  if (consecutiveOrdinals.length > 0) {
    console.log('\nConsecutive Ordinal Openers:');
    for (const seq of consecutiveOrdinals) {
      console.log(`  - Paragraphs ${seq.startParagraph}-${seq.startParagraph + 2}:`);
      for (const opener of seq.openers) {
        console.log(`      "${opener}..."`);
      }
    }
  }

  if (jargonHits.length > 0) {
    console.log('\nJargon Findings:');
    for (const hit of jargonHits) {
      console.log(`  - [${hit.label}] "${hit.match}" -> "...${hit.snippet}..."`);
    }
  }

  if (rubricLeakHits.length > 0) {
    console.log('\nLeaked Rubric Findings:');
    for (const hit of rubricLeakHits) {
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

#!/usr/bin/env node
/**
 * David Ogilvy Direct-Response Copy Verifier (Zero-Dependency, Node.js >= 18)
 *
 * Audits a Markdown copy deliverable for:
 *  1. Headline exploration (>= 2 headline candidates explored; recommends >= 3)
 *     AND quantified proof in the primary/hero headline ($, %, or digits) +
 *     numeric proof density across the copy (warns if < 6 numeric facts).
 *  2. Zero banned SaaS buzzwords (unlock, elevate, supercharge, game-changer,
 *     seamless, cutting-edge, revolutionize, synergy, leverage, empower,
 *     effortless, peace of mind).
 *  3. Zero weak generic standalone CTAs (Learn More, Get Started, Click Here, Submit).
 *  4. Zero leaked internal meta-rubric (Rubric Breakdown, Self-Scoring, Slop Purge,
 *     /100 score lines).
 *
 * Usage:
 *   node scripts/check-ogilvy-copy.mjs <path-to-md>
 */

import fs from 'node:fs';
import path from 'node:path';

const MIN_HEADLINE_CANDIDATES = 2;
const RECOMMENDED_HEADLINE_CANDIDATES = 3;
const RECOMMENDED_NUMERIC_FACTS = 6;

const BANNED_BUZZWORD_PATTERNS = [
  { label: 'unlock', regex: /\bunlock(?:s|ed|ing)?\b/gi },
  { label: 'elevate', regex: /\belevat(?:e|es|ed|ing)\b/gi },
  { label: 'supercharge', regex: /\bsupercharg(?:e|es|ed|ing)\b/gi },
  { label: 'game-changer', regex: /\bgame[- ]chang(?:er|ers|ing)\b/gi },
  { label: 'seamless', regex: /\bseamless(?:ly)?\b/gi },
  { label: 'cutting-edge', regex: /\bcutting[- ]edge\b/gi },
  { label: 'revolutionize', regex: /\brevolutioniz(?:e|es|ed|ing)\b/gi },
  { label: 'synergy', regex: /\bsynerg(?:y|ies)\b/gi },
  { label: 'leverage', regex: /\bleverag(?:e|es|ed|ing)\b/gi },
  { label: 'empower', regex: /\bempower(?:s|ed|ing)?\b/gi },
  { label: 'effortless', regex: /\beffortless(?:ly)?\b/gi },
  { label: 'peace of mind', regex: /\bpeace\s+of\s+mind\b/gi },
];

const WEAK_CTA_TERMS = [
  'learn more',
  'get started',
  'click here',
  'submit',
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

function hasNumericProof(str) {
  return /(?:\$|€|£|¥|\d[\d,.]*%|\b\d+(?:[.,]\d+)?\b)/.test(str);
}

/**
 * Extracts explored headline candidates from dedicated candidate/option sections
 * or explicit numbered headline labels (Headline 1, Option 1, etc.).
 */
function extractHeadlineCandidates(lines) {
  const candidates = [];
  let inCandidateSection = false;
  let sectionHeadingLevel = 0;

  const candidateHeadingRe =
    /(?:headline|subject(?:\s+line)?|hook)\s*(?:candidates?|options?|explorations?|variants?|ideas?|alternatives?)|top\s+\d+\s+(?:headline|subject(?:\s+line)?|hook)/i;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed) continue;

    const headingMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const title = stripInlineMarkdown(headingMatch[2]);
      if (candidateHeadingRe.test(title)) {
        inCandidateSection = true;
        sectionHeadingLevel = level;
        continue;
      }
      if (inCandidateSection && level <= sectionHeadingLevel) {
        inCandidateSection = false;
      }
      continue;
    }

    if (/^[-*_]{3,}$/.test(trimmed)) {
      inCandidateSection = false;
      continue;
    }

    // Bold lead-in introducing headline candidates (e.g., **Top 3 Headline Candidates**:)
    const boldLeadMatch = trimmed.match(/^>?\s*\*\*([^*]+)\*\*:?\s*$/);
    if (boldLeadMatch && candidateHeadingRe.test(boldLeadMatch[1])) {
      inCandidateSection = true;
      sectionHeadingLevel = 6;
      continue;
    }

    if (inCandidateSection) {
      const listMatch = trimmed.match(/^>?\s*(?:\d+[.)]|[-*+])\s+(.+)$/);
      if (listMatch) {
        const cleaned = stripInlineMarkdown(listMatch[1]);
        // Skip rationale/note sub-lines
        if (!/^(?:rationale|why|note|formula)\s*:/i.test(cleaned) && cleaned.length >= 10) {
          candidates.push({ line: i + 1, text: cleaned });
        }
      }
      continue;
    }

    // Outside candidate section: check explicit multi-headline labels (Headline 1:, Option 2:, etc.)
    const explicitLabelMatch = trimmed.match(
      /^>?\s*(?:[-*+]\s+)?\*{0,2}(?:headline|subject(?:\s+line)?|hook)\s*#?\s*(\d+)\*{0,2}\s*:\s*(.+)$/i
    );
    if (explicitLabelMatch) {
      const cleaned = stripInlineMarkdown(explicitLabelMatch[2]);
      if (cleaned.length >= 6) {
        candidates.push({ line: i + 1, text: cleaned });
      }
    }
  }

  return candidates;
}

/**
 * Extracts primary / hero headline(s) from the copy.
 */
function extractHeroHeadlines(lines, candidates) {
  const heroes = [];
  const seen = new Set();

  const pushHero = (lineNum, text, source) => {
    const clean = stripInlineMarkdown(text).replace(/^#+\s*/, '').trim();
    if (!clean || clean.length < 6) return;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      heroes.push({ line: lineNum, text: clean, source });
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) continue;

    // Case 1: Inline labeled Hero Headline / Headline / Subject: <text>
    const inlineMatch = trimmed.match(
      /^>?\s*(?:#{1,6}\s+)?\*{0,2}(?:hero\s+headline|primary\s+headline|main\s+headline|headline|subject(?:\s+line)?)\*{0,2}\s*:\s*(.+)$/i
    );
    if (inlineMatch) {
      pushHero(i + 1, inlineMatch[1], 'inline-label');
      continue;
    }

    // Case 2: Standalone label line ("### Headline", "**Hero Headline**", etc.) followed by headline on next non-empty line
    const labelOnlyMatch = trimmed.match(
      /^>?\s*(?:#{1,6}\s+|\*{2})(?:hero\s+headline|primary\s+headline|main\s+headline|headline|subject(?:\s+line)?)\*{0,2}:?\s*$/i
    );
    if (labelOnlyMatch) {
      for (let j = i + 1; j < Math.min(lines.length, i + 5); j++) {
        const nextTrim = lines[j].trim();
        if (!nextTrim || /^[-*_]{3,}$/.test(nextTrim)) continue;
        pushHero(j + 1, nextTrim.replace(/^>\s*/, ''), 'labeled-block');
        break;
      }
      continue;
    }

    // Case 3: H1 inside hero/body (not a generic document wrapper like "# ColdVault Landing Page Copy")
    const h1Match = trimmed.match(/^#\s+(.+)$/);
    if (h1Match) {
      const h1Text = stripInlineMarkdown(h1Match[1]);
      const isDocWrapper =
        /\b(?:landing page copy|launch email|ad copy|copywriting|marketing copy|draft)\b/i.test(h1Text) &&
        h1Text.split(/\s+/).length <= 8;
      if (!isDocWrapper) {
        pushHero(i + 1, h1Text, 'h1');
      }
    }
  }

  // Case 4: Selected candidate from headline exploration
  for (const cand of candidates) {
    if (/\b(?:selected|primary|winner|recommended)\b/i.test(cand.text)) {
      pushHero(cand.line, cand.text, 'selected-candidate');
    }
  }

  return heroes;
}

/**
 * Counts distinct quantified proof tokens across the copy (currency, percentages, measurements, counts).
 */
function countNumericProofFacts(text) {
  const matches =
    text.match(
      /(?:\$\d[\d,.]*(?:[kKmMbB+])?(?:\/[a-zA-Z]+)?|\b\d+(?:[.,]\d+)?%|\b\d+(?:[.,]\d+)?\s*(?:°[CF]|ms|s|sec|seconds?|min|mins|minutes?|hr|hrs|hours?|days?|weeks?|months?|years?|x|dB|g|mg|kg|mm|microns?|nodes?|clusters?|teams?|pharmacies|incidents?|failures?|loads?|entities)\b)/gi
    ) || [];
  const normalized = new Set(matches.map((m) => m.toLowerCase().replace(/\s+/g, ' ').trim()));
  return {
    totalOccurrences: matches.length,
    distinctCount: normalized.size,
  };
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

/**
 * Detects weak generic standalone CTAs ("Learn More", "Get Started", "Click Here", "Submit").
 */
function findWeakCtas(lines) {
  const hits = [];
  const weakPhraseRe = new RegExp(
    `^(?:${WEAK_CTA_TERMS.map((t) => t.replace(/\s+/g, '\\s+')).join('|')})(?:\\s+(?:now|today|here))?[!.]*$`,
    'i'
  );
  const clickToLearnRe = /\bclick\s+here(?:\s+to\s+learn\s+more)?\b/i;

  let expectCtaNextLine = false;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i].trim();
    if (!raw) continue;

    // 1. Markdown links with weak standalone anchor text: [Learn More](url)
    const linkMatches = raw.matchAll(/\[([^\]]+)\]\([^)]*\)/g);
    for (const lm of linkMatches) {
      const anchor = stripInlineMarkdown(lm[1]).replace(/[!.:]+$/, '').trim();
      if (weakPhraseRe.test(anchor)) {
        hits.push({ line: i + 1, text: anchor, context: raw });
      }
    }

    // 2. Explicit "Click here" phrasing anywhere in copy
    if (clickToLearnRe.test(raw)) {
      hits.push({ line: i + 1, text: 'Click Here', context: raw });
      expectCtaNextLine = false;
      continue;
    }

    // 3. Inline CTA label ("**Hero CTA**: Get Started", "**Button CTA**: Learn More", etc.)
    const inlineCta = raw.match(
      /^>?\s*(?:#{1,6}\s+)?\*{0,2}(?:hero|primary|secondary|footer|final|button)?\s*(?:cta|call\s+to\s+action)(?:\s+button)?\*{0,2}\s*:\s*(.+)$/i
    );
    if (inlineCta) {
      const ctaVal = stripInlineMarkdown(inlineCta[1]).replace(/[!.:]+$/, '').trim();
      if (weakPhraseRe.test(ctaVal)) {
        hits.push({ line: i + 1, text: ctaVal, context: raw });
      }
      expectCtaNextLine = false;
      continue;
    }

    // 4. Standalone CTA heading ("### Primary CTA", "**CTA Button**") -> inspect next content line
    const ctaHeaderOnly = raw.match(
      /^>?\s*(?:#{1,6}\s+|\*{2})(?:hero|primary|secondary|footer|final|button)?\s*(?:cta|call\s+to\s+action)(?:\s+button)?\*{0,2}:?\s*$/i
    );
    if (ctaHeaderOnly) {
      expectCtaNextLine = true;
      continue;
    }

    if (expectCtaNextLine) {
      const candidate = stripInlineMarkdown(raw.replace(/^>\s*/, '')).replace(/[!.:]+$/, '').trim();
      if (weakPhraseRe.test(candidate)) {
        hits.push({ line: i + 1, text: candidate, context: raw });
      }
      expectCtaNextLine = false;
      continue;
    }

    // 5. Standalone short button/bold/bracket line that is solely a weak CTA
    const standalone = stripInlineMarkdown(raw.replace(/^>\s*/, '').replace(/^\[|\]$/g, ''))
      .replace(/[!.:]+$/, '')
      .trim();
    if (weakPhraseRe.test(standalone)) {
      hits.push({ line: i + 1, text: standalone, context: raw });
    }
  }

  // Deduplicate by line + lowercase text
  const unique = [];
  const seen = new Set();
  for (const h of hits) {
    const k = `${h.line}:${h.text.toLowerCase()}`;
    if (!seen.has(k)) {
      seen.add(k);
      unique.push(h);
    }
  }
  return unique;
}

function main() {
  const targetArg = process.argv[2];
  if (!targetArg) {
    console.error('Usage: node scripts/check-ogilvy-copy.mjs <path-to-md>');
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
  const warnings = [];

  // 1. Headline exploration + quantified proof check
  const candidates = extractHeadlineCandidates(lines);
  const heroes = extractHeroHeadlines(lines, candidates);
  const heroWithNumbers = heroes.filter((h) => hasNumericProof(h.text));
  const proofDensity = countNumericProofFacts(content);

  if (candidates.length < MIN_HEADLINE_CANDIDATES) {
    failures.push(
      `Headline exploration: Found ${candidates.length} explored headline candidate(s) (minimum ${MIN_HEADLINE_CANDIDATES} required for Ogilvy headline discipline; recommended >= ${RECOMMENDED_HEADLINE_CANDIDATES}).`
    );
  } else if (candidates.length < RECOMMENDED_HEADLINE_CANDIDATES) {
    warnings.push(
      `Headline exploration: Found ${candidates.length} headline candidates (recommended >= ${RECOMMENDED_HEADLINE_CANDIDATES} distilled from 10 explorations).`
    );
  }

  if (heroes.length === 0) {
    failures.push('Primary headline: Could not locate a hero/primary headline in the copy.');
  } else if (heroWithNumbers.length === 0) {
    failures.push(
      `Primary headline proof: None of the detected hero headline(s) contain concrete numeric proof ($, %, or digits). Found: "${heroes[0].text}".`
    );
  }

  if (proofDensity.distinctCount < RECOMMENDED_NUMERIC_FACTS) {
    warnings.push(
      `Proof density: Found ${proofDensity.distinctCount} distinct numeric proof point(s) (recommended >= ${RECOMMENDED_NUMERIC_FACTS} concrete facts across the copy).`
    );
  }

  // 2. Banned SaaS buzzwords check
  const buzzwordHits = findPatternHits(content, BANNED_BUZZWORD_PATTERNS);
  if (buzzwordHits.length > 0) {
    failures.push(
      `Banned SaaS buzzwords: Found ${buzzwordHits.length} banned buzzword occurrence(s).`
    );
  }

  // 3. Weak generic standalone CTA check
  const weakCtaHits = findWeakCtas(lines);
  if (weakCtaHits.length > 0) {
    failures.push(
      `Weak generic CTAs: Found ${weakCtaHits.length} weak standalone CTA(s) (Learn More / Get Started / Click Here / Submit).`
    );
  }

  // 4. Leaked internal meta-rubric check
  const metaRubricHits = findPatternHits(content, META_RUBRIC_PATTERNS);
  if (metaRubricHits.length > 0) {
    failures.push(
      `Leaked internal meta-rubric: Found ${metaRubricHits.length} internal audit/score artifact(s) that must stay strictly internal.`
    );
  }

  // Structured Report
  console.log('=== David Ogilvy Copywriting Audit ===');
  console.log(`File:                  ${targetPath}`);
  console.log(
    `Headline candidates:   ${candidates.length} (min ${MIN_HEADLINE_CANDIDATES}, recommended >= ${RECOMMENDED_HEADLINE_CANDIDATES})`
  );
  console.log(
    `Hero headline(s):      ${heroes.length} detected (${heroWithNumbers.length} with numeric proof)`
  );
  if (heroes.length > 0) {
    console.log(`Primary headline:      "${heroes[0].text}"`);
  }
  console.log(
    `Numeric proof density: ${proofDensity.distinctCount} distinct numeric facts (${proofDensity.totalOccurrences} total mentions)`
  );
  console.log(`Banned buzzwords:      ${buzzwordHits.length}`);
  console.log(`Weak generic CTAs:     ${weakCtaHits.length}`);
  console.log(`Leaked meta-rubric:    ${metaRubricHits.length}`);

  if (buzzwordHits.length > 0) {
    console.log('\nBanned Buzzword Findings:');
    for (const hit of buzzwordHits) {
      console.log(`  - [${hit.label}] "${hit.match}" -> "...${hit.snippet}..."`);
    }
  }

  if (weakCtaHits.length > 0) {
    console.log('\nWeak CTA Findings:');
    for (const hit of weakCtaHits) {
      console.log(`  - Line ${hit.line}: "${hit.text}" -> ${hit.context}`);
    }
  }

  if (metaRubricHits.length > 0) {
    console.log('\nLeaked Meta-Rubric Findings:');
    for (const hit of metaRubricHits) {
      console.log(`  - [${hit.label}] "${hit.match}" -> "...${hit.snippet}..."`);
    }
  }

  if (warnings.length > 0) {
    console.log('\nWarnings:');
    for (const w of warnings) {
      console.log(`  [WARN] ${w}`);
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

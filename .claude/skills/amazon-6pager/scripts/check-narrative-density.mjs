#!/usr/bin/env node
/**
 * Amazon 6-Pager Narrative Density & Weasel-Word Verifier
 * Zero-dependency Node.js (>=18) audit script for HTML and Markdown decision memos.
 *
 * Usage:
 *   node scripts/check-narrative-density.mjs <path-to-html-or-md>
 */

import fs from 'node:fs';
import path from 'node:path';

const WORDS_PER_PAGE = 600;
const MAX_BULLET_SHARE = 0.25;
const CORE_WORD_WARN_LIMIT = 3600; // ~6 pages
const CORE_WORD_FAIL_LIMIT = 4500; // ~7.5 pages
const MIN_CORE_WORDS = 250;

// Always-banned corporate buzzwords and unmeasurable fluff
const HARD_WEASEL_TERMS = [
  'best-in-class',
  'world-class',
  'cutting-edge',
  'state-of-the-art',
  'synergy',
  'synergies',
  'leverage',
  'leveraging',
  'leveraged',
  'vast majority',
  'various',
  'numerous',
  'seamless',
  'seamlessly',
  'holistic',
  'revolutionary',
  'unprecedented',
  'game-changing',
  'innovative',
  'robust',
];

// Context-checked qualifiers: flagged unless quantified nearby (number, %, $, or date)
const CONTEXT_WEASEL_TERMS = [
  'significantly',
  'substantially',
  'dramatically',
  'greatly',
  'quickly',
  'soon',
  'many users',
  'many customers',
  'lots of',
  'a lot of',
];

function decodeHtmlEntities(str) {
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#x27;/gi, "'");
}

function stripTags(html) {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function countWords(text) {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter((w) => /[A-Za-z0-9\uAC00-\uD7A3]/.test(w)).length;
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseHtml(raw) {
  let body = raw;
  const bodyMatch = raw.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  if (bodyMatch) {
    body = bodyMatch[1];
  }

  // Remove non-content blocks
  body = body
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, ' ');

  // Split core vs appendix at first Appendix heading or section
  let coreHtml = body;
  let appendixHtml = '';
  const appendixMatch = body.match(/<(?:section|div|h[1-3])\b[^>]*?(?:id=["']appendix[^"']*["']|class=["'][^"']*appendix[^"']*["'])[^>]*>|<h[1-3]\b[^>]*>\s*appendix\b/i);
  if (appendixMatch && typeof appendixMatch.index === 'number') {
    coreHtml = body.slice(0, appendixMatch.index);
    appendixHtml = body.slice(appendixMatch.index);
  }

  // Extract <p> blocks (excluding tiny metadata/footnote labels under 8 words)
  const pMatches = [...body.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)];
  const paragraphs = pMatches
    .map((m) => stripTags(m[1]))
    .filter((txt) => countWords(txt) >= 8);

  // Extract <li> blocks
  const liMatches = [...body.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)];
  const bullets = liMatches
    .map((m) => stripTags(m[1]))
    .filter((txt) => countWords(txt) >= 1);

  const coreText = stripTags(coreHtml);
  const fullText = stripTags(body);
  const appendixText = stripTags(appendixHtml);

  return {
    mode: 'HTML',
    paragraphs,
    bullets,
    coreWords: countWords(coreText),
    appendixWords: countWords(appendixText),
    totalWords: countWords(fullText),
    auditText: fullText,
  };
}

function parseMarkdown(raw) {
  // Strip YAML frontmatter
  let text = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
  // Strip fenced code blocks
  text = text.replace(/```[\s\S]*?```/g, '\n');

  // Split core vs appendix at first Appendix heading
  let coreMd = text;
  let appendixMd = '';
  const appendixMatch = text.match(/^#{1,3}\s+appendix\b.*$/im);
  if (appendixMatch && typeof appendixMatch.index === 'number') {
    coreMd = text.slice(0, appendixMatch.index);
    appendixMd = text.slice(appendixMatch.index);
  }

  const lines = text.split(/\r?\n/);
  const bullets = [];
  const paragraphs = [];
  let currentPara = [];

  const flushPara = () => {
    if (currentPara.length > 0) {
      const joined = currentPara.join(' ').replace(/\s+/g, ' ').trim();
      if (countWords(joined) >= 8) {
        paragraphs.push(joined);
      }
      currentPara = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushPara();
      continue;
    }
    if (/^#{1,6}\s+/.test(line) || /^[-*_]{3,}$/.test(line) || /^\|.*\|$/.test(line)) {
      flushPara();
      continue;
    }
    const bulletMatch = line.match(/^(?:[-*+]|\d+[.)])\s+(.+)$/);
    if (bulletMatch) {
      flushPara();
      bullets.push(bulletMatch[1].trim());
      continue;
    }
    const cleanLine = line.replace(/^>\s*/, '');
    currentPara.push(cleanLine);
  }
  flushPara();

  const stripMdSyntax = (s) =>
    s
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[`*_~#>|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const coreText = stripMdSyntax(coreMd);
  const appendixText = stripMdSyntax(appendixMd);
  const fullText = stripMdSyntax(text);

  return {
    mode: 'Markdown',
    paragraphs,
    bullets,
    coreWords: countWords(coreText),
    appendixWords: countWords(appendixText),
    totalWords: countWords(fullText),
    auditText: fullText,
  };
}

function findWeaselWords(text) {
  const hits = [];

  const scanList = (terms, requireNearbyNumber) => {
    for (const term of terms) {
      const regex = new RegExp(`\\b${escapeRegex(term)}\\b`, 'gi');
      let match;
      while ((match = regex.exec(text)) !== null) {
        const start = match.index;
        const end = start + match[0].length;
        const snippetStart = Math.max(0, start - 55);
        const snippetEnd = Math.min(text.length, end + 55);
        const snippet = text.slice(snippetStart, snippetEnd).replace(/\s+/g, ' ').trim();

        if (requireNearbyNumber) {
          // Check within +/- 60 chars inside the same sentence for a concrete number/date/percentage
          const windowStart = Math.max(0, start - 60);
          const windowEnd = Math.min(text.length, end + 60);
          const localWindow = text.slice(windowStart, windowEnd);
          // Limit to current sentence fragment
          const before = localWindow.slice(0, start - windowStart).split(/[.!?]/).pop() || '';
          const after = localWindow.slice(end - windowStart).split(/[.!?]/)[0] || '';
          const sentenceSlice = `${before} ${after}`;
          const hasNumber = /\b\d+(?:[.,]\d+)?%?\b|\$\d|\bQ[1-4]\s*20\d{2}\b/i.test(sentenceSlice);
          if (hasNumber) {
            continue;
          }
        }

        hits.push({
          term: match[0],
          category: requireNearbyNumber ? 'unquantified-qualifier' : 'banned-buzzword',
          snippet,
        });
      }
    }
  };

  scanList(HARD_WEASEL_TERMS, false);
  scanList(CONTEXT_WEASEL_TERMS, true);

  return hits;
}

function main() {
  const targetArg = process.argv[2];
  if (!targetArg) {
    console.error('Usage: node scripts/check-narrative-density.mjs <path-to-html-or-md>');
    process.exit(1);
  }

  const targetPath = path.resolve(process.cwd(), targetArg);
  if (!fs.existsSync(targetPath)) {
    console.error(`ERROR: File not found: ${targetPath}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(targetPath, 'utf8');
  const ext = path.extname(targetPath).toLowerCase();
  const isHtml = ext === '.html' || ext === '.htm' || /<!doctype\s+html|<html\b/i.test(raw);
  const parsed = isHtml ? parseHtml(raw) : parseMarkdown(raw);

  const failures = [];
  const warnings = [];

  // 1. Bullet-to-prose ratio audit
  const bulletCount = parsed.bullets.length;
  const paragraphCount = parsed.paragraphs.length;
  const totalBlocks = bulletCount + paragraphCount;
  const bulletShare = totalBlocks > 0 ? bulletCount / totalBlocks : 1;
  const bulletPct = (bulletShare * 100).toFixed(1);

  if (paragraphCount === 0) {
    failures.push('Bullet-to-prose ratio: No narrative paragraphs (>= 8 words) found.');
  } else {
    if (bulletCount > paragraphCount) {
      failures.push(
        `Bullet-to-prose ratio: Bullet items (${bulletCount}) exceed narrative paragraphs (${paragraphCount}).`
      );
    }
    if (bulletShare > MAX_BULLET_SHARE) {
      failures.push(
        `Bullet-to-prose ratio: Bullets account for ${bulletPct}% of text blocks (max allowed: ${(MAX_BULLET_SHARE * 100).toFixed(0)}%).`
      );
    }
  }

  // 2. Weasel-word audit
  const weaselHits = findWeaselWords(parsed.auditText);
  if (weaselHits.length > 0) {
    failures.push(
      `Weasel words detected: ${weaselHits.length} unquantified qualifier(s) or buzzword(s) found.`
    );
  }

  // 3. Word budget / estimated page count audit
  const corePages = (parsed.coreWords / WORDS_PER_PAGE).toFixed(1);
  const totalPages = (parsed.totalWords / WORDS_PER_PAGE).toFixed(1);

  if (parsed.coreWords < MIN_CORE_WORDS) {
    failures.push(
      `Word budget: Core narrative is too thin (${parsed.coreWords} words; minimum ${MIN_CORE_WORDS} words for a decision memo).`
    );
  } else if (parsed.coreWords > CORE_WORD_FAIL_LIMIT) {
    failures.push(
      `Word budget: Core narrative severely exceeds 6-page ceiling (${parsed.coreWords} words, ~${corePages} pages; max hard ceiling ${CORE_WORD_FAIL_LIMIT} words). Move supporting tables and deep dives to Appendix.`
    );
  } else if (parsed.coreWords > CORE_WORD_WARN_LIMIT) {
    warnings.push(
      `Word budget: Core narrative exceeds ~6 pages (${parsed.coreWords} words, ~${corePages} pages; target <= ${CORE_WORD_WARN_LIMIT} words). Consider moving raw data to Appendix.`
    );
  }

  // Print structured report
  console.log('=== Amazon 6-Pager Narrative Density Audit ===');
  console.log(`File:               ${targetPath}`);
  console.log(`Format:             ${parsed.mode}`);
  console.log(`Narrative <p>:      ${paragraphCount}`);
  console.log(`Bullet items:       ${bulletCount} (${bulletPct}% of ${totalBlocks} text blocks; limit <= 25.0%)`);
  console.log(`Core word count:    ${parsed.coreWords} words (~${corePages} pages @ ${WORDS_PER_PAGE} words/page; target <= 6.0 pages)`);
  if (parsed.appendixWords > 0) {
    console.log(`Appendix words:     ${parsed.appendixWords} words (total ${parsed.totalWords} words, ~${totalPages} pages)`);
  }
  console.log(`Weasel-word hits:   ${weaselHits.length}`);

  if (weaselHits.length > 0) {
    console.log('\nWeasel-Word Findings:');
    for (const hit of weaselHits) {
      console.log(`  - [${hit.category}] "${hit.term}" -> "...${hit.snippet}..."`);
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

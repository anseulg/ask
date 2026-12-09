#!/usr/bin/env node
/**
 * McKinsey Consulting Deck Structure Verifier (Zero-Dependency, Node.js >= 18)
 *
 * Class-agnostic, Partner-grade structural checks:
 *  1. Action Title: extracts each content slide's title from `.action-title`,
 *     first `<h1>`, or first `<h2>`, and verifies it is a complete analytical
 *     claim (>= 5 words, not a generic topic label like "Market Overview" or "Agenda").
 *  2. Exhibit & Source Discipline: detects exhibits via `.exhibit`, `<svg>`, or `<table>`,
 *     and verifies attribution via `.slide-source`, `<footer>`, or visible `Source:` text.
 *  3. Executive Scannability: warns > 180 words per slide, fails > 220 words per slide.
 *  4. Print Hygiene & Anti-Slop: bans floating interactive navigation widgets
 *     (`Prev` / `Next` / `Present` controls, `<button>`, `<nav>`) inside printable
 *     16:9 decks and bans thick `border-left` accent bar slop (`3px+`).
 *  5. Prints the full Dot-Dash Storyline (all Action Titles in sequence) for executive audit.
 *
 * Usage:
 *  node scripts/check-deck-structure.mjs <path-to-deck.html>
 */

import fs from 'node:fs';
import path from 'node:path';

const MIN_ACTION_TITLE_WORDS = 5;
const MAX_SLIDE_WORDS_WARN = 180;
const MAX_SLIDE_WORDS_FAIL = 220;

const BANNED_TOPIC_LABELS = new Set([
  'agenda',
  'table of contents',
  'overview',
  'market overview',
  'situation overview',
  'company overview',
  'executive summary',
  'summary',
  'introduction',
  'background',
  'financials',
  'financial overview',
  'roadmap',
  'implementation roadmap',
  'implementation plan',
  'timeline',
  'next steps',
  'appendix',
  'key takeaways',
  'key findings',
  'recommendations',
  'initiatives',
  'growth initiatives',
  'strategy overview',
  'business review',
  'conclusion',
  'thank you',
  'qa',
  'q a',
]);

function findBalancedElementEnd(html, tagName, contentStart) {
  const tokenRegex = new RegExp(`<(\\/)?${tagName}\\b[^>]*>`, 'gi');
  tokenRegex.lastIndex = contentStart;
  let depth = 1;
  let token;

  while ((token = tokenRegex.exec(html)) !== null) {
    if (token[1] === '/') {
      depth -= 1;
      if (depth === 0) {
        return {
          innerEnd: token.index,
          outerEnd: token.index + token[0].length,
        };
      }
    } else if (!token[0].endsWith('/>')) {
      depth += 1;
    }
  }

  return { innerEnd: html.length, outerEnd: html.length };
}

function extractSlides(html) {
  const slides = [];
  const openRegex =
    /<(section|div|article|main)\b([^>]*\bclass\s*=\s*["'][^"']*\bslide\b[^"']*["'][^>]*)>/gi;
  let match;

  while ((match = openRegex.exec(html)) !== null) {
    const tagName = match[1].toLowerCase();
    const attrs = match[2];
    const startIdx = match.index;
    const contentStart = openRegex.lastIndex;
    const { outerEnd } = findBalancedElementEnd(html, tagName, contentStart);

    slides.push({
      attrs,
      html: html.slice(startIdx, outerEnd),
    });
    openRegex.lastIndex = outerEnd;
  }

  // Fallback for semantic decks using top-level <section> elements without class="slide"
  if (slides.length === 0) {
    const sectionRegex = /<section\b([^>]*)>/gi;
    while ((match = sectionRegex.exec(html)) !== null) {
      const attrs = match[1];
      const startIdx = match.index;
      const contentStart = sectionRegex.lastIndex;
      const { outerEnd } = findBalancedElementEnd(html, 'section', contentStart);

      slides.push({
        attrs,
        html: html.slice(startIdx, outerEnd),
      });
      sectionRegex.lastIndex = outerEnd;
    }
  }

  return slides;
}

function stripNonProseBlocks(fragment) {
  return fragment
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ');
}

function stripTagsToText(fragment, { keepSvg = false } = {}) {
  let cleaned = fragment
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ');

  if (!keepSvg) {
    cleaned = cleaned.replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ');
  }

  return cleaned
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function countWords(text) {
  if (!text) return 0;
  return text
    .split(/\s+/)
    .filter((token) => /[A-Za-z0-9\uAC00-\uD7A3\u4E00-\u9FFF]/.test(token)).length;
}

function extractByClass(fragment, className) {
  const openRegex = new RegExp(
    `<([a-z][a-z0-9]*)\\b[^>]*\\bclass\\s*=\\s*["'][^"']*\\b${className}\\b[^"']*["'][^>]*>`,
    'gi'
  );
  let match;
  while ((match = openRegex.exec(fragment)) !== null) {
    const tagName = match[1].toLowerCase();
    const contentStart = openRegex.lastIndex;
    const { innerEnd, outerEnd } = findBalancedElementEnd(fragment, tagName, contentStart);
    const text = stripTagsToText(fragment.slice(contentStart, innerEnd));
    if (text) return text;
    openRegex.lastIndex = outerEnd;
  }
  return null;
}

function extractFirstTagText(fragment, tagName) {
  const openRegex = new RegExp(`<${tagName}\\b[^>]*>`, 'gi');
  let match;
  while ((match = openRegex.exec(fragment)) !== null) {
    const contentStart = openRegex.lastIndex;
    const { innerEnd, outerEnd } = findBalancedElementEnd(fragment, tagName, contentStart);
    const text = stripTagsToText(fragment.slice(contentStart, innerEnd));
    if (text) return text;
    openRegex.lastIndex = outerEnd;
  }
  return null;
}

function extractSlideTitle(slideHtml) {
  const proseHtml = stripNonProseBlocks(slideHtml);

  const byActionClass = extractByClass(proseHtml, 'action-title');
  if (byActionClass) return { text: byActionClass, via: '.action-title' };

  const byH1 = extractFirstTagText(proseHtml, 'h1');
  if (byH1) return { text: byH1, via: '<h1>' };

  const byH2 = extractFirstTagText(proseHtml, 'h2');
  if (byH2) return { text: byH2, via: '<h2>' };

  return null;
}

function detectExhibit(slide) {
  if (/data-has-exhibit\s*=\s*["']true["']/i.test(slide.attrs)) return true;
  if (/\bclass\s*=\s*["'][^"']*\bexhibit\b[^"']*["']/i.test(slide.html)) return true;
  if (/<svg\b/i.test(slide.html)) return true;
  if (/<table\b/i.test(slide.html)) return true;
  return false;
}

function detectSourceAttribution(slideHtml) {
  const proseHtml = stripNonProseBlocks(slideHtml);

  const bySourceClass = extractByClass(proseHtml, 'slide-source');
  if (bySourceClass && bySourceClass.length >= 6) {
    return { text: bySourceClass, via: '.slide-source' };
  }

  const byFooter = extractFirstTagText(proseHtml, 'footer');
  if (byFooter && byFooter.length >= 6) {
    return { text: byFooter, via: '<footer>' };
  }

  const allVisibleText = stripTagsToText(slideHtml, { keepSvg: true });
  const sourceMatch = allVisibleText.match(/\bsources?\s*:\s*[^\n]{3,}/i);
  if (sourceMatch) {
    return { text: sourceMatch[0].trim(), via: 'Source: text' };
  }

  return null;
}

function detectSlopCss(html) {
  const issues = [];
  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/\/\*[\s\S]*?\*\//g, ' ');

  const thickBorderLeft = cleaned.match(
    /border-left(?:-width)?\s*:\s*[^;{}]*?(?<![\d.])([3-9]|\d{2,})px\b/gi
  );
  if (thickBorderLeft && thickBorderLeft.length > 0) {
    const sample = [...new Set(thickBorderLeft.map((m) => m.replace(/\s+/g, ' ').trim()))];
    issues.push(`Thick border-left accent bar slop detected (${sample.join(', ')})`);
  }

  return issues;
}

function detectSlideNavWidgets(slideHtml) {
  const issues = [];
  const cleaned = slideHtml
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ');

  if (/<button\b/i.test(cleaned)) {
    issues.push('interactive <button> widget found inside printable slide');
  }
  if (/<nav\b/i.test(cleaned)) {
    issues.push('interactive <nav> widget found inside printable slide');
  }
  if (/\bonclick\s*=/i.test(cleaned) || /\brole\s*=\s*["']button["']/i.test(cleaned)) {
    issues.push('clickable interactive control found inside printable slide');
  }
  if (
    /\b(?:class|id)\s*=\s*["'][^"']*\b(slide-nav|deck-nav|nav-controls|slide-controls|deck-controls|floating-nav|floating-controls|presenter-bar|pagination-controls|present-btn)\b[^"']*["']/i.test(
      cleaned
    )
  ) {
    issues.push('floating navigation control container found inside printable slide');
  }

  return issues;
}

function detectFloatingDeckControls(html) {
  const issues = [];
  const cleanedHtml = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ');

  // Detect Prev / Next / Present / Fullscreen buttons or interactive links anywhere in the print deck
  const controlMatches = [];
  const buttonRegex = /<(button|a)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let match;
  while ((match = buttonRegex.exec(cleanedHtml)) !== null) {
    const tag = match[1].toLowerCase();
    const label = stripTagsToText(match[2]);
    if (
      /^(prev|previous|next|present|fullscreen|exit|play|first|last|←|→|‹|›|◀|▶)$/i.test(label) ||
      (tag === 'button' && /\b(prev|previous|next|present|fullscreen|slide)\b/i.test(label))
    ) {
      controlMatches.push(label || `<${tag}>`);
    }
  }

  if (controlMatches.length > 0) {
    const uniqueLabels = [...new Set(controlMatches)].slice(0, 5).join(', ');
    issues.push(
      `Floating presentation UI buttons detected (${uniqueLabels}) - interactive Prev/Next/Present controls are banned in printable 16:9 decks`
    );
  }

  const hasNavContainer =
    /<nav\b/i.test(cleanedHtml) ||
    /\b(?:class|id)\s*=\s*["'][^"']*\b(slide-nav|deck-nav|nav-controls|slide-controls|deck-controls|floating-nav|floating-controls|presenter-bar|pagination-controls|deck-toolbar)\b[^"']*["']/i.test(
      cleanedHtml
    );

  if (hasNavContainer) {
    issues.push(
      'Floating deck navigation bar (<nav> or controls toolbar) detected - remove interactive chrome so printable slides stay clean'
    );
  }

  const cleanedCss = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/\/\*[\s\S]*?\*\//g, ' ');
  const hasFixedFloatingControl =
    /position\s*:\s*fixed\b/i.test(cleanedCss) &&
    (/<button\b/i.test(cleanedHtml) || hasNavContainer || /\bonclick\s*=/i.test(cleanedHtml));

  if (hasFixedFloatingControl) {
    issues.push('Fixed-position floating UI overlay detected (risks overlapping slide footers in print/PDF)');
  }

  return [...new Set(issues)];
}

function normalizeTitleForTopicCheck(title) {
  return title
    .toLowerCase()
    .replace(/^(slide\s*\d+|\d+[\.\:\-\)]\s*)/i, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function main() {
  const targetArg = process.argv[2];
  if (!targetArg) {
    console.error('Usage: node scripts/check-deck-structure.mjs <path-to-deck.html>');
    process.exit(1);
  }

  const targetPath = path.resolve(targetArg);
  if (!fs.existsSync(targetPath)) {
    console.error(`ERROR: File not found: ${targetPath}`);
    process.exit(1);
  }

  const html = fs.readFileSync(targetPath, 'utf8');
  const slides = extractSlides(html);

  if (slides.length === 0) {
    console.error('FAIL: No slides found (expected elements with class="slide" or <section> slides).');
    process.exit(1);
  }

  let failures = 0;
  let warnings = 0;
  const storyline = [];

  console.log(`Checking Consulting Deck: ${path.basename(targetPath)} (${slides.length} slide(s))\n`);

  const cssSlopIssues = detectSlopCss(html);
  for (const issue of cssSlopIssues) {
    console.log(`[FAIL] CSS Slop: ${issue}`);
    failures += 1;
  }

  const floatingNavIssues = detectFloatingDeckControls(html);
  for (const issue of floatingNavIssues) {
    console.log(`[FAIL] Print Hygiene: ${issue}`);
    failures += 1;
  }

  slides.forEach((slide, idx) => {
    const num = idx + 1;
    const isContentSlide =
      /data-slide-type\s*=\s*["']content["']/i.test(slide.attrs) ||
      !/data-slide-type\s*=\s*["'](cover|divider|title)["']/i.test(slide.attrs);
    const hasExhibit = detectExhibit(slide);

    const titleInfo = extractSlideTitle(slide.html);
    const sourceInfo = detectSourceAttribution(slide.html);
    const bodyWords = countWords(stripTagsToText(slide.html));

    const slideErrors = [];
    const slideWarnings = [];

    if (isContentSlide) {
      if (!titleInfo) {
        slideErrors.push('missing Action Title (expected .action-title, <h1>, or <h2>)');
      } else {
        const titleWords = countWords(titleInfo.text);
        const normalizedTitle = normalizeTitleForTopicCheck(titleInfo.text);
        if (BANNED_TOPIC_LABELS.has(normalizedTitle)) {
          slideErrors.push(`Action Title "${titleInfo.text}" is a banned generic topic label`);
        } else if (titleWords < MIN_ACTION_TITLE_WORDS) {
          slideErrors.push(
            `Action Title "${titleInfo.text}" has only ${titleWords} word(s) (minimum ${MIN_ACTION_TITLE_WORDS} for a complete claim)`
          );
        }
        storyline.push({ num, title: titleInfo.text });
      }
    }

    if (hasExhibit && !sourceInfo) {
      slideErrors.push('exhibit slide missing source attribution (.slide-source, <footer>, or "Source:" text)');
    }

    const slideNavIssues = detectSlideNavWidgets(slide.html);
    for (const navIssue of slideNavIssues) {
      slideErrors.push(navIssue);
    }

    if (bodyWords > MAX_SLIDE_WORDS_FAIL) {
      slideErrors.push(`word density ${bodyWords} exceeds ${MAX_SLIDE_WORDS_FAIL}-word ceiling`);
    } else if (bodyWords > MAX_SLIDE_WORDS_WARN) {
      slideWarnings.push(`word density ${bodyWords} is high (target <= ${MAX_SLIDE_WORDS_WARN} words)`);
    }

    const status = slideErrors.length > 0 ? 'FAIL' : slideWarnings.length > 0 ? 'WARN' : 'PASS';
    console.log(
      `Slide ${String(num).padStart(2, '0')} [${status}] | words: ${String(bodyWords).padStart(3, ' ')} | exhibit: ${hasExhibit ? 'yes' : 'no '} | source: ${sourceInfo ? 'yes' : 'no '}`
    );

    for (const err of slideErrors) {
      console.log(`         - ERROR: ${err}`);
      failures += 1;
    }
    for (const warn of slideWarnings) {
      console.log(`         - WARN:  ${warn}`);
      warnings += 1;
    }
  });

  console.log('\nDot-Dash Storyline Audit (Action Titles in Sequence):');
  if (storyline.length === 0) {
    console.log('  (none found)');
  } else {
    for (const item of storyline) {
      console.log(`  ${String(item.num).padStart(2, '0')}. ${item.title}`);
    }
  }

  console.log(
    `\nResult: ${failures === 0 ? 'PASS' : 'FAIL'} (${slides.length} slides, ${failures} error(s), ${warnings} warning(s))`
  );
  process.exit(failures > 0 ? 1 : 0);
}

main();

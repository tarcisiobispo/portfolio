/**
 * Synchronizes estimated reading time across all case studies and crosslink cards.
 * Zero external dependencies. Uses the exact same rules as scripts/case-study.js:
 * 200 WPM, visible content only (excludes SVG, tables, scripts, styles, closed <details> body,
 * .ui-spec-drawer, .data-modal-overlay, [hidden], and [aria-hidden="true"]).
 * Author: Tarcisio Bispo de Araujo
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const CASES_DIR = path.join(ROOT_DIR, 'case-studies');
const READING_WPM = 200;

function getCaseFiles() {
    const entries = fs.readdirSync(CASES_DIR, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
        if (!entry.isDirectory()) continue;
        const indexPath = path.join(CASES_DIR, entry.name, 'index.html');
        if (fs.existsSync(indexPath)) {
            files.push({ slug: entry.name, filePath: indexPath });
        }
    }
    return files.sort((a, b) => a.slug.localeCompare(b.slug));
}

/**
 * Extracts the inner HTML of the first element matching a given opening tag regex,
 * balancing nested tags of the same tag name.
 */
function extractBalancedBlock(html, openTagRegex) {
    const match = openTagRegex.exec(html);
    if (!match) return '';
    const tagName = match[1].toLowerCase();
    const startIdx = match.index + match[0].length;
    const tagPattern = new RegExp(`<(\\/)?${tagName}\\b[^>]*>`, 'gi');
    tagPattern.lastIndex = startIdx;

    let depth = 1;
    let m;
    while ((m = tagPattern.exec(html)) !== null) {
        if (m[1]) {
            depth--;
            if (depth === 0) {
                return html.slice(startIdx, m.index);
            }
        } else if (!m[0].endsWith('/>')) {
            depth++;
        }
    }
    return html.slice(startIdx);
}

/**
 * Removes balanced blocks for elements matching a predicate on their opening tag.
 */
function stripMatchingBlocks(html, tagName, attrPredicate) {
    const pattern = new RegExp(`<(\\/)?${tagName}\\b([^>]*)>`, 'gi');
    let result = '';
    let cursor = 0;
    let skipDepth = 0;
    let m;

    while ((m = pattern.exec(html)) !== null) {
        const isClosing = Boolean(m[1]);
        const attrs = m[2] || '';
        const isSelfClosing = m[0].endsWith('/>');

        if (skipDepth > 0) {
            if (isClosing) {
                skipDepth--;
                if (skipDepth === 0) {
                    cursor = pattern.lastIndex;
                }
            } else if (!isSelfClosing) {
                skipDepth++;
            }
        } else if (!isClosing && attrPredicate(attrs)) {
            result += html.slice(cursor, m.index);
            if (isSelfClosing) {
                cursor = pattern.lastIndex;
            } else {
                skipDepth = 1;
            }
        }
    }

    if (skipDepth === 0) {
        result += html.slice(cursor);
    }
    return result;
}

/**
 * For closed <details> blocks, keeps only the <summary> text and strips the collapsed body.
 */
function stripClosedDetailsBody(html) {
    const pattern = /<(\/)?details\b([^>]*)>/gi;
    let result = '';
    let cursor = 0;
    let depth = 0;
    let blockStart = -1;
    let blockOpenEnd = -1;
    let isClosedBlock = false;
    let m;

    while ((m = pattern.exec(html)) !== null) {
        const isClosing = Boolean(m[1]);
        const attrs = m[2] || '';

        if (!isClosing) {
            if (depth === 0) {
                isClosedBlock = !/\bopen\b/i.test(attrs);
                if (isClosedBlock) {
                    result += html.slice(cursor, m.index);
                    blockStart = m.index;
                    blockOpenEnd = pattern.lastIndex;
                }
            }
            depth++;
        } else if (depth > 0) {
            depth--;
            if (depth === 0 && isClosedBlock) {
                const inner = html.slice(blockOpenEnd, m.index);
                const summaryMatch = inner.match(/<summary\b[^>]*>[\s\S]*?<\/summary>/i);
                if (summaryMatch) {
                    result += summaryMatch[0];
                }
                cursor = pattern.lastIndex;
                blockStart = -1;
                isClosedBlock = false;
            }
        }
    }

    if (blockStart === -1) {
        result += html.slice(cursor);
    }
    return result;
}

function decodeHtmlEntities(str) {
    return str
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;|&apos;/gi, "'")
        .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)));
}

function calculateReadingTime(html) {
    let content = extractBalancedBlock(
        html,
        /<(article|section|main|div)\b[^>]*\bclass="[^"]*\bcase-content\b[^"]*"[^>]*>/i
    );
    if (!content) {
        return { words: 0, minutes: 1 };
    }

    // Remove HTML comments
    content = content.replace(/<!--[\s\S]*?-->/g, ' ');

    // Remove excluded tag blocks completely
    const alwaysStripTags = ['svg', 'table', 'style', 'script', 'noscript'];
    for (const tag of alwaysStripTags) {
        content = stripMatchingBlocks(content, tag, () => true);
    }

    // Keep only <summary> for closed <details>
    content = stripClosedDetailsBody(content);

    // Remove drawers, modals, hidden, and aria-hidden elements
    const hiddenAttrCheck = (attrs) =>
        /\bclass="[^"]*\b(ui-spec-drawer|data-modal-overlay)\b[^"]*"/i.test(attrs) ||
        /\bhidden\b/i.test(attrs) ||
        /\baria-hidden\s*=\s*["']true["']/i.test(attrs);

    for (const tag of ['div', 'section', 'aside', 'span', 'p']) {
        content = stripMatchingBlocks(content, tag, hiddenAttrCheck);
    }

    // Strip remaining HTML tags and count words
    const plainText = decodeHtmlEntities(content.replace(/<[^>]+>/g, ' '));
    const words = (plainText.trim().match(/\S+/g) || []).length;
    const minutes = Math.max(1, Math.round(words / READING_WPM));
    return { words, minutes };
}

function updateHtmlReadingTimes(html, ownMinutes, minutesBySlug) {
    let updated = html;

    // 1. Update .reading-time badges inside the case
    updated = updated.replace(
        /(<span\b[^>]*\bclass="[^"]*\breading-time\b[^"]*"[^>]*>)([^<]*)(<\/span>)/g,
        `$1${ownMinutes} min$3`
    );

    // 2. Update crosslink cards pointing to sibling cases
    updated = updated.replace(
        /(<a\b[^>]*\bhref="\.\.\/([^/"']+)\/index\.html"[^>]*\bclass="[^"]*\bcrosslink-card\b[^"]*"[^>]*>[\s\S]*?<span\b[^>]*\bclass="[^"]*\bcrosslink-card__kicker\b[^"]*"[^>]*>)([\s\S]*?)(<\/span>)/g,
        (match, prefix, targetSlug, kickerText, suffix) => {
            const targetMinutes = minutesBySlug[targetSlug];
            if (!targetMinutes) return match;
            const newKicker = kickerText.replace(/\b\d+\s*min\b/i, `${targetMinutes} min`);
            return `${prefix}${newKicker}${suffix}`;
        }
    );

    return updated;
}

function main() {
    const cases = getCaseFiles();
    const results = [];
    const minutesBySlug = {};

    for (const item of cases) {
        const html = fs.readFileSync(item.filePath, 'utf8');
        const { words, minutes } = calculateReadingTime(html);
        minutesBySlug[item.slug] = minutes;
        results.push({ ...item, html, words, minutes });
    }

    let changedCount = 0;
    for (const item of results) {
        const updatedHtml = updateHtmlReadingTimes(item.html, item.minutes, minutesBySlug);
        const changed = updatedHtml !== item.html;
        if (changed) {
            fs.writeFileSync(item.filePath, updatedHtml, 'utf8');
            changedCount++;
        }
        console.log(
            `[${changed ? 'UPDATED' : 'OK'}] ${item.slug}: ${item.words} words -> ${item.minutes} min`
        );
    }

    console.log(`\nDone. ${results.length} cases checked, ${changedCount} file(s) updated.`);
}

main();

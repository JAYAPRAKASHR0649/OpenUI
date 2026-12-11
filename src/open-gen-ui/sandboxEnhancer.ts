import { LUVELO_OPEN_GEN_UI_TOKENS as T, LUVELO_SANDBOX_BASE_CSS_RULES } from "./tokens.ts";

/**
 * Strongly typed Open Generative UI activity content shape matching CopilotKit's
 * `OpenGenerativeUIContentSchema`.
 */
export interface LuveloOpenGenerativeUIContent {
    initialHeight?: number;
    generating?: boolean;
    css?: string;
    cssComplete?: boolean;
    html?: string[];
    htmlComplete?: boolean;
    jsFunctions?: string;
    jsFunctionsComplete?: boolean;
    jsExpressions?: string[];
    jsExpressionsComplete?: boolean;
}

/**
 * Default Luvelo stylesheet prepended before agent-generated CSS inside the sandboxed
 * `about:srcdoc` iframe so native elements (`button`, `table`, `input`, headings) render
 * with `#BE1230` clinical styling and empty `<svg>` placeholders collapse cleanly.
 */
export const LUVELO_SANDBOX_DEFAULT_CSS = [
    LUVELO_SANDBOX_BASE_CSS_RULES,
    "svg:empty { display: none; }",
    `h1, h2, h3, h4 { margin: 0 0 8px; color: ${T.ink}; font-weight: 700; line-height: 1.3; }`,
    "h2 { font-size: 16px; } h3 { font-size: 14px; }",
    `p { margin: 0 0 8px; color: ${T.ink}; }`,
    `button { font: inherit; font-size: 12px; font-weight: 600; color: ${T.accentCrimson}; background: ${T.softRose}; border: 1px solid ${T.roseBorder}; border-radius: 999px; padding: 5px 12px; cursor: pointer; transition: background 150ms, border-color 150ms; }`,
    `button:hover { background: ${T.roseBorder}; border-color: ${T.accentCrimson}; }`,
    `input[type="search"], input[type="text"] { font: inherit; font-size: 12px; padding: 6px 10px; border: 1px solid ${T.border}; border-radius: 8px; background: ${T.surfaceWhite}; color: ${T.ink}; width: 100%; max-width: 280px; }`,
    `input:focus { outline: 2px solid ${T.accentCrimson}; outline-offset: 1px; }`,
    `table { width: 100%; border-collapse: collapse; font-size: 12px; background: ${T.surfaceWhite}; border: 1px solid ${T.border}; border-radius: 8px; overflow: hidden; }`,
    `th, td { padding: 8px 10px; text-align: left; border-bottom: 1px solid ${T.divider}; }`,
    `th { background: ${T.headerMutedBg}; color: ${T.badgeSlateText}; font-weight: 700; }`,
    `tbody tr:nth-child(even) { background: ${T.surfaceAlt}; }`,
    "ul { margin: 6px 0; padding-left: 18px; } li { margin-bottom: 6px; }",
].join(" ");

const EMPTY_COMMENT_SVG_RE = /<svg\b[^>]*>(?:\s|<!--[\s\S]*?-->)*<\/svg>/gi;

/** Removes empty or comment-only `<svg>` tags that would otherwise occupy a 300x150 default box. */
export function stripEmptyCommentSvgs(htmlChunk: string): string {
    return htmlChunk.replace(EMPTY_COMMENT_SVG_RE, "");
}

/**
 * Normalizes Open Generative UI `ACTIVITY_SNAPSHOT` content before forwarding to CopilotKit's
 * native `OpenGenerativeUIActivityRenderer` (`@jetbrains/websandbox` iframe).
 */
export function enhanceOpenGenerativeUiContent(
    content: LuveloOpenGenerativeUIContent
): LuveloOpenGenerativeUIContent {
    const baseCss = LUVELO_SANDBOX_DEFAULT_CSS;
    const mergedCss = content.css?.trim()
        ? `${baseCss}\n${content.css}`
        : baseCss;

    const cleanedHtml = Array.isArray(content.html)
        ? content.html.map((chunk: string) => stripEmptyCommentSvgs(chunk))
        : content.html;

    return {
        ...content,
        css: mergedCss,
        cssComplete: content.cssComplete ?? true,
        html: cleanedHtml,
    };
}

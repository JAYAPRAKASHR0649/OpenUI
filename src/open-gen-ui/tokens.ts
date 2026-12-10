/**
 * Shared Luvelo visual tokens and base sandbox CSS reset used across all
 * Open Generative UI components rendered inside `about:srcdoc` iframes.
 */
export const LUVELO_OPEN_GEN_UI_TOKENS = {
    accentCrimson: "#BE1230",
    accentCrimsonHover: "#9F1239",
    softRose: "#FFF1F2",
    roseBorder: "#FECDD3",
    ink: "#1F2937",
    mutedSlate: "#64748B",
    border: "#E2E8F0",
    surfaceWhite: "#FFFFFF",
    surfaceSoft: "#F8FAFC",
    surfaceAlt: "#FAFBFD",
} as const;

export const LUVELO_SANDBOX_BASE_CSS_RULES = [
    "* { box-sizing: border-box; }",
    "body { margin: 0; padding: 6px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1F2937; background: transparent; line-height: 1.45; font-size: 13px; }",
].join(" ");

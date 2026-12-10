import { LUVELO_OPEN_GEN_UI_TOKENS as T } from "../../tokens.ts";
import type { OpenGenUiComponentSpec } from "../../types.ts";

/**
 * Semi-circular SVG Health Score & Vitals Summary Gauge component.
 */
export const healthScoreGaugeSpec: OpenGenUiComponentSpec = {
    id: "health-score-gauge",
    name: "Health Score & Vitals Gauge",
    whenToShow: "Overall patient health score indicators, risk score meters, or vitals summary dial cards (e.g. 92 / 100 Stable).",
    recipe: [
        `White card (\`border: 1px solid ${T.border}; border-radius: 13px; background: ${T.surfaceWhite}; padding: 14px; text-align: center;\`) with card heading.`,
        `Render an inline \`<svg>\` semi-circular arc gauge (\`${T.border}\` background track + \`${T.accentCrimson}\` rounded \`stroke-linecap: round\` value arc computed via \`stroke-dasharray\`) centered above bold \`tabular-nums\` score (\`92 / 100\`) and muted status subtitle (\`Stable · Normal Range\`).`,
    ].join(" "),
};

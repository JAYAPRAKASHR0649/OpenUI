import { LUVELO_OPEN_GEN_UI_TOKENS as T } from "../../tokens.ts";
import type { OpenGenUiComponentSpec } from "../../types.ts";

/**
 * Chronological Outpatient Visit Timeline with crimson axis markers and encounter cards.
 */
export const visitTimelineSpec: OpenGenUiComponentSpec = {
    id: "visit-timeline",
    name: "Outpatient Visit Timeline",
    whenToShow: "Patient visit history, chronological outpatient encounter logs, or follow-up scheduling histories.",
    recipe: [
        `Vertical timeline container (\`border-left: 2px solid ${T.roseRail}; padding-left: 16px;\`) with \`${T.accentCrimson}\` circular node dots and 3–4 concrete dated visit cards (\`Oct 12, 2026 — Annual Physical Exam\`, \`Sep 04, 2026 — Lipid Panel\`). MUST render when timeline is requested (never omit).`,
        "Each visit card includes an interactive `<button type='button' class='note-btn'>Show Notes</button>` toggling a hidden `<div class='visit-note'>` containing real note text (never `/* ... */`).",
    ].join(" "),
};

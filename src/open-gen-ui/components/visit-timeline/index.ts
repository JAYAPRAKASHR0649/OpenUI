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
        `Vertical timeline container with a \`${T.roseRail}\` connector rail and \`${T.accentCrimson}\` circular node dots.`,
        `Each timeline item (\`background: ${T.surfaceAlt}; border: 1px solid ${T.border}; border-radius: 10px; padding: 12px;\`) displays visit date/token (\`${T.accentCrimson}\` bold \`12px\`), visit type/attending doctor, status pill, and collapsible clinical notes button.`,
    ].join(" "),
};

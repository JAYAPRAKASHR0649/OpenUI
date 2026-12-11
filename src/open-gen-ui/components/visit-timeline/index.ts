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
        "Each visit card contains `<button type='button' class='note-btn' onclick='toggleNote(this)'>Show Notes</button>` and `<div class='visit-note' style='display:none;margin-top:6px'>Full clinical note text...</div>`. Always define `function toggleNote(btn){ var n=btn.parentElement.querySelector('.visit-note'); if(!n)return; var open=n.style.display==='none'; n.style.display=open?'block':'none'; btn.textContent=open?'Hide Notes':'Show Notes'; }` in `jsFunctions`.",
    ].join(" "),
};

import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Chronological Outpatient Visit Timeline with crimson axis markers and encounter cards.
 */
export const visitTimelineSpec: OpenGenUiComponentSpec = {
    id: "visit-timeline",
    name: "Outpatient Visit Timeline",
    whenToShow: "Patient visit history, chronological outpatient encounter logs, or follow-up scheduling histories.",
    recipe: [
        "Vertical timeline container with a `#F1C4CE` connector rail and `#BE1230` circular node dots.",
        "Each timeline item (`background: #FAFBFD; border: 1px solid #E8EDF3; border-radius: 10px; padding: 12px;`) displays visit date/token (`#BE1230` bold `12px`), visit type/attending doctor, status pill, and collapsible clinical notes button.",
    ].join(" "),
};

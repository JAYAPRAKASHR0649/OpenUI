import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Surgical & Procedure History Card with timeline badges and expandable notes.
 */
export const surgeryHistoryCardSpec: OpenGenUiComponentSpec = {
    id: "surgery-history-card",
    name: "Surgery & Procedure History Card",
    whenToShow: "Surgical history records, prior procedures, operative dates, or post-procedure follow-up summaries.",
    recipe: [
        "Structured list of procedure cards (`border: 1px solid #E2E8F0; border-radius: 12px; background: #FAFBFD; padding: 13px;`) with inline `<svg>` procedure icon.",
        "Show procedure name (`14px` bold), date chip (`#FFF1F2`/`#BE1230`), surgeon/facility line, and a working expandable notes button in `jsFunctions`.",
    ].join(" "),
};

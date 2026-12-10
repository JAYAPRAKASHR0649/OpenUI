import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Chronic Conditions & Medical History Checklist with status filter pills.
 */
export const medicalHistoryChecklistSpec: OpenGenUiComponentSpec = {
    id: "medical-history-checklist",
    name: "Medical History & Conditions Checklist",
    whenToShow: "Medical history records, chronic condition screenings (Diabetes, Hypertension, Asthma, TB, Cancer), or condition checklists.",
    recipe: [
        "Card container with interactive filter tabs (`All`, `Documented Yes`, `Documented No`, `Not Documented`).",
        "List compact 2-item condition rows (`padding: 10px 12px; border-bottom: 1px solid #EDF2F7;`) with condition label on left and color-coded status badge on right (`#EFF6FF`/`#1D4E89` for Yes/No clinical finding, `#F8FAFC`/`#64748B` for Not documented).",
    ].join(" "),
};

import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Recent Laboratory Panel table displaying Test Name, Result, Reference Range, and Status pills.
 */
export const labResultsPanelSpec: OpenGenUiComponentSpec = {
    id: "lab-results-panel",
    name: "Recent Laboratory Panel",
    whenToShow: "Lab panels, blood test summaries (HbA1c, Lipid Panel, CBC, Vitamin D3), or diagnostic lab tables with reference ranges.",
    recipe: [
        "White card (`border: 1px solid #E2E8F0; border-radius: 13px; padding: 14px;`) with live filter/highlight tabs (`All`, `Normal`, `Borderline / Abnormal`).",
        "Responsive table (`Test Name`, `Result`, `Reference Range`, `Status`) with muted `#F1F5F9` header and pill status badges (`Normal` in `#FFF1F2`/`#BE1230` or `#EFF6FF`/`#1D4E89`, `Borderline` in `#FFFBEB`/`#92400E`).",
    ].join(" "),
};

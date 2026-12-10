import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Interactive Multi-Record Comparison Matrix for comparing medications, visits, or patients.
 */
export const clinicalComparisonMatrixSpec: OpenGenUiComponentSpec = {
    id: "clinical-comparison-matrix",
    name: "Interactive Clinical Comparison Matrix",
    whenToShow: "Side-by-side comparison requests across multiple records, visits, medications, lab panels, or outpatient cohorts.",
    recipe: [
        "Responsive comparison container with category switcher tabs (`#BE1230` active tab), highlight-differences toggle button, and horizontally scrollable comparison table.",
        "Bind tab switches, row highlight filters, and expandable detail drawers in `jsFunctions` + `jsExpressions[0]`.",
    ].join(" "),
};

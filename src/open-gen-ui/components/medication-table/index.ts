import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Interactive Medication & Regimen Table with search filtering and column sorting.
 */
export const medicationTableSpec: OpenGenUiComponentSpec = {
    id: "medication-table",
    name: "Interactive Medication & Regimen Table",
    whenToShow: "Medication lists, treatment regimen details, or sortable medication comparison tables.",
    recipe: [
        "Container card (`border: 1px solid #E2E8F0; border-radius: 13px; background: #FFFFFF; padding: 14px;`) with live search input and horizontal scroll wrapper (`overflow-x: auto`).",
        "Table header `#F1F5F9` with clickable sort buttons on column headers (`Name`, `Dosage`, `Frequency`, `Status`) and striped `#FAFBFD` rows.",
        "Implement real array sorting/filtering and DOM re-render inside `jsFunctions`, initialized directly in `jsExpressions[0]` (no placeholder comments).",
    ].join(" "),
};

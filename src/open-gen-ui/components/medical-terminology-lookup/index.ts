import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Medical Terminology Insights & Searchable Symptom Lookup cards.
 */
export const medicalTerminologyLookupSpec: OpenGenUiComponentSpec = {
    id: "medical-terminology-lookup",
    name: "Medical Terminology & Symptom Lookup",
    whenToShow: "Interactive symptom/term lookup browsers, clinical definition cards (HbA1c, Tachycardia, Hypoglycemia), or searchable reference glossaries inside a dashboard.",
    recipe: [
        "Include a crimson-top-accented definitions list card (`border-top: 4px solid #BE1230;`) AND/OR a live search bar (`<input type='search'>`) filtering compact horizontal definition cards in `jsFunctions` + `jsExpressions[0]`.",
        "Each mini definition card (`background: #FAFBFD; border: 1px solid #E2E8F0; border-radius: 10px; padding: 10px;`) renders bold term title + 2–3 line concise summary from supplied context.",
    ].join(" "),
};

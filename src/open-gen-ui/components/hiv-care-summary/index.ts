import type { OpenGenUiComponentSpec } from "../../types";

/**
 * HIV Care & ART Regimen Status Panel with privacy-conscious summary metrics.
 */
export const hivCareSummarySpec: OpenGenUiComponentSpec = {
    id: "hiv-care-summary",
    name: "HIV Care & ART Status Card",
    whenToShow: "HIV clinical status details, ART regimen adherence, viral load/CD4 indicators, or longitudinal care summaries.",
    recipe: [
        "Clean clinical panel (`border: 1px solid #E2E8F0; border-radius: 13px; padding: 14px; background: #FFFFFF;`) with key clinical status pill, structured ART/care key-value rows, and follow-up indicator cards.",
        "Represent missing or undocumented fields explicitly as `Not documented` (neutral slate pill) without inferring negative findings.",
    ].join(" "),
};

import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Interactive Clinical Assistant Summary & Quick-Action Pill Panel.
 */
export const assistantQuickActionsSpec: OpenGenUiComponentSpec = {
    id: "assistant-quick-actions",
    name: "Clinical Assistant Summary & Quick Actions",
    whenToShow: "Combined dashboard overview cards that highlight an executive clinical takeaway paired with clickable section/filter action pills.",
    recipe: [
        "Card with solid crimson header bar (`background: #BE1230; color: #FFFFFF; padding: 11px 14px; border-radius: 12px 12px 0 0;`) featuring a rounded white inline `<svg>` clinical icon + title.",
        "Body displays concise summary callout boxes (`background: #F1F5F9; border-radius: 10px; padding: 10px 12px;`) and outlined crimson quick-action pill buttons (`border: 1px solid #FECDD3; color: #BE1230;`) that switch visible views or filter panels inside the sandbox.",
    ].join(" "),
};

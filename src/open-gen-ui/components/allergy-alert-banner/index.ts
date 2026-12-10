import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Allergy & Clinical Risk Alert Banner highlighting documented drug/environmental sensitivities.
 */
export const allergyAlertBannerSpec: OpenGenUiComponentSpec = {
    id: "allergy-alert-banner",
    name: "Allergy & Clinical Risk Alert Banner",
    whenToShow: "Highlighting documented patient allergies (such as Penicillin), active chief complaints, or safety precautions alongside a patient summary.",
    recipe: [
        "High-visibility alert strip (`border: 1px solid #FDE68A; background: #FFFBEB; border-radius: 12px; padding: 12px 14px;`).",
        "Pair an inline `<svg>` warning shield icon with clear allergen pill badges (`#FFFFFF` pill with `#92400E` border/text), documented complaints, and an interactive acknowledge/details toggle if helpful.",
    ].join(" "),
};

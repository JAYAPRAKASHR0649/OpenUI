import { LUVELO_OPEN_GEN_UI_TOKENS as T } from "../../tokens.ts";
import type { OpenGenUiComponentSpec } from "../../types.ts";

/**
 * Chronic Conditions & Medical History Checklist with status filter pills.
 */
export const medicalHistoryChecklistSpec: OpenGenUiComponentSpec = {
    id: "medical-history-checklist",
    name: "Medical History & Conditions Checklist",
    whenToShow: "Medical history records, chronic condition screenings (Diabetes, Hypertension, Asthma, TB, Cancer), or condition checklists.",
    recipe: [
        `Card container (\`border: 1px solid ${T.border}; border-radius: 13px; background: ${T.surfaceWhite}; padding: 14px;\`) with interactive filter tabs (\`All\`, \`Documented Yes\`, \`Documented No\`, \`Not Documented\`, active pill \`${T.accentCrimson}\`).`,
        `List compact 2-item condition rows (\`padding: 10px 12px; border-bottom: 1px solid ${T.divider};\`) with condition label on left and color-coded status badge on right (\`${T.infoBg}\`/\`${T.infoText}\` for Yes/No clinical finding, \`${T.surfaceSoft}\`/\`${T.mutedSlate}\` for Not documented).`,
    ].join(" "),
};

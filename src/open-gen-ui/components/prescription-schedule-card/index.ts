import { LUVELO_OPEN_GEN_UI_TOKENS as T } from "../../tokens.ts";
import type { OpenGenUiComponentSpec } from "../../types.ts";

/**
 * Active Prescriptions & Dose Schedule card with interactive Taken/Pending toggle pills.
 */
export const prescriptionScheduleCardSpec: OpenGenUiComponentSpec = {
    id: "prescription-schedule-card",
    name: "Active Prescriptions & Dose Schedule",
    whenToShow: "Daily prescription schedules, dose adherence checklists (Metformin, Lisinopril, Atorvastatin), or medication timing summaries.",
    recipe: [
        `White card (\`border: 1px solid ${T.border}; border-radius: 13px; background: ${T.surfaceWhite}; padding: 14px;\`) listing compact medication rows (\`border-bottom: 1px solid ${T.divider};\`).`,
        `Show drug name + dose (\`13px\` bold \`${T.ink}\`) and route/frequency subtitle (\`Oral, twice daily\`, \`${T.mutedSlate}\`) on the left, paired with a clickable status pill button on the right (\`Taken\` in soft \`${T.softRose}\`/\`${T.accentCrimson}\` vs \`Pending\` in \`${T.headerMutedBg}\`/\`${T.badgeSlateText}\`) that toggles live in \`jsFunctions\`.`,
    ].join(" "),
};

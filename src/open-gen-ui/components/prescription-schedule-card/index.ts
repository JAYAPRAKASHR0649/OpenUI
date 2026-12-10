import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Active Prescriptions & Dose Schedule card with interactive Taken/Pending toggle pills.
 */
export const prescriptionScheduleCardSpec: OpenGenUiComponentSpec = {
    id: "prescription-schedule-card",
    name: "Active Prescriptions & Dose Schedule",
    whenToShow: "Daily prescription schedules, dose adherence checklists (Metformin, Lisinopril, Atorvastatin), or medication timing summaries.",
    recipe: [
        "White card (`border: 1px solid #E2E8F0; border-radius: 13px; padding: 14px;`) listing compact medication rows (`border-bottom: 1px solid #EDF2F7;`).",
        "Show drug name + dose (`13px` bold `#1F2937`) and route/frequency subtitle (`Oral, twice daily`, `#64748B`) on the left, paired with a clickable status pill button on the right (`Taken` in soft `#FFF1F2`/`#BE1230` vs `Pending` in `#F1F5F9`/`#475569`) that toggles live in `jsFunctions`.",
    ].join(" "),
};

import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Vitals Telemetry Grid for blood pressure, heart rate, temperature, SpO2, and BMI cards.
 */
export const vitalsMonitorGridSpec: OpenGenUiComponentSpec = {
    id: "vitals-monitor-grid",
    name: "Vitals Telemetry Grid",
    whenToShow: "Vitals summaries, clinical measurement panels, or visit vital checks (BP, Heart Rate, Temperature, Oxygen Saturation).",
    recipe: [
        "Compact 2x2 or `auto-fit` vitals card grid (`border: 1px solid #E2E8F0; border-radius: 12px; background: #FAFBFD; padding: 12px;`).",
        "Include inline `<svg>` vital icon, measurement label (`#64748B`), bold numeric reading (`20px`, `tabular-nums`, `#1F2937`) with unit, and clinical range pill (`Normal` in `#EFF6FF`/`#1D4E89`, `Elevated`/`Fever` in `#FFFBEB`/`#92400E`).",
    ].join(" "),
};

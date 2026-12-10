import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Clinical KPI Metric Grid component styled with Luvelo rose-gradient surfaces
 * and crimson tabular-numeral figures.
 */
export const kpiMetricGridSpec: OpenGenUiComponentSpec = {
    id: "kpi-metric-grid",
    name: "Clinical KPI Metric Grid",
    whenToShow: "KPI dashboards, outpatient volume summaries (Total Patients, Active Visits, Completed Visits), or headline patient counts.",
    recipe: [
        "CSS grid (`grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px;`).",
        "Each KPI card uses `background: linear-gradient(135deg, #FFF1F2 0%, #FFFFFF 100%); border: 1px solid #FECDD3; border-radius: 13px; padding: 14px 16px;`.",
        "Display uppercase/medium metric label (`#7F3346`, `12px`, `font-weight: 650`), prominent `tabular-nums` value (`28px`, `font-weight: 750`, `#BE1230`), unit (`13px`, `#64748B`), and optional trend/status pill.",
    ].join(" "),
};

import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Interactive Clinical Trend & Analytics Chart built with inline SVG or Chart.js CDN.
 */
export const clinicalTrendChartSpec: OpenGenUiComponentSpec = {
    id: "clinical-trend-chart",
    name: "Clinical Trend & Analytics Chart",
    whenToShow: "Interactive charts, graphs, vitals trends over time, outpatient visit volume trends, or visual clinical analytics.",
    recipe: [
        "White bordered card (`border: 1px solid #E2E8F0; border-radius: 13px; padding: 14px;`) with title, unit subtitle, and interactive metric/series filter buttons (`#BE1230` active fill).",
        "Render a responsive inline `<svg>` bar/line chart (using `#BE1230` primary bars/stroke and `#FECDD3` area/grid accents) with interactive hover/click readout badge and a `<details>` accessible data table below.",
    ].join(" "),
};

import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Interactive Clinical Trend & Area Chart with optional target-range band and callout labels.
 */
export const clinicalTrendChartSpec: OpenGenUiComponentSpec = {
    id: "clinical-trend-chart",
    name: "Clinical Trend & Analytics Chart",
    whenToShow: "Interactive charts, 7-day glucose/vitals trends, target-band graphs, outpatient volume trends, or visual clinical analytics.",
    recipe: [
        "White bordered card (`border: 1px solid #E2E8F0; border-radius: 13px; padding: 14px;`) with chart title, timeframe subtitle, and interactive metric/series filter buttons (`#BE1230` active fill).",
        "Render a responsive inline `<svg>` line/area or bar chart (`#BE1230` curve/bars, circular `#BE1230` nodes, subtle dashed gridlines, optional soft `rgba(190,18,48,0.10)` target-range band, and `Pre-meal` / `Post-meal` style callout tags) with click/hover point readout and a `<details>` accessible data table below.",
    ].join(" "),
};

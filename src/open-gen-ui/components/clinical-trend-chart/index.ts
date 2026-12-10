import { LUVELO_OPEN_GEN_UI_TOKENS as T } from "../../tokens.ts";
import type { OpenGenUiComponentSpec } from "../../types.ts";

/**
 * Interactive Clinical Trend & Area Chart with optional target-range band and callout labels.
 */
export const clinicalTrendChartSpec: OpenGenUiComponentSpec = {
    id: "clinical-trend-chart",
    name: "Clinical Trend & Analytics Chart",
    whenToShow: "Interactive charts, 7-day glucose/vitals trends, target-band graphs, outpatient volume trends, or visual clinical analytics.",
    recipe: [
        `White bordered card (\`border: 1px solid ${T.border}; border-radius: 13px; background: ${T.surfaceWhite}; padding: 14px;\`) with chart title, timeframe subtitle, and interactive metric/series filter buttons (\`${T.accentCrimson}\` active fill).`,
        `Render a responsive inline \`<svg>\` line/area or bar chart (\`${T.accentCrimson}\` curve/bars, circular \`${T.accentCrimson}\` nodes, subtle dashed gridlines, optional soft \`${T.accentCrimsonBand}\` target-range band, and \`Pre-meal\` / \`Post-meal\` style callout tags) with click/hover point readout and a \`<details>\` accessible data table below.`,
    ].join(" "),
};

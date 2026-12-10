import { LUVELO_OPEN_GEN_UI_TOKENS as T } from "../../tokens.ts";
import type { OpenGenUiComponentSpec } from "../../types.ts";

/**
 * Clinical KPI Metric Grid supporting sparkline, status badge, range bar,
 * circular SVG donut ring, and goal progress bar KPI cards.
 */
export const kpiMetricGridSpec: OpenGenUiComponentSpec = {
    id: "kpi-metric-grid",
    name: "Clinical KPI Metric Grid",
    whenToShow: "KPI dashboards, outpatient volume summaries (Total Patients, Active Visits, Completed Visits), daily metrics, adherence rates, or headline clinical counts.",
    recipe: [
        "CSS grid (`grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px;`).",
        `Each KPI card uses \`background: linear-gradient(135deg, ${T.softRose} 0%, ${T.surfaceWhite} 100%); border: 1px solid ${T.roseBorder}; border-radius: 13px; padding: 13px 14px;\` with a 28px soft \`${T.softRose}\` icon badge (\`${T.accentCrimson}\` SVG icon).`,
        `Include prominent \`tabular-nums\` value (\`24px–28px\` bold \`${T.ink}\` or \`${T.accentCrimson}\`) + unit and pick the best matching mini-visual: (a) inline \`<svg>\` mini sparkline + delta label, (b) green/amber status word (\`Optimal\` / \`Elevated\`), (c) horizontal threshold range bar, (d) inline \`<svg>\` circular donut progress ring (\`94%\`), or (e) horizontal goal fill bar (\`8,420 / 10,000\`).`,
    ].join(" "),
};

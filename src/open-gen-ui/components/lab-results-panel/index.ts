import { LUVELO_OPEN_GEN_UI_TOKENS as T } from "../../tokens.ts";
import type { OpenGenUiComponentSpec } from "../../types.ts";

/**
 * Recent Laboratory Panel table displaying Test Name, Result, Reference Range, and Status pills.
 */
export const labResultsPanelSpec: OpenGenUiComponentSpec = {
    id: "lab-results-panel",
    name: "Recent Laboratory Panel",
    whenToShow: "Lab panels, blood test summaries (HbA1c, Lipid Panel, CBC, Vitamin D3), or diagnostic lab tables with reference ranges.",
    recipe: [
        `White card (\`border: 1px solid ${T.border}; border-radius: 13px; background: ${T.surfaceWhite}; padding: 14px;\`) with live filter/highlight tabs (\`All\`, \`Normal\`, \`Borderline / Abnormal\`, active fill \`${T.accentCrimson}\`).`,
        `Responsive table (\`Test Name\`, \`Result\`, \`Reference Range\`, \`Status\`) with muted \`${T.headerMutedBg}\` header and pill status badges (\`Normal\` in \`${T.softRose}\`/\`${T.accentCrimson}\` or \`${T.infoBg}\`/\`${T.infoText}\`, \`Borderline\` in \`${T.warningBg}\`/\`${T.warningText}\`).`,
    ].join(" "),
};

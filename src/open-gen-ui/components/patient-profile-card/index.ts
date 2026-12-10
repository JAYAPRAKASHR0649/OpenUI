import { LUVELO_OPEN_GEN_UI_TOKENS as T } from "../../tokens.ts";
import type { OpenGenUiComponentSpec } from "../../types.ts";

/**
 * Patient Profile Card with crimson top accent bar, inline SVG portrait avatar,
 * status badge, demographics metadata, and bottom vital summary strip.
 */
export const patientProfileCardSpec: OpenGenUiComponentSpec = {
    id: "patient-profile-card",
    name: "Patient Profile Card (with SVG Portrait/Avatar Image)",
    whenToShow: "Patient card requests, patient demographic retrievals, active patient profiles, or sample patient card requests (including requests asking for an image/avatar).",
    recipe: [
        `White card (\`border: 1px solid ${T.border}; border-top: 4px solid ${T.accentCrimson}; border-radius: 13px; background: ${T.surfaceWhite}; padding: 14px;\`).`,
        `Top title row with \`Patient Profile\` (\`14px\` bold) and soft rose pill badge (\`Active Care\`, \`${T.softRose}\` bg, \`${T.accentCrimson}\` text).`,
        "Profile flex row with a 56px rounded portrait/avatar rendered using an **inline `<svg>`** (NEVER use broken relative image filenames like `sample-image-url.jpg`), full name + age (`16px` bold `#1F2937`), gender/blood group line, and Health ID + Allergy line (`#64748B`).",
        `Bottom compact summary strip (\`background: ${T.surfaceAlt}; border-top: 1px solid ${T.divider};\`) with small \`${T.accentCrimson}\` inline SVG icons for BMI, BP, Heart Rate, or Visit ID.`,
    ].join(" "),
};

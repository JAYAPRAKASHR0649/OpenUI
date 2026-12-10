import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Patient Profile Card component with inline SVG avatar portrait, status badge,
 * demographics grid, blood group chip, and allergy warning tags.
 */
export const patientProfileCardSpec: OpenGenUiComponentSpec = {
    id: "patient-profile-card",
    name: "Patient Profile Card (with SVG Portrait/Avatar Image)",
    whenToShow: "Patient card requests, patient demographic retrievals, active patient profiles, or sample patient card requests (including requests asking for an image/avatar).",
    recipe: [
        "Card container (`border: 1px solid #E2E8F0; border-radius: 13px; background: #FFFFFF; padding: 14px;`).",
        "Header flex row with a 56px rounded portrait/avatar rendered using an inline `<svg>` (soft `#FFF1F2` circle, `#BE1230` silhouette/initials — NEVER use broken relative image filenames like `sample-image-url.jpg`), full name (`16px` bold `#1F2937`), age/gender subtitle (`#64748B`), and pill status badge (`border-radius: 999px`).",
        "Responsive 2-column demographics key-value grid (Health ID, Blood Group, Visit ID, Visit Date, Contact) plus soft `#FFF1F2` allergy chips or interactive detail tabs if vitals/medications exist.",
    ].join(" "),
};

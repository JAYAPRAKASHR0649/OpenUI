import type { OpenGenUiComponentSpec } from "../../types";

/**
 * Outpatient Visit Token & Check-In Summary Pass for active clinic encounters.
 */
export const outpatientCheckinPassSpec: OpenGenUiComponentSpec = {
    id: "outpatient-checkin-pass",
    name: "Outpatient Check-In & Token Pass",
    whenToShow: "Active encounter status, visit token (`T001`), check-in/out times, referred-by clinician, or outpatient queue cards.",
    recipe: [
        "Ticket-style header strip (`background: #FFF1F2; border: 1px solid #FECDD3; border-radius: 13px; padding: 13px 15px;`) showing large Visit Token (`#BE1230` bold `22px`), Visit ID, and Encounter Status pill (`In Progress` / `Completed`).",
        "Lower white detail row showing Visit Date, Check-In Time, Visit Type, Referred By, and clickable clinic tab pills.",
    ].join(" "),
};

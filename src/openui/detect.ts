import { createParser } from "@openuidev/react-lang";
import { openUILibrary } from "../openui/library";

export type OpenUISegment =
    | { kind: "prose"; content: string }
    | { kind: "openui"; content: string };

const openUIParser = createParser(
    openUILibrary.toJSONSchema(),
    openUILibrary.root
);

const FENCE_OPEN_RE = /^```(?:openui-lang|openui)\s*$/i;
const FENCE_CLOSE_RE = /^```\s*$/;
const ROOT_ASSIGN_RE =
    /(?:^|\n)\s*root\s*=\s*(?:Stack|Card|Row|Heading|Text|Divider|KeyValue|StatusBadge|InfoRow|Metric|DataTable|Timeline|LineChart|ActionButton)\s*\(/;

function cleanTrailingApiMarker(raw: string): string {
    return raw.replace(/\n?API Name:[^\n]*\s*$/i, "").trim();
}

export function extractOpenUISegments(
    raw: string,
    { streaming = false }: { streaming?: boolean } = {}
): OpenUISegment[] | null {
    const cleaned = cleanTrailingApiMarker(raw);
    if (!cleaned) return null;

    const lines = cleaned.split(/\r?\n/);
    const segments: OpenUISegment[] = [];
    let proseLines: string[] = [];
    let codeLines: string[] = [];
    let inFence = false;
    let foundFence = false;

    const flushProse = () => {
        const text = proseLines.join("\n").trim();
        if (text) segments.push({ kind: "prose", content: text });
        proseLines = [];
    };

    const flushCode = () => {
        const code = codeLines.join("\n").trim();
        if (code) segments.push({ kind: "openui", content: code });
        codeLines = [];
    };

    for (const line of lines) {
        if (!inFence && FENCE_OPEN_RE.test(line.trim())) {
            flushProse();
            inFence = true;
            foundFence = true;
            continue;
        }
        if (inFence && FENCE_CLOSE_RE.test(line.trim())) {
            flushCode();
            inFence = false;
            continue;
        }
        if (inFence) {
            codeLines.push(line);
        } else {
            proseLines.push(line);
        }
    }

    if (inFence && streaming) {
        flushCode();
    } else if (inFence) {
        // Unclosed fence after stream ended: treat as OpenUI if it parses as a root tree.
        const candidate = codeLines.join("\n").trim();
        if (candidate && openUIParser.parse(candidate).root) {
            flushCode();
        } else {
            proseLines.push(...codeLines);
        }
    }
    flushProse();

    if (foundFence && segments.some((s) => s.kind === "openui")) {
        return segments;
    }

    if (ROOT_ASSIGN_RE.test(cleaned)) {
        if (streaming) {
            return [{ kind: "openui", content: cleaned }];
        }
        const parsed = openUIParser.parse(cleaned);
        if (parsed.root) {
            return [{ kind: "openui", content: cleaned }];
        }
    }

    return null;
}

export function looksLikeOpenUIStreaming(raw: string): boolean {
    if (!raw || typeof raw !== "string") return false;
    if (/```(?:openui-lang|openui)\b/i.test(raw)) return true;
    return ROOT_ASSIGN_RE.test(raw);
}

export function readOpenUI(raw: string): OpenUISegment[] | null {
    return extractOpenUISegments(raw, { streaming: false });
}

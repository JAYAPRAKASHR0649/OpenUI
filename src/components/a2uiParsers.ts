import { CATALOG_ID, clinicalDefinitions } from "../a2ui/definitions.ts";

export type A2UIObject = Record<string, unknown>;

export interface ValidatedA2UISchema {
    operations: unknown[];
    surfaceId: string;
}

const asObject = (value: unknown): A2UIObject =>
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value)
        ? (value as A2UIObject)
        : {};

const hasExactKeys = (value: A2UIObject, keys: string[]): boolean =>
    Object.keys(value).length === keys.length &&
    keys.every((key) =>
        Object.prototype.hasOwnProperty.call(value, key)
    );

const isValidIdentifier = (value: unknown): value is string =>
    typeof value === "string" &&
    /^[A-Za-z0-9_-]{1,80}$/.test(value);

/** Extract a unique v0.9 A2UI JSON envelope from an assistant message. */
export function readA2UI(content: unknown): A2UIObject | null {
    if (
        typeof content !== "string" ||
        !content.trim() ||
        content.length > 200000
    ) {
        return null;
    }

    const candidates: A2UIObject[] = [];
    let start = -1;
    let depth = 0;
    let inString = false;
    let escaped = false;

    for (let i = 0; i < content.length; i++) {
        const char = content[i];

        if (start === -1) {
            if (char === "{") {
                start = i;
                depth = 1;
                inString = false;
                escaped = false;
            }
            continue;
        }

        if (inString) {
            if (escaped) {
                escaped = false;
            } else if (char === "\\") {
                escaped = true;
            } else if (char === '"') {
                inString = false;
            }
            continue;
        }

        if (char === '"') {
            inString = true;
            continue;
        }

        if (char === "{") {
            depth++;
        } else if (char === "}") {
            depth--;
        }

        if (depth === 0) {
            const jsonText = content.slice(start, i + 1);
            start = -1;

            try {
                const parsed = asObject(JSON.parse(jsonText));
                const hasAPIName =
                    typeof parsed.api_name === "string" &&
                    parsed.api_name.trim().length > 0;
                const hasFallback = typeof parsed.text_fallback === "string";
                const hasOperations = Object.prototype.hasOwnProperty.call(
                    parsed,
                    "a2ui_operations"
                );

                if (hasAPIName && hasFallback && hasOperations) {
                    candidates.push(parsed);
                }
            } catch {
                // Ignore invalid or unrelated JSON.
            }
        }
    }

    return candidates.length === 1 ? candidates[0] : null;
}

/** Detect A2UI-like envelopes even when JSON formatting is broken. */
export function isA2UILikeResponse(content: unknown): boolean {
    if (typeof content !== "string") return false;
    return (
        /["'](?:a2ui_operations|text_fallback)["']\s*:/.test(content) &&
        /["'](?:api_name|a2ui_operations|text_fallback)["']\s*:/.test(content)
    );
}

/** Extract only a complete JSON-encoded text_fallback string from malformed A2UI. */
export function readMalformedA2UIFallback(content: unknown): string | null {
    if (
        typeof content !== "string" ||
        !content.trim() ||
        content.length > 200000
    ) {
        return null;
    }

    if (readA2UI(content)) return null;
    if (!isA2UILikeResponse(content)) return null;

    const fallbackMessage =
        "Unable to display this response safely. Please try again.";
    if (!/"text_fallback"\s*:/.test(content)) {
        return fallbackMessage;
    }

    const match = /"text_fallback"\s*:/.exec(content);
    if (!match) return fallbackMessage;

    let i = match.index + match[0].length;
    while (i < content.length && /\s/.test(content[i])) i++;
    if (content[i] !== '"') return fallbackMessage;

    const start = i;
    i++;
    let escaped = false;
    for (; i < content.length; i++) {
        const char = content[i];
        if (escaped) {
            escaped = false;
        } else if (char === "\\") {
            escaped = true;
        } else if (char === '"') {
            try {
                const value: unknown = JSON.parse(content.slice(start, i + 1));
                if (typeof value !== "string" || !value.trim()) {
                    return fallbackMessage;
                }
                return value.replace(/\n?API Name:[^\n]*\s*$/i, "").trim();
            } catch {
                return fallbackMessage;
            }
        }
    }
    return fallbackMessage;
}

function validateCustomComponent(node: A2UIObject): void {
    const component = node.component;

    if (
        typeof component !== "string" ||
        !Object.prototype.hasOwnProperty.call(clinicalDefinitions, component)
    ) {
        throw new Error("Unsupported component");
    }

    const definition =
        clinicalDefinitions[component as keyof typeof clinicalDefinitions];

    const props = Object.fromEntries(
        Object.entries(node).filter(
            ([key]) => key !== "id" && key !== "component"
        )
    );

    const result = definition.props.strict().safeParse(props);
    if (!result.success) {
        throw new Error(`Invalid properties for ${component}`);
    }

    if (component === "DataTable") {
        const columns = props.columns;
        const rows = props.rows;

        if (
            !Array.isArray(columns) ||
            !Array.isArray(rows) ||
            !rows.every(
                (row) => Array.isArray(row) && row.length === columns.length
            )
        ) {
            throw new Error("Invalid table structure");
        }
    }
}

function normalizeOperation(
    raw: A2UIObject,
    name: "createSurface" | "updateComponents",
    fields: string[]
): A2UIObject {
    const hasVersion = Object.prototype.hasOwnProperty.call(raw, "version");
    const version = hasVersion ? raw.version : "v0.9";
    const versionKeys = hasVersion ? ["version"] : [];

    if (hasExactKeys(raw, [...versionKeys, name])) {
        return hasVersion ? raw : { ...raw, version };
    }

    if (
        hasExactKeys(raw, ["operation", ...versionKeys, ...fields]) &&
        raw.operation === name
    ) {
        return {
            version,
            [name]: Object.fromEntries(
                fields.map((field) => [field, raw[field]])
            ),
        };
    }

    return raw;
}

/** Validate and normalize a parsed A2UI v0.9 envelope before rendering. */
export function validateA2UIEnvelope(data: A2UIObject): ValidatedA2UISchema {
    const operations = data.a2ui_operations;

    if (
        !hasExactKeys(data, ["api_name", "text_fallback", "a2ui_operations"]) ||
        !Array.isArray(operations) ||
        operations.length !== 2
    ) {
        throw new Error("Invalid A2UI envelope");
    }

    const rawFirst = asObject(operations[0]);
    const rawSecond = asObject(operations[1]);

    const first = normalizeOperation(rawFirst, "createSurface", [
        "surfaceId",
        "catalogId",
    ]);
    const second = normalizeOperation(rawSecond, "updateComponents", [
        "surfaceId",
        "components",
    ]);

    const create = asObject(first.createSurface);
    const update = asObject(second.updateComponents);

    if (!hasExactKeys(first, ["version", "createSurface"])) {
        throw new Error("Invalid createSurface structure");
    }

    if (!hasExactKeys(second, ["version", "updateComponents"])) {
        throw new Error("Invalid updateComponents structure");
    }

    if (first.version !== "v0.9" || second.version !== "v0.9") {
        throw new Error("Invalid A2UI version");
    }

    if (!hasExactKeys(create, ["surfaceId", "catalogId"])) {
        throw new Error("Invalid createSurface properties");
    }

    if (!hasExactKeys(update, ["surfaceId", "components"])) {
        throw new Error("Invalid updateComponents properties");
    }

    if (!isValidIdentifier(create.surfaceId)) {
        throw new Error("Invalid surface ID");
    }

    if (create.catalogId !== CATALOG_ID) {
        throw new Error("Catalog ID mismatch");
    }

    if (update.surfaceId !== create.surfaceId) {
        throw new Error("Surface IDs do not match");
    }

    const nodes = update.components;
    if (!Array.isArray(nodes) || nodes.length === 0 || nodes.length > 50) {
        throw new Error("Invalid component collection");
    }

    const edges = new Map<string, string[]>();
    const normalizedNodes: A2UIObject[] = [];

    for (const value of nodes) {
        const node = asObject(value);

        if (!isValidIdentifier(node.id)) {
            throw new Error("Invalid component ID");
        }

        if (edges.has(node.id)) {
            throw new Error("Duplicate component ID");
        }

        let children: string[] = [];
        let normalizedNode: A2UIObject = { ...node };

        switch (node.component) {
            case "Card": {
                if (
                    !hasExactKeys(node, ["id", "component", "child"]) ||
                    !isValidIdentifier(node.child)
                ) {
                    throw new Error("Invalid Card");
                }
                children = [node.child];
                break;
            }

            case "Column":
            case "Row": {
                if (
                    !hasExactKeys(node, ["id", "component", "children"]) ||
                    !Array.isArray(node.children) ||
                    !node.children.every(isValidIdentifier)
                ) {
                    throw new Error("Invalid layout");
                }
                children = node.children;
                if (node.component === "Row" && children.length > 2) {
                    normalizedNode = {
                        ...node,
                        component: "Column",
                    };
                }
                break;
            }

            case "Text": {
                if (
                    !hasExactKeys(node, ["id", "component", "text"]) ||
                    typeof node.text !== "string" ||
                    node.text.length > 20000
                ) {
                    throw new Error("Invalid Text");
                }
                break;
            }

            case "Divider": {
                if (
                    !hasExactKeys(node, ["id", "component", "axis"]) ||
                    node.axis !== "horizontal"
                ) {
                    throw new Error("Invalid Divider");
                }
                break;
            }

            default: {
                validateCustomComponent(node);
                break;
            }
        }

        edges.set(node.id, children);
        normalizedNodes.push(normalizedNode);
    }

    const parentCounts = new Map<string, number>();
    for (const key of edges.keys()) {
        parentCounts.set(key, 0);
    }

    for (const children of edges.values()) {
        for (const child of children) {
            if (!edges.has(child)) {
                throw new Error("Referenced component does not exist");
            }
            const count = (parentCounts.get(child) ?? 0) + 1;
            parentCounts.set(child, count);
            if (count > 1) {
                throw new Error("Repeated component reference");
            }
        }
    }

    const rootCandidates = Array.from(parentCounts.entries())
        .filter(([, count]) => count === 0)
        .map(([key]) => key);

    if (rootCandidates.length === 0) {
        throw new Error("No root component or circular references");
    }

    if (rootCandidates.length > 1) {
        throw new Error("Multiple disconnected root components");
    }

    const actualRoot = rootCandidates[0];
    const seen = new Set<string>();
    const active = new Set<string>();

    function walk(key: string, depth: number): void {
        if (depth > 20) {
            throw new Error("Maximum tree depth exceeded");
        }
        if (active.has(key)) {
            throw new Error("Circular component reference");
        }
        if (seen.has(key)) {
            throw new Error("Repeated component reference");
        }
        if (!edges.has(key)) {
            throw new Error("Referenced component does not exist");
        }

        seen.add(key);
        active.add(key);
        for (const child of edges.get(key) || []) {
            walk(child, depth + 1);
        }
        active.delete(key);
    }

    walk(actualRoot, 0);

    if (seen.size !== edges.size) {
        throw new Error("Disconnected or circular components");
    }

    let finalNodes = normalizedNodes;
    if (actualRoot !== "root") {
        if (edges.has("root")) {
            throw new Error("Reserved root ID assigned to a child");
        }
        finalNodes = normalizedNodes.map((node) =>
            node.id === actualRoot ? { ...node, id: "root" } : node
        );
    }

    return {
        operations: [
            {
                ...first,
                createSurface: { ...create },
            },
            {
                ...second,
                updateComponents: {
                    ...update,
                    components: finalNodes,
                },
            },
        ],
        surfaceId: create.surfaceId,
    };
}

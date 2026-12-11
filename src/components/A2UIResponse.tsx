import {
    Component,
    useEffect,
    useMemo,
    useRef,
    useState,
    type ReactNode,
} from "react";
import {
    A2UIProvider,
    A2UIRenderer,
    useA2UIActions,
    useA2UIError,
} from "@copilotkit/a2ui-renderer";
import { luveloCatalog } from "../a2ui/catalog";
import {
    readA2UI,
    readMalformedA2UIFallback,
    validateA2UIEnvelope,
} from "./a2uiParsers";
import "./A2UIResponse.css";

class RenderBoundary extends Component<
    {
        fallback: ReactNode;
        children: ReactNode;
    },
    {
        failed: boolean;
    }
> {
    state = {
        failed: false,
    };

    static getDerivedStateFromError() {
        return {
            failed: true,
        };
    }

    render() {
        if (this.state.failed) {
            return this.props.fallback;
        }
        return this.props.children;
    }
}

function Surface({
    operations,
    surfaceId,
    fallback,
}: {
    operations: unknown[];
    surfaceId: string;
    fallback: ReactNode;
}) {
    const { processMessages } = useA2UIActions();
    const error = useA2UIError();
    const [failed, setFailed] = useState(false);
    const processed = useRef(false);

    useEffect(() => {
        if (processed.current) return;
        processed.current = true;

        try {
            processMessages(
                operations as Parameters<typeof processMessages>[0]
            );
        } catch {
            console.warn("[Luvelo A2UI] Unable to process surface.");
            queueMicrotask(() => setFailed(true));
        }
    }, [operations, processMessages]);

    if (error || failed) {
        return <>{fallback}</>;
    }

    return <A2UIRenderer surfaceId={surfaceId} />;
}

export default function A2UIResponse({
    content,
}: {
    content: string;
}) {
    const data = useMemo(() => readA2UI(content), [content]);

    const schema = useMemo(() => {
        if (!data) return null;
        try {
            return validateA2UIEnvelope(data);
        } catch (error) {
            console.warn(
                "[Luvelo A2UI] Validation failed:",
                error instanceof Error ? error.message : "Unknown validation error"
            );
            return null;
        }
    }, [data]);

    const fallbackText =
        typeof data?.text_fallback === "string" && data.text_fallback.trim()
            ? data.text_fallback
                  .replace(/\n?API Name:[^\n]*\s*$/i, "")
                  .trim()
            : readMalformedA2UIFallback(content) ||
              "Unable to display this response safely. Please try again.";

    const fallback = (
        <div className="lv-a2ui-fallback">{fallbackText}</div>
    );

    if (!schema) {
        return fallback;
    }

    return (
        <div className="lv-a2ui-response">
            <RenderBoundary key={content} fallback={fallback}>
                <A2UIProvider catalog={luveloCatalog}>
                    <Surface
                        operations={schema.operations}
                        surfaceId={schema.surfaceId}
                        fallback={fallback}
                    />
                </A2UIProvider>
            </RenderBoundary>
        </div>
    );
}

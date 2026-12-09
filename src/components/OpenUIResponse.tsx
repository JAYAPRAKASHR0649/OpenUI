import { Component, useMemo, type ReactNode } from "react";
import { Renderer, type ActionEvent } from "@openuidev/react-lang";

import { openUILibrary } from "../openui/library";
import { extractOpenUISegments } from "../openui/detect";

class OpenUIBoundary extends Component<
    {
        fallback: ReactNode;
        children: ReactNode;
    },
    { failed: boolean }
> {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    render() {
        if (this.state.failed) {
            return this.props.fallback;
        }
        return this.props.children;
    }
}

interface OpenUIResponseProps {
    content: string;
    isStreaming?: boolean;
    onActionPrompt?: (prompt: string) => void | Promise<void>;
}

export default function OpenUIResponse({
    content,
    isStreaming = false,
    onActionPrompt,
}: OpenUIResponseProps) {
    const segments = useMemo(
        () => extractOpenUISegments(content, { streaming: isStreaming }),
        [content, isStreaming]
    );

    const fallback = (
        <div className="lv-openui-fallback">
            {content.replace(/\n?API Name:[^\n]*\s*$/i, "").trim()}
        </div>
    );

    if (!segments || segments.length === 0) {
        return fallback;
    }

    const handleAction = (event: ActionEvent) => {
        window.dispatchEvent(
            new CustomEvent("luvelo:openui-action", { detail: event })
        );

        if (event.type === "open_url") {
            const url = event.params?.url;
            if (typeof url === "string") {
                try {
                    const parsed = new URL(url, window.location.href);
                    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
                        window.open(parsed.toString(), "_blank", "noopener,noreferrer");
                    }
                } catch {
                    // Ignore malformed URLs
                }
            }
            return;
        }

        const promptText =
            typeof event.params?.prompt === "string" && event.params.prompt.trim()
                ? event.params.prompt.trim()
                : event.humanFriendlyMessage?.trim();

        if (promptText && onActionPrompt) {
            void onActionPrompt(promptText);
        }
    };

    return (
        <div className="lv-openui-response">
            <OpenUIBoundary key={content} fallback={fallback}>
                {segments.map((segment, index) =>
                    segment.kind === "prose" ? (
                        <div key={`prose-${index}`} className="lv-openui-prose">
                            {segment.content}
                        </div>
                    ) : (
                        <Renderer
                            key={`openui-${index}`}
                            response={segment.content}
                            library={openUILibrary}
                            isStreaming={isStreaming}
                            onAction={handleAction}
                            onError={(errors) => {
                                if (!isStreaming && errors.length > 0) {
                                    console.warn("[Luvelo OpenUI] Render diagnostics:", errors);
                                }
                            }}
                        />
                    )
                )}
            </OpenUIBoundary>
        </div>
    );
}

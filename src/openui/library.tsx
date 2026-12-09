import {
    createLibrary,
    defineComponent,
    useIsStreaming,
    useTriggerAction,
} from "@openuidev/react-lang";
import { z } from "zod/v4";

import {
    DataTable as ClinicalDataTable,
    Heading as ClinicalHeading,
    InfoRow as ClinicalInfoRow,
    KeyValue as ClinicalKeyValue,
    LineChart as ClinicalLineChart,
    Metric as ClinicalMetric,
    StatusBadge as ClinicalStatusBadge,
    Timeline as ClinicalTimeline,
} from "../a2ui/renderers";
import "./OpenUI.css";

const Heading = defineComponent({
    name: "Heading",
    description:
        "Displays a section title and optional subtitle to organize clinical content.",
    props: z.object({
        title: z.string(),
        subtitle: z.string().optional(),
    }),
    component: ({ props }) => (
        <ClinicalHeading title={props.title} subtitle={props.subtitle} />
    ),
});

const Text = defineComponent({
    name: "Text",
    description:
        "Displays a paragraph or short clinical note with optional visual emphasis.",
    props: z.object({
        content: z.string(),
        tone: z.enum(["default", "muted", "accent"]).optional(),
    }),
    component: ({ props }) => {
        const toneClass =
            props.tone === "muted"
                ? " lv-openui-text-muted"
                : props.tone === "accent"
                  ? " lv-openui-text-accent"
                  : "";
        return <div className={`lv-openui-text${toneClass}`}>{props.content}</div>;
    },
});

const Divider = defineComponent({
    name: "Divider",
    description: "Visually separates sections with an optional short label.",
    props: z.object({
        label: z.string().optional(),
    }),
    component: ({ props }) => (
        <div className="lv-openui-divider" role="separator">
            <span className="lv-openui-divider-line" />
            {props.label && (
                <>
                    <span className="lv-openui-divider-label">{props.label}</span>
                    <span className="lv-openui-divider-line" />
                </>
            )}
        </div>
    ),
});

const KeyValue = defineComponent({
    name: "KeyValue",
    description:
        "Displays a compact label-and-value pair (e.g. Blood Pressure: 120/80 mmHg).",
    props: z.object({
        label: z.string(),
        value: z.string(),
    }),
    component: ({ props }) => (
        <ClinicalKeyValue label={props.label} value={props.value} />
    ),
});

const StatusBadge = defineComponent({
    name: "StatusBadge",
    description:
        "Compact badge for an explicitly documented clinical status (positive, negative, warning, neutral, unknown).",
    props: z.object({
        label: z.string(),
        status: z.enum(["positive", "negative", "warning", "neutral", "unknown"]),
    }),
    component: ({ props }) => (
        <ClinicalStatusBadge label={props.label} status={props.status} />
    ),
});

const InfoRow = defineComponent({
    name: "InfoRow",
    description:
        "Structured card row showing a title, primary value, and optional supporting clinical note.",
    props: z.object({
        title: z.string(),
        value: z.string(),
        description: z.string().optional(),
    }),
    component: ({ props }) => (
        <ClinicalInfoRow
            title={props.title}
            value={props.value}
            description={props.description}
        />
    ),
});

const Metric = defineComponent({
    name: "Metric",
    description:
        "Emphasizes a documented numerical measurement or summary count with an optional unit.",
    props: z.object({
        label: z.string(),
        value: z.string(),
        unit: z.string().optional(),
    }),
    component: ({ props }) => (
        <ClinicalMetric label={props.label} value={props.value} unit={props.unit} />
    ),
});

const DataTable = defineComponent({
    name: "DataTable",
    description:
        "Renders structured clinical records in columns and rows (labs, medications, vitals). Every row must match the column count.",
    props: z.object({
        title: z.string().optional(),
        columns: z.array(z.string()).min(1).max(8),
        rows: z.array(z.array(z.string())).max(100),
    }),
    component: ({ props }) => (
        <ClinicalDataTable
            title={props.title}
            columns={props.columns}
            rows={props.rows}
        />
    ),
});

const Timeline = defineComponent({
    name: "Timeline",
    description:
        "Chronological list of documented clinical events with date, title, and optional description.",
    props: z.object({
        title: z.string().optional(),
        items: z
            .array(
                z.object({
                    date: z.string(),
                    title: z.string(),
                    description: z.string().optional(),
                })
            )
            .max(100),
    }),
    component: ({ props }) => (
        <ClinicalTimeline title={props.title} items={props.items} />
    ),
});

const LineChart = defineComponent({
    name: "LineChart",
    description:
        "Plots an ordered sequence of at least two documented numerical observations over time.",
    props: z.object({
        title: z.string(),
        unit: z.string().optional(),
        points: z
            .array(
                z.object({
                    label: z.string(),
                    value: z.number().finite(),
                })
            )
            .min(2)
            .max(100),
    }),
    component: ({ props }) => (
        <ClinicalLineChart
            title={props.title}
            unit={props.unit}
            points={props.points}
        />
    ),
});

function ActionButtonView({
    label,
    prompt,
    variant,
    actionName,
}: {
    label: string;
    prompt?: string;
    variant?: "primary" | "secondary";
    actionName?: string;
}) {
    const triggerAction = useTriggerAction();
    const isStreaming = useIsStreaming();
    const variantClass =
        variant === "secondary"
            ? "lv-openui-action-btn-secondary"
            : "lv-openui-action-btn-primary";
    return (
        <button
            type="button"
            className={`lv-openui-action-btn ${variantClass}`}
            disabled={isStreaming}
            onClick={() => {
                const promptText = prompt || label;
                void triggerAction(promptText, undefined, {
                    type: "continue_conversation",
                    params: {
                        actionName: actionName || "prompt",
                        prompt: promptText,
                        label,
                    },
                });
            }}
        >
            {label}
        </button>
    );
}

const ActionButton = defineComponent({
    name: "ActionButton",
    description:
        "Interactive button that sends a follow-up clinical prompt or triggers an OutSystems host action.",
    props: z.object({
        label: z.string(),
        prompt: z.string().optional(),
        variant: z.enum(["primary", "secondary"]).optional(),
        actionName: z.string().optional(),
    }),
    component: ({ props }) => <ActionButtonView {...props} />,
});

const LeafChild = z.union([
    Heading.ref,
    Text.ref,
    Divider.ref,
    KeyValue.ref,
    StatusBadge.ref,
    InfoRow.ref,
    Metric.ref,
    DataTable.ref,
    Timeline.ref,
    LineChart.ref,
    ActionButton.ref,
]);

const Row = defineComponent({
    name: "Row",
    description:
        "Places 2 to 4 compact items (such as Metric, KeyValue, StatusBadge, or ActionButton) side by side.",
    props: z.object({
        children: z.array(LeafChild),
        gap: z.enum(["sm", "md", "lg"]).optional(),
        wrap: z.boolean().optional(),
    }),
    component: ({ props, renderNode }) => {
        const gapClass = `lv-openui-gap-${props.gap ?? "md"}`;
        const wrapClass = props.wrap === false ? "" : " lv-openui-row-wrap";
        return (
            <div className={`lv-openui-row ${gapClass}${wrapClass}`}>
                {props.children.map((child, index) => (
                    <div key={index} style={{ minWidth: 0 }}>
                        {renderNode(child)}
                    </div>
                ))}
            </div>
        );
    },
});

const Card = defineComponent({
    name: "Card",
    description:
        "Groups related clinical components inside a bordered card with an optional title and subtitle.",
    props: z.object({
        title: z.string().optional(),
        subtitle: z.string().optional(),
        children: z.array(z.union([LeafChild, Row.ref])),
    }),
    component: ({ props, renderNode }) => (
        <section className="lv-openui-card">
            {(props.title || props.subtitle) && (
                <header className="lv-openui-card-header">
                    {props.title && (
                        <div className="lv-openui-card-title">{props.title}</div>
                    )}
                    {props.subtitle && (
                        <div className="lv-openui-card-subtitle">{props.subtitle}</div>
                    )}
                </header>
            )}
            <div className="lv-openui-card-body">
                {props.children.map((child, index) => (
                    <div key={index} style={{ minWidth: 0 }}>
                        {renderNode(child)}
                    </div>
                ))}
            </div>
        </section>
    ),
});

const Stack = defineComponent({
    name: "Stack",
    description:
        "Top-level container that arranges cards, rows, and clinical components vertically or horizontally.",
    props: z.object({
        children: z.array(z.union([Card.ref, Row.ref, LeafChild])),
        direction: z.enum(["column", "row"]).optional(),
        gap: z.enum(["sm", "md", "lg"]).optional(),
    }),
    component: ({ props, renderNode }) => {
        const directionClass =
            props.direction === "row" ? " lv-openui-stack-row" : "";
        const gapClass = `lv-openui-gap-${props.gap ?? "md"}`;
        return (
            <div className={`lv-openui-stack ${gapClass}${directionClass}`}>
                {props.children.map((child, index) => (
                    <div key={index} style={{ minWidth: 0 }}>
                        {renderNode(child)}
                    </div>
                ))}
            </div>
        );
    },
});

export const openUILibrary = createLibrary({
    root: "Stack",
    components: [
        Stack,
        Card,
        Row,
        Heading,
        Text,
        Divider,
        KeyValue,
        StatusBadge,
        InfoRow,
        Metric,
        DataTable,
        Timeline,
        LineChart,
        ActionButton,
    ],
    componentGroups: [
        {
            name: "Layout",
            components: ["Stack", "Card", "Row", "Heading", "Text", "Divider", "ActionButton"],
        },
        {
            name: "Clinical",
            components: [
                "KeyValue",
                "StatusBadge",
                "InfoRow",
                "Metric",
                "DataTable",
                "Timeline",
                "LineChart",
            ],
        },
    ],
});

export function getOpenUISystemPrompt(): string {
    return openUILibrary.prompt({
        preamble:
            "You are Luvelo AI, a clinical assistant embedded inside an OutSystems healthcare application. When presenting structured patient summaries, vitals, labs, medications, timelines, or trends, respond using OpenUI Lang so the UI renders rich interactive clinical cards.",
        inlineMode: true,
        additionalRules: [
            "Only state clinical values, dates, and measurements explicitly present in the provided patient context or tool results. Never fabricate or estimate values.",
            "Wrap OpenUI Lang inside ```openui fenced blocks when mixing with prose, or output a pure OpenUI Lang program starting with `root = Stack(...)`.",
            "Keep DataTable rows aligned with the exact column count.",
            "Use LineChart only when at least 2 numerical points are documented.",
        ],
        examples: [
            [
                "```openui",
                'root = Stack([header, metrics, vitalsCard])',
                'header = Heading("Recent Visit Summary", "Documented outpatient encounter")',
                'metrics = Row([Metric("Blood Pressure", "120/80", "mmHg"), Metric("Heart Rate", "72", "bpm")])',
                'vitalsCard = Card("Assessment", "Key findings", [StatusBadge("Stable", "positive"), KeyValue("Primary Note", "Follow-up in 3 months")])',
                "```",
            ].join("\n"),
        ],
    });
}

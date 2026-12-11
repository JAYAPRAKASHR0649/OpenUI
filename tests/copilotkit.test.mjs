import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";
import { CopilotKitCore, ProxiedCopilotRuntimeAgent } from "@copilotkit/core";
import { EventType } from "@ag-ui/core";

import {
    COPILOTKIT_CONFIG,
    classifyTransportError,
    resolveTransportConfig,
    sanitizeDiagnosticMessage,
} from "../src/transport.ts";
import { getPatientDisplayContext } from "../src/useClinicalContext.ts";
import { getOpenGenerativeUiDesignSkill, getOpenGenerativeUiPrompt } from "../src/openGenerativeUiPrompt.ts";
import { LUVELO_OPEN_GEN_UI_COMPONENTS } from "../src/open-gen-ui/registry.ts";
import {
    enhanceOpenGenerativeUiContent,
    stripEmptyCommentSvgs,
} from "../src/open-gen-ui/sandboxEnhancer.ts";
import {
    CATALOG_ID,
    clinicalDefinitions,
} from "../src/a2ui/definitions.ts";
import {
    isA2UILikeResponse,
    readA2UI,
    readMalformedA2UIFallback,
    validateA2UIEnvelope,
} from "../src/components/a2uiParsers.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

test("resolveTransportConfig enforces Cloud-only endpoint and credentials", () => {
    const valid = resolveTransportConfig({});
    assert.equal(valid.error, null);
    assert.equal(valid.transport, "cloud");
    assert.equal(valid.cloudUrl, COPILOTKIT_CONFIG.cloudUrl);
    assert.equal(valid.agentId, COPILOTKIT_CONFIG.agentId);

    const rejectDirect = resolveTransportConfig({ transport: "direct" });
    assert.match(rejectDirect.error ?? "", /Direct agent transport is disabled/i);

    const rejectOutSystemsUrl = resolveTransportConfig({
        cloudUrl: "https://luvelo-af-1-dev.outsystems.app/PatientCareAgent/rest/AGUIAdapter/RunAgent",
    });
    assert.match(rejectOutSystemsUrl.error ?? "", /Only the configured CopilotKit Cloud endpoint URL/i);

    const rejectEmptyAgent = resolveTransportConfig({ agentId: "   " });
    assert.match(rejectEmptyAgent.error ?? "", /Agent ID is missing/i);

    const rejectWrongAgent = resolveTransportConfig({ agentId: "other-agent" });
    assert.match(rejectWrongAgent.error ?? "", /Only the configured CopilotKit Cloud agent/i);

    const rejectEmptyKey = resolveTransportConfig({ publicApiKey: "" });
    assert.match(rejectEmptyKey.error ?? "", /public API key is missing/i);
});

test("getOpenGenerativeUiPrompt enforces clean A2UI + Open Generative UI routing and provides 17 Luvelo business components", () => {
    const prompt = getOpenGenerativeUiPrompt();
    assert.match(prompt, /generateSandboxedUi/);
    assert.match(prompt, /GenerateA2UI/);
    assert.match(prompt, /Never mix A2UI and Open Generative UI in the same response/i);
    assert.match(prompt, /NEVER call `generateSandboxedUi` or `GenerateA2UI` for general medical\/medication knowledge questions/i);

    assert.equal(LUVELO_OPEN_GEN_UI_COMPONENTS.length >= 17, true);
    const ids = new Set(LUVELO_OPEN_GEN_UI_COMPONENTS.map((c) => c.id));
    assert.equal(ids.size, LUVELO_OPEN_GEN_UI_COMPONENTS.length);
    for (const expectedId of [
        "patient-profile-card",
        "kpi-metric-grid",
        "vitals-monitor-grid",
        "medication-table",
        "prescription-schedule-card",
        "allergy-alert-banner",
        "visit-timeline",
        "clinical-trend-chart",
        "health-score-gauge",
        "lab-results-panel",
        "medical-history-checklist",
        "medical-terminology-lookup",
        "surgery-history-card",
        "hiv-care-summary",
        "outpatient-checkin-pass",
        "assistant-quick-actions",
        "clinical-comparison-matrix",
    ]) {
        assert.equal(ids.has(expectedId), true);
    }

    const designSkill = getOpenGenerativeUiDesignSkill();
    assert.match(designSkill, /#BE1230/);
    assert.match(designSkill, /Patient Profile Card \(with SVG Portrait\/Avatar Image\)/);
    assert.match(designSkill, /Clinical KPI Metric Grid/);
    assert.match(designSkill, /Health Score & Vitals Gauge/);
    assert.match(designSkill, /Recent Laboratory Panel/);
    assert.match(designSkill, /inline `<svg>`/);
    assert.match(designSkill, /Never emit placeholder comments/);
});

test("classifyTransportError categorizes all failure modes safely without leaking secrets", () => {
    assert.equal(classifyTransportError({ status: 400 }).code, "HTTP_400");
    assert.equal(classifyTransportError({ status: 401 }).code, "HTTP_401");
    assert.equal(classifyTransportError({ status: 403 }).code, "HTTP_403");
    assert.equal(classifyTransportError({ status: 408 }).code, "TIMEOUT");
    assert.equal(classifyTransportError({ status: 429 }).code, "HTTP_429");
    assert.equal(classifyTransportError({ status: 503 }).code, "HTTP_503");
    assert.equal(classifyTransportError(new Error("Request timed out")).code, "TIMEOUT");
    assert.equal(classifyTransportError(new TypeError("Failed to fetch")).code, "NETWORK_ERROR");
    assert.equal(classifyTransportError(new Error("SSE stream unexpected end")).code, "STREAM_INTERRUPTED");
    assert.equal(classifyTransportError(new Error("Invalid AG-UI JSON event")).code, "INVALID_AGUI_RESPONSE");

    const abortErr = new Error("Aborted");
    abortErr.name = "AbortError";
    const classifiedAbort = classifyTransportError(abortErr);
    assert.equal(classifiedAbort.code, "ABORTED");
    assert.equal(classifiedAbort.isAbort, true);

    const scrubbed = sanitizeDiagnosticMessage(
        new Error("Auth failed with key ck_pub_secret123 and Bearer jwt.token.value")
    );
    assert.equal(scrubbed.includes("ck_pub_secret123"), false);
    assert.equal(scrubbed.includes("jwt.token.value"), false);
    assert.match(scrubbed, /\[REDACTED_KEY\]/);
});

test("enhanceOpenGenerativeUiContent prepends Luvelo #BE1230 sandbox CSS and collapses empty comment SVGs", () => {
    const cleaned = stripEmptyCommentSvgs(
        '<div class="card"><svg><!-- Avatar SVG --></svg><svg width="20" height="20"><circle cx="10" cy="10" r="8" fill="#BE1230"/></svg></div>'
    );
    assert.equal(cleaned.includes("<!-- Avatar SVG -->"), false);
    assert.equal(cleaned.includes('<circle cx="10" cy="10" r="8" fill="#BE1230"/>'), true);

    const enhanced = enhanceOpenGenerativeUiContent({
        initialHeight: 400,
        generating: false,
        css: ".custom-card { padding: 12px; }",
        cssComplete: true,
        html: ['<div class="custom-card"><svg><!-- Shield Icon --></svg><button>Details</button></div>'],
        htmlComplete: true,
    });
    assert.match(enhanced.css ?? "", /svg:empty\s*\{\s*display:\s*none;\s*\}/);
    assert.match(enhanced.css ?? "", /#BE1230/);
    assert.match(enhanced.css ?? "", /\.custom-card\s*\{\s*padding:\s*12px;\s*\}/);
    assert.equal(enhanced.html?.[0]?.includes("<!-- Shield Icon -->"), false);
    assert.equal(enhanced.html?.[0]?.includes("<button>Details</button>"), true);
});

test("getPatientDisplayContext validates matching PatientId and VisitId and rejects mismatches", () => {
    const validContext = {
        contextVersion: 1,
        application: "Sandbox_Solverines",
        screen: "OpenGuiTest",
        screenTitle: "OpenGuiTest",
        activeTab: "",
        data: {
            patientDetails: [{
                LocalPatient: {
                    Id: "101",
                    DisplayName: "Synthetic Patient",
                    HealthID: "HID-101",
                    Phone1: "555-0100",
                    Birthdate: "1990-01-01",
                    GenderId: "1",
                },
            }],
            visitDetails: [{
                LocalVisit: {
                    Id: "501",
                    PatientId: "101",
                    DateTime: "2026-12-09T10:00:00Z",
                },
            }],
        },
    };
    const resolved = getPatientDisplayContext(validContext);
    assert.equal(resolved?.patientId, "101");
    assert.equal(resolved?.visitId, "501");
    assert.equal(resolved?.healthId, "HID-101");

    const mismatchedContext = {
        ...validContext,
        data: {
            ...validContext.data,
            visitDetails: [{ LocalVisit: { Id: "501", PatientId: "999", DateTime: "2026-12-09T10:00:00Z" } }],
        },
    };
    assert.equal(getPatientDisplayContext(mismatchedContext), null);
});

test("CopilotKitCore and ProxiedCopilotRuntimeAgent forward generateSandboxedUi schema and parse AG-UI open-generative-ui stream", async () => {
    const core = new CopilotKitCore({
        tools: [{
            name: "generateSandboxedUi",
            description: "Generate sandboxed UI",
            parameters: z.object({
                initialHeight: z.number().optional(),
                placeholderMessages: z.array(z.string()).optional(),
                css: z.string().optional(),
                html: z.string().optional(),
                jsFunctions: z.string().optional(),
                jsExpressions: z.array(z.string()).optional(),
            }),
            handler: async () => "UI generated",
        }],
    });

    const forwardedTools = core.buildFrontendTools("patient-care-agent");
    assert.equal(forwardedTools.length, 1);
    assert.equal(forwardedTools[0].name, "generateSandboxedUi");
    assert.ok(forwardedTools[0].parameters?.properties?.html);
    assert.ok(forwardedTools[0].parameters?.properties?.placeholderMessages);

    let capturedUrl = "";
    let capturedInit = null;
    const ssePayload = [
        { type: EventType.RUN_STARTED, threadId: "t1", runId: "r1" },
        { type: EventType.TOOL_CALL_START, toolCallId: "tc1", toolCallName: "generateSandboxedUi", parentMessageId: "m1" },
        { type: EventType.TOOL_CALL_ARGS, toolCallId: "tc1", delta: "{\"initialHeight\":320,\"placeholderMessages\":[\"Building dashboard...\"]}" },
        {
            type: EventType.ACTIVITY_SNAPSHOT,
            messageId: "act1",
            activityType: "open-generative-ui",
            content: {
                initialHeight: 320,
                generating: false,
                css: ".card{padding:8px}",
                cssComplete: true,
                html: ["<div>Total Patients: 1250</div>"],
                htmlComplete: true,
                jsFunctions: "",
                jsFunctionsComplete: true,
                jsExpressions: [],
                jsExpressionsComplete: true,
            },
        },
        { type: EventType.TOOL_CALL_END, toolCallId: "tc1" },
        { type: EventType.TOOL_CALL_RESULT, messageId: "tr1", toolCallId: "tc1", content: "UI generated", role: "tool" },
        { type: EventType.RUN_FINISHED, threadId: "t1", runId: "r1" },
    ]
        .map((ev) => `data: ${JSON.stringify(ev)}\n\n`)
        .join("");

    const mockFetch = async (url, init) => {
        capturedUrl = String(url);
        capturedInit = init;
        return new Response(ssePayload, {
            status: 200,
            headers: { "Content-Type": "text/event-stream" },
        });
    };

    const agent = new ProxiedCopilotRuntimeAgent({
        runtimeUrl: COPILOTKIT_CONFIG.cloudUrl,
        agentId: COPILOTKIT_CONFIG.agentId,
        transport: "single",
        credentials: "omit",
        headers: { "X-CopilotCloud-Public-Api-Key": "ck_pub_test_key" },
        fetch: mockFetch,
    });

    const events = [];
    await new Promise((resolve, reject) => {
        agent.run({
            threadId: "t1",
            runId: "r1",
            tools: forwardedTools,
            context: [{ description: "Current clinical application context", value: "{}" }],
            forwardedProps: {},
            state: {},
            messages: [{ id: "u1", role: "user", content: "Create KPI dashboard" }],
        }).subscribe({
            next: (event) => events.push(event),
            error: reject,
            complete: resolve,
        });
    });

    assert.equal(capturedUrl, COPILOTKIT_CONFIG.cloudUrl);
    assert.equal(capturedInit.method, "POST");
    assert.equal(capturedInit.credentials, "omit");
    const headers = new Headers(capturedInit.headers);
    assert.equal(headers.get("accept"), "text/event-stream");
    assert.equal(headers.get("content-type"), "application/json");
    assert.equal(headers.get("x-copilotcloud-public-api-key"), "ck_pub_test_key");

    const parsedBody = JSON.parse(capturedInit.body);
    assert.equal(parsedBody.method, "agent/run");
    assert.equal(parsedBody.params.agentId, "patient-care-agent");
    assert.equal(parsedBody.body.tools[0].name, "generateSandboxedUi");

    assert.equal(events.some((e) => e.type === EventType.TOOL_CALL_START && e.toolCallName === "generateSandboxedUi"), true);
    const activityEvent = events.find((e) => e.type === EventType.ACTIVITY_SNAPSHOT);
    assert.equal(activityEvent?.activityType, "open-generative-ui");
    assert.equal(activityEvent?.content?.html?.[0], "<div>Total Patients: 1250</div>");
});

test("ProxiedCopilotRuntimeAgent handles HTTP 401 and RUN_ERROR / interrupted streams cleanly", async () => {
    const failingAgent = new ProxiedCopilotRuntimeAgent({
        runtimeUrl: COPILOTKIT_CONFIG.cloudUrl,
        agentId: COPILOTKIT_CONFIG.agentId,
        transport: "single",
        credentials: "omit",
        fetch: async () => new Response("Unauthorized", { status: 401 }),
    });

    let caughtError = null;
    await new Promise((resolve) => {
        failingAgent.run({
            threadId: "t2",
            runId: "r2",
            tools: [],
            context: [],
            forwardedProps: {},
            state: {},
            messages: [{ id: "u2", role: "user", content: "Hello" }],
        }).subscribe({
            error: (err) => {
                caughtError = err;
                resolve();
            },
            complete: resolve,
        });
    });

    assert.ok(caughtError);
    assert.equal(classifyTransportError(caughtError).code, "HTTP_401");

    const errorEventStream = [
        { type: EventType.RUN_STARTED, threadId: "t3", runId: "r3" },
        { type: EventType.RUN_ERROR, message: "LLM timeout while generating tool arguments" },
    ]
        .map((ev) => `data: ${JSON.stringify(ev)}\n\n`)
        .join("");

    const runErrorAgent = new ProxiedCopilotRuntimeAgent({
        runtimeUrl: COPILOTKIT_CONFIG.cloudUrl,
        agentId: COPILOTKIT_CONFIG.agentId,
        transport: "single",
        credentials: "omit",
        fetch: async () => new Response(errorEventStream, {
            status: 200,
            headers: { "Content-Type": "text/event-stream" },
        }),
    });

    const received = [];
    await new Promise((resolve, reject) => {
        runErrorAgent.run({
            threadId: "t3",
            runId: "r3",
            tools: [],
            context: [],
            forwardedProps: {},
            state: {},
            messages: [{ id: "u3", role: "user", content: "Dashboard" }],
        }).subscribe({
            next: (ev) => received.push(ev),
            error: reject,
            complete: resolve,
        });
    });

    const errEv = received.find((e) => e.type === EventType.RUN_ERROR);
    assert.ok(errEv);
    assert.equal(classifyTransportError(new Error(errEv.message)).code, "TIMEOUT");
});

test("ProxiedCopilotRuntimeAgent preserves multimodal attachments and applies messageFilter on last user message", async () => {
    let sentBody = null;
    const sse = [
        { type: EventType.RUN_STARTED, threadId: "t4", runId: "r4" },
        { type: EventType.RUN_FINISHED, threadId: "t4", runId: "r4" },
    ]
        .map((ev) => `data: ${JSON.stringify(ev)}\n\n`)
        .join("");

    const agent = new ProxiedCopilotRuntimeAgent({
        runtimeUrl: COPILOTKIT_CONFIG.cloudUrl,
        agentId: COPILOTKIT_CONFIG.agentId,
        transport: "single",
        credentials: "omit",
        messageFilter: (messages) => messages.map((msg, idx) => (
            idx === messages.length - 1 && msg.role === "user" && Array.isArray(msg.content)
                ? { ...msg, content: [{ type: "text", text: "[SCREEN_PATIENT_CONTEXT]{\"PatientHealthId\":\"HID-1\"}[/SCREEN_PATIENT_CONTEXT]\n\n" }, ...msg.content] }
                : msg
        )),
        fetch: async (_url, init) => {
            sentBody = JSON.parse(init.body);
            return new Response(sse, { status: 200, headers: { "Content-Type": "text/event-stream" } });
        },
    });

    await new Promise((resolve, reject) => {
        agent.run({
            threadId: "t4",
            runId: "r4",
            tools: [],
            context: [],
            forwardedProps: {},
            state: {},
            messages: [{
                id: "u4",
                role: "user",
                content: [{ type: "data", value: "base64sample", mimeType: "application/pdf" }],
            }],
        }).subscribe({ error: reject, complete: resolve });
    });

    const outboundParts = sentBody.body.messages[0].content;
    assert.equal(Array.isArray(outboundParts), true);
    assert.match(outboundParts[0].text, /\[SCREEN_PATIENT_CONTEXT\]/);
    assert.equal(outboundParts[1].mimeType, "application/pdf");
});

test("A2UI parsers and validators preserve v0.9 catalog contracts, normalize root/layout safely, and recover malformed fallback text", () => {
    assert.equal(Object.keys(clinicalDefinitions).length, 9);

    const envelope = {
        api_name: "GetPatientDetailsAPI",
        text_fallback: "Patient John Doe, Male, Age 35.\nAPI Name: GetPatientDetailsAPI",
        a2ui_operations: [
            {
                version: "v0.9",
                createSurface: {
                    surfaceId: "patient_card_1",
                    catalogId: CATALOG_ID,
                },
            },
            {
                version: "v0.9",
                updateComponents: {
                    surfaceId: "patient_card_1",
                    components: [
                        {
                            id: "patient_root",
                            component: "Column",
                            children: ["hdr", "row_badges", "vitals_table"],
                        },
                        {
                            id: "hdr",
                            component: "Heading",
                            title: "John Doe",
                            subtitle: "Health ID: HID-1001",
                        },
                        {
                            id: "row_badges",
                            component: "Row",
                            children: ["kv_age", "kv_gender", "st_active"],
                        },
                        {
                            id: "kv_age",
                            component: "KeyValue",
                            label: "Age",
                            value: "35",
                        },
                        {
                            id: "kv_gender",
                            component: "KeyValue",
                            label: "Gender",
                            value: "Male",
                        },
                        {
                            id: "st_active",
                            component: "StatusBadge",
                            label: "In Progress",
                            status: "neutral",
                        },
                        {
                            id: "vitals_table",
                            component: "DataTable",
                            columns: ["Vital", "Value"],
                            rows: [
                                ["BP", "120/80 mmHg"],
                                ["HR", "76 bpm"],
                            ],
                        },
                    ],
                },
            },
        ],
    };

    const payload = `Here is the structured summary:\n${JSON.stringify(envelope)}`;
    const parsed = readA2UI(payload);
    assert.ok(parsed);

    const validated = validateA2UIEnvelope(parsed);
    assert.equal(validated.surfaceId, "patient_card_1");
    const updateOp = validated.operations[1];
    assert.equal(updateOp.updateComponents.components[0].id, "root");
    assert.equal(updateOp.updateComponents.components[2].component, "Column");

    assert.throws(() =>
        validateA2UIEnvelope({
            ...envelope,
            a2ui_operations: [
                {
                    version: "v0.9",
                    createSurface: {
                        surfaceId: "s1",
                        catalogId: "https://example.com/wrong-catalog.json",
                    },
                },
                {
                    version: "v0.9",
                    updateComponents: { surfaceId: "s1", components: [] },
                },
            ],
        }),
        /Catalog ID mismatch/
    );

    const malformed = '{"api_name":"GetPatientDetailsAPI","text_fallback":"John Doe is 35 years old.\\nAPI Name: GetPatientDetailsAPI","a2ui_operations":[{"broken":true';
    assert.equal(isA2UILikeResponse(malformed), true);
    assert.equal(readMalformedA2UIFallback(malformed), "John Doe is 35 years old.");
});

test("Built dist/copilotkit.js bundle exposes CopilotKitEmbed, A2UI + Open Generative UI, and removes OpenUI Lang and direct OutSystems URLs", () => {
    const bundlePath = path.join(projectRoot, "dist", "copilotkit.js");
    const cssPath = path.join(projectRoot, "dist", "copilotkit.css");
    const bundle = fs.readFileSync(bundlePath, "utf8");
    const css = fs.readFileSync(cssPath, "utf8");

    assert.equal(bundle.includes("luvelo-af-1-dev"), false);
    assert.equal(bundle.includes("AGUIAdapter/RunAgent"), false);
    assert.equal(bundle.includes("[A2UI DEBUG]"), false);
    assert.equal(bundle.includes("[A2UI SURFACE DEBUG]"), false);
    assert.equal(bundle.includes("GetPatientDetailsAPI"), false);
    assert.equal(bundle.includes("OpenUIResponse"), false);
    assert.equal(bundle.includes("readOpenUI"), false);
    assert.equal(bundle.includes("openUILibrary"), false);
    assert.equal(bundle.includes("openui-lang"), false);

    assert.equal(bundle.includes(CATALOG_ID), true);
    assert.equal(bundle.includes("lv-a2ui-response"), true);
    assert.equal(bundle.includes("ClinicalList"), true);
    assert.equal(css.includes(".lv-a2ui-response"), true);
    assert.equal(css.includes(".lv-gen-chart-container"), true);
    assert.equal(css.includes(".lv-gen-clinical-list"), true);

    assert.equal(bundle.includes("CopilotKitEmbed"), true);
    assert.equal(bundle.includes("mountValidation"), true);
    assert.equal(bundle.includes("unmountValidation"), true);
    assert.equal(bundle.includes("e.mount="), true);
    assert.equal(bundle.includes("e.unmount="), true);
    assert.equal(bundle.includes("e.setContext="), true);
    assert.equal(bundle.includes("e.getOpenUIPrompt="), true);
    assert.equal(bundle.includes("openGenerativeUI:"), true);
    assert.equal(bundle.includes("designSkill:"), true);
    assert.equal(bundle.includes("#BE1230"), true);
    assert.equal(bundle.includes("Clinical KPI Metric Grid"), true);
    assert.equal(bundle.includes("Patient Profile Card (with SVG Portrait/Avatar Image)"), true);
    assert.equal(bundle.includes("generateSandboxedUi"), true);
    assert.equal(bundle.includes("open-generative-ui"), true);
    assert.equal(bundle.includes("https://api.cloud.copilotkit.ai/copilotkit/v1"), true);
});

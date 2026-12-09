# React + TypeScript + Vite

## CopilotKit Cloud attachments

Chat attachments are read as Base64 in the browser and passed through
CopilotKit's `attachments.onUpload` handler. CopilotKit converts these into
AG-UI multimodal content parts and sends them with the chat request through the
configured CopilotKit Cloud provider. Attachment analysis therefore depends on
the configured Cloud agent and its model's supported file modalities and
formats; this client does not call a separate Luvelo REST or WebSocket service
as a fallback.

Voice transcription is unavailable in this Cloud-only build. The microphone
control reports that limitation; it does not send audio to an external
transcription endpoint.

## Open Generative UI

The installed CopilotKit SDK discovers Open Generative UI from its authenticated
runtime `/info` response. When that response advertises
`openGenerativeUIEnabled: true`, the SDK registers `generateSandboxedUi` and its
built-in sandboxed-iframe renderers. This app does not force-enable the
capability. Whether CopilotKit Cloud enables it for this runtime/account must be
confirmed with the authenticated runtime response or CopilotKit support.

If the tool is missing, inspect the `/info` request made by the SDK using the
same provider authentication as chat. A failed `/info` request (including an
HTTP 500) means capability discovery failed; it does not establish that the
feature is disabled. Do not use an unauthenticated probe or hardcode the
frontend capability flag.

The app routing context keeps existing outpatient and clinical workflows on
A2UI, reserves Open Generative UI for explicit visualization requests, and
leaves general conversation as text. The legacy inline OpenUI renderer remains
available for previously generated content.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## OutSystems embed

Replace the `OpenGuiTest` OnReady JavaScript with
[`outsystems/OpenGuiTest-OnReady.js`](./outsystems/OpenGuiTest-OnReady.js).
It mounts the existing `copilotkit-container` with the fixed CopilotKit Cloud
endpoint and cleans up the React root when OutSystems removes the screen.
Do not pass an `agentUrl`.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

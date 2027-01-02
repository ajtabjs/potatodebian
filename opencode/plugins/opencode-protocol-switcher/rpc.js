export const modes = new Map([
  ["default", { title: "Use provider default" }],
  ["chat", { title: "OpenAI Chat Completions", path: "/chat/completions", adapter: "openai-compatible" }],
  ["responses", { title: "OpenAI Responses", path: "/responses", adapter: "openai-compatible/responses" }],
  ["anthropic", { title: "Anthropic Messages", path: "/messages", adapter: "anthropic-compatible" }],
])
const string = { type: "string" }
const object = (properties) => ({
  type: "object", properties, required: Object.keys(properties), additionalProperties: false,
})
export const rpc = {
  id: "opencode-protocol-switcher",
  methods: {
    current: { input: object({ providerID: string, modelID: string }),
      output: object({ available: { type: "boolean" }, mode: string }) },
    change: { input: object({ providerID: string, modelID: string, mode: string }),
      output: object({ ok: { type: "boolean" }, message: string }) },
  },
  events: {},
}

import { Plugin } from "@opencode/plugin"
import { readFileSync, statSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"

// Loads the Zyon operating instruction only when a gated model handles the
// request. The instruction lives outside AGENTS.md so OpenCode's ambient
// discovery never injects it for other models.
//
// Targets are matched against `provider/model`. An entry without a slash is
// matched as a substring of the model ID instead.
//
// Options (all optional, set via the object form in opencode.json(c)):
//   { "package": "./plugins/zyon-model-gate", "options": { "path": "...", "targets": ["..."] } }

const DEFAULT_PATH = join(homedir(), "ZYON.md")
const DEFAULT_TARGETS = ["logfare/deepseek-v4.1-flash", "opencode/deepseek-v4.1-flash-free"]
const OPEN_TAG = "<zyon_operating_instruction>"
const CLOSE_TAG = "</zyon_operating_instruction>"

export default Plugin.define({
  id: "zyon.model-gate",
  async setup(ctx) {
    const options = (ctx.options ?? {}) as { path?: unknown; targets?: unknown }

    const rawPath = typeof options.path === "string" && options.path.length > 0 ? options.path : DEFAULT_PATH
    const path = rawPath.startsWith("~/") ? join(homedir(), rawPath.slice(2)) : rawPath
    const configured = Array.isArray(options.targets)
      ? options.targets.filter((t): t is string => typeof t === "string")
      : DEFAULT_TARGETS
    const targets = (configured.length > 0 ? configured : DEFAULT_TARGETS).map((t) => t.toLowerCase())

    let cache: { mtimeMs: number; text: string } | undefined

    const read = (): string | undefined => {
      try {
        const { mtimeMs } = statSync(path)
        if (cache && cache.mtimeMs === mtimeMs) return cache.text
        const text = readFileSync(path, "utf8")
        cache = { mtimeMs, text }
        return text
      } catch {
        return undefined
      }
    }

    const matches = (providerID: string | undefined, modelID: string | undefined): boolean => {
      if (!modelID) return false
      const qualified = `${providerID ?? ""}/${modelID}`.toLowerCase()
      const bare = modelID.toLowerCase()
      return targets.some((target) => (target.includes("/") ? target === qualified : bare.includes(target)))
    }

    await ctx.session.hook("context", (event) => {
      if (!matches(event.model?.providerID, event.model?.id)) return
      const text = read()
      if (!text) return
      event.system.push({ type: "text", text: `${OPEN_TAG}\n${text}\n${CLOSE_TAG}` })
    })
  },
})

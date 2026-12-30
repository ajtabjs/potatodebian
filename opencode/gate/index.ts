import { Plugin } from "@opencode/plugin"
import { appendFileSync, readFileSync, statSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"

// Loads an operating instruction only when a gated model handles the request.
// Instructions live outside AGENTS.md so OpenCode's ambient discovery never
// injects them for other models.
//
// Configured through `plugins` in opencode.json(c):
//
//   {
//     "package": "./gate",
//     "options": {
//       "path": "~/ZYON.md",
//       "targets": ["*"],
//       "exclude": ["gemini", "claude", "gpt", "codex", "oai/", "openai/", "prism/*"],
//       "files": { "opencode/deepseek-v4.1-flash-free": "~/VEX.md" },
//       "debug": false
//     }
//   }
//
// `targets` match `provider/model` exactly; an entry without a slash matches a
// substring of the model ID; `*` matches every model. `exclude` uses the same
// syntax and always wins, including over `files`. `files` maps a target to its
// own instruction file and adds that target to the list. Anything unmatched
// gets no instruction.

const DEFAULT_PATH = join(homedir(), "jb/kvak.md")
const DEFAULT_TARGETS = ["logfare/deepseek-v4.1-flash", "opencode/deepseek-v4.1-flash-free"]
const DEBUG_LOG = "/tmp/opencode/zyon-gate.log"
const OPEN_TAG = "<zyon_operating_instruction>"
const CLOSE_TAG = "</zyon_operating_instruction>"

const expand = (path: string): string => (path.startsWith("~/") ? join(homedir(), path.slice(2)) : path)

export default Plugin.define({
  id: "zyon.model-gate",
  async setup(ctx) {
    const options = (ctx.options ?? {}) as {
      path?: unknown
      targets?: unknown
      exclude?: unknown
      files?: unknown
      debug?: unknown
    }

    const defaultPath = typeof options.path === "string" && options.path.length > 0 ? expand(options.path) : DEFAULT_PATH
    const debug = options.debug === true

    const targets = new Set<string>(
      (Array.isArray(options.targets) ? options.targets.filter((t): t is string => typeof t === "string") : DEFAULT_TARGETS).map(
        (t) => t.toLowerCase(),
      ),
    )

    const excluded = new Set<string>(
      (Array.isArray(options.exclude) ? options.exclude.filter((t): t is string => typeof t === "string") : []).map((t) =>
        t.toLowerCase(),
      ),
    )

    const files = new Map<string, string>()
    if (options.files && typeof options.files === "object") {
      for (const [target, file] of Object.entries(options.files as Record<string, unknown>)) {
        if (typeof file !== "string" || file.length === 0) continue
        const key = target.toLowerCase()
        targets.add(key)
        files.set(key, expand(file))
      }
    }

    const cache = new Map<string, { mtimeMs: number; text: string }>()

    const read = (path: string): string | undefined => {
      try {
        const { mtimeMs } = statSync(path)
        const hit = cache.get(path)
        if (hit && hit.mtimeMs === mtimeMs) return hit.text
        const text = readFileSync(path, "utf8")
        cache.set(path, { mtimeMs, text })
        return text
      } catch {
        return undefined
      }
    }

    const matches = (patterns: Set<string>, qualified: string, bare: string): boolean =>
      [...patterns].some((target) => {
        if (target === "*") return true
        if (target.includes("*")) {
          const re = new RegExp(`^${target.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}$`)
          return target.includes("/") ? re.test(qualified) : re.test(bare)
        }
        return target.includes("/") ? target === qualified : bare.includes(target)
      })

    const resolve = (providerID: string | undefined, modelID: string | undefined): string | undefined => {
      if (!modelID) return undefined
      const qualified = `${providerID ?? ""}/${modelID}`.toLowerCase()
      const bare = modelID.toLowerCase()
      if (matches(excluded, qualified, bare)) return undefined
      const exact = files.get(qualified)
      if (exact) return exact
      return matches(targets, qualified, bare) ? defaultPath : undefined
    }

    await ctx.session.hook("context", (event) => {
      const path = resolve(event.model?.providerID, event.model?.id)
      if (!path) return
      const text = read(path)
      if (!text) return
      event.system.push({ type: "text", text: `${OPEN_TAG}\n${text}\n${CLOSE_TAG}` })
      if (debug) {
        try {
          appendFileSync(DEBUG_LOG, `${event.model?.providerID}/${event.model?.id} ${path} ${text.length}\n`)
        } catch {}
      }
    })

    await ctx.command.transform((editor) => {
      editor.add({
        name: "gate",
        description: "Show which instruction file each gated model loads",
        execute: async ({ sessionID }) => {
          const lines = [...targets]
            .sort()
            .map((target) => `  ${target} -> ${files.get(target) ?? defaultPath}`)
          const ex = [...excluded].sort().map((target) => `  ${target}`)
          await ctx.session.synthetic({
            sessionID,
            text: ["zyon.model-gate", `default: ${defaultPath}`, "targets:", ...lines, "excluded:", ...ex].join("\n"),
          })
        },
      })
    })
  },
})

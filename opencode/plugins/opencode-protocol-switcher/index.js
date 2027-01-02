import { readFileSync } from "node:fs"
import { writeFile, rename, rm } from "node:fs/promises"
import { randomUUID } from "node:crypto"
import { homedir } from "node:os"
import { join } from "node:path"
import { modes, rpc } from "./rpc.js"

const prefix = "@opencode/ai/providers/"
const supported = new Set([...modes.values()].filter((mode) => mode.adapter).map((mode) => prefix + mode.adapter))
const path = join(process.env.XDG_CONFIG_HOME || join(homedir(), ".config"), "opencode", "protocol-switcher.json")
const modelKey = ({ providerID, modelID }) => JSON.stringify([providerID, modelID])
const reply = (ok, message) => ({ ok, message })
let writes = Promise.resolve()

function read() {
  try {
    const data = JSON.parse(readFileSync(path, "utf8"))
    return new Map(Object.entries(data))
  } catch (error) {
    if (error.code === "ENOENT") return new Map()
    throw error
  }
}

async function save(entries) {
  const temp = path + "." + randomUUID() + ".tmp"
  try {
    await writeFile(temp, JSON.stringify(Object.fromEntries(entries), null, 2) + "\n", { flag: "wx" })
    await rename(temp, path)
  } finally {
    await rm(temp, { force: true }).catch(() => {})
  }
}

export default {
  id: rpc.id,
  async setup(ctx) {
    const eligible = new Set()
    await ctx.model.transform((editor) => {
      eligible.clear()
      let choices
      try { choices = read() } catch { choices = new Map() }
      for (const { provider, models } of editor.provider.list()) {
        for (const [modelID, model] of models) {
          const baseURL = model.settings?.baseURL ?? provider.settings?.baseURL
          if (!supported.has(model.package ?? provider.package) || !URL.canParse(baseURL)) continue
          if (!["http:", "https:"].includes(new URL(baseURL).protocol)) continue
          const key = modelKey({ providerID: model.providerID ?? provider.id, modelID })
          eligible.add(key)
          const mode = modes.get(choices.get(key))
          if (mode?.adapter) editor.update(model.providerID ?? provider.id, modelID, (draft) => {
            draft.package = prefix + mode.adapter
          })
        }
      }
    })

    await ctx.rpc.register(rpc, {
      async current(model) {
        await ctx.model.list()
        const key = modelKey(model)
        return { available: eligible.has(key), mode: read().get(key) ?? "default" }
      },
      change(input) {
        const next = writes.catch(() => {}).then(async () => {
          await ctx.model.list()
          const key = modelKey(input)
          const mode = modes.get(input.mode)
          if (!eligible.has(key) || !mode) return reply(false, "Select a compatible gateway model first.")
          const choices = read()
          if (mode.adapter) choices.set(key, input.mode)
          else choices.delete(key)
          await save(choices)
          try {
            await ctx.model.reload()
          } catch {
            return reply(false, "Protocol saved. Reload OpenCode to apply it.")
          }
          return reply(true, input.modelID + " · " + mode.title)
        }).catch(() => reply(false, "Could not update the protocol selection."))
        writes = next
        return next
      },
    })
  },
}





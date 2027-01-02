import { modes, rpc } from "./rpc.js"

async function switchProtocol(ctx) {
  const { dialog, toast, model } = ctx.ui
  const current = model.current()
  if (!current) {
    await dialog.alert({ title: "Switch model protocol", message: "Select a gateway model in /models first." })
    return
  }
  const { providerID, modelID } = current
  const input = { providerID, modelID }
  const options = ctx.location ? { location: { directory: ctx.location.directory } } : undefined
  try {
    const client = ctx.client.rpc(rpc)
    const active = await client.current(input, options)
    if (!active.available) {
      await dialog.alert({ title: "Switch model protocol", message: "Select an OpenAI- or Anthropic-compatible gateway model first." })
      return
    }
    const mode = await dialog.select({
      title: "Protocol for " + modelID,
      current: active.mode,
      options: [...modes].map(([value, entry]) => ({
        title: entry.title, description: entry.path, value,
      })),
    })
    if (mode === undefined || mode === active.mode) return
    const result = await client.change({ ...input, mode }, options)
    toast.show({ message: result.message, variant: result.ok ? "success" : "error" })
  } catch {
    toast.show({ message: "Could not load the protocol switcher from the OpenCode service.", variant: "error" })
  }
}

export default {
  id: rpc.id,
  setup(ctx) {
    return ctx.ui.slot({
      append: "app",
      render: () => {
        ctx.keymap.layer(() => ({
          mode: "global",
          commands: [{
            id: "protocol-switcher.open", title: "Switch model protocol", palette: true,
            slash: { name: "switchprotocol" },
            run: () => switchProtocol(ctx),
          }],
        }))
        return null
      },
    })
  },
}

# opencode

Config for a model-gated instruction file. The Zyon operating instruction only
loads when one of the gated models handles the request.

## Files

| File | Goes to |
| --- | --- |
| `ZYON.md` | `~/ZYON.md` |
| `plugins/zyon-model-gate.ts` | `~/.config/opencode/plugins/zyon-model-gate.ts` |

`opencode.jsonc` is not tracked here because it holds provider API keys.

## Install

```sh
cp ZYON.md ~/ZYON.md
mkdir -p ~/.config/opencode/plugins
cp plugins/zyon-model-gate.ts ~/.config/opencode/plugins/
```

No `AGENTS.md` should exist at `~/AGENTS.md` or `~/.config/opencode/AGENTS.md`.
The instruction is deliberately named `ZYON.md` so OpenCode's ambient discovery
does not load it for every model.

## Gate

`zyon-model-gate.ts` hooks the `context` event and appends `ZYON.md` to the
system parts only when the request model matches:

- `logfare/deepseek-v4.1-flash`
- `opencode/deepseek-v4.1-flash-free`

Any other model runs with no instruction. Edit `DEFAULT_TARGETS` in the plugin
to change the list. The file is re-read when its mtime changes, so edits apply
on the next request without a restart.

The instruction path resolves from `$HOME` at runtime (`~/ZYON.md`), so the
plugin works on a machine with a different username. Override it with
`options.path`; a leading `~/` there is expanded too.

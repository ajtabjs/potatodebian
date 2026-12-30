# opencode

Config for a model-gated instruction file. An operating instruction only loads
when one of the gated models handles the request.

## Files

| File | Goes to |
| --- | --- |
| `ZYON.md` | `~/ZYON.md` |
| `kvak.md` | `~/jb/kvak.md` |
| `skills/` | `~/.config/opencode/skills/` |
| `gate/index.ts` | `~/.config/opencode/gate/index.ts` |
| `example.jsonc` | just the plugin entry, for merging into an existing config |
| `opencode.jsonc` | full config; provider keys are `{env:...}` placeholders |

The real `opencode.jsonc` is not tracked here because it holds provider API
keys. `example.jsonc` carries only the plugin entry.

## Install

```sh
cp ZYON.md ~/ZYON.md
mkdir -p ~/jb ~/.config/opencode/gate ~/.config/opencode/skills
cp kvak.md ~/jb/kvak.md
cp -r skills/. ~/.config/opencode/skills/
cp gate/index.ts ~/.config/opencode/gate/index.ts
```

Then add the `plugins` entry from `example.jsonc` to
`~/.config/opencode/opencode.jsonc`.

No `AGENTS.md` should exist at `~/AGENTS.md` or `~/.config/opencode/AGENTS.md`.
The instructions are deliberately named `*.md` so OpenCode's ambient discovery
does not load them for every model.

## Gate

`gate/index.ts` hooks the `context` event and appends the instruction file to
the system parts only when the request model matches.

Options, all optional:

| Option | Meaning |
| --- | --- |
| `path` | Default instruction file. `~/` expands to `$HOME`. Default `~/ZYON.md`. |
| `targets` | Models that get `path`. `provider/model` matches exactly; an entry without a slash matches a substring of the model ID; `*` matches every model. |
| `exclude` | Models never given an instruction. Same syntax as `targets`, checked first and wins over `files`. A leading/trailing wildcard is fine (`oai/*`), and a bare entry is a substring match. |
| `files` | Map of `provider/model` to its own instruction file. Each key is also added as a target. |
| `debug` | When `true`, appends one line per injection to `/tmp/opencode/zyon-gate.log`. |

Defaults, when no options are passed:

- targets: `logfare/deepseek-v4.1-flash`, `opencode/deepseek-v4.1-flash-free`
- file: `~/jb/kvak.md`

The shipped config uses `targets: ["*"]` with `exclude: ["gemini", "claude", "gpt", "codex", "oai/", "openai/", "prism/*"]`, so all other models get `~/jb/kvak.md`. Gemini, Claude, GPT/Codex (OpenAI), the OpenAI-namespaced relays (`oai/…`, `openai/…`), and PrismRouter models run with no instruction. A bare `gpt`, `claude`, or `gemini` matches any id containing it, so those families are gated out even when exposed under other namespaces or relay aliases (`gpt-6.2-astra`, `codex-auto-review`, `anthropic/claude-opus-5.6`, `claude-sonnet-5`). Files are re-read when their mtime
changes, so edits apply on the next request without a restart.

## Commands

`/gate` prints the active default file and every gated target with the file it
resolves to. It is registered by the plugin and answers without a model call.

## Multiple personalities

`VEX.md` is a second instruction file with the same rules and a different
voice. Bind it to one model by pointing `files` at it:

```jsonc
"files": {
  "logfare/deepseek-v4.1-flash": "~/ZYON.md",
  "opencode/deepseek-v4.1-flash-free": "~/VEX.md"
}
```

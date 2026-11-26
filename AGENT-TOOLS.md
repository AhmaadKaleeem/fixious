# Agent tools

## Codex plugins

This repository exposes two repo-scoped Codex plugins through
`.agents/plugins/marketplace.json` and enables them in `.codex/config.toml`:

- [Ponytail](https://github.com/DietrichGebert/ponytail) for concise engineering
  workflows. Its lifecycle hooks require Node.js and should be reviewed and
  trusted in Codex before they run.
- [Matt Pocock skills](https://github.com/mattpocock/skills) for engineering
  workflows and reusable skills.

Codex only loads project settings after the repository is trusted. Restart Codex
from this repository to discover and refresh its marketplace plugins.

## DeepSeek Harness

[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) is a separate,
experimental agent runtime, not a Fixious application dependency or a Codex
plugin. Its upstream repository offers a local Web UI through:

```sh
npx @deepseek-ai/dsh web
```

Use it only for local development experiments. Review its safety notice and any
plugins or commands before use; do not give it access to real civic reports,
personal information, production credentials, or production systems. It is in
developer preview and should not be added to Fixious deployment dependencies
without a separate architecture decision.

# Agent tools and skill use

This file records what is available in the current Fixious workspace and when it is useful. Skills are optional task procedures; shared project requirements live in `AGENTS.md` and `docs/engineering/`.

## Invocation

Use the host's native skill mechanism and check that the skill is available in that host before relying on it.

| Host | Explicit invocation |
|---|---|
| Codex | `$skill-name` (or select it through the skills UI). Codex plugin skills may use the plugin's displayed name. |
| Claude Code | `/<skill-name>` for an installed skill. |
| Antigravity | `/<skill-name>` for a discovered skill. |

Codex discovers `AGENTS.md` files from the repository root through the working directory. Antigravity discovers root workspace rules; directory-scoped rules can apply when working in that directory, depending on the Antigravity surface. The root guide also points agents to backend guidance when needed. Claude Code loads `CLAUDE.md` files when present, so this repository explicitly imports the shared root `AGENTS.md` from `CLAUDE.md`; `backend/CLAUDE.md` imports backend `AGENTS.md` only when work enters that directory. This keeps task-specific references out of always-loaded context.

Impeccable's agent workflow is `/impeccable <command>` (for example, `/impeccable init`). Its bundled Windows helper can run supported utility commands such as `.agents/skills/impeccable/scripts/impeccable.cmd context`; `init` is an agent-chat workflow, not a terminal command. Graphify's installed executable uses `graphify extract . --code-only` for local code extraction and `graphify cluster-only . --no-label` for a report without model-based labeling. `/graphify .` is not a command supported by the installed executable.

## Available locally

| Resource | Observed status | Use |
|---|---|---|
| Impeccable | Skill files exist in the workspace and host skill folders. | Design context, UI design work, and design critique. Follow `DESIGN.md`; Impeccable defaults do not approve pending Fixious decisions. |
| Ponytail | Repo-scoped Codex plugin is enabled in `.codex/config.toml`; its skill is available in this environment. | Concise implementation, review, and complexity reduction. Its supported levels are `lite`, `full`, and `ultra`; use it for coding tasks, not as a replacement for product requirements. |
| Matt Pocock skills | Repo-scoped Codex plugin is enabled in `.codex/config.toml`; relevant engineering skills are available in this environment. | Use the matching focused skill for code review, module design, domain modeling, research, TDD, or PR writing. |
| 32 workspace skills | Present under `.agents/skills/`; 31 have provenance/hashes in `skills-lock.json`. The directory is ignored by Git. | See [`docs/agent-skills-inventory.md`](docs/agent-skills-inventory.md). `impeccable` is locally present but not in the lock file. Check the current host's skill list before invoking. |
| Graphify CLI | `graphify` 0.9.71 is on this machine's PATH. The Graphify Labs skill is not present in the workspace skill set. A separate global `gsd-graphify` helper targets GSD's `.planning/graphs/` workflow. | Generate and query a code graph with the installed CLI; no installation is needed for the commands above. |

These local availability details are not guaranteed on a clean clone. `skills-lock.json` records provenance and hashes, but the ignored skill files and local plugin caches are not distributed with this repository.

## Task routing

| Task | Reach for |
|---|---|
| UI design, frontend behavior, accessibility | `impeccable`, then `frontend-ui-engineering` or `accessibility-engineering` as needed. Keep the approved identity and open decisions in view. |
| GSAP motion | Read `.agents/skills/gsap-core/SKILL.md`; add `gsap-timeline`, `gsap-scrolltrigger`, `gsap-react`, `gsap-utils`, or `gsap-performance` when that API is involved. Use `gsap-utils` for GSAP helper utilities, not as a substitute for core or ScrollTrigger guidance. |
| Three.js animation | Read `.agents/skills/threejs-animation/SKILL.md` and the relevant `threejs-*` guides for rendering, interaction, assets, and performance. Confirm the package is available before writing Three.js code; the frontend currently uses GSAP/ScrollTrigger and does not declare Three.js. |
| Backend/API boundaries | `api-and-interface-design`, `incremental-implementation`, or `source-driven-development` when framework facts need checking. |
| Database/security implementation | `security-and-hardening`; use `security-audit` for a focused security review or explicitly requested full audit. |
| Tests | `test-driven-development` when test-first work is requested; use `browser-testing-with-devtools` for a browser workflow. |
| Codebase exploration | Graphify CLI for code relationships; `context-engineering` for task context. Read source and specifications to confirm graph findings. |
| Code review | `code-review-and-quality` or the configured Matt Pocock/Ponytail workflows; avoid running overlapping reviews without a reason. |
| Documentation or decisions | `documentation-and-adrs`; keep product requirements in the PRD and preserve proposal/decision status. |

## Generated code map

The installed `graphify` CLI writes local code-map outputs to the ignored `graphify-out/` directory. The GSD graphify helper writes its graph, HTML view, and report to `.planning/graphs/`; that generated directory is also ignored. These code maps are navigation aids, not product or architecture sources. Use them to explore code relationships, then verify findings in source. Refresh CLI output after code changes with `graphify update .`; use `graphify cluster-only . --no-label` when a report refresh without model-based community labels is needed.

## Referenced resources

| Resource | Classification and Fixious relevance |
|---|---|
| [Impeccable](https://github.com/pbakaus/impeccable) | Installed skill. Relevant to design work; subordinate to the confirmed Fixious identity and pending-decision register. |
| [Ponytail](https://github.com/DietrichGebert/ponytail) | Installed/configured Codex plugin. Useful for focused engineering; overlaps with code simplification and review skills. |
| [Matt Pocock Skills](https://github.com/mattpocock/skills) | Installed/configured Codex plugin. Relevant focused engineering workflows; some overlap with workspace skills. |
| [Addy Osmani Agent Skills](https://github.com/addyosmani/agent-skills) | Source of most locked workspace skills. Their concise workflow coverage is useful; avoid loading unrelated skills. |
| [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) | Research/reference only; an open-source, plugin-based agent runtime in developer preview. Its `npx @deepseek-ai/dsh web` command launches a local web UI. It is not a Fixious dependency or installed skill, and no project need justifies adding it now. |
| [Learn Harness Engineering, Lecture 02](https://walkinglabs.github.io/learn-harness-engineering/en/lectures/lecture-02-what-a-harness-actually-is/) | Reference material. Its instructions/tools/environment/state/feedback model informs the repository setup; it is not a skill to install. |
| [Graphify](https://github.com/Graphify-Labs/graphify) | CLI installed, skill absent. Useful for navigating the starter code; the generated graph does not imply a need to restructure it. |
| [Cloudflare Security Audit Skill](https://github.com/cloudflare/security-audit-skill) | Installed as `security-audit` in the locked workspace skills. Its full workflow maps trust boundaries, hunts and independently validates candidates, and produces structured findings. Use it for security-sensitive review or an explicitly requested full audit. |
| [Taste Skill](https://github.com/leonxlnx/taste-skill) | Installed as `design-taste-frontend`; focuses on art direction, visual references, and browser checks. Useful for relevant frontend work, but its broad style defaults must yield to Fixious's design contract. |
| [Hallmark](https://github.com/nutlope/hallmark) | Not installed. Anti-slop design critique overlaps Impeccable, Taste, and `DESIGN.md`; no current need to add it. |

The harness reference describes five parts: instructions, tools, environment, state, and feedback. This repository now documents the first four and points to existing verification scripts for feedback; it has no root CI or unified verification command yet.

The local `.impeccable/config.local.json` records detector-hook consent as accepted, and `.agents/hooks.json` wires Impeccable's detector to supported edit tools and the stop event. Keep the Fixious rule documents as the pre-work source of truth; the detector is a post-edit check, not a replacement for loading design rules before work.

Existing `.claude/agents/` and `.cursor/agents/` files and the OpenCode Impeccable command are tool-specific design helpers. They remain in place; the shared engineering rules stay in `AGENTS.md` and its linked references.

Do not install a skill, plugin, runtime, or dependency as part of an ordinary task. Ask only when a task genuinely requires an unavailable tool.

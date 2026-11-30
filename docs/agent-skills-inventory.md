# Workspace skill inventory

The core skills listed below are present under the ignored `.agents/skills/` directory. The local collection also includes GSAP and Three.js guides listed in the motion section; these skill files are machine-local and are not delivered by Git. `skills-lock.json` records pinned sources for locked skills, while local skills may be absent from the lock. Check the current host and files before relying on any guide.

| Skill | Use when |
|---|---|
| `accessibility-engineering` | Reviewing or implementing accessibility requirements. |
| `antislop-copywriting` | Removing generic or unsupported interface copy. |
| `api-and-interface-design` | Defining an API or module boundary. |
| `browser-testing-with-devtools` | Verifying a real browser workflow. |
| `ci-cd-and-automation` | Changing build, CI, or automation workflows. |
| `code-review-and-quality` | Reviewing code for correctness and maintainability. |
| `code-simplification` | Reducing unnecessary complexity in existing code. |
| `constraint-driven-development` | Working under explicit constraints or acceptance limits. |
| `context-engineering` | Organizing project instructions and task context. |
| `copywriting` | Writing user-facing product or marketing copy. |
| `copywriting-hooks` | Developing short attention-grabbing copy when appropriate. |
| `debugging-and-error-recovery` | Investigating a broken behavior or failed workflow. |
| `deprecation-and-migration` | Planning or implementing a migration or deprecation. |
| `design-taste-frontend` | Designing or reviewing a frontend surface; apply Fixious design constraints first. |
| `documentation-and-adrs` | Writing or changing technical documentation and decision records. |
| `doubt-driven-development` | Checking assumptions in unfamiliar or high-impact work. |
| `frontend-ui-engineering` | Building or changing frontend UI. |
| `git-workflow-and-versioning` | Performing non-trivial branch, history, or release work. |
| `idea-refine` | Exploring and sharpening a product or implementation idea. |
| `impeccable` | Running Impeccable's supported product/design workflows. |
| `incremental-implementation` | Delivering a change in small, verifiable steps. |
| `interview-me` | Gathering missing user decisions through focused questions. |
| `observability-and-instrumentation` | Adding or investigating logs, metrics, traces, or operational signals. |
| `performance-optimization` | Measuring and improving a real performance bottleneck. |
| `planning-and-task-breakdown` | Breaking a substantial task into executable steps. |
| `security-and-hardening` | Applying security protections to implementation work. |
| `security-audit` | Conducting the Cloudflare-style security audit workflow when explicitly warranted. |
| `shipping-and-launch` | Preparing a verified change for release. |
| `source-driven-development` | Checking version-sensitive behavior against primary documentation. |
| `spec-driven-development` | Implementing against an explicit product or technical spec. |
| `test-driven-development` | Building behavior test-first when the task calls for it. |
| `using-agent-skills` | Finding and selecting a relevant installed skill. |

## Motion skill guides

Use only the guide that matches the animation technique in scope. GSAP and ScrollTrigger are already used by the frontend; Three.js is not currently declared as a frontend dependency.

| Skill guide | Use when |
|---|---|
| `gsap-core` | GSAP tweens, easing, responsive motion, and reduced-motion handling. |
| `gsap-timeline` | Coordinating a sequenced entrance or transition. |
| `gsap-scrolltrigger` | Scroll-linked animation, pinning, or section handoffs. |
| `gsap-react` | Integrating GSAP with React lifecycle and cleanup. |
| `gsap-utils` | Using GSAP helper functions such as `clamp`, `mapRange`, `normalize`, or `toArray`. |
| `gsap-performance` | Reviewing animation cost, rendering, and performance. |
| `threejs-animation` | Animating Three.js objects, clips, bones, or morph targets. Read other `threejs-*` guides only for the specific renderer, asset, interaction, or performance need. |

The provenance, pinned source revisions, and hashes are in `skills-lock.json`; consult it rather than copying those values into another inventory.

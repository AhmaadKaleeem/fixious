# Shared engineering principles

These principles apply to every Fixious task and every coding agent.

## Engineering fundamentals

Understand the problem and why an approach fits before choosing a pattern, library, or framework. Optimize for correctness, clarity, and maintainability.

## Coding principles

1. **Keep the main path easy to follow.** Validate early, use early returns, and avoid nesting that hides the operation.
2. **Name intent.** Prefer business terms over vague names such as `data`, `result`, `item`, and `temp`.
3. **Set boundaries around external systems.** Translate provider formats at the boundary into application-owned types.
4. **Constrain invalid states.** Use meaningful models, validation, database constraints, and explicit states.
5. **Separate decisions from actions.** Keep business rules distinguishable from persistence, notifications, and external calls.
6. **Make errors useful and safe.** Use predictable errors and codes; do not expose implementation details or secrets to clients.
7. **Keep changes focused.** Avoid unrelated features, refactors, formatting, and architecture changes.

## Agent principles

1. **Think before coding.** Surface assumptions and conflicts. Ask about material gaps, present real trade-offs, and push back on needless complexity.
2. **Choose simplicity first.** Build the smallest complete solution; avoid speculative features, needless abstractions, and framework-building.
3. **Make surgical changes.** Touch relevant files only, preserve unfamiliar code and comments, follow local conventions, and report unrelated problems.
4. **Work toward verifiable outcomes.** Identify success criteria, verify the changed behavior at the right level, and state what was and was not checked.

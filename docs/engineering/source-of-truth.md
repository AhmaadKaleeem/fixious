# Fixious document ownership and precedence

This document sets the reading order when Fixious documents overlap. It does not approve pending product or design choices.

## Sources by subject

| Subject | Authority | Owns |
|---|---|---|
| Product purpose, users, requirements, scope, acceptance, exclusions | [`../PRD.md`](../PRD.md) | What Fixious must do and what is included in each delivery. |
| Architecture, module boundaries, API contracts, security design and implementation decisions | [`../Fixious_Product_Requirements_and_System_Design.docx`](../Fixious_Product_Requirements_and_System_Design.docx) | How the product is intended to be built. Its pending choices remain pending. |
| Relational schema, constraints, indexes and migration requirements | [`../db.md`](../db.md) | The detailed persistence design, within product and system-design constraints. |
| Visual identity, UI behavior, content, accessibility and frontend interaction rules | [`../../DESIGN.md`](../../DESIGN.md) | How supported product behavior is presented and interacted with. |
| Design approval state | [`../../DESIGN-DECISION-REGISTER.md`](../../DESIGN-DECISION-REGISTER.md) | Whether a design choice is locked, proposed, future, or needs clarification. It does not replace DESIGN.md's detailed rules. |

## Conflict rules

1. The PRD wins over every other document on product behavior, priority, scope and acceptance. Update it first when product scope changes.
2. System design must implement the PRD. The PRD does not prescribe architecture unless it states a product constraint.
3. The database specification must implement both the PRD and system design. For field-level persistence detail, use db.md; if its schema changes product behavior or contradicts an approved API/domain contract, resolve the conflict in the higher-level source first.
4. DESIGN.md governs visual and interaction treatment only where it matches supported product behavior. PRD, API and domain contracts determine what the interface may claim or let a user do.
5. The design register determines approval status. A proposal in DESIGN.md remains unapproved when the register says Proposed or Needs clarification.
6. `README.md`, `PRODUCT.md`, `docs/design-audit.md`, this document and generated code maps are navigation, summary or analysis artifacts; they do not override the sources above.
7. `AGENTS.md` files route agents to relevant sources; they are not product, API or schema specifications.

When changing an authoritative decision, update its owning source and then reconcile dependent documents. Record unresolved conflicts rather than silently choosing a winner outside this hierarchy.

## Sharing limitation

In this workspace, `docs/db.md` is ignored by Git and the system-design DOCX is untracked. Both are readable locally but will be absent from a clean clone unless deliberately added to version control or replaced with tracked equivalents. Until that is addressed, do not describe either as a team-shared implementation authority. The existing `.gitignore` is not changed here.

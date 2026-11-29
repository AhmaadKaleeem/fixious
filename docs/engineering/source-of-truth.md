# Fixious document ownership and precedence

This document sets the reading order when Fixious documents overlap. It does not approve pending product or design choices.

## Sources by subject

| Subject | Authority | Owns |
|---|---|---|
| Product purpose, users, requirements, scope, acceptance, exclusions | [`../PRD.md`](../PRD.md) | What Fixious must do and what is included in each delivery. |
| Architecture, module boundaries, API contracts, security design and implementation decisions | [`../../SYSTEM_DESIGN.md`](../../SYSTEM_DESIGN.md) | How the product is intended to be built. Its open implementation choices remain explicit. |
| Relational schema, constraints, indexes and migration requirements | [`../db.md`](../db.md) | The detailed persistence design, within product and system-design constraints. |
| Visual identity, UI behavior, content, accessibility and frontend interaction rules | [`../../DESIGN.md`](../../DESIGN.md) | How supported product behavior is presented and interacted with. |
| Design approval state | [`../../DESIGN-DECISION-REGISTER.md`](../../DESIGN-DECISION-REGISTER.md) | Whether a design choice is locked, proposed, future, or needs clarification. It does not replace DESIGN.md's detailed rules. |

## Conflict rules

1. The PRD wins over every other document on product behavior, priority, scope and acceptance. Update it first when product scope changes.
2. SYSTEM_DESIGN.md implements the PRD and owns architecture/API choices. It cannot redefine product behavior or scope.
3. db.md implements the PRD and system design. It owns relational schema, constraints and database transaction details; schema decisions must not contradict approved behavior.
4. DESIGN.md owns visual and interaction rules. It cannot change product behavior, privacy boundaries or API/domain semantics.
5. The design register tracks approval state. A decision marked Approved baseline in the register is binding, subject to the validation limits recorded in DESIGN.md; Deferred remains out of scope.
6. The DOCX is a reference/export of the system-design source. SYSTEM_DESIGN.md wins if they differ. Keep the DOCX optional and do not edit it as a second authority.
7. `README.md`, `PRODUCT.md`, `docs/design-audit.md`, this document and generated code maps are navigation, summary or analysis artifacts; they do not override the sources above.
8. `AGENTS.md` files route agents to relevant sources; they are not product, API or schema specifications.

When changing an authoritative decision, update its owning source and then reconcile dependent documents. Record unresolved conflicts rather than silently choosing a winner outside this hierarchy.

## Clean-clone availability

PRD.md, SYSTEM_DESIGN.md, db.md, DESIGN.md, and the design decision register are tracked sources and must be present in a clean clone. The source DOCX is optional and may be absent; it is retained locally as a reference/export. Do not make implementation depend on it.

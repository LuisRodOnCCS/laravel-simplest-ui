---
name: package-roadmap-sync
description: "Use this skill before implementing, planning or reviewing work in this package: register the decision and action plan in ROADMAP.md first, keep the execution traceable to that plan, and keep the roadmap current-and-future only. Applies to new features, refactors, audits, cleanup and release gates."
license: MIT
metadata:
  author: laravel
---

# Package Roadmap Sync

## Primary Goal

Make `ROADMAP.md` lead the work: nothing is implemented until its decision and
action plan are registered there, and the roadmap is updated as the work lands.

## Workflow

1. **Locate or create the item.** Before coding, find the roadmap item or add one
   under *Open work* with the binding decision (a `D<n>` row when the decision
   outlives the task) and the ordered action plan. State the acceptance criteria.
2. **Implement only what the item describes.** If the scope changes while
   working, update the roadmap first, then change the code. Do not smuggle
   unrelated changes into the same step.
3. **Keep status and evidence in sync.** After each milestone, update the item
   and point at the evidence (a test path, a registry identifier, a command).
   Do not paste logs or measurements that the test already produces.
4. **Remove completed work.** When an item is done and verified, it leaves the
   roadmap; the durable record lives in `CHANGELOG.md`, `UPGRADING.md`, the
   defect registry or git. The roadmap lists current and future work only.
5. **Park explicitly.** If work is blocked or deferred, mark it `on hold` with
   the reason and the condition that unblocks it, instead of leaving a stale
   checklist.

## Where each kind of information belongs

| Information | Location |
| --- | --- |
| Current and future work, decisions, gates | `ROADMAP.md` |
| What was released and when | `CHANGELOG.md` |
| Upgrade steps for consumers | `UPGRADING.md` |
| Defect identifiers and status | `audits/UPSTREAM-ISSUES.md` |
| Executable evidence | `tests/` |
| Product documentation | `README.md`, `README-sui.md` |

## References

- `ROADMAP.md`
- `CHANGELOG.md`
- `UPGRADING.md`
- `audits/UPSTREAM-ISSUES.md`
- `AGENTS.md`

## Examples

- **New feature:** add `### <name>`, the decision row, the ordered plan and the
  acceptance criteria; then implement, test, update the item and document the
  consumer-facing behaviour.
- **Scope change mid-work:** stop, amend the roadmap item with the new scope and
  rationale, then continue.
- **Blocked by an external decision:** mark `on hold`, name the decision owner
  and the unblocking condition; do not delete the context silently.

## Anti-patterns

- Writing code first and documenting the decision afterwards.
- Using the roadmap as a changelog or status log.
- Leaving unchecked historical checklists that no longer apply.
- Duplicating evidence that already lives in a test or the defect registry.
- Deleting or rewriting a roadmap commitment without recording why.

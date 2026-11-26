---
name: package-upstream-incidents
description: "Use this skill when a rendered Simplest UI behavior differs from its contract, when reproducing a suspected defect in the pinned @luisrodonccs/simplest-ui version, or when registering, updating and filing entries in audits/UPSTREAM-ISSUES.md. Covers classification, evidence, identifiers, statuses and test exclusions."
license: MIT
metadata:
  author: laravel
---

# Package Upstream Incidents

## Primary Goal

Keep every confirmed Simplest UI core defect traceable in one index without
patching the core from this repository or silently compensating for it in a
wrapper.

## Workflow

1. **Classify before recording.** Decide whether the mismatch is an adapter
   defect (Blade wrapper or adapter JavaScript), a Simplest UI core defect, or a
   consumer composition problem. Record the installed version, the asset owner
   (`host` or `package` mode) and the engines involved.
2. **Reproduce a suspected core defect without this package.** Use the published
   `@luisrodonccs/simplest-ui` CSS and JavaScript with raw `sui-*` markup, and no
   Laravel or Livewire code. Prefer a committed harness; see
   `audits/overlay-transformed-ancestor/`. A temporary probe may support a
   finding but is not regression coverage.
3. **Search before creating.** Look for an existing identifier in
   `audits/UPSTREAM-ISSUES.md`, including `needs-recheck` rows for older
   versions. Do not open a second audit document per finding.
4. **Register or update the entry.** Continue the `SUI-AUDIT-NNN` sequence. The
   next free identifier is `SUI-AUDIT-021`; `SUI-AUDIT-020` is the Firefox
   stacked-Escape defect.
5. **Cite, do not duplicate.** Reference the identifier from `ROADMAP.md`,
   component documentation, `README.md` limitations and test exclusions. Keep
   the diagnosis and evidence in the registry and the linked audit files.
6. **Maintain status honestly.** After a dependency bump, mark affected rows
   `needs-recheck` unless the reproduction was actually re-run against the new
   version. A release note that mentions the area is not evidence of a fix.
7. **Never fix the core here.** Do not copy or edit `simplest-ui`, and do not
   add speculative `z-index`, portals or other workarounds to the wrappers.
   Document any workaround this package already provides.
8. **Do not publish or file from unverified prose.** Reproduce against the
   pinned version first. Tagging, pushing, publishing and filing upstream
   require explicit user approval.

## Registry Contract

`audits/UPSTREAM-ISSUES.md` is the single index.

- **Statuses:** `open`, `needs-recheck`, `fixed`, `superseded`.
- **Identifiers:** `SUI-AUDIT-001`–`019` are the upstream 0.3.0 findings mirrored
  with their status against the pinned version; `020` and later are owned by
  this repository.
- **Required per entry:** status, severity, affected versions and engines, a
  minimal reproduction or committed test, expected versus observed behavior,
  consumer impact, workaround, upstream ask and evidence links.
- **Test exclusions:** a test that skips an engine or scenario must name the
  identifier and the reason in a comment next to the skip.
- **Closure:** set `fixed` with the fixing version and the evidence that proves
  it; set `superseded` only when pointing to the replacing identifier.

## References

- `audits/UPSTREAM-ISSUES.md`
- `audits/overlay-transformed-ancestor.md`
- `audits/overlay-transformed-ancestor/repro.test.mjs`
- `audits/overlay-transformed-ancestor/overlay-motion.test.mjs`
- `ROADMAP.md` (upstream decision gate)
- `README.md` (known limitations)
- `package.json` (pinned Simplest UI version and overlay scripts)

## Examples

- **New finding:** reproduce with raw markup, add `SUI-AUDIT-021` with status
  `open`, the minimal steps, expected versus observed behavior and the
  workaround, then cite the identifier from the relevant documentation and test
  exclusion.
- **After a dependency bump:** compare the published files with the previously
  validated artifacts, re-run the committed harness, and only then move rows from
  `needs-recheck` to `fixed` or `open`.
- **Closing a finding:** record the fixing version, the harness that passed and
  the commit that captured the evidence; re-enable any excluded engine.

## Anti-patterns

- Creating a new markdown file for each finding.
- Copying the full diagnosis into the roadmap instead of citing the identifier.
- Marking a row `fixed` because a release note mentions the component area.
- Excluding an engine or scenario without naming the identifier and reason.
- Editing the upstream `simplest-ui` checkout or copying its implementation.
- Compensating for a core defect in the Blade wrappers or adapter JavaScript.

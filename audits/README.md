# Audits

`audits/` is the index of confirmed defects in `@luisrodonccs/simplest-ui`, not a
collection of experiments. An audit directory exists only while its finding is
open; once it is fixed, the reproduction becomes a regression test and the
directory is deleted.

## Lifecycle

1. **Intake.** A suspicion is reproduced with a temporary, uncommitted probe.
   Only confirmed core defects get an identifier in
   [`UPSTREAM-ISSUES.md`](UPSTREAM-ISSUES.md).
2. **Open.** One directory per finding, named `audits/<id>-<slug>/`, containing
   a minimal page, an executable probe and a README with cause, expected
   behavior and evidence. It must run headless through a documented command; an
   audit that needs manual browser setup as its only evidence is not committed.
3. **Fixed.** Convert the probe into a permanent test under `tests/browser/`
   (or `tests/Feature/`), delete the audit directory and its README, and mark
   the registry row `fixed` with the test path as evidence.
4. **Closed.** Only the registry row remains. No directory, no page, no
   duplicated prose.

## Rules

- One directory per open finding; never a collection folder.
- The directory name carries the registry identifier so the two cannot drift.
- Every committed audit must be runnable by a command in its README or in
  `package.json`; the repository's normal suite is preferred.
- Audit material is excluded from the distribution (`.gitattributes`), but that
  is not a reason to keep it. A stale audit is a repository defect.
- Review `audits/` at every release: any finding whose fix is pinned and covered
  by a test loses its directory.

## Current state

Only the registry remains. The transformed-ancestor positioning defect was
closed with `SUI-AUDIT-021`; its reproduction now runs as
`tests/browser/overlay-transformed-ancestor.test.js`. The mobile app-shell row
stretch was fixed upstream in 0.4.1 and is closed with `SUI-AUDIT-022`; its
reproduction now runs as `tests/browser/app-shell-mobile.test.js`.
`SUI-AUDIT-020` is still open, and its evidence is
`tests/browser/overlay-motion.test.js` with the Firefox case excluded by
identifier.

# Verification Baseline — Cashdublo.com-PS-GitHubSite

**Purpose:** This is the authoritative checkpoint for what has already been inspected, verified, compiled, and pushed. Read this file first before any future verification work. Do not repeat a completed full scan just to rediscover known facts.

- Repository: `BigOdom1984/Cashdublo.com-PS-GitHubSite`
- Branch: `main`
- Baseline captured: 2026-12-11
- Baseline commit (before this file): `3ffe6f08ec6faecde252dec3203c735c02fe11a7`

## Known source-of-truth files

No file fingerprints are on record yet for this application. The first targeted check run from this baseline records the key source paths and their blob SHAs in this section. Until then, the evidence below is the known state — do not rescan unchanged material just to fill this section in.

## Baseline state

**NOT YET BASELINED.** No completed verification evidence is on record for this application. Nothing in this file claims a scan, test, compile, integration, or push that did not happen.

Last recorded check (fleet build ledger, 2026-12-09 — a record of an attempt, not a verification): declared site validation FAILED — every page's drawer lacks the ./code.html and ./index.html#about links its test contract expects; whether to add the links or amend the contract is an open owner call (fleet build ledger row 2, 2026-12-09).

The first real verification run for this application starts from this file: record what was checked, the result, the evidence, and the fingerprints of the key source files here.

## Verification states

Track each deliverable independently. Never promote a state without evidence.

1. **SPECIFIED** — requirement exists in the approved specification.
2. **IMPLEMENTED** — code/data exists in the repository.
3. **TESTED** — relevant automated or manual test passed; record command and result.
4. **INTEGRATED** — feature is connected to its intended app flow.
5. **PRODUCTION VERIFIED** — verified in the actual production/distributed build.

## Incremental verification procedure (mandatory)

1. Read this file first.
2. Read the current branch head SHA.
3. Compare only the tracked source paths above (and any explicitly relevant paths) against their baseline blob SHAs.
4. If unchanged, reuse the recorded baseline. Do not reopen, rescan, recount, or recompile that unchanged material.
5. If changed, inspect only the changed file or changed sections; verify dependencies and directly affected integration points only.
6. Recompile only when code, assets, dependencies, configuration, or build inputs that affect the compiled artifact changed. A documentation-only change does not trigger a rebuild.
7. Rescan/catch up only when a new file, changed file, missing baseline, failed check, or explicit requirement makes it necessary.
8. After a successful check, append/update the affected row with the new blob SHA, verification state, test evidence, and commit SHA. Preserve prior history; do not erase completed evidence.
9. Record every completed check in the change ledger below, with its evidence and commit SHA, before moving to the next item of work.

## Change ledger

| Date | Scope | Result | Commit | Notes |
|---|---|---|---|---|
| 2026-12-11 | Initial baseline | NOT YET BASELINED state recorded honestly; rules established; no rescan performed | Pending this file's commit | Fleet verification-baseline rollout, 2026-12-10/11 |

## Cross-application rule

This incremental-verification policy is the default for every CashDublo application and repository from this point forward:

- Every application must have its own verification baseline file, using this structure and naming convention where practical.
- New work starts from that application's baseline; unchanged verified material is not rescanned.
- Changed/new material is verified at the smallest useful scope.
- Recompile, rescan, or catch up only when the change or evidence requires it.
- Each app's verification file is the first reference for known state and the append-only record of progress.
- Never claim a scan, test, compile, integration, or push occurred unless its evidence exists.

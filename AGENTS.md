# Clearview Tracking Apps — Cloudflare

## 1. Scope & access
- Work only inside this repo; ask before searching elsewhere. Never search OneDrive or SharePoint.
- Never read or edit generated HTML (`Docs/html/`, `*-Explained.html`); edit their Markdown sources instead. App code is unaffected.
- Never edit `notes.txt`. Update `overview.md` only when asked.

## 2. Project context
- **Start of chat:** Read root `CONTINUITY.md` (the only continuity file; never create copies in app folders), then read only the relevant parts of the app's `Docs/` (`REQUIREMENTS`, `ARCHITECTURE`, `ADRs`).
- **After completing a task (if code, docs, or decisions changed):** Update `CONTINUITY.md` in place—fix stale info, drop completed items, and add one short log entry.
- **Documentation:** Update documentation only when required by the agreed scope or when a business rule, architecture, or decision changes. Do not make unrelated documentation changes.
- **Limits & privacy:** Keep it under 150 lines by moving older logs to `CONTINUITY-ARCHIVE.md` (only read the archive for historical investigation). Don't repeat what code, Git, or docs already show. Never store passwords, API keys.
## 3. Workflow
- **Before coding:** Read relevant code and tests, identify affected files, and ask only about genuine decisions (with a recommended option). If clear, summarize the plan and wait for my approval.
- **After approval:** Finish the agreed scope without asking for routine details. Do not expand scope without asking.

## 4. Tech stack
Node.js 24, TypeScript, React + Vite, Hono, Cloudflare D1/R2, Wrangler. Pin exact dependency versions. Check current official Cloudflare docs for APIs and limits instead of relying on memory.

## 5. Coding standards
- Business rules must be pure functions (no DB, network, or clock).
- Validate all inputs on the server and check user roles on every API route.
- Make DB changes only via new numbered migrations; never edit applied migrations.
- One authoritative owner per piece of data: the app or a Google Sheet, never both.
- Store timestamps in UTC; display them in BC local time.

## 6. Safety & Git
- Commands target local data by default; production requires explicit `--prod`.
- Never deploy, run remote migrations, or modify production data without approval.
- Don't commit or push unless asked. Never commit secrets or real personal data.

## 7. Lessons learned
Record mistakes and corrections once, in the same task (under the app's section, or `Shared` if cross-app):
- **Bug:** Add a regression test that fails without the fix.
- **Working habit:** Propose one concise rule for this file and wait for approval.
- **Trap:** Add to `Gotchas` in `CONTINUITY.md` with the correct approach (remove once code/tests prevent it).
- **Business rule:** Add to the app's `REQUIREMENTS.md` with a test.
- **Decision:** Add to `Decisions` in `CONTINUITY.md` with the reason.

## 8. Testing & verification
- Every behavior change needs unit tests (plus integration tests for API/DB changes), following examples in `REQUIREMENTS.md`.
- If a verify hook is configured, do not run tests manually; allow the hook to run npm run verify when the task finishes.
- Fix failures at the root cause; never skip, delete, or weaken tests. Only change existing tests when intended behavior changed, and report which ones.
- After two failed fix attempts, stop and report the error.

## 9. Completion report
End each task with a brief summary:
- What changed
- Key implementation decisions
- Test and verification results (never claim success unless it actually passed)
- Any outstanding issues

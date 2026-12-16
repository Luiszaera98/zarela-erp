# AGENTS.md — zarela-erp

Operational guide for contributors and coding agents working in this repository.

## Pre-commit Hooks & Formatting

- Running `npm install` automatically activates Git hooks in `.husky/` via `scripts.prepare` (`husky`).
- `.husky/pre-commit` runs `npx lint-staged` in strict mode and aborts the commit on any non-zero exit code:
  - Staged `*.{js,jsx,ts,tsx}` files are checked with `eslint` using `.eslintrc.json`.
  - Staged `*.{ts,tsx}` files trigger `npx tsc --noEmit`.
- Root `.editorconfig` enforces UTF-8, LF line endings, 2-space indentation, trimmed trailing whitespace, and final newlines.
- For non-interactive or Docker builds without `.git`, disable Husky hook installation with `HUSKY=0` (for example `HUSKY=0 npm ci`, as configured in `Dockerfile`).

## Local Verification Commands

Run these checks locally before pushing changes:

```bash
npm run lint               # next lint
npx tsc --noEmit           # TypeScript typecheck
npm run test:ecf-regression
```

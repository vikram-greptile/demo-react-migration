# React 18 migration review fixture

This fixture demonstrates how to prevent new `ReactDOM.render` calls while migrating
existing client entry points to `createRoot`. It intentionally uses React 18 so both
APIs can coexist. The scoped Greptile rule is already on `main`.

## Run locally

```sh
cd apps/web
npm install
npm run build
npm run dev
```

Open `/`, `/admin.html`, or `/widget.html` in the dev server. On the regression
branch, `/banner.html` is also available. React 18 may log a deprecation warning
on pages that still use the legacy API; that is intentional.

## Review the scenarios

Push `main` to a test repository with Greptile enabled. Open each `demo/*` branch
as a separate PR targeting `main`. Do not merge the demos into `main` or into one another.

| Branch | Diff | Expected Greptile behavior |
| --- | --- | --- |
| `demo/regression` | Adds a new entry point using `ReactDOM.render` | Flag the new call |
| `demo/migration` | Replaces the admin entry point's legacy call with `createRoot` | No finding from the migration rule |
| `demo/unrelated-edit` | Changes text next to an unchanged legacy call | No finding from the migration rule |

From the repository root, use an authenticated Greptile CLI to inspect the rule
for a file inside the scope and check that it is absent for a file outside it:

```sh
greptile config apps/web/src/main.tsx
greptile config README.md
```

Alternatively, check out each demo branch and run
`greptile review --branch main --json` after pushing `main`. A successful CLI
exit does not mean there were no findings. These are expected outcomes, not
guarantees; don't use the review as a replacement for deterministic checks.

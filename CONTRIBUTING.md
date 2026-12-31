# Contributing

## Commit messages

Use a short Conventional Commit subject in the style of `type: summary`:

```text
feat: add lorem ipsum generator
fix: handle empty input
docs: clarify package manager installation
test: cover mixed-case inputs
```

Use `feat` for user-facing additions, `fix` for behavior corrections, and one
of `build`, `chore`, `ci`, `docs`, `perf`, `refactor`, `revert`, `style`, or
`test` for other changes. Scopes are optional and use lowercase letters,
numbers, and hyphens when present. Keep subjects to 50 characters, except
`build(deps)` and `build(deps-dev)` dependency bump subjects, which may be up to
72 characters. Start the summary with a lowercase letter and omit the ending
period. Wrap body lines at 72 characters and leave a blank line between the
subject and body.

## Pull requests

GitHub pull requests are merged with merge commits. CI checks the format of
non-merge commits in the pull request.

Running `npm install` or `npm ci` configures a pre-push hook. It runs
`npm run check`, which builds the project, runs ESLint, and runs the test suite
with coverage thresholds. You can run the same checks manually with
`npm run check`.

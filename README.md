# Rendervate application repair demo

A small public npm app for the One Agent, Three Clouds recording. It formats Zod 3 validation errors through the `error.errors` property. Zod 4 exposes those errors through `error.issues`, so the update breaks the application's error reporting. The existing tests describe the same behavior before and after repair.

Rendervate owns the dependency update and lockfile. The repair agent changes application source, then verifies the patch in a fresh sandbox. Review and Apply add a commit to the PR branch. **Do not merge test PRs. Automerge is disabled.**

```sh
npm ci --ignore-scripts
npm test
npm start
```

The base should pass all three tests. An update to Zod 4 should break the invalid-label reporting test; fixing `src/labels.js` should restore all three without changing dependencies or tests.

Rendervate must be installed and this repository enrolled before it can create its update PR. A hand-created fixture PR is not evidence of a Rendervate run.

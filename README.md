# Rendervate application repair demo

A small public npm app for the One Agent, Three Clouds recording. It uses Zod 3's single-argument `z.record(valueSchema)` API. A Zod 4 update requires the application to supply an explicit key schema. The existing tests describe the same behavior before and after repair.

Rendervate owns the dependency update and lockfile. The repair agent changes application source, then verifies the patch in a fresh sandbox. Review and Apply add a commit to the PR branch. **Do not merge test PRs. Automerge is disabled.**

```sh
npm ci --ignore-scripts
npm test
npm start
```

The base should pass all three tests. An update to Zod 4 should break the string-label test; fixing `src/labels.js` should restore all three without changing dependencies or tests.

Rendervate must be installed and this repository enrolled before it can create its update PR. A hand-created fixture PR is not evidence of a Rendervate run.

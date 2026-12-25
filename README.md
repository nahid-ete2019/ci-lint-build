# ci-lint-build

A small example project for Nahid Hasan's blog post **"Add lint and build steps to your GitHub Actions CI pipeline"** ([read it on nhslab.net](https://nhslab.net/blog/lint-and-build-steps/)).

It shows the steps in the post working on GitHub Actions. It builds on the first post's project, [github-actions-ci-starter](https://github.com/nahid-ete2019/github-actions-ci-starter), which is left unchanged.

## Files

| File | What it does |
| --- | --- |
| `add.js` | The small function the pipeline checks |
| `test/add.test.js` | A test for that function (`node --test`) |
| `eslint.config.js` | Lint rules: finds mistakes such as unused variables |
| `build.js` | Copies `add.js` into `dist/` (the files you would ship) |
| `package.json` | The `lint`, `test` and `build` commands |
| `package-lock.json` | Exact package versions, needed by `npm ci` |
| `.gitignore` | Keeps `node_modules/` and `dist/` out of Git |
| `.github/workflows/ci.yml` | The pipeline |

## The pipeline

It runs on every push to `main` and on pull requests:

1. Get the code and set up Node.js 24
2. `npm ci` installs the packages
3. `npm run lint`
4. `npm test`
5. `npm run build`
6. Save `dist/` as a downloadable artifact named `app`

If one step fails, the steps after it do not run.

## Run it on your computer

    npm ci
    npm run lint
    npm test
    npm run build

## Test result (December 25, 2026)

- All steps passed and the `app` artifact was uploaded.
- One run **failed on purpose**: an unused variable was added to check that lint catches it. The next commit removes it and the run passed again. A failure email from that run is expected.

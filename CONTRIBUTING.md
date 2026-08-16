# Contributing to GrowthRadar AI

Thank you for considering contributing to GrowthRadar AI!

## Git Workflow & Branch Naming

We follow standard Git Flow:

* `main` — Production-ready code
* `develop` — Active development branch
* `feature/*` — New features
* `bugfix/*` — Bug fixes
* `hotfix/*` — Emergency production hotfixes

## Commit Conventions

We enforce Conventional Commits:

* `feat:` A new feature
* `fix:` A bug fix
* `docs:` Documentation only changes
* `refactor:` Code change that neither fixes a bug nor adds a feature
* `perf:` Code change that improves performance
* `style:` Code style changes (whitespace, formatting)
* `build:` Changes affecting build system or external dependencies
* `ci:` Changes to CI workflows

## Pre-Commit Verification

Make sure all checks pass before pushing:

```bash
npm run lint
npm run typecheck
npm run build
```

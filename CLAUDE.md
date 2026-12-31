# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## Project Overview

XSS Playground is a Next.js App Router project for learning, discussing, and
simulating XSS behavior in authorized environments. The project exposes
localized learning pages, test codes to copy into an authorized project, a safe
confirmation page those codes lead to, embeddable `/embed/*` pages, and a
simulator that really runs attack code inside an isolated sandbox iframe.

## Architecture

- Framework: Next.js 16 App Router / React 19 / TypeScript strict mode
- Structure: Feature-Sliced Design under `src/`; `app/` only re-exports pages.
  Read `docs/architecture.md` before adding or moving files
- Styling: CSS Modules, design tokens in `src/_app/styles/tokens.css`, shared
  components in `src/shared/ui`
- Localization: `ko`, `en`, `ja`, `zh`; shared text in `src/shared/i18n/`, the
  rest in each slice's `i18n/`
- Scenario data, texts, and test codes: `src/entities/scenario/`
- Confirmation page: `src/_pages/redirected/`
- Defense guide (before/after code, sanitizer pitfalls): `src/_pages/defense/`.
  Scenario-to-section links come from
  `src/entities/scenario/model/defenseTopics.ts`
- Embeddable scenario runtime: `src/_pages/embed/`
- Simulator: `src/features/xss-simulation/`
- Forum integration: GitHub Issues via `src/entities/repository-issue/`
- Shareable XSS check skill (MIT): `skills/` is the single source of two files,
  `xss-check/SKILL.md` and `agents/xss-reviewer.md`. `src/_pages/skills/` shows
  them at `/{locale}/skills` and serves them as plain text at
  `/skills/xss-check/SKILL.md` and `/skills/agents/xss-reviewer.md`. The same
  folder is a Claude plugin, listed by `.claude-plugin/marketplace.json`. Keep
  the version in `skills/.claude-plugin/plugin.json` equal to the skill's

## Claude Code Automation

Project-specific agents and commands:

- Agents: `planner`, `frontend-architect`, `code-reviewer`,
  `component-scaffolder`
- Commands: `/dev-task`, `/figma-to-code`, `/update-docs`, `/init-docs`,
  `/pr-description`, `/check-health`, `/review-code`, `/scaffold-component`,
  `/check-entropy`, `/harness-report`

## Development Rules

- Use Korean when communicating with the maintainer.
- Prefer existing FSD slices and shared components over new abstractions.
- Keep educational XSS examples safe, explicit, and framed for authorized use.
- Test codes only navigate or link to the confirmation page. They never read
  cookies, storage, or input, and pass only the slug, origin, and result.
- The confirmation page shows URL values as text and never redirects to them.
- The simulator runs code only in the nested `sandbox="allow-scripts"` iframes
  built by `src/features/xss-simulation/lib/harness.ts`. Never add
  `allow-same-origin`, top navigation, popups, forms, or downloads, never loosen
  `RUNNER_CSP`, never run code from the URL or on page load, and show values
  reported by the iframe as text only. See "시뮬레이터" in
  `docs/architecture.md`.
- Every `/{locale}` page gets a nonce-based CSP from `proxy.ts`. Pass the nonce to
  any inline script or `next/script`, and never add `unsafe-inline`. See "CSP" in
  `docs/architecture.md`.
- When adding or changing scenarios, update all locale dictionaries.
- Code samples on the defense guide are shown as text only and never run on
  the page. Verify sanitizer and framework behavior before stating it.
- Keep `/embed/*` pages lightweight, embeddable, and noindex-oriented.
- Serve only the two fixed skill files, never a path built from the request, and
  commit no copies of them. The skill sends nothing but the test-code navigation
  to our site: no source code, findings, or tracking parameters.
- Do not remove the intentional `frame-ancestors` behavior without checking the
  simulator and external embed use case.
- Keep generated local certificates and TypeScript build cache out of git.

## Code Conventions

- Run `yarn lint`, `yarn format:check`, `yarn typecheck`, `yarn test`,
  `yarn build`, and `yarn test:e2e` before completing broad changes.
- Use arrow function components and typed props.
- Prefer `const`, early returns, optional chaining, and template literals.
- Avoid `any`, `@ts-ignore`, and global console usage in app code.
- Node scripts and local server files may use `console` for operational logs.

## Scenario Quality Checklist

- The payload demonstrates one clear browser/security behavior.
- The page explains modern browser caveats and permission/user-gesture limits.
- The scenario has all four locales in `src/entities/scenario/i18n/{slug}.ts`.
- It has a test code and a guide for both the executed and the blocked case.
- The sandbox behavior matrix in `src/entities/scenario/model/scenarios.ts`
  matches real behavior.
- Defensive guidance favors allowlists, contextual encoding, CSP, sandboxing,
  origin checks, and DOMPurify where HTML rendering is intentional.

## Local Development

```bash
yarn setup
yarn dev
# https://local.xss-playground.com
```

Use `yarn dev:http` only when HTTPS/domain behavior is not being tested.

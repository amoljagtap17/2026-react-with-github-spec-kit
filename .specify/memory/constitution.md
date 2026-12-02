<!--
Sync Impact Report
Version change: (unratified template) -> 1.0.0
Modified principles: none renamed (all five template slots newly defined)
Added sections: Core Principles I-V, Technology & Dependency Constraints, Development Workflow & Quality Gates, Governance
Removed sections: none
Deferred TODOs: none
Note: template resolver script did not return (bash hung); the on-disk scaffold was used.
-->

# React with GitHub Spec Kit Constitution

## Core Principles

### I. Code Quality

- All code MUST be TypeScript with strict typing; `any` and unexplained `@ts-ignore` are prohibited.
- `npm run lint` and `npm run build` (which runs `tsc -b`) MUST pass with zero errors before merge.
- Code MUST be formatted by Prettier (enforced via husky and lint-staged).
- Components MUST be small, single-purpose function components with hooks; server state lives in
  TanStack Query, client state in Zustand, forms in react-hook-form with Zod schemas.
- Unused code, dead branches, and commented-out code MUST NOT be merged.

Rationale: strict, automated checks keep the codebase consistent and cheap to change.

### II. Testing Standards

- No test runner is installed and none may be added without a constitution amendment (see
  Principle V constraints). Until then, correctness MUST be demonstrated by type-check, lint,
  production build, and documented manual verification.
- Every spec MUST define independently verifiable acceptance scenarios; each PR MUST record how
  each scenario was verified (steps and observed result).
- Validation logic (Zod schemas) and data-fetching error/loading/empty paths MUST be exercised
  manually for every feature that touches them.
- Bug fixes MUST include reproduction steps and confirmation that the defect no longer occurs.

Rationale: without a test framework, explicit, recorded verification is the enforceable substitute.

### III. User Experience Consistency

- UI MUST be built with MUI components and the shared theme; ad hoc styling that bypasses the
  theme (hard-coded colors, spacing, fonts) is prohibited.
- Every async view MUST present consistent loading, error, and empty states.
- Forms MUST show inline validation messages from Zod, disable submit while pending, and use
  consistent labels and button wording.
- Interfaces MUST be keyboard-accessible with semantic markup, labels, and sufficient contrast
  (WCAG 2.1 AA), and MUST be responsive from mobile to desktop widths.
- Navigation and routing MUST follow a single react-router structure with consistent page layouts.

Rationale: predictable behavior and appearance reduce user effort and support burden.

### IV. Performance Requirements

- Routes MUST be code-split with lazy loading; the initial bundle MUST NOT grow without
  justification in the PR.
- Data fetching MUST use TanStack Query caching; duplicate requests and unneeded re-renders MUST
  be avoided (React Compiler is enabled; do not add manual memoization without measured need).
- Targets on a mid-range device: Largest Contentful Paint <= 2.5 s, interaction response
  <= 200 ms, and no layout shift from late-loading content.
- Large lists MUST be paginated or virtualized; imports MUST be specific (no whole-library
  imports, e.g. icons imported individually).
- Features with a performance risk MUST be profiled (browser dev tools) and results noted in the PR.

Rationale: performance is a feature; budgets prevent gradual regression.

### V. Simplicity & Dependency Discipline (NON-NEGOTIABLE)

- No new npm packages may be installed. Solutions MUST use the existing dependencies and the
  platform. Adding a package requires a constitution amendment.
- Prefer the simplest design that meets the spec; added complexity MUST be justified in the plan.

Rationale: a fixed dependency set limits supply-chain risk, bundle size, and maintenance cost.

## Technology & Dependency Constraints

- Stack: Vite, TypeScript, React 19, MUI (Emotion), TanStack Query, react-router, react-hook-form,
  Zod, Zustand, axios.
- API access MUST go through a shared axios layer; responses MUST be validated or typed at the boundary.
- Secrets MUST NOT be committed; environment values use Vite `VITE_` variables only for public data.

## Development Workflow & Quality Gates

- Work follows Spec Kit: specify, plan, tasks, implement; each artifact MUST be consistent with
  this constitution.
- A PR is mergeable only when lint and build pass, acceptance scenarios are verified and recorded,
  UX and performance checks are noted, and no dependencies were added.
- Reviewers MUST check compliance with every principle and block non-compliant changes.

## Governance

This constitution supersedes other practices. Plans MUST include a Constitution Check against
Principles I-V; violations MUST be justified in writing or the design changed.

Amendments require a pull request describing the change, rationale, and impact on existing
artifacts, approved by the project maintainer, and an updated version and date.

Versioning follows semantic versioning: MAJOR for removal or redefinition of principles, MINOR for
new principles or materially expanded guidance, PATCH for clarifications.

Compliance is reviewed on every PR and at the completion of each feature.

**Version**: 1.0.0 | **Ratified**: 2026-12-02 | **Last Amended**: 2026-12-02

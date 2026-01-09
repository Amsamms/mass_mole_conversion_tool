# Implementation Plan: HTML Composition Calculator Web Application

**Branch**: `002-html-composition-calculator` | **Date**: 2026-01-09 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-html-composition-calculator/spec.md`

## Summary

Convert the existing Excel-based chemical compound calculator to a responsive HTML web application. The application will provide searchable compound selection from a 150+ compound database, mole%/mass% conversion calculations, stream LHV calculations, and preset composition templates. Implemented as a client-side single-page application for desktop and mobile browsers with a professional light-themed design.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript (ES6+)
**Primary Dependencies**: None (vanilla JS for simplicity and no build step) - CSS framework optional (consider Tailwind CSS via CDN for professional styling)
**Storage**: N/A (stateless, client-side only - compound data embedded in JS)
**Testing**: Manual testing with test cases from Excel Validation worksheet; browser DevTools for responsive testing
**Target Platform**: Modern web browsers (Chrome, Firefox, Safari, Edge) on desktop and mobile (iOS Safari, Android Chrome)
**Project Type**: Single static web application (single HTML file or small file set)
**Performance Goals**: <3s initial load, <100ms calculation updates, works on 320px screens
**Constraints**: Client-side only, no server required, works offline after initial load, light theme only
**Scale/Scope**: 150+ compounds, single-user calculator, no persistence

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Excel-Native Design | **DEVIATION** | This feature intentionally deviates - converting to HTML for mobile accessibility |
| II. Industry-Standard Data Sources | COMPLIANT | Will use same data sources as Excel (NIST, Perry's) |
| III. Validated Calculations | COMPLIANT | Will implement same formulas, validate against Excel test cases |
| IV. Clear Input-Output Separation | COMPLIANT | HTML UI will maintain visual input/output distinction |
| V. Comprehensive Compound Coverage | COMPLIANT | Will import all 150+ compounds from Excel database |

**Deviation Justification (Principle I)**:
The user explicitly requested HTML conversion for mobile accessibility. The Excel tool remains the authoritative source; this HTML version provides a complementary mobile-friendly interface using the same data and formulas. The deviation is scope-limited to this feature and does not modify the Excel source.

## Project Structure

### Documentation (this feature)

```text
specs/002-html-composition-calculator/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (N/A for static app)
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/
├── index.html           # Main application page
├── css/
│   └── styles.css       # Application styles (light theme)
├── js/
│   ├── app.js           # Main application logic
│   ├── compounds.js     # Compound database (exported from Excel)
│   ├── calculations.js  # Mole/mass conversion & LHV formulas
│   └── presets.js       # Preset composition templates
└── assets/
    └── (icons if needed)

tests/
├── manual/
│   └── test-cases.md    # Test cases from Excel Validation worksheet
└── validation/
    └── calculation-tests.html  # Browser-based calculation validation
```

**Structure Decision**: Single static web application with separate JS modules for maintainability. No build step required - files served directly. This keeps deployment simple (can be opened locally or hosted on any static server).

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| HTML instead of Excel | Mobile accessibility requested by user | Excel not usable on mobile devices |
| JavaScript calculations | Required for client-side interactivity | Static HTML cannot perform calculations |

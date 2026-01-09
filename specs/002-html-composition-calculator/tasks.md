# Tasks: HTML Composition Calculator Web Application

**Input**: Design documents from `/specs/002-html-composition-calculator/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Tests**: Manual testing only (no automated tests specified in requirements)

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1-US9)
- All file paths relative to repository root

---

## Phase 1: Setup (Project Infrastructure)

**Purpose**: Create project structure and foundation files

- [x] T001 Create project directory structure: `src/`, `src/css/`, `src/js/`, `src/assets/`
- [x] T002 [P] Create base HTML file with viewport meta tag and module script imports in `src/index.html`
- [x] T003 [P] Create CSS file with CSS variables for colors, spacing, and touch targets in `src/css/styles.css`

---

## Phase 2: Foundational (Data Layer)

**Purpose**: Core data that ALL user stories depend on - MUST complete before any user story

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Export compound data from `output/chemical_compound_calculator.xlsx` (Database worksheet) to JavaScript array format (150+ compounds with id, name, formula, mw, lhv_mass, lhv_vol, category, cas) in `src/js/compounds.js`
- [x] T005 [P] Create categories array and getCompoundById() helper function in `src/js/compounds.js`
- [x] T006 [P] Implement moleToMass() conversion function in `src/js/calculations.js`
- [x] T007 [P] Implement massToMole() conversion function in `src/js/calculations.js`
- [x] T008 Implement calculateStreamProperties() function (averageMW, lhvMass, lhvVolume, totalInputPercent, isValid) in `src/js/calculations.js`
- [x] T009 [P] Create preset compositions data (Natural Gas, Biogas, Syngas, LPG, Refinery Fuel Gas) in `src/js/presets.js`
- [x] T010 Create application state object (composition, searchQuery, categoryFilter) and initialization in `src/js/app.js`

**Checkpoint**: Foundation ready - data layer complete, user story implementation can begin

---

## Phase 3: User Story 1 - Select Components from Database (Priority: P1) 🎯 MVP

**Goal**: Users can search and select chemical compounds from database to build composition

**Independent Test**: Open app, search "methane", select it, verify it appears in composition list with properties (name: Methane, formula: CH₄, MW: 16.04, LHV: 50.01)

### Implementation for User Story 1

- [ ] T011 [US1] Create compound search input field with debounced event handler (150ms) in `src/index.html` and `src/js/app.js`
- [ ] T012 [US1] Implement searchCompounds() function for case-insensitive name/formula matching in `src/js/app.js`
- [ ] T013 [US1] Create search results dropdown/list UI component that displays filtered compounds in `src/index.html` and `src/css/styles.css`
- [ ] T014 [US1] Display compound properties (name, formula, MW, LHV) in search results in `src/js/app.js`
- [ ] T015 [US1] Implement category filter dropdown with all 15 categories in `src/index.html` and `src/js/app.js`
- [ ] T016 [US1] Implement compound selection - click/tap adds compound to composition entries array (with duplicate check to prevent same compound twice) in `src/js/app.js`
- [ ] T017 [US1] Create composition list UI section showing selected compounds with their properties in `src/index.html` and `src/css/styles.css`
- [ ] T018 [US1] Render selected compounds in composition list with name, formula, MW, LHV displayed in `src/js/app.js`

**Checkpoint**: User Story 1 complete - users can search, filter, and select compounds

---

## Phase 4: User Story 2 - Enter Composition Values (Priority: P1)

**Goal**: Users can enter percentage values (mole% or mass%) for selected components

**Independent Test**: Select 3 compounds, choose "Mole %", enter values 80, 15, 5, verify total shows 100.00%

### Implementation for User Story 2

- [ ] T019 [US2] Create input basis toggle (Mole % / Mass %) with default "Mole %" selected in `src/index.html` and `src/css/styles.css`
- [ ] T020 [US2] Implement basis toggle state management and UI update in `src/js/app.js`
- [ ] T021 [US2] Add percentage input field (type="number", step="0.01", min="0", max="100") for each composition entry in `src/js/app.js`
- [ ] T022 [US2] Implement real-time input change handlers that update composition state in `src/js/app.js`
- [ ] T023 [US2] Create running total display showing sum of all input percentages in `src/index.html` and `src/js/app.js`
- [ ] T024 [US2] Implement visual warning state (color/icon) when total differs from 100% in `src/css/styles.css` and `src/js/app.js`
- [ ] T025 [US2] Set input fields to use numeric keyboard on mobile (inputmode="decimal") in `src/index.html`

**Checkpoint**: User Story 2 complete - users can enter and see totals with validation warnings

---

## Phase 5: User Story 3 - View Automatic Mole%/Mass% Conversion (Priority: P1)

**Goal**: Users see automatic conversion to alternate basis displayed alongside input values

**Independent Test**: Enter 50% H2 and 50% O2 (mole basis), verify mass% shows ~5.88% H2 and ~94.12% O2

### Implementation for User Story 3

- [ ] T026 [US3] Add converted value display column in composition table/list in `src/index.html` and `src/css/styles.css`
- [ ] T027 [US3] Implement automatic recalculation of converted values on every input change in `src/js/app.js`
- [ ] T028 [US3] Display converted percentages with 2 decimal places alongside input values in `src/js/app.js`
- [ ] T029 [US3] Implement basis switch conversion - convert all input values to equivalent in new basis in `src/js/app.js`
- [ ] T030 [US3] Add clear column headers indicating which column is Input vs Calculated in `src/index.html`

**Checkpoint**: User Story 3 complete - automatic mole%/mass% conversion works in real-time

---

## Phase 6: User Story 4 - View Stream Properties (Priority: P1)

**Goal**: Users see calculated stream properties (Avg MW, LHV mass, LHV volume)

**Independent Test**: Enter 100% methane, verify stream LHV shows ~50.01 MJ/kg and ~35.88 MJ/m³

### Implementation for User Story 4

- [ ] T031 [US4] Create results section UI with clearly labeled output areas in `src/index.html` and `src/css/styles.css`
- [ ] T032 [US4] Display average molecular weight (g/mol) with 2 decimal places in `src/js/app.js`
- [ ] T033 [US4] Display stream LHV mass basis (MJ/kg) with 2 decimal places in `src/js/app.js`
- [ ] T034 [US4] Display stream LHV volume basis (MJ/m³) with 2 decimal places in `src/js/app.js`
- [ ] T035 [US4] Add standard conditions note (0°C, 1 atm, 22.414 L/mol) below volume LHV in `src/index.html`
- [ ] T036 [US4] Implement automatic stream properties update on any composition change in `src/js/app.js`
- [ ] T037 [US4] Style results section distinctly from input areas (green-tinted background per research.md) in `src/css/styles.css`

**Checkpoint**: User Story 4 complete - P1 stories done, core MVP functional

---

## Phase 7: User Story 5 - View Component Properties (Priority: P2)

**Goal**: Users can see detailed properties for each selected component

**Independent Test**: Select methane, verify display shows: Methane, CH₄, 16.04 g/mol, 50.01 MJ/kg

### Implementation for User Story 5

- [ ] T038 [US5] Enhance composition row to display all properties (name, formula, MW, LHV) in `src/css/styles.css`
- [ ] T039 [US5] Create expandable/collapsible detail view for additional properties (category, CAS) on row click in `src/js/app.js`
- [ ] T040 [US5] Add proper units display (g/mol, MJ/kg) next to values in `src/index.html`

**Checkpoint**: User Story 5 complete - component properties clearly visible

---

## Phase 8: User Story 6 - Responsive Mobile Experience (Priority: P2)

**Goal**: Application works seamlessly on phones and tablets

**Independent Test**: Access on mobile device (or DevTools emulation at 320px), complete full workflow without horizontal scrolling

### Implementation for User Story 6

- [ ] T041 [US6] Implement mobile-first base styles (single column layout) in `src/css/styles.css`
- [ ] T042 [US6] Add tablet breakpoint (640px) with optimized spacing in `src/css/styles.css`
- [ ] T043 [US6] Add desktop breakpoint (1024px) with two-column grid layout in `src/css/styles.css`
- [ ] T044 [US6] Ensure all touch targets are minimum 44x44 pixels in `src/css/styles.css`
- [ ] T045 [US6] Optimize composition table for narrow screens (stack or scroll horizontally) in `src/css/styles.css`
- [ ] T046 [US6] Test and fix any overflow issues at 320px width in `src/css/styles.css`

**Checkpoint**: User Story 6 complete - responsive design works across devices

---

## Phase 9: User Story 7 - Professional Visual Design (Priority: P2)

**Goal**: Application has professional, modern appearance

**Independent Test**: Visual inspection - verify consistent colors, readable typography, proper contrast, professional styling

### Implementation for User Story 7

- [ ] T047 [US7] Apply color scheme from research.md (primary blue, yellow inputs, green outputs) in `src/css/styles.css`
- [ ] T048 [US7] Set typography with readable system font stack and appropriate sizes in `src/css/styles.css`
- [ ] T049 [US7] Ensure text contrast meets WCAG AA (4.5:1 ratio) in `src/css/styles.css`
- [ ] T050 [US7] Add hover and focus states for all interactive elements in `src/css/styles.css`
- [ ] T051 [US7] Style input fields with yellow-tinted background for input distinction in `src/css/styles.css`
- [ ] T052 [US7] Add visual hierarchy with proper spacing, borders, and section separation in `src/css/styles.css`
- [ ] T053 [US7] Add application header/title with professional branding in `src/index.html`

**Checkpoint**: User Story 7 complete - professional visual design applied

---

## Phase 10: User Story 8 - Remove Components from Composition (Priority: P3)

**Goal**: Users can remove compounds from their composition

**Independent Test**: Select 3 compounds, remove one, verify only 2 remain and calculations update

### Implementation for User Story 8

- [ ] T054 [US8] Add remove button (X icon or trash) to each composition row in `src/index.html` and `src/css/styles.css`
- [ ] T055 [US8] Implement removeCompound() function that removes entry and triggers recalculation in `src/js/app.js`
- [ ] T056 [US8] Ensure remove button meets 44x44px touch target on mobile in `src/css/styles.css`

**Checkpoint**: User Story 8 complete - users can remove components

---

## Phase 11: User Story 9 - Load Preset Compositions (Priority: P3)

**Goal**: Users can load common gas mixture presets

**Independent Test**: Select "Natural Gas" preset, verify components load (methane 90%, ethane 5%, etc.) with values

### Implementation for User Story 9

- [ ] T057 [US9] Create preset selector dropdown/buttons in UI in `src/index.html` and `src/css/styles.css`
- [ ] T058 [US9] Implement loadPreset() function that replaces current composition in `src/js/app.js`
- [ ] T059 [US9] Add confirmation dialog before replacing existing composition with preset in `src/js/app.js`
- [ ] T060 [US9] Display preset name and description in selector in `src/js/app.js`

**Checkpoint**: User Story 9 complete - all user stories implemented

---

## Phase 12: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements and validation

- [ ] T061 Handle edge case: display placeholder/empty state when no components selected in `src/js/app.js`
- [ ] T062 Handle edge case: 0% component value (show but don't contribute to calculations) in `src/js/app.js`
- [ ] T063 Handle edge case: non-combustible components (N2, CO2) with zero LHV in `src/js/calculations.js`
- [ ] T064 [P] Add number formatting with appropriate decimal places (2 for percentages, MW, LHV) in `src/js/app.js`
- [ ] T065 [P] Validate calculations against Excel test cases (H2/O2 50/50, Natural Gas, Pure Methane) in `tests/manual/test-cases.md`
- [ ] T066 Run quickstart.md validation - open in browser, complete full workflow in `src/index.html`
- [ ] T067 Cross-browser testing (Chrome, Firefox, Safari, Edge) documented
- [ ] T068 Mobile device testing (iOS Safari, Android Chrome) documented

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - start immediately
- **Foundational (Phase 2)**: Depends on Setup - BLOCKS all user stories
- **User Stories (Phases 3-11)**: All depend on Foundational phase completion
  - P1 stories (US1-US4) form the core MVP
  - P2 stories (US5-US7) enhance UX
  - P3 stories (US8-US9) add convenience features
- **Polish (Phase 12)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (Select Components)**: Foundational only - no other story dependencies
- **US2 (Enter Values)**: Depends on US1 (need selected compounds to enter values)
- **US3 (Auto Conversion)**: Depends on US2 (need input values to convert)
- **US4 (Stream Properties)**: Depends on US3 (uses converted values)
- **US5 (Component Properties)**: Depends on US1 (enhances component display)
- **US6 (Mobile)**: Independent - CSS only, can be done in parallel
- **US7 (Visual Design)**: Independent - CSS only, can be done in parallel
- **US8 (Remove)**: Depends on US1 (need selected compounds to remove)
- **US9 (Presets)**: Depends on US2 (presets load into composition input)

### Parallel Opportunities

**Phase 1**: T002, T003 can run in parallel (different files)

**Phase 2**: T005, T006, T007, T009 can run in parallel (different files/functions)

**Phase 7-9**: US5, US6, US7 can all run in parallel (mostly CSS, independent features)

**Phase 12**: T064, T065 can run in parallel (different concerns)

---

## Parallel Example: Phase 2 Foundational

```bash
# Launch these tasks in parallel (different files):
Task: "Create categories array and helper in src/js/compounds.js"
Task: "Implement moleToMass() in src/js/calculations.js"
Task: "Implement massToMole() in src/js/calculations.js"
Task: "Create preset compositions in src/js/presets.js"
```

---

## Implementation Strategy

### MVP First (P1 Stories = Phases 1-6)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: US1 - Select Components
4. Complete Phase 4: US2 - Enter Values
5. Complete Phase 5: US3 - Auto Conversion
6. Complete Phase 6: US4 - Stream Properties
7. **STOP and VALIDATE**: Test against Excel calculator
8. Deploy/demo if ready - core functionality complete

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add US1 → Can select compounds → **Testable**
3. Add US2 → Can enter values → **Testable**
4. Add US3 + US4 → Full calculations work → **MVP Complete!**
5. Add US5-US7 → Enhanced UX → Deploy/Demo
6. Add US8-US9 → Convenience features → Final release

### GitHub Pages Deployment

After MVP (Phase 6), the application can be deployed to GitHub Pages:

```bash
# Option 1: Deploy from src/ folder
# In repo settings, set GitHub Pages source to main branch /src folder

# Option 2: Copy to docs/ folder
cp -r src/* docs/
git add docs/
git commit -m "Deploy to GitHub Pages"
git push
```

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story
- Each phase checkpoint enables independent testing
- No build step required - serve files directly
- All calculations must validate against Excel test cases
- Touch targets minimum 44x44px for mobile
- CSS variables in :root for consistent theming

---

## Summary

| Metric | Count |
|--------|-------|
| Total Tasks | 68 |
| Phase 1 (Setup) | 3 |
| Phase 2 (Foundational) | 7 |
| US1 (Select Components) | 8 |
| US2 (Enter Values) | 7 |
| US3 (Auto Conversion) | 5 |
| US4 (Stream Properties) | 7 |
| US5 (Component Properties) | 3 |
| US6 (Mobile) | 6 |
| US7 (Visual Design) | 7 |
| US8 (Remove) | 3 |
| US9 (Presets) | 4 |
| Phase 12 (Polish) | 8 |
| Parallel Opportunities | 15+ |
| MVP Tasks (P1 only) | 37 |

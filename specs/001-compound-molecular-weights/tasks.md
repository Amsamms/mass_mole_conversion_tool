# Tasks: Chemical Compound Database with Stream Composition Calculator

**Input**: Design documents from `/specs/001-compound-molecular-weights/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Tests**: Manual validation via Validation worksheet (embedded in Excel workbook)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different worksheets/sections, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions (Excel Workbook)

- **Output file**: `output/chemical_compound_calculator.xlsx`
- **Data files**: `data/` directory
- **Documentation**: `docs/` directory

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Create directory structure and prepare data files

- [ ] T001 Create project directory structure: `output/`, `data/`, `docs/`
- [ ] T002 [P] Create `data/compounds_raw.csv` with 160 compounds from research.md (columns: ID, Name, Formula, MW, LHV_mass, LHV_vol, Category, CAS, Source)
- [ ] T003 [P] Create `data/validation_cases.csv` with 3 test cases from research.md (Natural Gas, H2/O2, Pure Methane)
- [ ] T004 [P] Create `docs/formula_reference.md` documenting all calculation formulas with mathematical notation

---

## Phase 2: Foundational (Excel Workbook Creation)

**Purpose**: Create the Excel workbook with all 4 worksheets (empty structure)

**⚠️ CRITICAL**: Workbook must exist before any worksheet content can be added

- [ ] T005 Create new Excel workbook `output/chemical_compound_calculator.xlsx`
- [ ] T006 Create 4 worksheets in order: Calculator, Database, Validation, Reference
- [ ] T007 Set worksheet tab colors: Calculator (blue), Database (green), Validation (orange), Reference (gray)
- [ ] T008 Define named ranges per data-model.md: InputBasis, CompoundTable, MWRange, LHVRange, InputRange, ConvertedRange, ContribRange

**Checkpoint**: Empty workbook structure ready - worksheet content can now be added

---

## Phase 3: User Story 1 - Access Compound Database (Priority: P1) 🎯 MVP

**Goal**: Populate Database worksheet with 160 compounds, MW, and LHV values

**Independent Test**: Open Database worksheet and verify all 160 compounds are present with accurate data

### Implementation for User Story 1

- [ ] T009 [US1] Create Database worksheet header row (Row 1): #, Compound Name, Molecular Formula, MW (g/mol), LHV (MJ/kg), LHV (MJ/m³), Category, CAS Number, Source
- [ ] T010 [US1] Apply header formatting: Bold, dark blue background (#003366), white text, freeze row 1
- [ ] T011 [US1] Import compound data from `data/compounds_raw.csv` into Database worksheet rows 2-161
- [ ] T012 [P] [US1] Set column widths per data-model.md: A=5, B=30, C=15, D-F=12, G=20, H=15, I=30
- [ ] T013 [P] [US1] Apply number formatting: MW and LHV columns to 2 decimal places
- [ ] T014 [P] [US1] Add data validation to Category column (dropdown list of 15 categories)
- [ ] T015 [US1] Protect Database worksheet (all cells locked, no user editing)
- [ ] T016 [US1] Verify compound count = 160 and all required categories are represented
- [ ] T016a [US1] Verify compounds with multiple common names include aliases in parentheses (e.g., "Ethanol (Ethyl Alcohol)")

**Checkpoint**: User Story 1 complete - Database is fully populated and browsable

---

## Phase 4: User Story 2 - Enter Stream Composition (Priority: P1)

**Goal**: Create Calculator worksheet with input cells for composition entry

**Independent Test**: Enter composition values for 5 compounds, verify total displays correctly

### Implementation for User Story 2

- [ ] T017 [US2] Create Calculator worksheet title section (Rows 1-3): "Chemical Compound Stream Calculator" with instructions
- [ ] T018 [US2] Create input basis selector at B4:C4 with label "Input Basis:" and dropdown cell C4 (Mole %, Mass %)
- [ ] T019 [US2] Create header row (Row 6): #, Compound Name, Molecular Formula, MW (g/mol), LHV (MJ/kg), Input (%), Converted (%), LHV Contribution
- [ ] T020 [US2] Apply header formatting: Bold, dark blue background (#003366), white text
- [ ] T021 [US2] Link columns A-E (rows 7-166) to Database worksheet using formulas (=Database!A2, etc.)
- [ ] T022 [US2] Format Input column (F7:F166): Yellow background (#FFFF99), unlocked, number format 2 decimals
- [ ] T023 [US2] Add data validation to Input column (F7:F166): Decimal between 0 and 100
- [ ] T024 [US2] Create Totals row (Row 167): "TOTAL" label in column B, SUM formula in F167
- [ ] T025 [US2] Apply conditional formatting to F167: Red background if ABS(value-100) > 0.01
- [ ] T026 [US2] Format Totals row: Bold, light gray background (#E0E0E0)

**Checkpoint**: User Story 2 complete - Users can enter composition values and see totals

---

## Phase 5: User Story 3 - Convert Between Mole% and Mass% (Priority: P1)

**Goal**: Add automatic mole% ↔ mass% conversion formulas

**Independent Test**: Enter 50% H2 / 50% O2 mole basis, verify mass% shows ~5.9% / ~94.1%

### Implementation for User Story 3

- [ ] T027 [US3] Add Converted column formula (G7): `=IF(F7="","",IF($C$4="Mole %",(F7*D7)/SUMPRODUCT($F$7:$F$166,$D$7:$D$166)*100,(F7/D7)/SUMPRODUCT($F$7:$F$166/$D$7:$D$166)*100))`
- [ ] T028 [US3] Copy Converted formula from G7 to G8:G166
- [ ] T029 [US3] Add Converted total formula (G167): `=SUM(G7:G166)`
- [ ] T030 [US3] Format Converted column (G7:G166): Light green background (#CCFFCC), locked, 2 decimal places
- [ ] T031 [US3] Handle division by zero: Ensure formula returns blank when no input values entered
- [ ] T032 [US3] Test conversion accuracy: Verify H2/O2 test case (50/50 mole → 5.94/94.06 mass)

**Checkpoint**: User Story 3 complete - Composition automatically converts between bases

---

## Phase 6: User Story 4 - Calculate Stream LHV (Priority: P1)

**Goal**: Add stream LHV calculation (mass and volume basis)

**Independent Test**: Enter 100% methane, verify LHV shows ~50 MJ/kg and ~35.8 MJ/m³

### Implementation for User Story 4

- [ ] T033 [US4] Add LHV Contribution formula (H7): `=IF(F7="","",IF($C$4="Mole %",G7/100*E7,F7/100*E7))`
- [ ] T034 [US4] Copy LHV Contribution formula from H7 to H8:H166
- [ ] T035 [US4] Format LHV Contribution column (H7:H166): Light blue background, locked, 4 decimal places
- [ ] T036 [US4] Create Stream Results section header (Row 169): "Stream Properties" with bold formatting
- [ ] T037 [US4] Add Average MW formula (C170): `=SUMPRODUCT(IF($C$4="Mole %",$F$7:$F$166,$G$7:$G$166)/100,$D$7:$D$166)`
- [ ] T038 [US4] Add Stream LHV (mass) formula (C171): `=SUM(H7:H166)` with label "Stream LHV (MJ/kg):"
- [ ] T039 [US4] Add Stream LHV (volume) formula (C172): `=C171*C170/22.414` with label "Stream LHV (MJ/m³):"
- [ ] T040 [US4] Add standard conditions labels (Rows 173-174): "Standard Conditions: 0°C, 1 atm" and "Molar Volume: 22.414 L/mol"
- [ ] T041 [US4] Format Stream Results section: Bold labels, 2 decimal places for values
- [ ] T042 [US4] Test pure methane: Verify 100% CH4 shows LHV ≈ 50.01 MJ/kg and ≈ 35.88 MJ/m³

**Checkpoint**: User Story 4 complete - Stream LHV calculates automatically

---

## Phase 7: User Story 5 - Search and Filter Compounds (Priority: P2)

**Goal**: Enable Excel filtering and sorting on Database and Calculator worksheets

**Independent Test**: Filter Database by Category = "Alkanes", verify only alkanes shown

### Implementation for User Story 5

- [ ] T043 [US5] Convert Database data range (A1:I161) to Excel Table for auto-filter
- [ ] T044 [US5] Enable auto-filter on Calculator header row (Row 6)
- [ ] T045 [US5] Set column widths on Calculator worksheet for optimal readability
- [ ] T046 [US5] Add freeze panes: Freeze rows 1-6 on Calculator, row 1 on Database
- [ ] T047 [US5] Test filtering: Filter Database by Category, verify filter works correctly
- [ ] T048 [US5] Test sorting: Sort Calculator by MW column, verify sort works correctly

**Checkpoint**: User Story 5 complete - Users can filter and sort compound data

---

## Phase 8: User Story 6 - Verify Data Accuracy (Priority: P3)

**Goal**: Create Validation worksheet with test cases to verify calculation accuracy

**Independent Test**: All 3 test cases show "PASS" status

### Implementation for User Story 6

- [ ] T049 [US6] Create Validation worksheet title (Row 1): "Calculation Validation Test Cases"
- [ ] T050 [US6] Create Test Case 1 section (Rows 3-12): Natural Gas Mixture (CH4 90%, C2H6 5%, C3H8 3%, CO2 2%)
- [ ] T051 [US6] Add Test Case 1 conversion validation: Compare calculated mass% to expected values (79.16, 8.25, 7.26, 4.83)
- [ ] T052 [US6] Add Test Case 1 LHV validation: Compare calculated stream LHV to expected (46.47 MJ/kg, 37.85 MJ/m³)
- [ ] T053 [US6] Create Test Case 2 section (Rows 14-20): H2/O2 Mixture (50/50 mole%)
- [ ] T054 [US6] Add Test Case 2 conversion validation: Compare calculated mass% to expected (5.94%, 94.06%)
- [ ] T055 [US6] Create Test Case 3 section (Rows 22-28): Pure Methane (100%)
- [ ] T056 [US6] Add Test Case 3 validation: Verify LHV matches pure component values
- [ ] T057 [US6] Add Pass/Fail formulas: =IF(ABS(calculated-expected)<tolerance,"PASS","FAIL")
- [ ] T058 [US6] Apply conditional formatting: Green for PASS, Red for FAIL
- [ ] T059 [US6] Protect Validation worksheet (all cells locked)

**Checkpoint**: User Story 6 complete - Validation test cases confirm calculation accuracy

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Documentation, protection, and final cleanup

- [ ] T060 [P] Create Reference worksheet with Physical Constants section (STP: 0°C, 1 atm; Molar volume: 22.414 L/mol)
- [ ] T061 [P] Add Formula Reference section to Reference worksheet (all conversion and LHV formulas with mathematical notation)
- [ ] T062 [P] Add Data Sources section to Reference worksheet (NIST, Perry's, IUPAC citations with URLs)
- [ ] T063 [P] Add Category Definitions section to Reference worksheet (15 categories with descriptions)
- [ ] T064 Protect Reference worksheet (all cells locked)
- [ ] T065 Protect Calculator worksheet: Allow editing only C4 and F7:F166
- [ ] T066 Set workbook default view: Calculator worksheet active, zoom 100%
- [ ] T067 Add workbook metadata: Title, Author, Subject, Keywords in File Properties
- [ ] T068 Test in LibreOffice Calc: Open workbook, verify all formulas work correctly
- [ ] T069 Verify file size < 5MB per constraint
- [ ] T070 Run quickstart.md validation: Follow all steps, verify expected results

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup - creates empty workbook structure
- **User Stories (Phase 3-8)**: All depend on Foundational completion
  - US1 (Database): Must complete first - other worksheets reference it
  - US2-4: Depend on US1 completion (need Database data)
  - US5: Can be done after US1-4 (adds filtering to existing worksheets)
  - US6: Can be done after US1-4 (creates separate validation worksheet)
- **Polish (Phase 9)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Foundation only - populates Database first
- **User Story 2 (P1)**: Depends on US1 - links to Database
- **User Story 3 (P1)**: Depends on US2 - adds formulas to existing columns
- **User Story 4 (P1)**: Depends on US3 - uses converted values for LHV calculation
- **User Story 5 (P2)**: Depends on US1-4 - adds filtering to populated worksheets
- **User Story 6 (P3)**: Depends on US1-4 - validates calculation results

### Within Each User Story

- Header/structure tasks before content tasks
- Data import before formatting
- Formulas before conditional formatting
- Testing at end of each story phase

### Parallel Opportunities

- T002, T003, T004 can run in parallel (different files)
- T012, T013, T014 can run in parallel (different column operations)
- T060, T061, T062, T063 can run in parallel (different sections of Reference worksheet)

---

## Parallel Example: Phase 1 Setup

```bash
# Launch all data preparation tasks together:
Task: "Create data/compounds_raw.csv with 160 compounds"
Task: "Create data/validation_cases.csv with 3 test cases"
Task: "Create docs/formula_reference.md documenting formulas"
```

## Parallel Example: User Story 1

```bash
# After T011 (data import), launch formatting tasks together:
Task: "Set column widths per data-model.md"
Task: "Apply number formatting: MW and LHV to 2 decimals"
Task: "Add data validation to Category column"
```

---

## Implementation Strategy

### MVP First (User Story 1-4)

1. Complete Phase 1: Setup (data files)
2. Complete Phase 2: Foundational (empty workbook)
3. Complete Phase 3: User Story 1 - Database populated
4. Complete Phase 4: User Story 2 - Composition input works
5. Complete Phase 5: User Story 3 - Conversion works
6. Complete Phase 6: User Story 4 - LHV calculates
7. **STOP and VALIDATE**: All P1 stories complete, tool is fully functional
8. Deploy/share if ready

### Incremental Delivery

1. After US1: Share for data review (compound list, MW, LHV values)
2. After US2-4: Share calculator MVP (full functionality)
3. After US5: Enhanced usability (filtering)
4. After US6: Validated accuracy (test cases pass)
5. After Polish: Production-ready deliverable

### Single Developer Strategy

Execute phases sequentially 1→2→3→4→5→6→7→8→9. Each phase builds on previous.

---

## Notes

- [P] tasks = different worksheets/sections, no dependencies
- [Story] label maps task to specific user story for traceability
- Excel workbook tasks differ from traditional code - focus on cells, formulas, formatting
- Test each user story at checkpoint before proceeding
- Commit data files to git; Excel file is binary (track versions carefully)
- Verify LibreOffice Calc compatibility after major changes

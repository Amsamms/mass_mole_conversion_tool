# Implementation Plan: Chemical Compound Database with Stream Composition Calculator

**Branch**: `001-compound-molecular-weights` | **Date**: 2026-01-09 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-compound-molecular-weights/spec.md`

## Summary

Create an Excel workbook (.xlsx) containing a comprehensive chemical compound database (150+ compounds) with molecular weights and LHV values, plus an interactive stream composition calculator that:
1. Allows users to enter stream composition as either mole% or mass%
2. Automatically converts between mole% and mass%
3. Calculates stream LHV on both mass basis (MJ/kg) and volume basis (MJ/m³ at 0°C, 1 atm)

Technical approach: Pure Excel implementation using native formulas (SUMPRODUCT, IF, VLOOKUP/INDEX-MATCH), data validation for input basis selection, and conditional formatting for visual feedback. No VBA required for core functionality.

## Technical Context

**Language/Version**: Microsoft Excel 2016+ / LibreOffice Calc compatible
**Primary Dependencies**: None (native Excel formulas only)
**Storage**: Single .xlsx file (self-contained)
**Testing**: Manual validation worksheet with reference calculations from NIST/Perry's
**Target Platform**: Windows/Mac desktop (Excel), Linux (LibreOffice Calc)
**Project Type**: Single Excel workbook with multiple worksheets
**Performance Goals**: Formula recalculation < 1 second for 150+ compounds
**Constraints**: No external data connections, no VBA macros for core calculations, file size < 5MB
**Scale/Scope**: 150+ compounds, single-user desktop tool

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| I. Excel-Native Design | ✅ PASS | Pure Excel formulas, no external dependencies, compatible with Excel 2016+ |
| II. Industry-Standard Data Sources | ✅ PASS | Data from NIST, Perry's, GPSA as specified in spec assumptions |
| III. Validated Calculations | ✅ PASS | Plan includes validation worksheet with worked examples |
| IV. Clear Input-Output Separation | ✅ PASS | FR-028 requires protected/distinguished calculated cells; input cells clearly marked |
| V. Comprehensive Compound Coverage | ✅ PASS | FR-003/FR-004 require hydrocarbons C1-C10+, industrial gases, 10+ categories |

**Data Integrity Standards Compliance:**
- Compound names: IUPAC + common names per FR-002
- CAS numbers: Will include for unambiguous identification
- Molecular weights: 2 decimal places per FR-005
- Standard conditions: 0°C, 1 atm (22.414 L/mol) per clarification
- Source citations: NIST, Perry's per assumptions
- Units: MJ/kg, MJ/m³, g/mol clearly labeled per FR-023

**Calculation Standards Compliance:**
- Volume-mass conversions: Ideal gas behavior specified
- LHV clearly distinguished (not HHV) per FR-007
- Composition validation for 100% total per FR-012/FR-013
- Error handling via conditional formatting for non-100% totals

**No violations. Proceeding to Phase 0.**

## Project Structure

### Documentation (this feature)

```text
specs/001-compound-molecular-weights/
├── plan.md              # This file
├── research.md          # Phase 0: Data sources, compound list, LHV values
├── data-model.md        # Phase 1: Worksheet structure, formula definitions
├── quickstart.md        # Phase 1: User guide for the Excel tool
├── contracts/           # Phase 1: Not applicable (no API)
│   └── README.md        # Explanation that this is an Excel-only tool
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
# Excel Workbook Structure
output/
└── chemical_compound_calculator.xlsx    # Final deliverable

data/
├── compounds_raw.csv                    # Raw compound data for import
├── lhv_reference.csv                    # LHV values with sources
└── validation_cases.csv                 # Test cases for validation

docs/
└── formula_reference.md                 # Mathematical basis documentation
```

**Structure Decision**: Single Excel workbook with multiple worksheets. No traditional source code directory needed as this is a spreadsheet application. Supporting data files in `data/` for reproducibility.

## Complexity Tracking

> No violations - table not required.

## Post-Design Constitution Re-Check

*Re-evaluated after Phase 1 design completion.*

| Principle | Status | Post-Design Evidence |
|-----------|--------|---------------------|
| I. Excel-Native Design | ✅ PASS | data-model.md confirms pure Excel formulas (SUMPRODUCT, IF), no VBA for core calculations |
| II. Industry-Standard Data Sources | ✅ PASS | research.md documents 160 compounds with NIST/Perry's/IUPAC citations |
| III. Validated Calculations | ✅ PASS | research.md includes 3 test cases; data-model.md defines Validation worksheet |
| IV. Clear Input-Output Separation | ✅ PASS | data-model.md specifies yellow input cells (F7:F166), green calculated cells, sheet protection |
| V. Comprehensive Compound Coverage | ✅ PASS | research.md lists 160 compounds across 15 categories, exceeding 150 minimum |

**Data Integrity Standards - Post-Design:**
- ✅ Compound names: IUPAC + common names in research.md compound list
- ✅ CAS numbers: Included for all 160 compounds
- ✅ Molecular weights: 2 decimal places throughout
- ✅ Standard conditions: 0°C, 1 atm (22.414 L/mol) consistently applied
- ✅ Source citations: NIST, Perry's, IUPAC documented in Reference worksheet
- ✅ Units: MJ/kg, MJ/m³, g/mol with clear column headers

**Calculation Standards - Post-Design:**
- ✅ Formulas defined in data-model.md match spec requirements (FR-015, FR-016, FR-020, FR-021)
- ✅ LHV/HHV distinction: Only LHV used, clearly labeled
- ✅ 100% validation: Conditional formatting rule for total ≠ 100%
- ✅ Non-combustible handling: LHV = 0 for inert compounds

**All gates passed. Ready for Phase 2 task generation.**

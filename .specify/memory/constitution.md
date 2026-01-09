<!--
Sync Impact Report
==================
Version change: 0.0.0 → 1.0.0
Modified principles: N/A (initial version)
Added sections: Core Principles (5), Data Integrity Standards, Calculation Standards, Governance
Removed sections: N/A
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ (compatible - uses generic Constitution Check)
  - .specify/templates/spec-template.md ✅ (compatible - uses generic requirements format)
  - .specify/templates/tasks-template.md ✅ (compatible - uses generic task format)
Follow-up TODOs: None
-->

# Mass-Mole Conversion Tool Constitution

## Core Principles

### I. Excel-Native Design
All functionality MUST be implemented using native Excel features and VBA macros. The tool MUST:
- Run entirely within Microsoft Excel without external dependencies
- Use Excel formulas where possible, VBA only when formulas are insufficient
- Maintain compatibility with Excel 2016 and later versions
- Preserve user-friendly spreadsheet interface with clear input/output cells

**Rationale**: Chemical engineers use Excel as their primary calculation tool. Native implementation ensures accessibility and portability.

### II. Industry-Standard Data Sources
All chemical property data MUST be sourced from authoritative references. The tool MUST:
- Cite data sources for every property value (NIST, Perry's Chemical Engineers' Handbook, GPSA Engineering Data Book, or equivalent)
- Document the specific edition/version of each source
- Use consistent units with clear labeling (SI and US customary where applicable)
- Flag any interpolated or estimated values distinctly from literature values

**Rationale**: Chemical engineering calculations have safety and economic implications. Traceable data ensures reliability and auditability.

### III. Validated Calculations
All conversion formulas and calculations MUST be verified against known examples. The tool MUST:
- Include a validation worksheet with worked examples from authoritative sources
- Provide test cases for each type of conversion (vol% to mass%, mass% to vol%, LHV calculations)
- Document the mathematical basis for all formulas with references
- Show intermediate calculation steps for auditability

**Rationale**: Calculation errors in chemical engineering can have serious consequences. Validation against published examples provides assurance.

### IV. Clear Input-Output Separation
The spreadsheet MUST maintain strict separation between data, input, and output areas. The tool MUST:
- Use protected cells for database values and formulas
- Provide clearly marked input cells (e.g., yellow background)
- Display outputs in clearly marked result cells (e.g., green background)
- Include input validation with meaningful error messages

**Rationale**: Prevents accidental modification of database values or formulas. Improves usability and reduces user errors.

### V. Comprehensive Compound Coverage
The database MUST cover compounds commonly used in chemical engineering. The tool MUST include at minimum:
- Light hydrocarbons (C1-C4): methane, ethane, propane, butanes
- Mid-range hydrocarbons (C5-C10): pentanes, hexanes, heptanes, octanes
- Heavy hydrocarbons: representative compounds for fuel characterization
- Common non-hydrocarbons: CO2, H2S, N2, H2O, CO, H2
- Properties: molecular weight, LHV (Lower Heating Value), category classification

**Note**: Additional properties (HHV, density, critical properties) may be added in future features. This feature focuses on LHV for combustion calculations.

**Rationale**: These compounds represent the vast majority of streams encountered in oil & gas, refining, and petrochemical applications.

## Data Integrity Standards

All property data entries MUST include:
- **Compound name**: IUPAC name and common name(s)
- **CAS number**: For unambiguous identification
- **Molecular weight**: g/mol with appropriate significant figures
- **Standard conditions**: Clearly stated (e.g., 15°C/1 atm or 60°F/14.696 psia)
- **Source citation**: Reference, page/table number, edition/year
- **Units**: Clearly labeled with conversion factors where applicable

Data MUST be entered with significant figures appropriate to the source accuracy. Do NOT add false precision.

## Calculation Standards

### Volume-Mass Conversions
- Volume percent assumes ideal gas behavior at standard conditions (0°C, 1 atm)
- Liquid mixtures are out of scope for the initial feature; volume-basis LHV applies only to gases
- For liquids, only mass-basis LHV is meaningful (as noted in spec edge cases)

### Heating Value Calculations
- LHV (Lower Heating Value) is used for all heating value calculations in this feature
- HHV (Higher Heating Value) is out of scope for the initial feature but may be added later
- Stream heating values calculated on mass-weighted or mole-weighted basis as specified
- Units: MJ/kg (mass basis) and MJ/m³ (volume basis at standard conditions)

### Error Handling
- Calculations MUST validate that composition totals to 100% (within tolerance)
- Missing components MUST be flagged, not silently ignored
- Out-of-range inputs MUST generate clear error messages

## Governance

This constitution establishes the foundational rules for the Mass-Mole Conversion Tool project. All development work MUST comply with these principles.

**Amendment Process**:
1. Proposed changes MUST be documented with rationale
2. Changes to data sources or calculation methods require validation against test cases
3. Version history MUST be maintained

**Compliance**:
- All spreadsheet modifications MUST be reviewed against this constitution
- New compounds MUST include complete property data with citations
- Formula changes MUST include updated validation test cases

**Version**: 1.0.0 | **Ratified**: 2026-01-09 | **Last Amended**: 2026-01-09

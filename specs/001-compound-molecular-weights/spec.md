# Feature Specification: Chemical Compound Database with Stream Composition Calculator

**Feature Branch**: `001-compound-molecular-weights`
**Created**: 2026-01-09
**Updated**: 2026-01-09 (Added composition input, mole/mass conversion, and stream LHV calculation)
**Status**: Draft

## Clarifications

### Session 2026-01-09

- Q: Which standard conditions should be used for volume-basis LHV calculations? → A: 0°C (273.15 K), 1 atm with molar volume = 22.414 L/mol (traditional STP)

**Input**: User description: "Excel file with 150+ chemical compounds, molecular weights, LHV, composition input columns (mass% or mole%), automatic conversion between mole% and mass%, and stream LHV calculation per unit mass and volume"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Access Compound Database (Priority: P1)

As a chemical engineer or student, I want to open an Excel file containing a comprehensive list of chemical compounds with their molecular weights and heating values so that I can quickly look up these values for calculations without needing to calculate them manually.

**Why this priority**: This is the core deliverable - a usable Excel file with accurate compound data including thermodynamic properties. Without this, the feature has no value.

**Independent Test**: Can be fully tested by opening the Excel file and verifying that compounds, molecular weights, and LHV values are present and readable. Delivers immediate reference value for any user.

**Acceptance Scenarios**:

1. **Given** the Excel file is downloaded, **When** I open it in Excel or compatible software, **Then** I see a well-formatted table with compound names, molecular weights, and LHV values
2. **Given** the file is open, **When** I look at any combustible compound entry, **Then** I see the compound name, molecular formula, molecular weight (g/mol), and LHV (MJ/kg)
3. **Given** I need a specific compound's heating value, **When** I search or scroll through the file, **Then** I can find the compound and its LHV for combustion calculations

---

### User Story 2 - Enter Stream Composition (Priority: P1)

As a chemical engineer, I want to enter the composition of my process stream (as either mole% or mass%) so that I can analyze the stream properties.

**Why this priority**: This is the primary interactive feature - enabling users to input their actual stream data. Core functionality for the calculator.

**Independent Test**: Can be tested by entering composition values for 5-10 compounds and verifying that the values are accepted and totaled correctly.

**Acceptance Scenarios**:

1. **Given** I have a natural gas stream to analyze, **When** I enter mole% values for methane (90%), ethane (5%), propane (3%), CO2 (2%), **Then** the composition column shows my entered values and a total row confirms they sum to 100%
2. **Given** I want to enter mass-based composition, **When** I select "Mass %" as my input basis, **Then** I can enter mass percentages for each compound
3. **Given** I enter composition values that don't sum to 100%, **When** I view the total, **Then** I see a warning or the actual sum so I can correct my input

---

### User Story 3 - Convert Between Mole% and Mass% (Priority: P1)

As a chemical engineer, I want the spreadsheet to automatically convert my input composition to the other basis (mole% ↔ mass%) so that I can see both representations of my stream without manual calculations.

**Why this priority**: Automatic conversion is a core calculation feature that eliminates tedious manual work. Essential for the calculator's value proposition.

**Independent Test**: Can be tested by entering known composition in one basis, verifying the automatic conversion matches hand-calculated values.

**Acceptance Scenarios**:

1. **Given** I have entered composition as mole%, **When** I look at the converted column, **Then** I see the equivalent mass% for each compound (calculated using molecular weights)
2. **Given** I have entered composition as mass%, **When** I look at the converted column, **Then** I see the equivalent mole% for each compound
3. **Given** I enter 100% methane (mole basis), **When** I view the mass% column, **Then** it also shows 100% (single component case)
4. **Given** a mixture of 50 mol% H2 (MW=2) and 50 mol% O2 (MW=32), **When** I view mass%, **Then** H2 shows ~5.9% and O2 shows ~94.1%

---

### User Story 4 - Calculate Stream LHV (Priority: P1)

As a chemical engineer, I want the spreadsheet to calculate the overall LHV of my mixed stream on both a mass basis (MJ/kg) and volume basis (MJ/m³) so that I can use these values in combustion and energy balance calculations.

**Why this priority**: Stream LHV calculation is the ultimate deliverable that combines all other features. Critical for practical engineering applications.

**Independent Test**: Can be tested by entering a known gas mixture composition and comparing calculated LHV against published values or manual calculations.

**Acceptance Scenarios**:

1. **Given** I have entered my stream composition, **When** I view the Stream LHV section, **Then** I see the mixture LHV in MJ/kg (mass basis)
2. **Given** I have entered my stream composition, **When** I view the Stream LHV section, **Then** I see the mixture LHV in MJ/m³ (volume basis at standard conditions)
3. **Given** I enter 100% methane, **When** I view stream LHV, **Then** the values match pure methane LHV (~50 MJ/kg, ~35.8 MJ/m³)
4. **Given** I modify my stream composition, **When** I change component percentages, **Then** the stream LHV values update automatically

---

### User Story 5 - Search and Filter Compounds (Priority: P2)

As a user, I want the Excel file to be organized in a way that allows me to easily search, sort, and filter compounds by name, category, molecular weight, or LHV so that I can quickly find what I need.

**Why this priority**: Usability enhancement that makes the database practical for daily use.

**Independent Test**: Can be tested by using Excel's built-in filter and sort functions on the data.

**Acceptance Scenarios**:

1. **Given** the file is open, **When** I apply Excel's filter to the Category column, **Then** I can filter to show only hydrocarbons, alcohols, acids, etc.
2. **Given** the file is open, **When** I sort by LHV, **Then** compounds are arranged from lowest to highest heating value
3. **Given** I use Ctrl+F to search, **When** I type a compound name, **Then** I can find matching entries

---

### User Story 6 - Verify Data Accuracy (Priority: P3)

As a chemical engineer, I want the molecular weights and LHV values to be accurate and sourced from reliable data so that I can trust the values for professional calculations.

**Why this priority**: Data integrity is essential for professional use but comes after ensuring core functionality works.

**Independent Test**: Can be tested by spot-checking compounds against authoritative sources.

**Acceptance Scenarios**:

1. **Given** any compound in the database, **When** I compare its molecular weight to NIST or PubChem data, **Then** the values match within acceptable precision (±0.01 g/mol)
2. **Given** any combustible compound, **When** I compare its LHV to engineering reference data, **Then** the values match within acceptable precision (±0.5 MJ/kg)

---

### Edge Cases

- What happens when a compound has multiple common names? The file includes the most widely recognized name with common aliases noted.
- What happens with isotopes? Standard atomic weights (natural isotope abundance) are used.
- How are hydrates handled? Hydrated forms are listed separately with their water of crystallization included.
- What about non-combustible compounds in composition? Non-combustible compounds (water, CO2, N2) are valid stream components; they contribute to average molecular weight but have zero LHV contribution.
- What if composition doesn't sum to 100%? The spreadsheet displays the actual sum and allows the user to proceed (normalized calculations are optional).
- What about compounds with no LHV data? Non-combustible compounds display "0.00" in the LHV column and are treated as zero LHV contribution in stream calculations. The Database worksheet includes a "N/C" (non-combustible) notation or zero value to indicate this clearly.
- How is volume-basis LHV calculated for liquids? Volume-basis LHV assumes ideal gas at standard conditions (0°C, 1 atm). For liquids, only mass-basis LHV is meaningful.

## Requirements *(mandatory)*

### Functional Requirements

#### Compound Database
- **FR-001**: The Excel file MUST contain at least 150 distinct chemical compounds
- **FR-002**: Each compound entry MUST include: compound name, molecular formula, molecular weight (g/mol), LHV (MJ/kg), and category
- **FR-003**: The database MUST include comprehensive coverage of hydrocarbons (alkanes, alkenes, alkynes, aromatics, cyclic hydrocarbons)
- **FR-004**: The database MUST include common compounds from key chemical engineering categories:
  - Alcohols and phenols
  - Carboxylic acids
  - Aldehydes and ketones
  - Ethers and esters
  - Amines and amides
  - Halogenated compounds
  - Inorganic acids and bases
  - Common solvents
  - Industrial gases (N2, O2, CO2, H2, CO, etc.)
  - Common salts and minerals
- **FR-005**: Molecular weights MUST be accurate to at least 2 decimal places (g/mol)
- **FR-006**: LHV values MUST be accurate to at least 2 decimal places (MJ/kg) for combustible compounds
- **FR-007**: LHV values MUST be based on net calorific value (water remains as vapor)
- **FR-008**: Non-combustible compounds MUST have LHV = 0 or "N/A" clearly indicated

#### Composition Input
- **FR-009**: The file MUST have a user-selectable input basis option (Mole % or Mass %)
- **FR-010**: The file MUST have a "Composition Input" column where users enter their stream composition values
- **FR-011**: The input column MUST accept numerical percentage values (0-100)
- **FR-012**: The spreadsheet MUST display a sum/total of the entered composition values
- **FR-013**: The spreadsheet SHOULD indicate when the total differs from 100%

#### Automatic Conversion
- **FR-014**: The file MUST have a "Converted Composition" column that automatically calculates the alternate basis
- **FR-015**: When input is Mole %, the converted column MUST display Mass % using: mass% = (mole% × MW) / Σ(mole% × MW) × 100
- **FR-016**: When input is Mass %, the converted column MUST display Mole % using: mole% = (mass% / MW) / Σ(mass% / MW) × 100
- **FR-017**: Conversion calculations MUST update automatically when input values change

#### Stream LHV Calculation
- **FR-018**: The spreadsheet MUST calculate and display stream LHV on a mass basis (MJ/kg mixture)
- **FR-019**: The spreadsheet MUST calculate and display stream LHV on a volume basis (MJ/m³ at standard conditions)
- **FR-020**: Mass-basis LHV MUST be calculated as: LHV_mix = Σ(mass_fraction × LHV_component)
- **FR-021**: Volume-basis LHV MUST be calculated as: LHV_mix = Σ(mole_fraction × LHV_component_volumetric)
- **FR-021a**: Individual compound LHV on volume basis (MJ/m³) MUST be calculated as: LHV_vol = LHV_mass × MW / 22.414 where 22.414 L/mol is the molar volume at 0°C, 1 atm
- **FR-022**: Stream LHV values MUST update automatically when composition changes
- **FR-023**: The spreadsheet MUST clearly label the standard conditions used for volume-basis calculations

#### File Format and Usability
- **FR-024**: The file MUST be in standard Excel format (.xlsx) compatible with Microsoft Excel and open-source alternatives
- **FR-025**: Each compound MUST be categorized by its chemical class for filtering
- **FR-026**: The file MUST have clear header rows labeling each column
- **FR-027**: Data MUST be formatted as a proper Excel table to enable sorting and filtering
- **FR-028**: Calculated cells MUST be visually distinguished from input cells using color coding: input cells with yellow background (#FFFF99), calculated cells with green background (#CCFFCC), and formula cells protected from editing

### Key Entities

- **Chemical Compound**: Represents a unique chemical substance with properties:
  - Common name (primary identifier)
  - Molecular formula (e.g., CH4, C2H5OH)
  - Molecular weight in g/mol
  - Lower Heating Value (LHV) in MJ/kg
  - LHV in MJ/m³ (for gases at standard conditions)
  - Chemical category/class

- **Stream Composition**: User-defined mixture of compounds:
  - Input basis (Mole % or Mass %)
  - Component percentages (user input)
  - Converted percentages (calculated)
  - Total percentage (validation)

- **Stream Properties**: Calculated properties of the mixture:
  - Average molecular weight (g/mol)
  - Stream LHV - mass basis (MJ/kg)
  - Stream LHV - volume basis (MJ/m³)

- **Lower Heating Value (LHV)**: Net calorific value representing heat released during complete combustion, with water remaining as vapor:
  - Mass basis: MJ/kg (megajoules per kilogram)
  - Volume basis: MJ/m³ (megajoules per cubic meter at standard conditions)

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The Excel file contains at least 150 unique chemical compounds with complete data
- **SC-002**: 100% of molecular weights are accurate when spot-checked against NIST/PubChem (±0.01 g/mol)
- **SC-003**: 100% of LHV values for combustible compounds are accurate within ±2% of reference data
- **SC-004**: Users can enter stream composition and see converted values in under 1 minute
- **SC-005**: Mole% ↔ Mass% conversions are accurate within ±0.1% when verified against manual calculations
- **SC-006**: Stream LHV calculations are accurate within ±1% when compared to published mixture data
- **SC-007**: All calculated values update within 1 second of changing input values
- **SC-008**: The file opens and functions correctly in Microsoft Excel 2016+ and LibreOffice Calc
- **SC-009**: Users can successfully analyze a natural gas composition (5+ components) and obtain correct stream LHV
- **SC-010**: At least 10 different chemical categories are represented in the database

## Assumptions

- Standard atomic weights from IUPAC are used for molecular weight calculations
- Natural isotope abundance is assumed (no enriched or depleted isotopes)
- LHV values are at standard reference conditions (25°C, 1 atm) unless otherwise specified
- LHV (Lower Heating Value / Net Calorific Value) is used rather than HHV
- Volume-basis calculations assume ideal gas behavior at standard conditions: 0°C (273.15 K), 1 atm
- The molar volume at standard conditions is 22.414 L/mol (at 0°C, 1 atm)
- Users understand the difference between mole% and mass% composition bases
- The file is intended for educational and general engineering reference, not safety-critical applications
- Users have access to Excel-compatible spreadsheet software with formula support
- LHV data sources include NIST Chemistry WebBook, Perry's Chemical Engineers' Handbook, and other authoritative references

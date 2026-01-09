# Data Model: Chemical Compound Database with Stream Composition Calculator

**Date**: 2026-01-09
**Branch**: `001-compound-molecular-weights`

## Workbook Structure

The Excel workbook consists of 4 worksheets:

```text
chemical_compound_calculator.xlsx
├── Calculator        # Main user interface - composition input & results
├── Database          # Compound database (150+ compounds)
├── Validation        # Test cases with reference calculations
└── Reference         # Constants, formulas, and source citations
```

## Worksheet Schemas

### 1. Calculator Worksheet (Main Interface)

**Purpose**: User input area and calculated results display

#### Layout Structure

```text
+------------------------------------------------------------------+
| Row 1-3: Title & Instructions                                     |
+------------------------------------------------------------------+
| Row 4-5: Input Basis Selection                                    |
|   Cell B4: "Input Basis:" | Cell C4: [Dropdown: Mole % / Mass %] |
+------------------------------------------------------------------+
| Row 6: Headers                                                    |
+------------------------------------------------------------------+
| Rows 7-166: Compound Data (160 rows for compounds)                |
|   A: #  B: Compound  C: Formula  D: MW  E: LHV(MJ/kg)             |
|   F: Input%  G: Converted%  H: LHV Contribution                   |
+------------------------------------------------------------------+
| Row 167: Totals Row                                               |
+------------------------------------------------------------------+
| Rows 169-175: Stream Results Section                              |
+------------------------------------------------------------------+
```

#### Column Definitions

| Column | Header | Width | Format | Type | Description |
|--------|--------|-------|--------|------|-------------|
| A | # | 5 | Number | Reference | Row number (1-160) |
| B | Compound Name | 30 | Text | Reference | Linked from Database |
| C | Molecular Formula | 15 | Text | Reference | Linked from Database |
| D | MW (g/mol) | 12 | Number (2 dec) | Reference | Linked from Database |
| E | LHV (MJ/kg) | 12 | Number (2 dec) | Reference | Linked from Database |
| F | Input (%) | 12 | Number (2 dec) | **INPUT** | User enters composition |
| G | Converted (%) | 14 | Number (2 dec) | Calculated | Auto-converted basis |
| H | LHV Contribution | 14 | Number (4 dec) | Calculated | Component contribution to stream LHV |

#### Cell Formatting

- **Input cells (Column F)**: Yellow background (#FFFF99), unlocked
- **Calculated cells (Column G, H)**: Light green background (#CCFFCC), locked
- **Reference cells (Columns A-E)**: White background, locked
- **Header row**: Bold, dark blue background (#003366), white text
- **Totals row**: Bold, light gray background (#E0E0E0)

#### Key Formulas

**Input Basis Selector (Cell C4)**:
```excel
Data Validation: List = "Mole %,Mass %"
```

**Named Ranges**:
```excel
InputBasis = Calculator!$C$4
MWColumn = Database!$D$2:$D$161
LHVColumn = Database!$E$2:$E$161
InputColumn = Calculator!$F$7:$F$166
```

**Converted Composition (Column G, Row 7)**:
```excel
=IF(F7="","",
  IF($C$4="Mole %",
    (F7*D7)/SUMPRODUCT($F$7:$F$166,$D$7:$D$166)*100,
    (F7/D7)/SUMPRODUCT($F$7:$F$166/$D$7:$D$166)*100
  )
)
```

**LHV Contribution (Column H, Row 7)**:
```excel
=IF(F7="","",
  IF($C$4="Mole %",
    G7/100*E7,
    F7/100*E7
  )
)
```

**Total Input (F167)**:
```excel
=SUM(F7:F166)
```

**Total Converted (G167)**:
```excel
=SUM(G7:G166)
```

**Total Validation (conditional formatting for F167)**:
```excel
Condition: =ABS(F167-100)>0.01
Format: Red background, bold text
```

#### Stream Results Section (Rows 169-175)

| Row | Label (Column A-B) | Value (Column C) | Formula |
|-----|-------------------|------------------|---------|
| 169 | **Stream Properties** | (section header) | - |
| 170 | Average MW (g/mol): | [calculated] | `=SUMPRODUCT(IF($C$4="Mole %",$F$7:$F$166,$G$7:$G$166)/100,$D$7:$D$166)` |
| 171 | Stream LHV (MJ/kg): | [calculated] | `=SUM(H7:H166)` |
| 172 | Stream LHV (MJ/m³): | [calculated] | `=C171*C170/22.414` |
| 173 | Standard Conditions: | 0°C, 1 atm | (static text) |
| 174 | Molar Volume: | 22.414 L/mol | (static text) |

### 2. Database Worksheet

**Purpose**: Master compound data repository (protected)

#### Column Definitions

| Column | Header | Width | Format | Description |
|--------|--------|-------|--------|-------------|
| A | # | 5 | Number | Sequential ID (1-160) |
| B | Compound Name | 30 | Text | IUPAC/common name |
| C | Molecular Formula | 15 | Text | Chemical formula |
| D | MW (g/mol) | 12 | Number (2 dec) | Molecular weight |
| E | LHV (MJ/kg) | 12 | Number (2 dec) | Lower heating value (mass basis) |
| F | LHV (MJ/m³) | 12 | Number (2 dec) | Lower heating value (volume basis) |
| G | Category | 20 | Text | Chemical class |
| H | CAS Number | 15 | Text | CAS registry number |
| I | Source | 30 | Text | Data source citation |

#### Data Validation Rules

- **MW**: Must be > 0, max 3 decimal places
- **LHV (MJ/kg)**: Must be >= 0 (0 for non-combustible)
- **Category**: Dropdown list of valid categories

#### Protection

- All cells locked
- Sheet protected with password (optional)
- No user editing allowed

### 3. Validation Worksheet

**Purpose**: Test cases to verify calculation accuracy

#### Structure

```text
+------------------------------------------------------------------+
| Test Case 1: Natural Gas Mixture                                  |
+------------------------------------------------------------------+
| Component | Mole% | MW | Mass%(calc) | Mass%(expected) | Pass?   |
+------------------------------------------------------------------+
| Methane   | 90.0  | 16.04 | [formula] | 79.16 | [IF match] |
| ...                                                               |
+------------------------------------------------------------------+
| Stream LHV (MJ/kg): [calc] | Expected: 46.47 | Δ: [diff] | Pass? |
| Stream LHV (MJ/m³): [calc] | Expected: 37.85 | Δ: [diff] | Pass? |
+------------------------------------------------------------------+

+------------------------------------------------------------------+
| Test Case 2: H2/O2 Mixture (50/50 mole%)                          |
+------------------------------------------------------------------+
| ...                                                               |
+------------------------------------------------------------------+

+------------------------------------------------------------------+
| Test Case 3: Pure Methane                                         |
+------------------------------------------------------------------+
| ...                                                               |
+------------------------------------------------------------------+
```

#### Pass/Fail Criteria

- Mole% ↔ Mass% conversion: ±0.01%
- Stream LHV: ±1% of expected value

### 4. Reference Worksheet

**Purpose**: Documentation, constants, and source citations

#### Sections

1. **Physical Constants**
   - Molar volume at STP: 22.414 L/mol
   - Standard conditions: 0°C (273.15 K), 1 atm

2. **Formula Reference**
   - Mole% to Mass% conversion formula
   - Mass% to Mole% conversion formula
   - Stream LHV (mass basis) formula
   - Stream LHV (volume basis) formula
   - Average molecular weight formula

3. **Data Sources**
   - NIST Chemistry WebBook (URL, access date)
   - Perry's Chemical Engineers' Handbook (edition, year)
   - IUPAC Standard Atomic Weights (year)

4. **Category Definitions**
   - List of all compound categories with descriptions

## Entity Relationships

```text
┌─────────────────┐         ┌─────────────────┐
│    Database     │         │   Calculator    │
│   (Compounds)   │◄────────│  (User Input)   │
├─────────────────┤         ├─────────────────┤
│ ID              │         │ Compound ref    │
│ Name            │────────►│ MW (lookup)     │
│ Formula         │         │ LHV (lookup)    │
│ MW              │         │ Input %         │
│ LHV_mass        │         │ Converted %     │
│ LHV_vol         │         │ LHV contrib     │
│ Category        │         └────────┬────────┘
│ CAS             │                  │
│ Source          │                  ▼
└─────────────────┘         ┌─────────────────┐
                            │  Stream Results │
                            ├─────────────────┤
                            │ Avg MW          │
                            │ LHV (MJ/kg)     │
                            │ LHV (MJ/m³)     │
                            └─────────────────┘
```

## Data Types & Constraints

### Compound Entity

| Field | Type | Constraints | Example |
|-------|------|-------------|---------|
| ID | Integer | 1-160, unique | 1 |
| Name | String | Max 50 chars | "Methane" |
| Formula | String | Max 20 chars | "CH₄" |
| MW | Decimal(6,2) | > 0 | 16.04 |
| LHV_mass | Decimal(6,2) | >= 0 | 50.01 |
| LHV_vol | Decimal(6,2) | >= 0, calc | 35.88 |
| Category | Enum | Valid categories | "Alkanes" |
| CAS | String | Format: ###-##-# | "74-82-8" |
| Source | String | Max 100 chars | "NIST" |

### Category Enum Values

1. Alkanes
2. Alkenes
3. Alkynes
4. Aromatics
5. Cyclic Hydrocarbons
6. Alcohols & Phenols
7. Carboxylic Acids
8. Aldehydes & Ketones
9. Ethers & Esters
10. Amines & Amides
11. Halogenated Compounds
12. Industrial Gases
13. Inorganic Acids & Bases
14. Common Solvents
15. Miscellaneous

### Composition Entry

| Field | Type | Constraints | Example |
|-------|------|-------------|---------|
| CompoundRef | Integer | FK to Compound.ID | 1 |
| InputPercent | Decimal(5,2) | 0-100, nullable | 90.00 |
| ConvertedPercent | Decimal(5,2) | 0-100, calculated | 79.16 |
| LHVContribution | Decimal(8,4) | >= 0, calculated | 39.66 |

### Stream Results

| Field | Type | Constraints | Example |
|-------|------|-------------|---------|
| AvgMW | Decimal(6,2) | > 0 | 18.24 |
| LHV_mass | Decimal(6,2) | >= 0 | 46.47 |
| LHV_vol | Decimal(6,2) | >= 0 | 37.85 |

## Excel-Specific Implementation Notes

### Named Ranges

| Name | Range | Purpose |
|------|-------|---------|
| InputBasis | Calculator!$C$4 | User-selected basis |
| CompoundTable | Database!$A$2:$I$161 | Full compound data |
| MWRange | Database!$D$2:$D$161 | Molecular weights |
| LHVRange | Database!$E$2:$E$161 | LHV values |
| InputRange | Calculator!$F$7:$F$166 | User input cells |
| ConvertedRange | Calculator!$G$7:$G$166 | Converted values |
| ContribRange | Calculator!$H$7:$H$166 | LHV contributions |

### Data Validation

| Location | Type | Settings |
|----------|------|----------|
| C4 (Input Basis) | List | "Mole %,Mass %" |
| F7:F166 (Input %) | Decimal | Between 0 and 100 |

### Conditional Formatting

| Location | Condition | Format |
|----------|-----------|--------|
| F167 (Total) | ABS(value-100) > 0.01 | Red fill, bold |
| G7:G166 | Value > 0 | Light green fill |
| H7:H166 | Value > 0 | Light blue fill |

### Sheet Protection

| Sheet | Protection Level | Allowed Actions |
|-------|-----------------|-----------------|
| Calculator | Protected | Edit F7:F166, C4 only |
| Database | Protected | None |
| Validation | Protected | None |
| Reference | Protected | None |

## File Size Estimate

| Component | Size (KB) |
|-----------|-----------|
| Database (160 rows × 9 cols) | 50 |
| Calculator (formulas) | 100 |
| Validation (test cases) | 30 |
| Reference (documentation) | 20 |
| Excel overhead | 100 |
| **Total Estimated** | **~300 KB** |

Well under the 5MB constraint.

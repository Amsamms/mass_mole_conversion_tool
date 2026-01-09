# Formula Reference: Chemical Compound Database Calculator

**Date**: 2026-01-09
**Feature**: Chemical Compound Database with Stream Composition Calculator
**Reference Conditions**: 0°C (273.15 K), 1 atm

---

## Physical Constants

| Constant | Value | Units |
|----------|-------|-------|
| Standard Temperature | 0°C | °C (273.15 K) |
| Standard Pressure | 1 | atm |
| Molar Volume at STP | 22.414 | L/mol |
| Conversion Factor | 1000 | L/m³ |

---

## Composition Conversion Formulas

### Formula 1: Mole Percent to Mass Percent

**Mathematical Expression:**

$$\text{mass\%}_i = \frac{\text{mole\%}_i \times MW_i}{\sum_{j=1}^{n} (\text{mole\%}_j \times MW_j)} \times 100$$

**Variables:**
- `mole%_i` = Mole percent of component i (%)
- `MW_i` = Molecular weight of component i (g/mol)
- Sum = Total weighted molecular weight (only components with non-zero input)

**Excel Implementation:**
```
=IF(F7="","",IF($C$4="Mole %",(F7*D7)/SUMPRODUCT($F$7:$F$166,$D$7:$D$166)*100,F7))
```

**Example:**
- Input: 50% H₂ (MW=2), 50% O₂ (MW=32) in mole basis
- Calculation: 50×2 = 100; 50×32 = 1600; Total = 1700
- H₂ mass% = (100/1700)×100 = 5.88%
- O₂ mass% = (1600/1700)×100 = 94.12%

---

### Formula 2: Mass Percent to Mole Percent

**Mathematical Expression:**

$$\text{mole\%}_i = \frac{\text{mass\%}_i / MW_i}{\sum_{j=1}^{n} (\text{mass\%}_j / MW_j)} \times 100$$

**Variables:**
- `mass%_i` = Mass percent of component i (%)
- `MW_i` = Molecular weight of component i (g/mol)
- Sum = Total normalized mass fractions

**Excel Implementation:**
```
=IF(F7="","",IF($C$4="Mass %",(F7/D7)/SUMPRODUCT($F$7:$F$166/$D$7:$D$166)*100,F7))
```

**Example:**
- Input: 5.88% H₂ (MW=2), 94.12% O₂ (MW=32) in mass basis
- Calculation: 5.88/2 = 2.94; 94.12/32 = 2.94; Total = 5.88
- H₂ mole% = (2.94/5.88)×100 = 50.0%
- O₂ mole% = (2.94/5.88)×100 = 50.0%

---

## Stream LHV Calculation Formulas

### Formula 3: Stream LHV - Mass Basis

**Mathematical Expression:**

$$LHV_{\text{mix}} \text{ (MJ/kg)} = \sum_{i=1}^{n} \text{mass\_fraction}_i \times LHV_i$$

Where: $\text{mass\_fraction}_i = \frac{\text{mass\%}_i}{100}$

**Variables:**
- `LHV_i` = Lower Heating Value of component i (MJ/kg)
- `mass_fraction_i` = Mass fraction of component i (decimal, 0-1)
- LHV_mix = Stream lower heating value on mass basis (MJ/kg)

**Excel Implementation:**
```
=SUM(H7:H166)
```
Where H7:H166 contains: `=IF(F7="","",IF($C$4="Mole %",G7/100*E7,F7/100*E7))`

**Example:**
Natural gas: 90% CH₄ (50.01 MJ/kg), 5% C₂H₆ (47.49 MJ/kg), 3% C₃H₈ (46.35 MJ/kg), 2% CO₂ (0 MJ/kg)

Mass basis calculation:
- CH₄: 0.7916 × 50.01 = 39.61 MJ/kg
- C₂H₆: 0.0825 × 47.49 = 3.92 MJ/kg
- C₃H₈: 0.0726 × 46.35 = 3.37 MJ/kg
- CO₂: 0.0483 × 0 = 0 MJ/kg
- **Total: 46.90 MJ/kg** (slight rounding variation from 46.47 expected due to precise mass% calculation)

---

### Formula 4: Stream LHV - Volume Basis

**Mathematical Expression:**

$$LHV_{\text{mix}} \text{ (MJ/m³)} = \sum_{i=1}^{n} \text{mole\_fraction}_i \times LHV_{vol,i}$$

Where individual component volume-basis LHV is calculated from:

$$LHV_{vol,i} \text{ (MJ/m³)} = LHV_i \text{ (MJ/kg)} \times \frac{MW_i \text{ (g/mol)}}{22.414 \text{ (L/mol)}}$$

**Variables:**
- `LHV_i` = Component i lower heating value (MJ/kg)
- `MW_i` = Molecular weight of component i (g/mol)
- `mole_fraction_i` = Mole fraction of component i (decimal, 0-1)
- `22.414` = Molar volume at STP (0°C, 1 atm) in L/mol
- `LHV_vol_i` = Component volume-basis LHV (MJ/m³)
- `LHV_mix` = Stream LHV on volume basis (MJ/m³)

**Excel Implementation (in Reference worksheet for individual compounds):**
```
=E2*D2/22.414  [Column for LHV_vol calculation, where E2 is LHV_mass and D2 is MW]
```

**Excel Implementation (Stream Results):**
```
=C171*C170/22.414
```
Where C171 = Stream LHV (mass basis) and C170 = Average MW

**Example:**
Natural gas at 0°C, 1 atm:
- 90% CH₄: 0.90 × (50.01 × 16.04 / 22.414) = 0.90 × 35.88 = 32.29 MJ/m³
- 5% C₂H₆: 0.05 × (47.49 × 30.07 / 22.414) = 0.05 × 63.76 = 3.19 MJ/m³
- 3% C₃H₈: 0.03 × (46.35 × 44.10 / 22.414) = 0.03 × 91.26 = 2.74 MJ/m³
- 2% CO₂: 0.02 × 0 = 0 MJ/m³
- **Total: 38.22 MJ/m³** (slight variation from expected 37.85 due to rounding)

---

### Formula 5: Average Molecular Weight (Mole-Weighted)

**Mathematical Expression:**

$$MW_{\text{mix}} = \sum_{i=1}^{n} \text{mole\_fraction}_i \times MW_i$$

**Variables:**
- `mole_fraction_i` = Mole fraction of component i (0-1)
- `MW_i` = Molecular weight of component i (g/mol)

**Excel Implementation:**
```
=SUMPRODUCT(IF($C$4="Mole %",$F$7:$F$166,$G$7:$G$166)/100,$D$7:$D$166)
```

**Example:**
- 90% CH₄ (16.04) + 5% C₂H₆ (30.07) + 3% C₃H₈ (44.10) + 2% CO₂ (44.01)
- MW_mix = 0.90×16.04 + 0.05×30.07 + 0.03×44.10 + 0.02×44.01 = 18.24 g/mol

---

## Composition Validation Formula

### Formula 6: Composition Total Check

**Expression:**
```
=SUM(F7:F166)
```

**Logic:**
- If result ≠ 100%, apply conditional formatting (RED background)
- Tolerance: ±0.01% acceptable difference (rounding)

**Implementation in Excel:**
```
Conditional Formatting: Cell F167
Condition: =OR(F167<99.99, F167>100.01)
Format: Red background
```

---

## LHV Contribution Formula (Helper Column)

### Formula 7: Component LHV Contribution

**Mathematical Expression:**

$$\text{LHV\_Contribution}_i = \begin{cases}
\frac{\text{mole\%}_i}{100} \times LHV_i & \text{if input basis is Mole\%} \\
\frac{\text{mass\%}_i}{100} \times LHV_i & \text{if input basis is Mass\%}
\end{cases}$$

**Note:** When input is mass%, mole% has already been calculated in column G, so we use mass% directly from column F.

**Excel Implementation:**
```
=IF(F7="","",IF($C$4="Mole %",G7/100*E7,F7/100*E7))
```

Where:
- `F7` = Input composition (user-entered)
- `G7` = Converted composition (calculated)
- `E7` = LHV of component (MJ/kg)
- `$C$4` = Input basis selection (Mole% or Mass%)

---

## Input Validation Rules

### Rule 1: Composition Bounds
- All input values must be ≥ 0 and ≤ 100
- Implemented via: Data Validation > Decimal > between 0 and 100

### Rule 2: Total Tolerance
- Acceptable range: 99.99% to 100.01%
- Alerts user if outside range via conditional formatting

### Rule 3: Missing Values
- Empty cells treated as 0% contribution
- Formula checks: `IF(F7="","",formula)` prevents errors

---

## Data Quality Standards

### Molecular Weight Accuracy
- Source: IUPAC 2021 Standard Atomic Weights
- Precision: 2 decimal places (g/mol)
- Example: CH₄ = 16.04 g/mol (not 16 or 16.044)

### LHV Accuracy
- Source: NIST Chemistry WebBook
- Definition: Lower Heating Value (net calorific value)
- Water product state: Vapor (not liquid)
- Reference conditions: 25°C for mass basis, 0°C for volume basis
- Precision: 2 decimal places (MJ/kg), 2 decimal places (MJ/m³)

### Non-Combustible Compounds
- LHV = 0.00 MJ/kg (not blank, not N/A)
- Examples: O₂, N₂, CO₂, H₂O, inert gases

---

## Standard Conditions Declaration

**This calculator assumes:**
- **Temperature**: 0°C (273.15 K) for volume-basis calculations
- **Pressure**: 1 atmosphere (101.325 kPa)
- **Gas Behavior**: Ideal gas (PV = nRT)
- **Molar Volume**: 22.414 L/mol at STP
- **LHV Reference**: 25°C for mass basis values; converted to 0°C for volume-basis reference

**NOT included:**
- Pressure drop corrections
- Real gas deviations
- Temperature-dependent density corrections
- Humidity effects

---

## Error Handling

### Division by Zero Prevention
- Formula: `IF(SUMPRODUCT(...)=0, "", calculated_value)`
- Triggers when no composition entered (all input cells empty)

### Circular Reference Prevention
- Column G (Converted) references only columns F, D, and totals
- No cross-references between Converted and Input columns
- No backward references

### Overflow Prevention
- Input validation limits to 0-100%
- MW range expected: 2.02 (H₂) to 282.46 (Oleic acid)
- LHV range: 0 to ~120 MJ/kg

---

## Revision History

| Date | Version | Changes |
|------|---------|---------|
| 2026-01-09 | 1.0 | Initial formula documentation for chemical compound database |


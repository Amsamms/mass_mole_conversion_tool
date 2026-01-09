# Quickstart Guide: Chemical Compound Calculator

## Overview

The Chemical Compound Calculator is an Excel-based tool for:
- Looking up molecular weights and LHV values for 160 common chemical compounds
- Converting stream compositions between mole% and mass%
- Calculating stream LHV on both mass (MJ/kg) and volume (MJ/m³) bases

## System Requirements

- Microsoft Excel 2016 or later (Windows/Mac)
- LibreOffice Calc 6.0 or later (Windows/Mac/Linux)
- No macros or add-ins required

## Getting Started

### Step 1: Open the File

1. Download `chemical_compound_calculator.xlsx`
2. Open in Excel or LibreOffice Calc
3. If prompted, enable editing (the file contains protected formulas)

### Step 2: Select Input Basis

In the **Calculator** worksheet:

1. Locate cell **C4** (labeled "Input Basis")
2. Click the dropdown arrow
3. Select either:
   - **Mole %** - if your composition is on a molar basis
   - **Mass %** - if your composition is on a mass/weight basis

### Step 3: Enter Stream Composition

1. Find your compounds in the list (Column B)
2. Enter percentage values in **Column F** (yellow cells)
3. The **Total** row (Row 167) shows the sum of your entries

**Tips:**
- Only enter values for compounds present in your stream
- Leave other cells blank or as 0
- Total should equal 100% (red warning appears if not)

### Step 4: Read Results

Results update automatically as you enter data:

| Result | Location | Description |
|--------|----------|-------------|
| Converted % | Column G | Composition in the alternate basis |
| LHV Contribution | Column H | Each component's energy contribution |
| Average MW | Cell C170 | Stream average molecular weight |
| Stream LHV (MJ/kg) | Cell C171 | Heating value per kg of mixture |
| Stream LHV (MJ/m³) | Cell C172 | Heating value per m³ at 0°C, 1 atm |

## Example: Natural Gas Analysis

### Input Data
- Input Basis: **Mole %**
- Methane: 90.0%
- Ethane: 5.0%
- Propane: 3.0%
- CO₂: 2.0%

### Steps
1. Set C4 to "Mole %"
2. Find Methane (Row 7) → Enter 90 in F7
3. Find Ethane (Row 8) → Enter 5 in F8
4. Find Propane (Row 9) → Enter 3 in F9
5. Find Carbon dioxide (Row 128) → Enter 2 in F128

### Expected Results
| Property | Value |
|----------|-------|
| Total Input | 100.00% |
| Average MW | 18.24 g/mol |
| Stream LHV (MJ/kg) | 46.47 |
| Stream LHV (MJ/m³) | 37.85 |

### Converted Composition (Mass %)
| Component | Mass % |
|-----------|--------|
| Methane | 79.16% |
| Ethane | 8.25% |
| Propane | 7.26% |
| CO₂ | 4.83% |

## Worksheet Descriptions

### Calculator (Main)
Your primary workspace. Enter compositions here and view all results.

### Database
Contains all 160 compounds with:
- Molecular formula
- Molecular weight (g/mol)
- LHV (MJ/kg and MJ/m³)
- Chemical category
- CAS number

Use Excel's filter feature to find compounds by category.

### Validation
Pre-configured test cases verifying calculation accuracy. Use to confirm the spreadsheet is working correctly.

### Reference
Documentation including:
- Standard conditions (0°C, 1 atm)
- Conversion formulas
- Data sources (NIST, Perry's, IUPAC)

## Common Tasks

### Finding a Compound

**Method 1: Scroll**
- Compounds are organized by category (Alkanes first, then Alkenes, etc.)

**Method 2: Search (Ctrl+F)**
1. Press Ctrl+F (Cmd+F on Mac)
2. Type compound name or formula
3. Click "Find Next"

**Method 3: Filter by Category**
1. Go to Database worksheet
2. Click filter dropdown on Category column
3. Select desired category

### Clearing Previous Input

To start a new calculation:
1. Select range F7:F166
2. Press Delete key
3. All calculated values reset automatically

### Switching Between Mole% and Mass%

Simply change the dropdown in C4. Your input values remain, but:
- The "Converted %" column recalculates
- Stream results adjust to match the new basis

## Formulas Reference

### Mole% → Mass% Conversion
```
mass%ᵢ = (mole%ᵢ × MWᵢ) / Σ(mole%ⱼ × MWⱼ) × 100
```

### Mass% → Mole% Conversion
```
mole%ᵢ = (mass%ᵢ / MWᵢ) / Σ(mass%ⱼ / MWⱼ) × 100
```

### Stream LHV (Mass Basis)
```
LHV_mix (MJ/kg) = Σ(mass_fractionᵢ × LHVᵢ)
```

### Stream LHV (Volume Basis)
```
LHV_mix (MJ/m³) = LHV_mix (MJ/kg) × MW_avg / 22.414
```

Where 22.414 L/mol is the molar volume at 0°C, 1 atm.

## Troubleshooting

### Total Doesn't Equal 100%
- Check for typos in entered values
- Ensure all components are accounted for
- Red highlighting indicates the discrepancy

### #VALUE! or #DIV/0! Errors
- Ensure Input Basis is selected in C4
- Check that at least one composition value is entered
- Verify no text values in composition column

### Compound Not Found
- Check spelling (use Ctrl+F for search)
- Try alternate names (e.g., "Ethene" vs "Ethylene")
- Check the Database worksheet for available compounds

### File Won't Open
- Ensure Excel 2016+ or LibreOffice Calc 6.0+
- File is .xlsx format (not .xls)
- Try "Open and Repair" if file is corrupted

## Data Sources

All property data is sourced from:
- **NIST Chemistry WebBook** - Primary source for LHV values
- **IUPAC 2021 Standard Atomic Weights** - Molecular weights
- **Perry's Chemical Engineers' Handbook, 9th Ed.** - Secondary verification

See the Reference worksheet for complete citations.

## Support

For issues or questions:
- Check the Validation worksheet to verify calculations
- Review the Reference worksheet for methodology
- Compare results with published data for your specific mixture

## Version

- Version: 1.0
- Standard Conditions: 0°C (273.15 K), 1 atm
- Molar Volume: 22.414 L/mol

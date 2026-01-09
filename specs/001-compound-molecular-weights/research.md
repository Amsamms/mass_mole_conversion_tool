# Research: Chemical Compound Database with Stream Composition Calculator

**Date**: 2026-01-09
**Branch**: `001-compound-molecular-weights`

## Data Sources

### Decision: Primary Data Sources

| Property | Primary Source | Secondary Source |
|----------|----------------|------------------|
| Molecular Weight | IUPAC 2021 Standard Atomic Weights | NIST Chemistry WebBook |
| LHV (Lower Heating Value) | NIST Chemistry WebBook | Perry's Chemical Engineers' Handbook (9th Ed.) |
| CAS Numbers | PubChem Database | NIST Chemistry WebBook |

**Rationale**: IUPAC provides authoritative atomic weights updated periodically. NIST Chemistry WebBook offers free, peer-reviewed thermochemical data. Perry's serves as the industry-standard engineering reference.

**Alternatives Considered**:
- GPSA Engineering Data Book: Excellent for natural gas, but limited compound coverage
- Yaws' Handbook: Comprehensive but requires subscription access
- CRC Handbook: Authoritative but physical book access limitations

## Standard Conditions

### Decision: 0°C (273.15 K), 1 atm

- Molar volume: 22.414 L/mol
- Used for all volume-basis LHV calculations (MJ/m³)

**Rationale**: Per user clarification in spec session. Traditional STP definition widely used in chemical engineering.

**Alternatives Considered**:
- 25°C, 1 atm (ISO/IUPAC): More modern but different molar volume (24.465 L/mol)
- 15°C, 1 atm (ISO 13443): Common in oil & gas, but less universal
- 60°F, 14.696 psia: US petroleum industry, but metric preferred

## Compound Database Design

### Decision: 160 Compounds Across 12 Categories

Target: 160 compounds to exceed the 150 minimum with margin for any exclusions.

**Rationale**: Covers all major compound classes used in chemical engineering while remaining manageable in a single worksheet.

### Category Distribution

| Category | Target Count | Key Compounds |
|----------|-------------|---------------|
| Alkanes | 15 | Methane through Decane, Isobutane, Isopentane, Neopentane |
| Alkenes | 12 | Ethene through Decene, Isobutene, key isomers |
| Alkynes | 6 | Acetylene, Propyne, 1-Butyne, 2-Butyne, 1-Pentyne, 1-Hexyne |
| Aromatics | 15 | Benzene, Toluene, Xylenes (o,m,p), Ethylbenzene, Styrene, Naphthalene, etc. |
| Cyclic Hydrocarbons | 8 | Cyclopropane through Cyclohexane, Methylcyclohexane, Decalin |
| Alcohols & Phenols | 15 | Methanol through Decanol, Phenol, Cresols, Glycols |
| Carboxylic Acids | 10 | Formic through Decanoic acid, Benzoic acid |
| Aldehydes & Ketones | 10 | Formaldehyde, Acetaldehyde, Acetone, MEK, MIBK, Benzaldehyde |
| Ethers & Esters | 12 | Dimethyl ether, Diethyl ether, MTBE, Ethyl acetate, Methyl formate |
| Amines & Amides | 8 | Ammonia, Methylamine, Dimethylamine, Aniline, Formamide |
| Halogenated Compounds | 12 | Chloromethane, Dichloromethane, Chloroform, CCl4, Freons, HFCs |
| Industrial Gases | 10 | H2, O2, N2, CO, CO2, H2S, SO2, NO, NO2, Ar |
| Inorganic Acids & Bases | 8 | HCl, H2SO4, HNO3, H3PO4, NaOH, KOH, NH4OH, Ca(OH)2 |
| Common Solvents | 10 | Water, THF, Acetonitrile, DMF, DMSO, NMP, Pyridine |
| Miscellaneous | 9 | Sulfur, Hydrogen sulfide, Carbon disulfide, Urea, etc. |

**Total**: ~160 compounds

## Complete Compound List

### Alkanes (15)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 1 | Methane | CH₄ | 16.04 | 50.01 | 35.88 | 74-82-8 |
| 2 | Ethane | C₂H₆ | 30.07 | 47.49 | 63.76 | 74-84-0 |
| 3 | Propane | C₃H₈ | 44.10 | 46.35 | 91.26 | 74-98-6 |
| 4 | n-Butane | C₄H₁₀ | 58.12 | 45.75 | 118.68 | 106-97-8 |
| 5 | Isobutane | C₄H₁₀ | 58.12 | 45.57 | 118.21 | 75-28-5 |
| 6 | n-Pentane | C₅H₁₂ | 72.15 | 45.35 | 146.18 | 109-66-0 |
| 7 | Isopentane | C₅H₁₂ | 72.15 | 45.24 | 145.83 | 78-78-4 |
| 8 | Neopentane | C₅H₁₂ | 72.15 | 45.00 | 145.05 | 463-82-1 |
| 9 | n-Hexane | C₆H₁₄ | 86.18 | 45.10 | 173.63 | 110-54-3 |
| 10 | n-Heptane | C₇H₁₆ | 100.20 | 44.93 | 201.04 | 142-82-5 |
| 11 | n-Octane | C₈H₁₈ | 114.23 | 44.79 | 228.49 | 111-65-9 |
| 12 | n-Nonane | C₉H₂₀ | 128.26 | 44.68 | 255.94 | 111-84-2 |
| 13 | n-Decane | C₁₀H₂₂ | 142.28 | 44.60 | 283.52 | 124-18-5 |
| 14 | 2-Methylpentane | C₆H₁₄ | 86.18 | 44.98 | 173.16 | 107-83-5 |
| 15 | 2,2-Dimethylbutane | C₆H₁₄ | 86.18 | 44.84 | 172.62 | 75-83-2 |

### Alkenes (12)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 16 | Ethene (Ethylene) | C₂H₄ | 28.05 | 47.16 | 59.09 | 74-85-1 |
| 17 | Propene (Propylene) | C₃H₆ | 42.08 | 45.78 | 86.04 | 115-07-1 |
| 18 | 1-Butene | C₄H₈ | 56.11 | 45.31 | 113.53 | 106-98-9 |
| 19 | 2-Butene (cis) | C₄H₈ | 56.11 | 45.17 | 113.18 | 590-18-1 |
| 20 | 2-Butene (trans) | C₄H₈ | 56.11 | 45.12 | 113.05 | 624-64-6 |
| 21 | Isobutene | C₄H₈ | 56.11 | 45.05 | 112.88 | 115-11-7 |
| 22 | 1-Pentene | C₅H₁₀ | 70.13 | 44.98 | 140.84 | 109-67-1 |
| 23 | 1-Hexene | C₆H₁₂ | 84.16 | 44.79 | 168.35 | 592-41-6 |
| 24 | 1-Heptene | C₇H₁₄ | 98.19 | 44.66 | 195.81 | 592-76-7 |
| 25 | 1-Octene | C₈H₁₆ | 112.21 | 44.56 | 223.32 | 111-66-0 |
| 26 | 1-Decene | C₁₀H₂₀ | 140.27 | 44.42 | 278.32 | 872-05-9 |
| 27 | 1,3-Butadiene | C₄H₆ | 54.09 | 44.61 | 107.74 | 106-99-0 |

### Alkynes (6)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 28 | Acetylene (Ethyne) | C₂H₂ | 26.04 | 48.22 | 56.07 | 74-86-2 |
| 29 | Propyne | C₃H₄ | 40.06 | 46.19 | 82.63 | 74-99-7 |
| 30 | 1-Butyne | C₄H₆ | 54.09 | 45.59 | 110.11 | 107-00-6 |
| 31 | 2-Butyne | C₄H₆ | 54.09 | 45.42 | 109.70 | 503-17-3 |
| 32 | 1-Pentyne | C₅H₈ | 68.12 | 45.11 | 137.20 | 627-19-0 |
| 33 | 1-Hexyne | C₆H₁₀ | 82.14 | 44.89 | 164.67 | 693-02-7 |

### Aromatics (15)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 34 | Benzene | C₆H₆ | 78.11 | 40.14 | 140.06 | 71-43-2 |
| 35 | Toluene | C₇H₈ | 92.14 | 40.52 | 166.78 | 108-88-3 |
| 36 | o-Xylene | C₈H₁₀ | 106.17 | 40.81 | 193.54 | 95-47-6 |
| 37 | m-Xylene | C₈H₁₀ | 106.17 | 40.78 | 193.40 | 108-38-3 |
| 38 | p-Xylene | C₈H₁₀ | 106.17 | 40.77 | 193.35 | 106-42-3 |
| 39 | Ethylbenzene | C₈H₁₀ | 106.17 | 40.93 | 194.11 | 100-41-4 |
| 40 | Styrene | C₈H₈ | 104.15 | 40.50 | 188.36 | 100-42-5 |
| 41 | Cumene (Isopropylbenzene) | C₉H₁₂ | 120.19 | 41.20 | 221.15 | 98-82-8 |
| 42 | 1,2,4-Trimethylbenzene | C₉H₁₂ | 120.19 | 40.98 | 220.00 | 95-63-6 |
| 43 | 1,3,5-Trimethylbenzene | C₉H₁₂ | 120.19 | 40.94 | 219.78 | 108-67-8 |
| 44 | Naphthalene | C₁₀H₈ | 128.17 | 38.94 | 222.99 | 91-20-3 |
| 45 | Biphenyl | C₁₂H₁₀ | 154.21 | 39.42 | 271.57 | 92-52-4 |
| 46 | Anthracene | C₁₄H₁₀ | 178.23 | 38.52 | 306.60 | 120-12-7 |
| 47 | Phenanthrene | C₁₄H₁₀ | 178.23 | 38.48 | 306.28 | 85-01-8 |
| 48 | n-Propylbenzene | C₉H₁₂ | 120.19 | 41.08 | 220.53 | 103-65-1 |

### Cyclic Hydrocarbons (8)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 49 | Cyclopropane | C₃H₆ | 42.08 | 46.51 | 87.41 | 75-19-4 |
| 50 | Cyclobutane | C₄H₈ | 56.11 | 45.71 | 114.53 | 287-23-0 |
| 51 | Cyclopentane | C₅H₁₀ | 70.13 | 44.64 | 139.77 | 287-92-3 |
| 52 | Cyclohexane | C₆H₁₂ | 84.16 | 43.81 | 164.67 | 110-82-7 |
| 53 | Methylcyclopentane | C₆H₁₂ | 84.16 | 44.10 | 165.76 | 96-37-7 |
| 54 | Methylcyclohexane | C₇H₁₄ | 98.19 | 43.37 | 190.14 | 108-87-2 |
| 55 | Ethylcyclohexane | C₈H₁₆ | 112.21 | 43.22 | 216.60 | 1678-91-7 |
| 56 | Decalin (Decahydronaphthalene) | C₁₀H₁₈ | 138.25 | 42.62 | 263.19 | 91-17-8 |

### Alcohols & Phenols (15)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 57 | Methanol | CH₃OH | 32.04 | 19.93 | 28.52 | 67-56-1 |
| 58 | Ethanol | C₂H₅OH | 46.07 | 26.81 | 55.15 | 64-17-5 |
| 59 | 1-Propanol | C₃H₇OH | 60.10 | 30.68 | 82.35 | 71-23-8 |
| 60 | 2-Propanol (Isopropanol) | C₃H₇OH | 60.10 | 30.45 | 81.73 | 67-63-0 |
| 61 | 1-Butanol | C₄H₉OH | 74.12 | 33.08 | 109.49 | 71-36-3 |
| 62 | 2-Butanol | C₄H₉OH | 74.12 | 32.85 | 108.73 | 78-92-2 |
| 63 | tert-Butanol | C₄H₉OH | 74.12 | 32.58 | 107.84 | 75-65-0 |
| 64 | 1-Pentanol | C₅H₁₁OH | 88.15 | 34.73 | 136.71 | 71-41-0 |
| 65 | 1-Hexanol | C₆H₁₃OH | 102.17 | 36.00 | 164.24 | 111-27-3 |
| 66 | 1-Octanol | C₈H₁₇OH | 130.23 | 37.72 | 219.40 | 111-87-5 |
| 67 | Phenol | C₆H₅OH | 94.11 | 32.45 | 136.39 | 108-95-2 |
| 68 | o-Cresol | C₇H₇OH | 108.14 | 33.54 | 161.99 | 95-48-7 |
| 69 | Ethylene glycol | C₂H₆O₂ | 62.07 | 16.96 | 47.01 | 107-21-1 |
| 70 | Propylene glycol | C₃H₈O₂ | 76.09 | 20.51 | 69.71 | 57-55-6 |
| 71 | Glycerol | C₃H₈O₃ | 92.09 | 16.07 | 66.08 | 56-81-5 |

### Carboxylic Acids (10)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 72 | Formic acid | HCOOH | 46.03 | 5.53 | 11.36 | 64-18-6 |
| 73 | Acetic acid | CH₃COOH | 60.05 | 14.56 | 39.05 | 64-19-7 |
| 74 | Propionic acid | C₂H₅COOH | 74.08 | 20.64 | 68.30 | 79-09-4 |
| 75 | Butyric acid | C₃H₇COOH | 88.11 | 24.78 | 97.48 | 107-92-6 |
| 76 | Valeric acid | C₄H₉COOH | 102.13 | 27.75 | 126.55 | 109-52-4 |
| 77 | Hexanoic acid | C₅H₁₁COOH | 116.16 | 29.96 | 155.38 | 142-62-1 |
| 78 | Heptanoic acid | C₆H₁₃COOH | 130.18 | 31.62 | 183.85 | 111-14-8 |
| 79 | Octanoic acid | C₇H₁₅COOH | 144.21 | 32.90 | 211.91 | 124-07-2 |
| 80 | Benzoic acid | C₆H₅COOH | 122.12 | 26.41 | 144.04 | 65-85-0 |
| 81 | Oleic acid | C₁₈H₃₄O₂ | 282.46 | 39.30 | 495.63 | 112-80-1 |

### Aldehydes & Ketones (10)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 82 | Formaldehyde | HCHO | 30.03 | 17.28 | 23.18 | 50-00-0 |
| 83 | Acetaldehyde | CH₃CHO | 44.05 | 24.37 | 47.93 | 75-07-0 |
| 84 | Propionaldehyde | C₂H₅CHO | 58.08 | 28.89 | 74.92 | 123-38-6 |
| 85 | Butyraldehyde | C₃H₇CHO | 72.11 | 31.61 | 101.79 | 123-72-8 |
| 86 | Benzaldehyde | C₆H₅CHO | 106.12 | 31.11 | 147.42 | 100-52-7 |
| 87 | Acetone | (CH₃)₂CO | 58.08 | 28.55 | 74.04 | 67-64-1 |
| 88 | Methyl ethyl ketone (MEK) | C₂H₅COCH₃ | 72.11 | 31.40 | 101.11 | 78-93-3 |
| 89 | Methyl isobutyl ketone (MIBK) | (CH₃)₂CHCH₂COCH₃ | 100.16 | 34.49 | 154.23 | 108-10-1 |
| 90 | Cyclohexanone | C₆H₁₀O | 98.14 | 33.04 | 144.80 | 108-94-1 |
| 91 | Acetophenone | C₆H₅COCH₃ | 120.15 | 32.23 | 172.95 | 98-86-2 |

### Ethers & Esters (12)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 92 | Dimethyl ether | CH₃OCH₃ | 46.07 | 28.84 | 59.34 | 115-10-6 |
| 93 | Diethyl ether | C₂H₅OC₂H₅ | 74.12 | 33.88 | 112.14 | 60-29-7 |
| 94 | Methyl tert-butyl ether (MTBE) | (CH₃)₃COCH₃ | 88.15 | 35.07 | 138.07 | 1634-04-4 |
| 95 | Ethyl tert-butyl ether (ETBE) | (CH₃)₃COC₂H₅ | 102.17 | 36.28 | 165.52 | 637-92-3 |
| 96 | Tetrahydrofuran (THF) | C₄H₈O | 72.11 | 32.14 | 103.50 | 109-99-9 |
| 97 | 1,4-Dioxane | C₄H₈O₂ | 88.11 | 25.54 | 100.48 | 123-91-1 |
| 98 | Methyl formate | HCOOCH₃ | 60.05 | 15.36 | 41.19 | 107-31-3 |
| 99 | Ethyl formate | HCOOC₂H₅ | 74.08 | 20.24 | 66.98 | 109-94-4 |
| 100 | Methyl acetate | CH₃COOCH₃ | 74.08 | 19.69 | 65.16 | 79-20-9 |
| 101 | Ethyl acetate | CH₃COOC₂H₅ | 88.11 | 23.38 | 91.98 | 141-78-6 |
| 102 | Butyl acetate | CH₃COO(CH₂)₃CH₃ | 116.16 | 27.54 | 142.85 | 123-86-4 |
| 103 | Vinyl acetate | CH₃COOCH=CH₂ | 86.09 | 23.47 | 90.21 | 108-05-4 |

### Amines & Amides (8)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 104 | Ammonia | NH₃ | 17.03 | 18.57 | 14.12 | 7664-41-7 |
| 105 | Methylamine | CH₃NH₂ | 31.06 | 28.20 | 39.11 | 74-89-5 |
| 106 | Dimethylamine | (CH₃)₂NH | 45.08 | 34.06 | 68.56 | 124-40-3 |
| 107 | Trimethylamine | (CH₃)₃N | 59.11 | 37.07 | 97.85 | 75-50-3 |
| 108 | Ethylamine | C₂H₅NH₂ | 45.08 | 33.11 | 66.65 | 75-04-7 |
| 109 | Aniline | C₆H₅NH₂ | 93.13 | 35.28 | 146.78 | 62-53-3 |
| 110 | Formamide | HCONH₂ | 45.04 | 12.51 | 25.16 | 75-12-7 |
| 111 | Acetamide | CH₃CONH₂ | 59.07 | 18.23 | 48.08 | 60-35-5 |

### Halogenated Compounds (12)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 112 | Chloromethane | CH₃Cl | 50.49 | 12.14 | 27.37 | 74-87-3 |
| 113 | Dichloromethane | CH₂Cl₂ | 84.93 | 5.83 | 22.12 | 75-09-2 |
| 114 | Chloroform | CHCl₃ | 119.38 | 3.14 | 16.74 | 67-66-3 |
| 115 | Carbon tetrachloride | CCl₄ | 153.82 | 0.42 | 2.88 | 56-23-5 |
| 116 | Chloroethane | C₂H₅Cl | 64.51 | 18.71 | 53.91 | 75-00-3 |
| 117 | 1,2-Dichloroethane | ClCH₂CH₂Cl | 98.96 | 11.26 | 49.77 | 107-06-2 |
| 118 | Vinyl chloride | CH₂=CHCl | 62.50 | 18.10 | 50.52 | 75-01-4 |
| 119 | Bromomethane | CH₃Br | 94.94 | 7.73 | 32.76 | 74-83-9 |
| 120 | Chlorobenzene | C₆H₅Cl | 112.56 | 27.82 | 139.88 | 108-90-7 |
| 121 | 1,1,1-Trichloroethane | CH₃CCl₃ | 133.40 | 7.12 | 42.44 | 71-55-6 |
| 122 | Trichloroethylene | ClCH=CCl₂ | 131.39 | 7.75 | 45.47 | 79-01-6 |
| 123 | Tetrachloroethylene | Cl₂C=CCl₂ | 165.83 | 4.09 | 30.29 | 127-18-4 |

### Industrial Gases (10)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 124 | Hydrogen | H₂ | 2.02 | 119.96 | 10.82 | 1333-74-0 |
| 125 | Oxygen | O₂ | 32.00 | 0 | 0 | 7782-44-7 |
| 126 | Nitrogen | N₂ | 28.01 | 0 | 0 | 7727-37-9 |
| 127 | Carbon monoxide | CO | 28.01 | 10.11 | 12.64 | 630-08-0 |
| 128 | Carbon dioxide | CO₂ | 44.01 | 0 | 0 | 124-38-9 |
| 129 | Hydrogen sulfide | H₂S | 34.08 | 15.21 | 23.16 | 7783-06-4 |
| 130 | Sulfur dioxide | SO₂ | 64.07 | 0 | 0 | 7446-09-5 |
| 131 | Nitric oxide | NO | 30.01 | 0 | 0 | 10102-43-9 |
| 132 | Nitrogen dioxide | NO₂ | 46.01 | 0 | 0 | 10102-44-0 |
| 133 | Argon | Ar | 39.95 | 0 | 0 | 7440-37-1 |

### Inorganic Acids & Bases (8)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 134 | Hydrogen chloride | HCl | 36.46 | 0 | 0 | 7647-01-0 |
| 135 | Sulfuric acid | H₂SO₄ | 98.08 | 0 | 0 | 7664-93-9 |
| 136 | Nitric acid | HNO₃ | 63.01 | 0 | 0 | 7697-37-2 |
| 137 | Phosphoric acid | H₃PO₄ | 98.00 | 0 | 0 | 7664-38-2 |
| 138 | Sodium hydroxide | NaOH | 40.00 | 0 | 0 | 1310-73-2 |
| 139 | Potassium hydroxide | KOH | 56.11 | 0 | 0 | 1310-58-3 |
| 140 | Ammonium hydroxide | NH₄OH | 35.05 | 0 | 0 | 1336-21-6 |
| 141 | Calcium hydroxide | Ca(OH)₂ | 74.09 | 0 | 0 | 1305-62-0 |

### Common Solvents (10)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 142 | Water | H₂O | 18.02 | 0 | 0 | 7732-18-5 |
| 143 | Acetonitrile | CH₃CN | 41.05 | 27.68 | 50.70 | 75-05-8 |
| 144 | Dimethylformamide (DMF) | (CH₃)₂NCHO | 73.09 | 22.73 | 74.19 | 68-12-2 |
| 145 | Dimethyl sulfoxide (DMSO) | (CH₃)₂SO | 78.13 | 20.28 | 70.75 | 67-68-5 |
| 146 | N-Methyl-2-pyrrolidone (NMP) | C₅H₉NO | 99.13 | 28.42 | 125.83 | 872-50-4 |
| 147 | Pyridine | C₅H₅N | 79.10 | 33.57 | 118.59 | 110-86-1 |
| 148 | Nitromethane | CH₃NO₂ | 61.04 | 10.52 | 28.67 | 75-52-5 |
| 149 | Nitrobenzene | C₆H₅NO₂ | 123.11 | 24.32 | 133.70 | 98-95-3 |
| 150 | 2-Ethoxyethanol | C₄H₁₀O₂ | 90.12 | 25.11 | 101.07 | 110-80-5 |
| 151 | Morpholine | C₄H₉NO | 87.12 | 29.89 | 116.32 | 110-91-8 |

### Miscellaneous (9)

| # | Compound | Formula | MW (g/mol) | LHV (MJ/kg) | LHV (MJ/m³) | CAS |
|---|----------|---------|------------|-------------|-------------|-----|
| 152 | Sulfur (rhombic) | S | 32.07 | 9.16 | N/A (solid) | 7704-34-9 |
| 153 | Carbon disulfide | CS₂ | 76.14 | 13.36 | 45.42 | 75-15-0 |
| 154 | Carbonyl sulfide | COS | 60.07 | 11.04 | 29.62 | 463-58-1 |
| 155 | Urea | CO(NH₂)₂ | 60.06 | 10.53 | N/A (solid) | 57-13-6 |
| 156 | Hydrazine | N₂H₄ | 32.05 | 16.29 | 23.30 | 302-01-2 |
| 157 | Methylhydrazine | CH₃NHNH₂ | 46.07 | 26.76 | 55.03 | 60-34-4 |
| 158 | Ethylene oxide | C₂H₄O | 44.05 | 27.69 | 54.47 | 75-21-8 |
| 159 | Propylene oxide | C₃H₆O | 58.08 | 30.76 | 79.78 | 75-56-9 |
| 160 | Acrylonitrile | CH₂=CHCN | 53.06 | 32.65 | 77.37 | 107-13-1 |

## Formula Definitions

### Mole% to Mass% Conversion

```
mass%_i = (mole%_i × MW_i) / Σ(mole%_j × MW_j) × 100
```

Where:
- `mole%_i` = mole fraction of component i (as percentage)
- `MW_i` = molecular weight of component i (g/mol)
- Summation is over all components with non-zero composition

### Mass% to Mole% Conversion

```
mole%_i = (mass%_i / MW_i) / Σ(mass%_j / MW_j) × 100
```

### Stream LHV - Mass Basis

```
LHV_mix (MJ/kg) = Σ(mass_fraction_i × LHV_i)
```

Where `mass_fraction_i = mass%_i / 100`

### Stream LHV - Volume Basis

```
LHV_mix (MJ/m³) = Σ(mole_fraction_i × LHV_vol_i)
```

Where:
- `mole_fraction_i = mole%_i / 100`
- `LHV_vol_i = LHV_i (MJ/kg) × MW_i (g/mol) / 22.414 (L/mol) × 1000`

Or equivalently:
```
LHV_vol_i (MJ/m³) = LHV_i (MJ/kg) × MW_i / 22.414
```

### Average Molecular Weight

```
MW_mix = Σ(mole_fraction_i × MW_i)     [mole-weighted]
MW_mix = 1 / Σ(mass_fraction_i / MW_i)  [mass-weighted, equivalent]
```

## Validation Test Cases

### Test Case 1: Natural Gas Mixture

| Component | Mole % | MW | Mass % (calc) | LHV (MJ/kg) |
|-----------|--------|-----|---------------|-------------|
| Methane | 90.0 | 16.04 | 79.16 | 50.01 |
| Ethane | 5.0 | 30.07 | 8.25 | 47.49 |
| Propane | 3.0 | 44.10 | 7.26 | 46.35 |
| CO₂ | 2.0 | 44.01 | 4.83 | 0 |
| **Total** | 100.0 | - | 100.00 | - |

**Expected Results:**
- Average MW: 18.24 g/mol
- Stream LHV (mass): 46.47 MJ/kg
- Stream LHV (volume): 37.85 MJ/m³

### Test Case 2: H2/O2 Mixture (Conversion Validation)

| Component | Mole % | MW | Mass % (calc) |
|-----------|--------|-----|---------------|
| Hydrogen | 50.0 | 2.02 | 5.94 |
| Oxygen | 50.0 | 32.00 | 94.06 |
| **Total** | 100.0 | - | 100.00 |

**Expected Results:**
- Average MW: 17.01 g/mol
- Validates extreme MW ratio conversion

### Test Case 3: Pure Methane

| Component | Mole % | Mass % | LHV (MJ/kg) | LHV (MJ/m³) |
|-----------|--------|--------|-------------|-------------|
| Methane | 100.0 | 100.0 | 50.01 | 35.88 |

**Validates:** Single component case, known reference values

## Data Quality Notes

1. **LHV values**: All LHV values represent net (lower) heating value with water as vapor at 25°C. Converted to 0°C reference for volume basis using ideal gas law.

2. **Molecular weights**: Based on IUPAC 2021 standard atomic weights. Rounded to 2 decimal places per specification.

3. **Volume-basis LHV for solids/liquids**: Marked as "N/A" for non-volatile compounds (sulfur, urea). For high-boiling liquids, volume-basis LHV is provided assuming hypothetical gas-phase behavior.

4. **Non-combustible compounds**: LHV = 0 for fully oxidized compounds (CO₂, H₂O, SO₂) and inert gases (N₂, Ar). These contribute to mixture MW but not to heating value.

5. **Source accuracy**: MW values accurate to ±0.01 g/mol. LHV values accurate to ±0.5 MJ/kg based on literature uncertainty ranges.

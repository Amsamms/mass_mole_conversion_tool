# Data Model: HTML Composition Calculator

**Date**: 2026-01-09
**Branch**: `002-html-composition-calculator`

## Overview

This document defines the data structures for the HTML-based composition calculator. The model mirrors the Excel implementation while being adapted for JavaScript representation.

## Entity Definitions

### 1. Compound

Represents a chemical compound from the database.

```typescript
interface Compound {
  id: number;           // Unique identifier (1-160)
  name: string;         // Common name (e.g., "Methane")
  formula: string;      // Chemical formula (e.g., "CH₄")
  mw: number;           // Molecular weight (g/mol), 2 decimal places
  lhv_mass: number;     // Lower Heating Value (MJ/kg), 2 decimal places
  lhv_vol: number;      // Lower Heating Value (MJ/m³), 2 decimal places
  category: Category;   // Chemical classification
  cas: string;          // CAS registry number (optional)
}
```

**Validation Rules**:
- `id`: Required, unique, integer 1-160
- `name`: Required, non-empty string, max 50 characters
- `formula`: Required, non-empty string, max 20 characters
- `mw`: Required, positive number > 0
- `lhv_mass`: Required, number >= 0 (0 for non-combustible)
- `lhv_vol`: Calculated as `lhv_mass × mw / 22.414`
- `category`: Required, must be valid Category value
- `cas`: Optional, format "###-##-#" or similar

### 2. Category

Enumeration of chemical compound categories.

```typescript
type Category =
  | "Alkanes"
  | "Alkenes"
  | "Alkynes"
  | "Aromatics"
  | "Cyclic Hydrocarbons"
  | "Alcohols & Phenols"
  | "Carboxylic Acids"
  | "Aldehydes & Ketones"
  | "Ethers & Esters"
  | "Amines & Amides"
  | "Halogenated Compounds"
  | "Industrial Gases"
  | "Inorganic Acids & Bases"
  | "Common Solvents"
  | "Miscellaneous";
```

### 3. CompositionEntry

Represents a single component in the user's stream composition.

```typescript
interface CompositionEntry {
  compoundId: number;   // Reference to Compound.id
  inputValue: number;   // User-entered percentage (0-100)
  convertedValue: number; // Calculated alternate basis percentage
}
```

**Validation Rules**:
- `compoundId`: Required, must reference valid Compound
- `inputValue`: Required, number 0-100, up to 2 decimal places
- `convertedValue`: Calculated, read-only

**State Transitions**:
- Created when user selects a compound (inputValue = 0)
- Updated when user enters/modifies percentage
- Deleted when user removes compound from list

### 4. Composition

The complete user composition state.

```typescript
interface Composition {
  inputBasis: InputBasis;         // Current input mode
  entries: CompositionEntry[];    // List of components
}

type InputBasis = "mole" | "mass";
```

**Validation Rules**:
- `inputBasis`: Required, defaults to "mole"
- `entries`: Array, may be empty, no duplicate compoundIds

**Business Rules**:
- Total of `inputValue` across entries should equal 100% (warning if not)
- Total of `convertedValue` will always equal 100% (by formula definition)
- Maximum recommended entries: ~20 (UI constraint, not hard limit)

### 5. StreamProperties

Calculated properties of the mixture.

```typescript
interface StreamProperties {
  averageMW: number;      // g/mol
  lhvMass: number;        // MJ/kg
  lhvVolume: number;      // MJ/m³ at standard conditions
  totalInputPercent: number; // Sum of input values
  isValid: boolean;       // True if total ~= 100%
}
```

**Calculation Dependencies**:
- All properties depend on Composition
- Updates automatically when Composition changes
- `isValid` = Math.abs(totalInputPercent - 100) < 0.01

### 6. Preset

Pre-defined composition template.

```typescript
interface Preset {
  id: string;             // Unique slug (e.g., "natural-gas")
  name: string;           // Display name
  description: string;    // Brief description
  basis: InputBasis;      // Composition basis (typically "mole")
  components: PresetComponent[];
}

interface PresetComponent {
  compoundId: number;     // Reference to Compound.id
  value: number;          // Percentage value
}
```

**Validation Rules**:
- `id`: Required, unique, lowercase with hyphens
- `name`: Required, human-readable
- `components`: Non-empty array, values should sum to 100%

## Entity Relationships

```text
┌─────────────────┐
│    Compound     │
│   (150+ rows)   │
├─────────────────┤
│ id (PK)         │◄──────────────────────────────┐
│ name            │                               │
│ formula         │                               │
│ mw              │                               │
│ lhv_mass        │                               │
│ lhv_vol         │                               │
│ category        │──►┌──────────────┐            │
│ cas             │   │   Category   │            │
└─────────────────┘   │   (enum)     │            │
                      └──────────────┘            │
                                                  │
┌─────────────────┐                               │
│   Composition   │                               │
├─────────────────┤                               │
│ inputBasis      │                               │
│ entries[]       │──►┌──────────────────┐        │
└─────────────────┘   │ CompositionEntry │        │
                      ├──────────────────┤        │
        ┌─────────────│ compoundId (FK)  │────────┘
        │             │ inputValue       │
        │             │ convertedValue   │
        │             └──────────────────┘
        │
        ▼
┌─────────────────┐
│StreamProperties │  (Calculated from Composition)
├─────────────────┤
│ averageMW       │
│ lhvMass         │
│ lhvVolume       │
│ totalInputPercent│
│ isValid         │
└─────────────────┘

┌─────────────────┐
│     Preset      │
├─────────────────┤
│ id              │
│ name            │
│ description     │
│ basis           │
│ components[]    │──►┌──────────────────┐
└─────────────────┘   │ PresetComponent  │
                      ├──────────────────┤
                      │ compoundId (FK)  │────► Compound
                      │ value            │
                      └──────────────────┘
```

## Application State

The complete application state for the calculator:

```typescript
interface AppState {
  // Data (loaded once)
  compounds: Compound[];
  categories: Category[];
  presets: Preset[];

  // User state (mutable)
  composition: Composition;
  searchQuery: string;
  categoryFilter: Category | null;

  // Derived state (calculated)
  filteredCompounds: Compound[];
  streamProperties: StreamProperties;
}
```

**State Flow**:
1. App loads → compounds, categories, presets populated from JS modules
2. User searches → searchQuery updates → filteredCompounds recalculated
3. User selects compound → added to composition.entries
4. User enters value → entry.inputValue updated → convertedValue calculated
5. User changes basis → all inputValues converted → streamProperties recalculated
6. User loads preset → composition replaced → streamProperties recalculated

## Physical Constants

```typescript
const CONSTANTS = {
  MOLAR_VOLUME: 22.414,        // L/mol at STP
  STANDARD_TEMP: 273.15,       // K (0°C)
  STANDARD_PRESSURE: 101325,   // Pa (1 atm)
  TOLERANCE: 0.01              // % tolerance for 100% check
};
```

## Data Source Mapping

| HTML Entity | Excel Source | Notes |
|-------------|--------------|-------|
| Compound | Database worksheet | Export columns A-I |
| Category | Database column G | Extract unique values |
| Preset | N/A (new feature) | Defined in presets.js |
| CompositionEntry | Calculator F7:F166 | User input, not persisted |
| StreamProperties | Calculator C170-C172 | Calculated values |

## Sample Data

### Compound Examples

```javascript
const sampleCompounds = [
  {
    id: 1,
    name: "Methane",
    formula: "CH₄",
    mw: 16.04,
    lhv_mass: 50.01,
    lhv_vol: 35.88,
    category: "Alkanes",
    cas: "74-82-8"
  },
  {
    id: 2,
    name: "Ethane",
    formula: "C₂H₆",
    mw: 30.07,
    lhv_mass: 47.49,
    lhv_vol: 63.75,
    category: "Alkanes",
    cas: "74-84-0"
  },
  {
    id: 7,
    name: "Carbon Dioxide",
    formula: "CO₂",
    mw: 44.01,
    lhv_mass: 0,
    lhv_vol: 0,
    category: "Industrial Gases",
    cas: "124-38-9"
  }
];
```

### Composition Example

```javascript
const exampleComposition = {
  inputBasis: "mole",
  entries: [
    { compoundId: 1, inputValue: 90.0, convertedValue: 79.16 },
    { compoundId: 2, inputValue: 5.0, convertedValue: 8.26 },
    { compoundId: 3, inputValue: 3.0, convertedValue: 7.26 },
    { compoundId: 7, inputValue: 2.0, convertedValue: 4.83 }
  ]
};

const exampleStreamProperties = {
  averageMW: 18.24,
  lhvMass: 46.47,
  lhvVolume: 37.85,
  totalInputPercent: 100.0,
  isValid: true
};
```

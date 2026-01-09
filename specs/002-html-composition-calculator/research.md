# Research: HTML Composition Calculator Web Application

**Date**: 2026-01-09
**Branch**: `002-html-composition-calculator`

## Research Tasks

This document captures research decisions for implementing the HTML-based composition calculator.

---

## 1. Frontend Technology Choice

**Decision**: Vanilla JavaScript (ES6+) with no framework

**Rationale**:
- Simple application with straightforward DOM manipulation needs
- No complex state management required (composition is a simple array)
- Avoids build step complexity - files can be opened directly in browser
- Smaller bundle size for faster load times (<3s goal)
- No framework learning curve or version maintenance
- Easy to deploy anywhere (GitHub Pages, any static host, or local file)

**Alternatives considered**:
- **React**: Overkill for this scope; adds build complexity and larger bundle
- **Vue**: Good option but still requires build step for best experience
- **Alpine.js**: Lightweight but adds unnecessary abstraction for this use case
- **Svelte**: Good performance but requires build step

---

## 2. CSS Approach

**Decision**: Custom CSS with CSS Variables for theming, using modern CSS features (Grid, Flexbox)

**Rationale**:
- Full control over styling without framework constraints
- CSS Variables enable easy color/spacing consistency
- Modern CSS Grid and Flexbox provide responsive layout without JavaScript
- No CDN dependency for offline capability
- Smaller file size than framework CSS

**Alternatives considered**:
- **Tailwind CSS (CDN)**: Good utility classes but large file, breaks offline after cache expires
- **Bootstrap**: Heavy, opinionated styling that requires customization
- **Bulma**: Clean but still adds unnecessary weight for custom design

**CSS Architecture**:
```css
:root {
  /* Colors - Light theme */
  --color-primary: #2563eb;      /* Blue for interactive elements */
  --color-background: #ffffff;
  --color-surface: #f8fafc;
  --color-input-bg: #fffbeb;     /* Yellow tint for inputs */
  --color-output-bg: #ecfdf5;    /* Green tint for outputs */
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  --color-text: #1e293b;
  --color-text-muted: #64748b;

  /* Spacing */
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2rem;

  /* Touch target minimum */
  --touch-min: 44px;
}
```

---

## 3. Data Storage Format

**Decision**: JavaScript module with compound data as JSON array

**Rationale**:
- No parsing required at runtime (data is native JS)
- Easy to export from Excel using script
- Supports offline use (data bundled with application)
- Can be updated independently of application logic

**Format**:
```javascript
// compounds.js
export const compounds = [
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
  // ... 150+ more compounds
];

export const categories = [
  "Alkanes", "Alkenes", "Alkynes", "Aromatics",
  "Cyclic Hydrocarbons", "Alcohols & Phenols",
  "Carboxylic Acids", "Aldehydes & Ketones",
  "Ethers & Esters", "Amines & Amides",
  "Halogenated Compounds", "Industrial Gases",
  "Inorganic Acids & Bases", "Common Solvents",
  "Miscellaneous"
];
```

**Alternatives considered**:
- **External JSON file**: Requires fetch, complicates offline/local file use
- **LocalStorage**: Would require initial data load, adds complexity
- **IndexedDB**: Overkill for read-only reference data

---

## 4. Preset Compositions Data

**Decision**: Separate JavaScript module with preset definitions

**Rationale**:
- Easy to add/modify presets without touching calculation logic
- Clear structure matching real-world gas compositions
- Mole% basis matches common engineering practice

**Format**:
```javascript
// presets.js
export const presets = [
  {
    id: "natural-gas",
    name: "Natural Gas (Typical)",
    description: "Typical pipeline natural gas composition",
    basis: "mole",
    components: [
      { compoundId: 1, value: 90.0 },   // Methane
      { compoundId: 2, value: 5.0 },    // Ethane
      { compoundId: 3, value: 2.0 },    // Propane
      { compoundId: 7, value: 1.5 },    // CO2
      { compoundId: 8, value: 1.5 }     // N2
    ]
  },
  {
    id: "biogas",
    name: "Biogas (Typical)",
    description: "Typical anaerobic digestion biogas",
    basis: "mole",
    components: [
      { compoundId: 1, value: 60.0 },   // Methane
      { compoundId: 7, value: 40.0 }    // CO2
    ]
  },
  {
    id: "syngas",
    name: "Syngas (Coal Gasification)",
    description: "Typical coal gasification synthesis gas",
    basis: "mole",
    components: [
      { compoundId: 6, value: 40.0 },   // H2
      { compoundId: 9, value: 40.0 },   // CO
      { compoundId: 7, value: 15.0 },   // CO2
      { compoundId: 1, value: 5.0 }     // Methane
    ]
  },
  {
    id: "lpg",
    name: "LPG (Liquefied Petroleum Gas)",
    description: "Typical LPG composition",
    basis: "mole",
    components: [
      { compoundId: 3, value: 60.0 },   // Propane
      { compoundId: 4, value: 40.0 }    // n-Butane
    ]
  },
  {
    id: "refinery-fuel-gas",
    name: "Refinery Fuel Gas",
    description: "Typical refinery fuel gas",
    basis: "mole",
    components: [
      { compoundId: 6, value: 30.0 },   // H2
      { compoundId: 1, value: 35.0 },   // Methane
      { compoundId: 2, value: 20.0 },   // Ethane
      { compoundId: 3, value: 10.0 },   // Propane
      { compoundId: 4, value: 5.0 }     // n-Butane
    ]
  }
];
```

---

## 5. Search Implementation

**Decision**: Client-side filtering with debounced input

**Rationale**:
- Instant results for 150 compounds (no perceptible delay)
- Search by name and formula simultaneously
- Case-insensitive matching
- Debounce (150ms) prevents excessive re-renders during typing

**Implementation approach**:
```javascript
function searchCompounds(query, categoryFilter = null) {
  const q = query.toLowerCase().trim();
  return compounds.filter(c => {
    const matchesQuery = !q ||
      c.name.toLowerCase().includes(q) ||
      c.formula.toLowerCase().includes(q);
    const matchesCategory = !categoryFilter ||
      c.category === categoryFilter;
    return matchesQuery && matchesCategory;
  });
}
```

---

## 6. Mobile Responsiveness Strategy

**Decision**: Mobile-first CSS with breakpoints at 640px (tablet) and 1024px (desktop)

**Rationale**:
- Mobile-first ensures base styles work on smallest screens
- 640px breakpoint handles tablets and small laptops
- 1024px breakpoint enables two-column layout on large screens

**Layout strategy**:
- **Mobile (< 640px)**: Single column, stacked sections, full-width inputs
- **Tablet (640px - 1023px)**: Wider containers, larger touch targets
- **Desktop (>= 1024px)**: Two-column layout (compound selector | composition + results)

**Breakpoints**:
```css
/* Mobile first (default) */
.container { padding: var(--space-sm); }

/* Tablet */
@media (min-width: 640px) {
  .container { padding: var(--space-md); max-width: 640px; }
}

/* Desktop */
@media (min-width: 1024px) {
  .app-layout { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg); }
  .container { max-width: 1280px; }
}
```

---

## 7. Calculation Implementation

**Decision**: Implement same formulas as Excel, with validation against test cases

**Formulas** (from spec and Excel data model):

### Mole% to Mass% Conversion
```javascript
// For each component i:
// mass%_i = (mole%_i × MW_i) / Σ(mole%_j × MW_j) × 100
function moleToMass(composition, compounds) {
  const sumMoleMW = composition.reduce((sum, c) =>
    sum + c.value * getCompound(c.id).mw, 0);
  return composition.map(c => ({
    ...c,
    converted: (c.value * getCompound(c.id).mw / sumMoleMW) * 100
  }));
}
```

### Mass% to Mole% Conversion
```javascript
// For each component i:
// mole%_i = (mass%_i / MW_i) / Σ(mass%_j / MW_j) × 100
function massToMole(composition, compounds) {
  const sumMassOverMW = composition.reduce((sum, c) =>
    sum + c.value / getCompound(c.id).mw, 0);
  return composition.map(c => ({
    ...c,
    converted: (c.value / getCompound(c.id).mw / sumMassOverMW) * 100
  }));
}
```

### Stream LHV (Mass Basis)
```javascript
// LHV_mix (MJ/kg) = Σ(mass_fraction_i × LHV_i)
function streamLHVMass(composition, basis) {
  const massPercentages = basis === 'mole'
    ? moleToMass(composition)
    : composition;
  return massPercentages.reduce((sum, c) =>
    sum + (c.converted || c.value) / 100 * getCompound(c.id).lhv_mass, 0);
}
```

### Stream LHV (Volume Basis)
```javascript
// LHV_mix (MJ/m³) = Σ(mole_fraction_i × LHV_vol_i)
// where LHV_vol = LHV_mass × MW / 22.414
function streamLHVVolume(composition, basis) {
  const molePercentages = basis === 'mass'
    ? massToMole(composition)
    : composition;
  return molePercentages.reduce((sum, c) => {
    const compound = getCompound(c.id);
    const lhvVol = compound.lhv_mass * compound.mw / 22.414;
    return sum + (c.converted || c.value) / 100 * lhvVol;
  }, 0);
}
```

### Average Molecular Weight
```javascript
// Avg MW = Σ(mole_fraction_i × MW_i)
function averageMW(composition, basis) {
  const molePercentages = basis === 'mass'
    ? massToMole(composition)
    : composition;
  return molePercentages.reduce((sum, c) =>
    sum + (c.converted || c.value) / 100 * getCompound(c.id).mw, 0);
}
```

---

## 8. Input Basis Toggle Behavior

**Decision**: Convert existing values when basis changes (per clarification)

**Implementation**:
```javascript
function switchBasis(newBasis) {
  if (currentBasis === newBasis) return;

  // Convert current input values to new basis
  if (currentBasis === 'mole' && newBasis === 'mass') {
    composition = moleToMass(composition);
    // The "converted" values become the new "value"
    composition = composition.map(c => ({ ...c, value: c.converted }));
  } else {
    composition = massToMole(composition);
    composition = composition.map(c => ({ ...c, value: c.converted }));
  }

  currentBasis = newBasis;
  recalculate();
}
```

---

## 9. Validation Test Cases

**Decision**: Use same test cases as Excel Validation worksheet

**Test Cases**:

| Test Case | Input | Expected Output | Tolerance |
|-----------|-------|-----------------|-----------|
| Natural Gas (mole% → mass%) | CH4: 90%, C2H6: 5%, C3H8: 3%, CO2: 2% | CH4: 79.16%, etc. | ±0.01% |
| H2/O2 50/50 (mole% → mass%) | H2: 50%, O2: 50% | H2: 5.88%, O2: 94.12% | ±0.01% |
| Pure Methane LHV | CH4: 100% | 50.01 MJ/kg, 35.88 MJ/m³ | ±1% |
| Natural Gas Stream LHV | (as above) | ~46.47 MJ/kg, ~37.85 MJ/m³ | ±1% |

---

## 10. Offline Capability

**Decision**: No service worker needed; embed all data in JS files

**Rationale**:
- All compound data embedded in compounds.js (~50KB estimated)
- No external API calls required
- Application works by opening HTML file directly
- If hosted, browser cache provides offline for revisits

**Alternative considered**:
- **Service Worker / PWA**: Adds complexity; not needed for static data app

---

## Summary of Decisions

| Area | Decision |
|------|----------|
| Frontend | Vanilla JavaScript (ES6+), no framework |
| CSS | Custom CSS with variables, Grid/Flexbox |
| Data Storage | JS modules with embedded JSON arrays |
| Search | Client-side filter with debounce |
| Responsiveness | Mobile-first, breakpoints at 640px/1024px |
| Calculations | Same formulas as Excel, validated |
| Basis Toggle | Convert values to preserve composition |
| Offline | Embedded data, no service worker needed |

# Quickstart: HTML Composition Calculator

**Date**: 2026-01-09
**Branch**: `002-html-composition-calculator`

## Prerequisites

- Modern web browser (Chrome, Firefox, Safari, or Edge)
- Text editor for development
- No build tools required

## Project Structure

```text
src/
├── index.html           # Main application page
├── css/
│   └── styles.css       # Application styles
├── js/
│   ├── app.js           # Main application logic
│   ├── compounds.js     # Compound database
│   ├── calculations.js  # Conversion formulas
│   └── presets.js       # Preset compositions
└── assets/              # Icons (if needed)
```

## Quick Start (Development)

### 1. Open Directly in Browser

The simplest way to run the application:

```bash
# Navigate to the src directory
cd src

# Open index.html in your default browser
# On macOS:
open index.html

# On Linux:
xdg-open index.html

# On Windows:
start index.html
```

### 2. Use a Local Server (Recommended for Module Support)

For proper ES6 module loading:

```bash
# Using Python (usually pre-installed)
cd src
python -m http.server 8000
# Open http://localhost:8000

# Using Node.js (if available)
npx serve src
# Open http://localhost:3000
```

## Development Workflow

### 1. Export Compound Data from Excel

Before building, extract compound data from the Excel file:

```bash
# The compounds.js file should be generated from:
# output/chemical_compound_calculator.xlsx → Database worksheet

# Manual process:
# 1. Open Excel file
# 2. Copy Database worksheet data
# 3. Convert to JavaScript array format in compounds.js
```

### 2. Edit and Refresh

1. Make changes to HTML, CSS, or JS files
2. Refresh browser to see changes
3. Use browser DevTools (F12) for debugging

### 3. Test Responsive Design

```bash
# In Chrome DevTools:
# 1. Press F12 to open DevTools
# 2. Click the "Toggle device toolbar" icon (or Ctrl+Shift+M)
# 3. Select different device sizes to test
```

## Key Files to Implement

### compounds.js

```javascript
// Export compound database
export const compounds = [
  { id: 1, name: "Methane", formula: "CH₄", mw: 16.04, lhv_mass: 50.01, lhv_vol: 35.88, category: "Alkanes", cas: "74-82-8" },
  // ... 150+ more compounds
];

export const categories = [
  "Alkanes", "Alkenes", "Alkynes", /* ... */
];

export function getCompoundById(id) {
  return compounds.find(c => c.id === id);
}
```

### calculations.js

```javascript
export function moleToMass(entries, getCompound) {
  const sumMoleMW = entries.reduce((sum, e) =>
    sum + e.inputValue * getCompound(e.compoundId).mw, 0);

  return entries.map(e => ({
    ...e,
    convertedValue: sumMoleMW > 0
      ? (e.inputValue * getCompound(e.compoundId).mw / sumMoleMW) * 100
      : 0
  }));
}

export function massToMole(entries, getCompound) {
  const sumMassOverMW = entries.reduce((sum, e) =>
    sum + e.inputValue / getCompound(e.compoundId).mw, 0);

  return entries.map(e => ({
    ...e,
    convertedValue: sumMassOverMW > 0
      ? (e.inputValue / getCompound(e.compoundId).mw / sumMassOverMW) * 100
      : 0
  }));
}

export function calculateStreamProperties(composition, getCompound) {
  const { inputBasis, entries } = composition;

  // Get mass and mole percentages
  let moleEntries, massEntries;
  if (inputBasis === 'mole') {
    moleEntries = entries;
    massEntries = moleToMass(entries, getCompound);
  } else {
    massEntries = entries;
    moleEntries = massToMole(entries, getCompound);
  }

  // Calculate properties
  const averageMW = moleEntries.reduce((sum, e) =>
    sum + (e.inputValue || e.convertedValue) / 100 * getCompound(e.compoundId).mw, 0);

  const lhvMass = massEntries.reduce((sum, e) =>
    sum + (e.inputValue || e.convertedValue) / 100 * getCompound(e.compoundId).lhv_mass, 0);

  const lhvVolume = moleEntries.reduce((sum, e) => {
    const c = getCompound(e.compoundId);
    return sum + (e.inputValue || e.convertedValue) / 100 * c.lhv_mass * c.mw / 22.414;
  }, 0);

  const totalInputPercent = entries.reduce((sum, e) => sum + e.inputValue, 0);

  return {
    averageMW,
    lhvMass,
    lhvVolume,
    totalInputPercent,
    isValid: Math.abs(totalInputPercent - 100) < 0.01
  };
}
```

### presets.js

```javascript
export const presets = [
  {
    id: "natural-gas",
    name: "Natural Gas (Typical)",
    description: "Typical pipeline natural gas",
    basis: "mole",
    components: [
      { compoundId: 1, value: 90.0 },  // Methane
      { compoundId: 2, value: 5.0 },   // Ethane
      { compoundId: 3, value: 2.0 },   // Propane
      { compoundId: 7, value: 1.5 },   // CO2
      { compoundId: 8, value: 1.5 }    // N2
    ]
  },
  // ... more presets
];
```

## Testing

### Manual Test Cases

Run these tests to verify calculation accuracy:

| Test | Input | Expected Result |
|------|-------|-----------------|
| Pure Methane | 100% CH₄ (mole) | MW: 16.04, LHV: 50.01 MJ/kg |
| H2/O2 50/50 | 50% H2, 50% O2 (mole) | Mass%: H2 5.88%, O2 94.12% |
| Natural Gas | Load preset | LHV: ~46.5 MJ/kg |

### Browser DevTools Testing

```javascript
// In browser console, test calculations:
import { calculateStreamProperties } from './js/calculations.js';

const testComposition = {
  inputBasis: 'mole',
  entries: [
    { compoundId: 1, inputValue: 100 }  // Pure methane
  ]
};

console.log(calculateStreamProperties(testComposition, getCompoundById));
// Should show: { averageMW: 16.04, lhvMass: 50.01, ... }
```

## Deployment

### Static Hosting Options

1. **GitHub Pages** (free)
   ```bash
   # Push src/ contents to gh-pages branch
   git subtree push --prefix src origin gh-pages
   ```

2. **Netlify** (free)
   - Drag and drop `src/` folder to netlify.com

3. **Local File**
   - Just open `index.html` directly in browser

### No Build Step Required

This application has no dependencies to install and no build process. Simply copy the `src/` directory to any web server.

## Troubleshooting

### Modules Not Loading

If you see "CORS policy" errors:
- Use a local server instead of opening the file directly
- `python -m http.server 8000` is the simplest solution

### Calculations Seem Wrong

1. Verify compound data matches Excel database
2. Check test cases against Excel Validation worksheet
3. Use browser DevTools to inspect intermediate values

### Mobile Layout Issues

1. Test with Chrome DevTools device emulation
2. Verify viewport meta tag in index.html:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   ```

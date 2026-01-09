# Contracts: HTML Composition Calculator

**Date**: 2026-01-09
**Branch**: `002-html-composition-calculator`

## Overview

This feature is a **client-side static web application** with no server-side API. All data is embedded in JavaScript modules and calculations happen entirely in the browser.

## No API Contracts Required

Since this application:
- Has no backend server
- Uses no external APIs
- Stores no data persistently
- Runs entirely in the browser

There are **no API contracts** to define.

## Internal Module Interfaces

Instead of API contracts, the application defines clear interfaces between JavaScript modules:

### compounds.js

```javascript
// Exports
export const compounds: Compound[];   // Array of 150+ compounds
export const categories: Category[];  // Array of category strings
export function getCompoundById(id: number): Compound | undefined;
export function getCompoundsByCategory(category: Category): Compound[];
```

### calculations.js

```javascript
// Exports
export function moleToMass(entries: CompositionEntry[]): CompositionEntry[];
export function massToMole(entries: CompositionEntry[]): CompositionEntry[];
export function calculateStreamProperties(composition: Composition): StreamProperties;
export function convertBasis(composition: Composition, newBasis: InputBasis): Composition;
```

### presets.js

```javascript
// Exports
export const presets: Preset[];
export function getPresetById(id: string): Preset | undefined;
export function applyPreset(preset: Preset): Composition;
```

### app.js

```javascript
// Main application module - no exports, handles:
// - DOM event binding
// - State management
// - UI rendering
// - Search/filter logic
```

## Data Flow

```text
User Action → Event Handler → State Update → Recalculate → Render

Example: User enters 90% for Methane
1. input event on percentage field
2. updateEntryValue(compoundId, value)
3. state.composition.entries updated
4. calculateStreamProperties(state.composition)
5. renderResults(streamProperties)
```

## File Loading Order

```html
<!-- index.html -->
<script type="module">
  import { compounds, categories } from './js/compounds.js';
  import { presets } from './js/presets.js';
  import { calculateStreamProperties, convertBasis } from './js/calculations.js';
  // ... app initialization
</script>
```

## Future Considerations

If API contracts become needed (e.g., for a backend version):
- Compound data could be served from `/api/compounds`
- Presets could be user-definable via `/api/presets`
- Compositions could be saved/shared via `/api/compositions`

For now, all data is bundled client-side for simplicity and offline capability.

# Feature Specification: HTML Composition Calculator Web Application

**Feature Branch**: `002-html-composition-calculator`
**Created**: 2026-01-09
**Status**: Draft
**Input**: User description: "Convert Excel compound calculator to HTML page with component selection, mole%/mass% conversion, molecular weight display, heating value calculations, with easy selection/input for desktop and mobile, professional modern themes"

## Clarifications

### Session 2026-01-09

- Q: Should users be able to export, save, or share their calculations? → A: No export needed - view-only results (matches Excel parity)
- Q: When user switches input basis (Mole% ↔ Mass%), what happens to entered values? → A: Convert values to equivalent in new basis (preserves physical composition)
- Q: Should the application support dark mode? → A: Light theme only (single professional light color scheme)
- Q: Should the application include preset composition templates? → A: Yes, include 3-5 common mixture presets (e.g., Natural Gas, Biogas, Syngas)

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Select Components from Database (Priority: P1)

As a chemical engineer, I want to easily search and select chemical compounds from a comprehensive database so that I can build my stream composition without manually entering compound data.

**Why this priority**: Component selection is the foundational interaction - without this, users cannot build compositions. The selection experience must be intuitive for both desktop and mobile users.

**Independent Test**: Can be fully tested by opening the application, searching for "methane", selecting it, and verifying it appears in the composition list with its properties displayed.

**Acceptance Scenarios**:

1. **Given** the application is loaded, **When** I type "meth" in the search field, **Then** I see filtered results showing compounds containing "meth" (Methane, Methanol, Dimethyl ether, etc.)
2. **Given** I see a compound in the search results, **When** I click/tap to select it, **Then** the compound is added to my composition list with its properties (name, formula, MW, LHV) visible
3. **Given** I want to browse by category, **When** I select a category filter (e.g., "Alkanes"), **Then** I see only compounds in that category
4. **Given** I'm on a mobile device, **When** I tap the search field, **Then** the keyboard appears and I can easily search and select compounds with touch-friendly buttons

---

### User Story 2 - Enter Composition Values (Priority: P1)

As a chemical engineer, I want to enter percentage values for my selected components in either mole% or mass% basis so that I can define my stream composition.

**Why this priority**: Data entry is essential to the calculator's purpose. The input must be easy and error-resistant on both desktop and mobile.

**Independent Test**: Can be tested by selecting 3 compounds, choosing "Mole %" as input basis, entering values that sum to 100%, and verifying the total displays correctly.

**Acceptance Scenarios**:

1. **Given** I have selected compounds, **When** I choose "Mole %" as my input basis, **Then** I can enter mole percentage values for each compound
2. **Given** I have selected compounds, **When** I choose "Mass %" as my input basis, **Then** I can enter mass percentage values for each compound
3. **Given** I am entering values on mobile, **When** I tap an input field, **Then** a numeric keyboard appears for easy number entry
4. **Given** I enter composition values, **When** the total exceeds or is less than 100%, **Then** I see a clear visual warning showing the actual total
5. **Given** I want to quickly enter a common mixture, **When** I modify a percentage, **Then** the value updates in real-time without requiring a submit button

---

### User Story 3 - View Automatic Mole%/Mass% Conversion (Priority: P1)

As a chemical engineer, I want to see my composition automatically converted to the alternate basis (mole% to mass% or vice versa) so that I can work with both representations without manual calculations.

**Why this priority**: Automatic conversion is a core value proposition that eliminates tedious manual work and reduces errors.

**Independent Test**: Can be tested by entering 50 mol% H2 and 50 mol% O2, then verifying the mass% shows approximately 5.9% H2 and 94.1% O2.

**Acceptance Scenarios**:

1. **Given** I have entered mole% values, **When** I view the results, **Then** I see the equivalent mass% for each compound displayed alongside
2. **Given** I have entered mass% values, **When** I view the results, **Then** I see the equivalent mole% for each compound displayed alongside
3. **Given** I change an input value, **When** the value is updated, **Then** all converted values recalculate instantly without page refresh
4. **Given** a single component at 100%, **When** I view the converted value, **Then** it also shows 100%

---

### User Story 4 - View Stream Properties (Priority: P1)

As a chemical engineer, I want to see calculated stream properties including average molecular weight, LHV (MJ/kg), and LHV (MJ/m3) so that I can use these values in combustion and energy calculations.

**Why this priority**: Stream property calculations are the ultimate deliverable that combines all other features for practical engineering use.

**Independent Test**: Can be tested by entering 100% methane and verifying the stream LHV matches pure methane values (~50 MJ/kg, ~35.8 MJ/m3).

**Acceptance Scenarios**:

1. **Given** I have entered a valid composition, **When** I view the results section, **Then** I see the average molecular weight of the mixture (g/mol)
2. **Given** I have entered a valid composition, **When** I view the results section, **Then** I see the stream LHV on mass basis (MJ/kg)
3. **Given** I have entered a valid composition, **When** I view the results section, **Then** I see the stream LHV on volume basis (MJ/m3 at standard conditions)
4. **Given** I modify my composition, **When** values change, **Then** all stream properties update automatically in real-time

---

### User Story 5 - View Component Properties (Priority: P2)

As a user, I want to see detailed properties for each selected component displayed clearly so that I can reference molecular weights and heating values easily.

**Why this priority**: Property display enhances usability but the core calculations work without detailed property views.

**Independent Test**: Can be tested by selecting methane and verifying its name, formula (CH4), MW (16.04 g/mol), and LHV (50.01 MJ/kg) are displayed.

**Acceptance Scenarios**:

1. **Given** I have selected a compound, **When** I view my composition list, **Then** I see the compound name, molecular formula, molecular weight, and LHV displayed
2. **Given** I'm on a narrow mobile screen, **When** I view component properties, **Then** the layout adapts to show key information without horizontal scrolling
3. **Given** I want more details about a compound, **When** I tap/click on a compound row, **Then** I can see additional properties (category, CAS number if available)

---

### User Story 6 - Responsive Mobile Experience (Priority: P2)

As a mobile user, I want the application to work seamlessly on my phone or tablet so that I can perform calculations on-site without a laptop.

**Why this priority**: Mobile accessibility is explicitly required by the user and critical for field use, but the core functionality must work first.

**Independent Test**: Can be tested by accessing the application on a mobile device, selecting 3 compounds, entering composition, and viewing results without usability issues.

**Acceptance Scenarios**:

1. **Given** I access the application on a smartphone, **When** the page loads, **Then** the layout adapts to fit the screen width without horizontal scrolling
2. **Given** I'm using touch input, **When** I interact with selection and input controls, **Then** touch targets are at least 44x44 pixels for easy tapping
3. **Given** I'm on a tablet in landscape mode, **When** I use the application, **Then** I see an optimized two-column layout utilizing the wider screen

---

### User Story 7 - Professional Visual Design (Priority: P2)

As a user, I want the application to have a professional, modern appearance with appropriate colors and styling so that it looks credible and is pleasant to use.

**Why this priority**: Professional appearance builds trust and improves user experience, but functionality takes precedence.

**Independent Test**: Can be tested by visual inspection - verifying consistent color scheme, readable typography, proper contrast ratios, and professional styling.

**Acceptance Scenarios**:

1. **Given** I open the application, **When** I view the interface, **Then** I see a cohesive color scheme with professional styling (clean lines, appropriate spacing, modern fonts)
2. **Given** I view text and inputs, **When** I check readability, **Then** all text has sufficient contrast against its background (WCAG AA compliant)
3. **Given** I interact with buttons and inputs, **When** I hover or focus, **Then** I see clear visual feedback indicating the interactive state
4. **Given** different sections of the application, **When** I navigate between them, **Then** the visual hierarchy clearly distinguishes input areas from results areas

---

### User Story 8 - Remove Components from Composition (Priority: P3)

As a user, I want to easily remove compounds from my composition so that I can adjust my stream without starting over.

**Why this priority**: Removal is a convenience feature that improves workflow but isn't essential for basic functionality.

**Independent Test**: Can be tested by selecting 3 compounds, removing one, and verifying only 2 remain with recalculated results.

**Acceptance Scenarios**:

1. **Given** I have compounds in my composition, **When** I click/tap a remove button on a compound row, **Then** the compound is removed from my list
2. **Given** I remove a compound, **When** the removal completes, **Then** all calculations update to reflect the remaining components
3. **Given** I'm on mobile, **When** I want to remove a compound, **Then** I can easily tap a clearly visible remove control

---

### User Story 9 - Load Preset Compositions (Priority: P3)

As a chemical engineer, I want to quickly load common gas mixture compositions (like Natural Gas or Biogas) so that I can start calculations faster for typical use cases.

**Why this priority**: Presets are a convenience feature that speeds up common workflows but users can still manually select components.

**Independent Test**: Can be tested by selecting a "Natural Gas" preset and verifying it loads with typical components (methane, ethane, propane, etc.) and their composition values.

**Acceptance Scenarios**:

1. **Given** I open the application, **When** I select a preset (e.g., "Natural Gas"), **Then** the composition list populates with typical components and values
2. **Given** I have an existing composition entered, **When** I select a preset, **Then** I see a confirmation before my current data is replaced
3. **Given** a preset is loaded, **When** I modify any value, **Then** the calculations update based on my modified values

---

### Edge Cases

- What happens when a user enters 0% for a component? The component remains in the list but contributes nothing to calculations. A visual indicator may suggest removal.
- What happens when composition doesn't sum to 100%? The application displays the actual total with a warning indicator but allows calculations to proceed (shows what the results would be).
- What happens with non-combustible components (N2, CO2, H2O)? They contribute to average MW but have zero LHV contribution, which is handled correctly in stream LHV calculations.
- What happens when no components are selected? The results section shows placeholder text or zeros with a prompt to select components.
- What happens on very slow connections? The application should work entirely client-side after initial load, so no network is needed for calculations.
- What happens if the user clears all input values? Results reset to zero/empty state with appropriate guidance.
- How are very small or very large numbers displayed? Use appropriate decimal places (2-4) and scientific notation for values outside practical ranges.

## Requirements *(mandatory)*

### Functional Requirements

#### Component Selection
- **FR-001**: The application MUST provide a searchable interface to find compounds from a database of 150+ chemicals
- **FR-002**: The application MUST allow filtering compounds by chemical category (Alkanes, Alcohols, Industrial Gases, etc.)
- **FR-003**: The application MUST allow users to add selected compounds to their composition list
- **FR-004**: The application MUST display compound properties (name, formula, MW, LHV) when a compound is selected
- **FR-005**: The application MUST allow users to remove compounds from their composition list

#### Preset Compositions
- **FR-005a**: The application MUST provide 3-5 preset composition templates for common gas mixtures (e.g., Natural Gas, Biogas, Syngas)
- **FR-005b**: Each preset MUST load pre-defined components with typical composition values (mole% basis)
- **FR-005c**: Loading a preset MUST replace the current composition (with confirmation if existing data would be lost)
- **FR-005d**: Users MUST be able to modify preset values after loading

#### Input Basis Selection
- **FR-006**: The application MUST provide a clear toggle/selector to choose between "Mole %" and "Mass %" as input basis
- **FR-007**: The default input basis MUST be clearly indicated (default: Mole %)
- **FR-008**: Changing the input basis MUST convert all entered input values to their equivalent in the new basis (e.g., 90 mole% methane becomes ~79 mass% methane), preserving the physical composition

#### Composition Input
- **FR-009**: The application MUST provide input fields for entering percentage values (0-100) for each selected compound
- **FR-010**: Input fields MUST accept decimal values with up to 2 decimal places
- **FR-011**: The application MUST display a running total of entered percentages
- **FR-012**: The application MUST visually indicate when the total differs from 100% (warning state)
- **FR-013**: Input changes MUST trigger immediate recalculation without requiring form submission

#### Automatic Conversion
- **FR-014**: When input is Mole %, the application MUST automatically calculate and display Mass % using: mass% = (mole% x MW) / Sum(mole% x MW) x 100
- **FR-015**: When input is Mass %, the application MUST automatically calculate and display Mole % using: mole% = (mass% / MW) / Sum(mass% / MW) x 100
- **FR-016**: Converted values MUST update in real-time as input values change

#### Stream Property Calculations
- **FR-017**: The application MUST calculate and display average molecular weight: Avg MW = Sum(fraction x MW)
- **FR-018**: The application MUST calculate and display stream LHV on mass basis (MJ/kg): LHV_mix = Sum(mass_fraction x LHV_component)
- **FR-019**: The application MUST calculate and display stream LHV on volume basis (MJ/m3): LHV_mix = Sum(mole_fraction x LHV_vol_component)
- **FR-020**: Volume-basis calculations MUST use standard conditions: 0C (273.15 K), 1 atm with molar volume = 22.414 L/mol
- **FR-021**: The application MUST clearly display the standard conditions used for volume-basis calculations

#### Compound Database
- **FR-022**: The application MUST include at least 150 chemical compounds from the existing Excel database
- **FR-023**: Each compound MUST include: name, molecular formula, molecular weight (g/mol), LHV (MJ/kg), and category
- **FR-024**: Compound data MUST match the accuracy of the existing Excel file (MW: +/-0.01 g/mol, LHV: +/-2%)

#### User Interface - Responsiveness
- **FR-025**: The application MUST function correctly on desktop browsers (Chrome, Firefox, Safari, Edge)
- **FR-026**: The application MUST function correctly on mobile browsers (iOS Safari, Android Chrome)
- **FR-027**: The layout MUST adapt to screen widths from 320px (mobile) to 1920px+ (desktop)
- **FR-028**: Touch targets for interactive elements MUST be at least 44x44 pixels on mobile devices

#### User Interface - Visual Design
- **FR-029**: The application MUST use a professional, modern light-themed visual design with consistent styling (no dark mode required)
- **FR-030**: Text MUST have sufficient contrast against backgrounds (WCAG AA: 4.5:1 for normal text)
- **FR-031**: Input areas MUST be visually distinct from calculated/output areas
- **FR-032**: Interactive elements MUST provide visual feedback on hover and focus states

#### Data Display
- **FR-033**: Molecular weights MUST be displayed with 2 decimal places
- **FR-034**: LHV values MUST be displayed with 2 decimal places
- **FR-035**: Percentage values MUST be displayed with 2 decimal places
- **FR-036**: Calculated stream properties MUST be displayed in a clearly labeled results section

### Key Entities

- **Chemical Compound**: A unique chemical substance with properties:
  - Common name (primary identifier for display and search)
  - Molecular formula (e.g., CH4, C2H5OH)
  - Molecular weight (g/mol)
  - Lower Heating Value - mass basis (MJ/kg)
  - Lower Heating Value - volume basis (MJ/m3, calculated)
  - Chemical category/class (for filtering)

- **Stream Composition**: User-defined mixture of selected compounds:
  - Input basis (Mole % or Mass %)
  - List of selected compounds with input percentage values
  - Calculated converted percentages for each compound

- **Stream Properties**: Calculated properties of the mixture:
  - Average molecular weight (g/mol)
  - Stream LHV - mass basis (MJ/kg)
  - Stream LHV - volume basis (MJ/m3)

- **Standard Conditions**: Reference conditions for volume calculations:
  - Temperature: 0C (273.15 K)
  - Pressure: 1 atm
  - Molar volume: 22.414 L/mol

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can search and select a compound in under 5 seconds on desktop, under 8 seconds on mobile
- **SC-002**: Users can build a 5-component composition and view results in under 2 minutes
- **SC-003**: Mole%/Mass% conversions are accurate within +/-0.1% compared to manual calculations
- **SC-004**: Stream LHV calculations are accurate within +/-1% compared to the existing Excel calculator
- **SC-005**: All calculations update within 100ms of input changes (perceived as instant)
- **SC-006**: The application loads and becomes interactive within 3 seconds on a standard connection
- **SC-007**: The application functions correctly on screens as narrow as 320px without horizontal scrolling
- **SC-008**: 100% of compound data matches the existing Excel database accuracy
- **SC-009**: Users can successfully complete a natural gas analysis (5+ components) without errors
- **SC-010**: Touch targets pass the 44x44 pixel minimum on mobile devices

## Assumptions

- No export, download, or share functionality is required; results are view-only (users can screenshot if needed)
- The existing Excel database (150+ compounds) will serve as the source of truth for compound data
- Users understand the difference between mole% and mass% composition bases
- The application will be a client-side web application (calculations happen in the browser)
- No user accounts or data persistence between sessions is required (stateless)
- The application is for educational and general engineering reference, not safety-critical applications
- Standard conditions for volume calculations are 0C, 1 atm (matching the Excel file)
- LHV (Lower Heating Value) is used rather than HHV (Higher Heating Value)
- Users have modern browsers with JavaScript enabled
- Internet connection is only needed for initial page load; calculations work offline after loading

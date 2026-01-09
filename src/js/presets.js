/* Preset Composition Templates
 * Common gas mixture compositions for quick loading
 * Reference: research.md
 */

export const presets = [
    {
        id: 'natural-gas',
        name: 'Natural Gas (Typical)',
        description: 'Typical pipeline natural gas composition',
        basis: 'mole',
        components: [
            { compoundId: 1, value: 90.0 },   // Methane (CH4)
            { compoundId: 2, value: 5.0 },    // Ethane (C2H6)
            { compoundId: 3, value: 2.0 },    // Propane (C3H8)
            { compoundId: 7, value: 1.5 },    // Carbon Dioxide (CO2)
            { compoundId: 8, value: 1.5 }     // Nitrogen (N2)
        ]
    },
    {
        id: 'biogas',
        name: 'Biogas (Typical)',
        description: 'Typical anaerobic digestion biogas composition',
        basis: 'mole',
        components: [
            { compoundId: 1, value: 60.0 },   // Methane (CH4)
            { compoundId: 7, value: 40.0 }    // Carbon Dioxide (CO2)
        ]
    },
    {
        id: 'syngas',
        name: 'Syngas (Coal Gasification)',
        description: 'Typical coal gasification synthesis gas composition',
        basis: 'mole',
        components: [
            { compoundId: 6, value: 40.0 },   // Hydrogen (H2)
            { compoundId: 9, value: 40.0 },   // Carbon Monoxide (CO)
            { compoundId: 7, value: 15.0 },   // Carbon Dioxide (CO2)
            { compoundId: 1, value: 5.0 }     // Methane (CH4)
        ]
    },
    {
        id: 'lpg',
        name: 'LPG (Liquefied Petroleum Gas)',
        description: 'Typical LPG composition for transport and heating',
        basis: 'mole',
        components: [
            { compoundId: 3, value: 60.0 },   // Propane (C3H8)
            { compoundId: 4, value: 40.0 }    // n-Butane (C4H10)
        ]
    },
    {
        id: 'refinery-fuel-gas',
        name: 'Refinery Fuel Gas',
        description: 'Typical refinery fuel gas composition',
        basis: 'mole',
        components: [
            { compoundId: 6, value: 30.0 },   // Hydrogen (H2)
            { compoundId: 1, value: 35.0 },   // Methane (CH4)
            { compoundId: 2, value: 20.0 },   // Ethane (C2H6)
            { compoundId: 3, value: 10.0 },   // Propane (C3H8)
            { compoundId: 4, value: 5.0 }     // n-Butane (C4H10)
        ]
    }
];

/**
 * Get preset by ID
 * @param {string} id - Preset ID
 * @returns {Object|undefined} Preset object or undefined if not found
 */
export function getPresetById(id) {
    return presets.find(p => p.id === id);
}

/**
 * Convert preset components to composition entries
 * @param {Object} preset - Preset object
 * @returns {Array} Composition entries
 */
export function presetToComposition(preset) {
    return preset.components.map(comp => ({
        compoundId: comp.compoundId,
        inputValue: comp.value,
        convertedValue: 0  // Will be calculated later
    }));
}

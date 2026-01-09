/* Composition Calculation Functions
 * Implements mole%/mass% conversion and stream property calculations
 * Based on: spec.md and data-model.md
 */

/**
 * Convert composition from mole% to mass%
 * Formula: mass%_i = (mole%_i × MW_i) / Σ(mole%_j × MW_j) × 100
 *
 * @param {Array} entries - Composition entries with inputValue and compoundId
 * @param {Function} getCompound - Function to get compound by ID
 * @returns {Array} Entries with convertedValue calculated
 */
export function moleToMass(entries, getCompound) {
    if (!entries || entries.length === 0) {
        return [];
    }

    // Calculate sum of (mole% × MW)
    const sumMoleMW = entries.reduce((sum, e) => {
        const compound = getCompound(e.compoundId);
        if (!compound) return sum;
        return sum + e.inputValue * compound.mw;
    }, 0);

    if (sumMoleMW === 0) {
        return entries.map(e => ({ ...e, convertedValue: 0 }));
    }

    // Convert each component
    return entries.map(e => {
        const compound = getCompound(e.compoundId);
        if (!compound) {
            return { ...e, convertedValue: 0 };
        }

        const convertedValue = (e.inputValue * compound.mw / sumMoleMW) * 100;
        return {
            ...e,
            convertedValue: Math.round(convertedValue * 100) / 100  // Round to 2 decimals
        };
    });
}

/**
 * Convert composition from mass% to mole%
 * Formula: mole%_i = (mass%_i / MW_i) / Σ(mass%_j / MW_j) × 100
 *
 * @param {Array} entries - Composition entries with inputValue and compoundId
 * @param {Function} getCompound - Function to get compound by ID
 * @returns {Array} Entries with convertedValue calculated
 */
export function massToMole(entries, getCompound) {
    if (!entries || entries.length === 0) {
        return [];
    }

    // Calculate sum of (mass% / MW)
    const sumMassOverMW = entries.reduce((sum, e) => {
        const compound = getCompound(e.compoundId);
        if (!compound || compound.mw === 0) return sum;
        return sum + e.inputValue / compound.mw;
    }, 0);

    if (sumMassOverMW === 0) {
        return entries.map(e => ({ ...e, convertedValue: 0 }));
    }

    // Convert each component
    return entries.map(e => {
        const compound = getCompound(e.compoundId);
        if (!compound || compound.mw === 0) {
            return { ...e, convertedValue: 0 };
        }

        const convertedValue = (e.inputValue / compound.mw / sumMassOverMW) * 100;
        return {
            ...e,
            convertedValue: Math.round(convertedValue * 100) / 100  // Round to 2 decimals
        };
    });
}

/**
 * Calculate stream properties from composition
 *
 * @param {Object} composition - { inputBasis, entries }
 * @param {Function} getCompound - Function to get compound by ID
 * @returns {Object} Stream properties { averageMW, lhvMass, lhvVolume, totalInputPercent, isValid }
 */
export function calculateStreamProperties(composition, getCompound) {
    if (!composition || !composition.entries || composition.entries.length === 0) {
        return {
            averageMW: 0,
            lhvMass: 0,
            lhvVolume: 0,
            totalInputPercent: 0,
            isValid: false
        };
    }

    const { inputBasis, entries } = composition;

    // Get mass and mole percentages based on input basis
    let moleEntries, massEntries;
    if (inputBasis === 'mole') {
        moleEntries = entries;
        massEntries = moleToMass(entries, getCompound);
    } else {
        massEntries = entries;
        moleEntries = massToMole(entries, getCompound);
    }

    // Calculate total input percentage
    const totalInputPercent = entries.reduce((sum, e) => sum + e.inputValue, 0);

    // Calculate average molecular weight (mole-weighted)
    const averageMW = moleEntries.reduce((sum, e) => {
        const compound = getCompound(e.compoundId);
        if (!compound) return sum;
        // Use inputValue if inputBasis is mole, otherwise use convertedValue
        const molePercent = inputBasis === 'mole' ? e.inputValue : e.convertedValue;
        return sum + (molePercent / 100) * compound.mw;
    }, 0);

    // Calculate stream LHV on mass basis
    const lhvMass = massEntries.reduce((sum, e) => {
        const compound = getCompound(e.compoundId);
        if (!compound) return sum;
        // Use inputValue if inputBasis is mass, otherwise use convertedValue
        const massPercent = inputBasis === 'mass' ? e.inputValue : e.convertedValue;
        return sum + (massPercent / 100) * compound.lhv_mass;
    }, 0);

    // Calculate stream LHV on volume basis
    // LHV_vol = Σ(mole_fraction_i × LHV_vol_i)
    // where LHV_vol_i = LHV_mass_i × MW_i / 22.414
    const lhvVolume = moleEntries.reduce((sum, e) => {
        const compound = getCompound(e.compoundId);
        if (!compound) return sum;
        // Use inputValue if inputBasis is mole, otherwise use convertedValue
        const molePercent = inputBasis === 'mole' ? e.inputValue : e.convertedValue;
        const lhvVol = compound.lhv_mass * compound.mw / 22.414;
        return sum + (molePercent / 100) * lhvVol;
    }, 0);

    // Check if valid (total ~= 100%)
    const isValid = Math.abs(totalInputPercent - 100) < 0.01;

    return {
        averageMW: Math.round(averageMW * 100) / 100,
        lhvMass: Math.round(lhvMass * 100) / 100,
        lhvVolume: Math.round(lhvVolume * 100) / 100,
        totalInputPercent: Math.round(totalInputPercent * 100) / 100,
        isValid
    };
}

/**
 * Format a number for display with specified decimal places
 * @param {number} value - Value to format
 * @param {number} decimals - Number of decimal places (default: 2)
 * @returns {string} Formatted number
 */
export function formatNumber(value, decimals = 2) {
    if (value === 0 || !value) return '0.' + '0'.repeat(decimals);
    return (Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals)).toFixed(decimals);
}

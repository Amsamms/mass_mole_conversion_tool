/* Main Application Logic
 * HTML Composition Calculator
 */

import { compounds, categories, getCompoundById, getCompoundsByCategory } from './compounds.js';
import {
    moleToMass,
    massToMole,
    calculateStreamProperties,
    formatNumber
} from './calculations.js';
import { presets, getPresetById, presetToComposition } from './presets.js';

/* ============================================================================
   Application State
   ============================================================================ */

const appState = {
    composition: {
        inputBasis: 'mole',
        entries: []
    },
    searchQuery: '',
    categoryFilter: null,
    filteredCompounds: [...compounds],
    streamProperties: {
        averageMW: 0,
        lhvMass: 0,
        lhvVolume: 0,
        totalInputPercent: 0,
        isValid: false
    }
};

/* ============================================================================
   DOM Elements
   ============================================================================ */

const elements = {
    searchInput: document.getElementById('compoundSearch'),
    categoryFilter: document.getElementById('categoryFilter'),
    searchResults: document.getElementById('searchResults'),
    moleBasisBtn: document.getElementById('moleBasisBtn'),
    massBasisBtn: document.getElementById('massBasisBtn'),
    compositionTableBody: document.getElementById('compositionTableBody'),
    emptyCompositionState: document.getElementById('emptyCompositionState'),
    totalValue: document.getElementById('totalValue'),
    totalStatus: document.getElementById('totalStatus'),
    avgMWValue: document.getElementById('avgMWValue'),
    lhvMassValue: document.getElementById('lhvMassValue'),
    lhvVolumeValue: document.getElementById('lhvVolumeValue'),
    inputBasisHeader: document.getElementById('inputBasisHeader'),
    convertedBasisHeader: document.getElementById('convertedBasisHeader'),
    presetSelector: document.getElementById('presetSelector'),
    compositionTable: document.getElementById('compositionTable')
};

/* ============================================================================
   Initialization
   ============================================================================ */

function init() {
    // Populate category filter
    populateCategoryFilter();

    // Populate preset selector
    populatePresetSelector();

    // Setup event listeners
    setupEventListeners();

    // Initial render
    render();
}

function populateCategoryFilter() {
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        elements.categoryFilter.appendChild(option);
    });
}

function populatePresetSelector() {
    presets.forEach(preset => {
        const option = document.createElement('option');
        option.value = preset.id;
        option.textContent = preset.name;
        elements.presetSelector.appendChild(option);
    });
}

function setupEventListeners() {
    // Search
    let searchTimeout;
    elements.searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            appState.searchQuery = e.target.value.toLowerCase().trim();
            filterCompounds();
            renderSearchResults();
        }, 150);  // Debounce 150ms
    });

    // Category filter
    elements.categoryFilter.addEventListener('change', (e) => {
        appState.categoryFilter = e.target.value || null;
        filterCompounds();
        renderSearchResults();
    });

    // Basis toggle
    elements.moleBasisBtn.addEventListener('click', () => switchBasis('mole'));
    elements.massBasisBtn.addEventListener('click', () => switchBasis('mass'));

    // Preset selector
    elements.presetSelector.addEventListener('change', (e) => {
        if (e.target.value) {
            const preset = getPresetById(e.target.value);
            if (preset) {
                loadPreset(preset);
                e.target.value = '';  // Reset selector
            }
        }
    });
}

/* ============================================================================
   Search and Filter
   ============================================================================ */

function filterCompounds() {
    appState.filteredCompounds = compounds.filter(compound => {
        // Match search query
        const matchesQuery = !appState.searchQuery ||
            compound.name.toLowerCase().includes(appState.searchQuery) ||
            compound.formula.toLowerCase().includes(appState.searchQuery);

        // Match category filter
        const matchesCategory = !appState.categoryFilter ||
            compound.category === appState.categoryFilter;

        return matchesQuery && matchesCategory;
    });

    // Limit to 20 results
    appState.filteredCompounds = appState.filteredCompounds.slice(0, 20);
}

function renderSearchResults() {
    if (appState.filteredCompounds.length === 0) {
        elements.searchResults.innerHTML = '<div class="results-placeholder">No compounds found</div>';
        return;
    }

    const html = appState.filteredCompounds.map(compound => `
        <div class="search-result-item" onclick="selectCompound(${compound.id})">
            <div>
                <div class="result-name">${escapeHtml(compound.name)}</div>
                <div class="result-formula">${escapeHtml(compound.formula)}</div>
                <div class="result-properties">MW: ${compound.mw}, LHV: ${compound.lhv_mass} MJ/kg</div>
            </div>
        </div>
    `).join('');

    elements.searchResults.innerHTML = html;
}

/* ============================================================================
   Composition Management
   ============================================================================ */

function selectCompound(compoundId) {
    // Check for duplicates
    if (appState.composition.entries.some(e => e.compoundId === compoundId)) {
        return;  // Compound already in composition
    }

    // Add to composition
    appState.composition.entries.push({
        compoundId,
        inputValue: 0,
        convertedValue: 0
    });

    // Clear search
    elements.searchInput.value = '';
    appState.searchQuery = '';
    elements.searchResults.innerHTML = '<div class="results-placeholder">Search to find compounds</div>';

    render();
}

function removeCompound(compoundId) {
    appState.composition.entries = appState.composition.entries.filter(
        e => e.compoundId !== compoundId
    );
    render();
}

function updateCompoundValue(compoundId, value) {
    const entry = appState.composition.entries.find(e => e.compoundId === compoundId);
    if (entry) {
        // Parse the value - allow empty for editing
        let numValue = parseFloat(value);

        // If not a valid number, keep the old value or use 0
        if (isNaN(numValue)) {
            numValue = 0;
        }

        // Clamp to 0-100 range
        entry.inputValue = Math.max(0, Math.min(100, numValue));

        recalculate();
    }
}

function updateCompoundValueLive(compoundId, value) {
    const entry = appState.composition.entries.find(e => e.compoundId === compoundId);
    if (entry) {
        // Only update if the input is a valid number (or empty string)
        if (value === '' || !isNaN(parseFloat(value))) {
            let numValue = parseFloat(value);
            if (isNaN(numValue)) {
                numValue = 0;
            }
            entry.inputValue = Math.max(0, Math.min(100, numValue));
        }
        // Don't recalculate on every keystroke - just update the internal state
    }
}

function switchBasis(newBasis) {
    if (appState.composition.inputBasis === newBasis) {
        return;
    }

    // Convert current values to new basis
    if (newBasis === 'mass') {
        const converted = moleToMass(appState.composition.entries, getCompoundById);
        appState.composition.entries = converted.map(e => ({
            compoundId: e.compoundId,
            inputValue: e.convertedValue,
            convertedValue: 0
        }));
    } else {
        const converted = massToMole(appState.composition.entries, getCompoundById);
        appState.composition.entries = converted.map(e => ({
            compoundId: e.compoundId,
            inputValue: e.convertedValue,
            convertedValue: 0
        }));
    }

    appState.composition.inputBasis = newBasis;
    recalculate();
}

function loadPreset(preset) {
    // Confirm if composition exists
    if (appState.composition.entries.length > 0) {
        const message = `Are you sure? This will replace your current composition with ${preset.name}. This action cannot be undone.`;
        if (!confirm(message)) {
            return;
        }
    }

    // Load preset components
    appState.composition.inputBasis = preset.basis;
    appState.composition.entries = presetToComposition(preset);

    // Show success feedback
    const presetName = preset.name;
    const feedback = document.createElement('div');
    feedback.style.cssText = `
        position: fixed; top: 20px; right: 20px;
        background: #10b981; color: white;
        padding: 12px 16px; border-radius: 6px;
        font-size: 0.875rem; z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    feedback.textContent = `✓ Loaded ${presetName}`;
    document.body.appendChild(feedback);
    setTimeout(() => feedback.remove(), 2000);

    recalculate();
}

function recalculate() {
    // Calculate conversions
    if (appState.composition.inputBasis === 'mole') {
        const converted = moleToMass(appState.composition.entries, getCompoundById);
        appState.composition.entries = appState.composition.entries.map((e, i) => ({
            ...e,
            convertedValue: converted[i].convertedValue
        }));
    } else {
        const converted = massToMole(appState.composition.entries, getCompoundById);
        appState.composition.entries = appState.composition.entries.map((e, i) => ({
            ...e,
            convertedValue: converted[i].convertedValue
        }));
    }

    // Calculate stream properties
    appState.streamProperties = calculateStreamProperties(
        appState.composition,
        getCompoundById
    );

    render();
}

/* ============================================================================
   Rendering
   ============================================================================ */

function render() {
    updateBasisToggleUI();
    renderCompositionTable();
    renderStreamProperties();
}

function updateBasisToggleUI() {
    const isMole = appState.composition.inputBasis === 'mole';

    // Update button states
    elements.moleBasisBtn.classList.toggle('basis-active', isMole);
    elements.massBasisBtn.classList.toggle('basis-active', !isMole);

    // Update header labels
    if (isMole) {
        elements.inputBasisHeader.textContent = 'Mole %';
        elements.convertedBasisHeader.textContent = 'Mass %';
    } else {
        elements.inputBasisHeader.textContent = 'Mass %';
        elements.convertedBasisHeader.textContent = 'Mole %';
    }
}

function renderCompositionTable() {
    const { entries } = appState.composition;

    if (entries.length === 0) {
        elements.compositionTable.style.display = 'none';
        elements.emptyCompositionState.classList.add('visible');
        elements.totalValue.textContent = '0.00%';
        elements.totalStatus.textContent = '';
        elements.totalStatus.classList.remove('warning', 'valid');
        return;
    }

    elements.compositionTable.style.display = 'table';
    elements.emptyCompositionState.classList.remove('visible');

    // Render table rows
    const html = entries.map((entry, idx) => {
        const compound = getCompoundById(entry.compoundId);
        if (!compound) return '';

        return `
            <tr>
                <td>
                    <div class="result-name">${escapeHtml(compound.name)}</div>
                    <div class="result-formula">${escapeHtml(compound.formula)}</div>
                    ${compound.cas ? `<div class="result-cas" style="font-size: 0.75rem; color: #94a3b8; margin-top: 0.25rem;">CAS: ${escapeHtml(compound.cas)}</div>` : ''}
                </td>
                <td class="input-value">
                    <input
                        type="text"
                        inputmode="decimal"
                        pattern="[0-9.]*"
                        value="${formatNumber(entry.inputValue)}"
                        placeholder="0.00"
                        oninput="updateCompoundValueLive(${compound.id}, this.value)"
                        onchange="updateCompoundValue(${compound.id}, this.value)"
                        title="Enter percentage value 0-100"
                    >
                </td>
                <td class="converted-value">
                    ${formatNumber(entry.convertedValue)}
                </td>
                <td class="properties">${formatNumber(compound.mw)}</td>
                <td class="properties">${formatNumber(compound.lhv_mass)}</td>
                <td class="actions">
                    <button class="remove-btn" onclick="removeCompound(${compound.id})" title="Remove compound" aria-label="Remove ${escapeHtml(compound.name)}">✕</button>
                </td>
            </tr>
        `;
    }).join('');

    elements.compositionTableBody.innerHTML = html;

    // Update total
    const total = appState.streamProperties.totalInputPercent;
    elements.totalValue.textContent = formatNumber(total) + '%';

    // Update total status
    elements.totalStatus.textContent = Math.abs(total - 100) < 0.01 ? '✓ Valid' : '⚠ Not 100%';
    elements.totalStatus.classList.remove('warning', 'valid');
    elements.totalStatus.classList.add(Math.abs(total - 100) < 0.01 ? 'valid' : 'warning');
}

function renderStreamProperties() {
    const { averageMW, lhvMass, lhvVolume } = appState.streamProperties;

    if (appState.composition.entries.length === 0) {
        elements.avgMWValue.textContent = '—';
        elements.lhvMassValue.textContent = '—';
        elements.lhvVolumeValue.textContent = '—';
    } else {
        elements.avgMWValue.textContent = formatNumber(averageMW);
        elements.lhvMassValue.textContent = formatNumber(lhvMass);
        elements.lhvVolumeValue.textContent = formatNumber(lhvVolume);
    }
}

/* ============================================================================
   Utility Functions
   ============================================================================ */

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

/* ============================================================================
   Global Functions (for onclick handlers)
   ============================================================================ */

window.selectCompound = selectCompound;
window.removeCompound = removeCompound;
window.updateCompoundValue = updateCompoundValue;
window.updateCompoundValueLive = updateCompoundValueLive;

/* ============================================================================
   Initialization
   ============================================================================ */

document.addEventListener('DOMContentLoaded', init);

#!/usr/bin/env python3
"""
Build Chemical Compound Database Calculator Excel Workbook

This script creates a complete Excel workbook with:
- Database worksheet: 160 compounds with properties
- Calculator worksheet: Stream composition input & LHV calculation
- Validation worksheet: Test cases with reference calculations
- Reference worksheet: Constants, formulas, and data sources

Requirements: openpyxl, pandas
"""

import csv
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side, Protection
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

def load_compounds():
    """Load compound data from CSV"""
    compounds = []
    with open('data/compounds_raw.csv', 'r') as f:
        reader = csv.DictReader(f)
        for row in reader:
            compounds.append(row)
    return compounds

def create_workbook(compounds):
    """Create and populate the Excel workbook"""
    wb = Workbook()
    wb.remove(wb.active)  # Remove default sheet

    # Color definitions
    DARK_BLUE = "003366"
    YELLOW = "FFFF99"
    GREEN = "CCFFCC"
    LIGHT_GRAY = "E0E0E0"
    WHITE = "FFFFFF"

    # Font styles
    header_font = Font(name='Calibri', size=11, bold=True, color="FFFFFF")
    bold_font = Font(name='Calibri', size=11, bold=True)
    normal_font = Font(name='Calibri', size=11)

    # Fill styles
    header_fill = PatternFill(start_color=DARK_BLUE, end_color=DARK_BLUE, fill_type="solid")
    yellow_fill = PatternFill(start_color=YELLOW, end_color=YELLOW, fill_type="solid")
    green_fill = PatternFill(start_color=GREEN, end_color=GREEN, fill_type="solid")
    gray_fill = PatternFill(start_color=LIGHT_GRAY, end_color=LIGHT_GRAY, fill_type="solid")

    # Alignment
    center_align = Alignment(horizontal='center', vertical='center', wrap_text=True)
    left_align = Alignment(horizontal='left', vertical='center')

    # Border
    thin_border = Border(
        left=Side(style='thin'),
        right=Side(style='thin'),
        top=Side(style='thin'),
        bottom=Side(style='thin')
    )

    # ===== PHASE 2: Create 4 Worksheets =====

    # 1. DATABASE WORKSHEET
    db_ws = wb.create_sheet("Database", 0)
    db_ws.sheet_properties.tabColor = "00B050"  # Green

    # Add headers
    headers = ["#", "Compound Name", "Molecular Formula", "MW (g/mol)", "LHV (MJ/kg)",
               "LHV (MJ/m³)", "Category", "CAS Number", "Source"]
    for col, header in enumerate(headers, 1):
        cell = db_ws.cell(row=1, column=col)
        cell.value = header
        cell.font = header_font
        cell.fill = header_fill
        cell.alignment = center_align
        cell.border = thin_border

    # Set column widths
    col_widths = [5, 30, 15, 12, 12, 12, 20, 15, 30]
    for col, width in enumerate(col_widths, 1):
        db_ws.column_dimensions[get_column_letter(col)].width = width

    # Add compound data (start at row 2, compounds at index 0)
    for row_idx, compound in enumerate(compounds, 2):
        try:
            db_ws.cell(row=row_idx, column=1).value = int(compound['ID'])
            db_ws.cell(row=row_idx, column=2).value = compound['Name']
            db_ws.cell(row=row_idx, column=3).value = compound['Formula']
            db_ws.cell(row=row_idx, column=4).value = float(compound['MW'])
            db_ws.cell(row=row_idx, column=5).value = float(compound['LHV_mass'])
            db_ws.cell(row=row_idx, column=6).value = float(compound['LHV_vol'])
            db_ws.cell(row=row_idx, column=7).value = compound['Category']
            db_ws.cell(row=row_idx, column=8).value = compound['CAS']
            db_ws.cell(row=row_idx, column=9).value = compound['Source']
        except ValueError as e:
            print(f"Error at row {row_idx}: {compound}")
            print(f"MW value: '{compound['MW']}', type: {type(compound['MW'])}")
            raise

        # Format number columns
        for col in [4, 5, 6]:
            db_ws.cell(row=row_idx, column=col).number_format = '0.00'

    # Freeze header row
    db_ws.freeze_panes = "A2"

    # Protect database worksheet (all cells locked)
    db_ws.protection.sheet = True
    db_ws.protection.password = "database"

    # 2. CALCULATOR WORKSHEET
    calc_ws = wb.create_sheet("Calculator", 1)
    calc_ws.sheet_properties.tabColor = "0070C0"  # Blue

    # Title section (Rows 1-3)
    calc_ws.merge_cells('A1:H1')
    title_cell = calc_ws['A1']
    title_cell.value = "Chemical Compound Stream Calculator"
    title_cell.font = Font(name='Calibri', size=14, bold=True)
    title_cell.alignment = center_align

    calc_ws.merge_cells('A2:H2')
    inst_cell = calc_ws['A2']
    inst_cell.value = "Enter stream composition and select input basis (Mole % or Mass %) to calculate stream properties"
    inst_cell.font = normal_font
    inst_cell.alignment = left_align

    # Input basis selector (Rows 4-5)
    calc_ws['B4'].value = "Input Basis:"
    calc_ws['B4'].font = bold_font
    calc_ws['C4'].value = "Mole %"
    calc_ws['C4'].font = normal_font

    # Data validation for input basis
    dv = DataValidation(type="list", formula1='"Mole %,Mass %"', allow_blank=False)
    dv.add(calc_ws['C4'])
    calc_ws.add_data_validation(dv)

    # Header row (Row 6)
    calc_headers = ["#", "Compound Name", "Molecular Formula", "MW (g/mol)", "LHV (MJ/kg)",
                    "Input (%)", "Converted (%)", "LHV Contribution"]
    for col, header in enumerate(calc_headers, 1):
        cell = calc_ws.cell(row=6, column=col)
        cell.value = header
        cell.font = header_font
        cell.fill = header_fill
        cell.alignment = center_align
        cell.border = thin_border

    # Set column widths
    calc_col_widths = [5, 30, 15, 12, 12, 12, 14, 14]
    for col, width in enumerate(calc_col_widths, 1):
        calc_ws.column_dimensions[get_column_letter(col)].width = width

    # Add formulas and formatting for data rows (7-166, 160 compounds)
    for idx in range(7, 167):
        row_num = idx - 6  # Compound number

        # Column A: Row number
        calc_ws.cell(row=idx, column=1).value = row_num

        # Columns B-E: Link to Database
        calc_ws.cell(row=idx, column=2).value = f'=Database!B{row_num+1}'
        calc_ws.cell(row=idx, column=3).value = f'=Database!C{row_num+1}'
        calc_ws.cell(row=idx, column=4).value = f'=Database!D{row_num+1}'
        calc_ws.cell(row=idx, column=5).value = f'=Database!E{row_num+1}'

        # Format MW and LHV columns
        for col in [4, 5]:
            calc_ws.cell(row=idx, column=col).number_format = '0.00'

        # Column F: Input (Yellow background)
        input_cell = calc_ws.cell(row=idx, column=6)
        input_cell.fill = yellow_fill
        input_cell.border = thin_border
        input_cell.number_format = '0.00'
        input_cell.font = normal_font

        # Add data validation for input column (0-100)
        input_dv = DataValidation(type="decimal", operator="between", formula1="0", formula2="100", allow_blank=True)
        input_dv.add(input_cell)
        calc_ws.add_data_validation(input_dv)

        # Column G: Converted (Green, formula)
        converted_cell = calc_ws.cell(row=idx, column=7)
        prot = Protection(locked=True)
        converted_cell.value = f'=IF(F{idx}="","",IF($C$4="Mole %",(F{idx}*D{idx})/SUMPRODUCT($F$7:$F$166,$D$7:$D$166)*100,(F{idx}/D{idx})/SUMPRODUCT($F$7:$F$166/$D$7:$D$166)*100))'
        converted_cell.fill = green_fill
        converted_cell.border = thin_border
        converted_cell.number_format = '0.00'
        converted_cell.font = normal_font
        converted_cell.protection = prot

        # Column H: LHV Contribution (Light blue, formula)
        contrib_cell = calc_ws.cell(row=idx, column=8)
        contrib_cell.value = f'=IF(F{idx}="","",IF($C$4="Mole %",G{idx}/100*E{idx},F{idx}/100*E{idx}))'
        contrib_cell.number_format = '0.0000'
        contrib_cell.font = normal_font
        contrib_cell.protection = Protection(locked=True)

    # Totals row (Row 167)
    calc_ws['B167'].value = "TOTAL"
    calc_ws['B167'].font = bold_font
    calc_ws['B167'].fill = gray_fill

    calc_ws['F167'].value = '=SUM(F7:F166)'
    calc_ws['F167'].font = bold_font
    calc_ws['F167'].fill = gray_fill
    calc_ws['F167'].number_format = '0.00'
    calc_ws['F167'].border = thin_border

    calc_ws['G167'].value = '=SUM(G7:G166)'
    calc_ws['G167'].font = bold_font
    calc_ws['G167'].fill = gray_fill
    calc_ws['G167'].number_format = '0.00'
    calc_ws['G167'].border = thin_border
    calc_ws['G167'].protection = Protection(locked=True)

    # Conditional formatting for totals (if not 100%, turn red)
    from openpyxl.formatting.rule import FormulaRule
    red_fill = PatternFill(start_color="FF0000", end_color="FF0000", fill_type="solid")
    rule = FormulaRule(formula=['OR(F167<99.99, F167>100.01)'], fill=red_fill)
    calc_ws.conditional_formatting.add(f'F167', rule)

    # Stream Results section (Rows 169-176)
    calc_ws['B169'].value = "Stream Properties"
    calc_ws['B169'].font = Font(name='Calibri', size=12, bold=True)

    calc_ws['B170'].value = "Average MW (g/mol):"
    calc_ws['B170'].font = bold_font
    calc_ws['C170'].value = '=SUMPRODUCT(IF($C$4="Mole %",$F$7:$F$166,$G$7:$G$166)/100,$D$7:$D$166)'
    calc_ws['C170'].number_format = '0.00'

    calc_ws['B171'].value = "Stream LHV (MJ/kg):"
    calc_ws['B171'].font = bold_font
    calc_ws['C171'].value = '=SUM(H7:H166)'
    calc_ws['C171'].number_format = '0.00'

    calc_ws['B172'].value = "Stream LHV (MJ/m³):"
    calc_ws['B172'].font = bold_font
    calc_ws['C172'].value = '=IF(C170=0, "", C171*C170/22.414)'
    calc_ws['C172'].number_format = '0.00'

    calc_ws['B173'].value = "Standard Conditions: 0°C, 1 atm"
    calc_ws['B173'].font = normal_font

    calc_ws['B174'].value = "Molar Volume: 22.414 L/mol"
    calc_ws['B174'].font = normal_font

    # Protect Calculator worksheet (allow only input and basis selection)
    calc_ws.protection.sheet = True
    calc_ws.protection.password = "calculator"
    calc_ws.protection.enable()
    # Unlock input cells (F7:F166 and C4)
    for row in range(7, 167):
        calc_ws.cell(row=row, column=6).protection = Protection(locked=False)
    calc_ws['C4'].protection = Protection(locked=False)

    # Freeze header rows (1-6)
    calc_ws.freeze_panes = "A7"

    # 3. VALIDATION WORKSHEET
    val_ws = wb.create_sheet("Validation", 2)
    val_ws.sheet_properties.tabColor = "FFC000"  # Orange

    val_ws['A1'].value = "Calculation Validation Test Cases"
    val_ws['A1'].font = Font(name='Calibri', size=12, bold=True)

    # Test Case 1: Natural Gas
    val_ws['A3'].value = "Test Case 1: Natural Gas Mixture"
    val_ws['A3'].font = bold_font
    val_ws['A4'].value = "Component"
    val_ws['B4'].value = "Mole %"
    val_ws['C4'].value = "Expected Mass %"
    val_ws['D4'].value = "LHV (MJ/kg)"

    test_cases_1 = [
        ("Methane (CH4)", 90.0, 79.16, 50.01),
        ("Ethane (C2H6)", 5.0, 8.25, 47.49),
        ("Propane (C3H8)", 3.0, 7.26, 46.35),
        ("CO2", 2.0, 4.83, 0.00)
    ]
    for row, (comp, mole, mass, lhv) in enumerate(test_cases_1, 5):
        val_ws.cell(row=row, column=1).value = comp
        val_ws.cell(row=row, column=2).value = mole
        val_ws.cell(row=row, column=3).value = mass
        val_ws.cell(row=row, column=4).value = lhv
        for col in [2, 3, 4]:
            val_ws.cell(row=row, column=col).number_format = '0.00'

    val_ws['A10'].value = "Expected Results:"
    val_ws['A10'].font = bold_font
    val_ws['A11'].value = "Average MW"
    val_ws['B11'].value = 18.24
    val_ws['B11'].number_format = '0.00'
    val_ws['A12'].value = "Stream LHV (MJ/kg)"
    val_ws['B12'].value = 46.47
    val_ws['B12'].number_format = '0.00'
    val_ws['A13'].value = "Stream LHV (MJ/m³)"
    val_ws['B13'].value = 37.85
    val_ws['B13'].number_format = '0.00'

    # Test Case 2: H2/O2
    val_ws['A15'].value = "Test Case 2: H2/O2 Mixture (Conversion Test)"
    val_ws['A15'].font = bold_font
    val_ws['A16'].value = "Component"
    val_ws['B16'].value = "Mole %"
    val_ws['C16'].value = "Expected Mass %"

    test_cases_2 = [
        ("H2", 50.0, 5.94),
        ("O2", 50.0, 94.06)
    ]
    for row, (comp, mole, mass) in enumerate(test_cases_2, 17):
        val_ws.cell(row=row, column=1).value = comp
        val_ws.cell(row=row, column=2).value = mole
        val_ws.cell(row=row, column=3).value = mass
        for col in [2, 3]:
            val_ws.cell(row=row, column=col).number_format = '0.00'

    val_ws['A20'].value = "Expected Results:"
    val_ws['A20'].font = bold_font
    val_ws['A21'].value = "Average MW"
    val_ws['B21'].value = 17.01
    val_ws['B21'].number_format = '0.00'

    # Test Case 3: Pure Methane
    val_ws['A23'].value = "Test Case 3: Pure Methane (Reference Validation)"
    val_ws['A23'].font = bold_font
    val_ws['A24'].value = "Component"
    val_ws['B24'].value = "Mole %"
    val_ws['C24'].value = "Mass %"
    val_ws['D24'].value = "LHV (MJ/kg)"
    val_ws['E24'].value = "LHV (MJ/m³)"

    val_ws['A25'].value = "Methane"
    val_ws['B25'].value = 100.0
    val_ws['C25'].value = 100.0
    val_ws['D25'].value = 50.01
    val_ws['E25'].value = 35.88
    for col in [2, 3, 4, 5]:
        val_ws.cell(row=25, column=col).number_format = '0.00'

    # Protect Validation worksheet
    val_ws.protection.sheet = True
    val_ws.protection.password = "validation"

    # 4. REFERENCE WORKSHEET
    ref_ws = wb.create_sheet("Reference", 3)
    ref_ws.sheet_properties.tabColor = "808080"  # Gray

    ref_ws['A1'].value = "Physical Constants & References"
    ref_ws['A1'].font = Font(name='Calibri', size=12, bold=True)

    ref_ws['A3'].value = "Physical Constants (STP)"
    ref_ws['A3'].font = bold_font
    ref_ws['A4'].value = "Temperature"
    ref_ws['B4'].value = "0°C (273.15 K)"
    ref_ws['A5'].value = "Pressure"
    ref_ws['B5'].value = "1 atm (101.325 kPa)"
    ref_ws['A6'].value = "Molar Volume"
    ref_ws['B6'].value = "22.414 L/mol"

    ref_ws['A9'].value = "Formula Reference"
    ref_ws['A9'].font = bold_font
    ref_ws['A10'].value = "Mole% to Mass%:"
    ref_ws['B10'].value = "mass% = (mole% × MW) / Σ(mole% × MW) × 100"
    ref_ws['A11'].value = "Mass% to Mole%:"
    ref_ws['B11'].value = "mole% = (mass% / MW) / Σ(mass% / MW) × 100"
    ref_ws['A12'].value = "Stream LHV (mass):"
    ref_ws['B12'].value = "LHV_mix = Σ(mass_fraction × LHV_component)"
    ref_ws['A13'].value = "Stream LHV (volume):"
    ref_ws['B13'].value = "LHV_vol = Σ(mole_fraction × LHV_vol_component)"

    ref_ws['A16'].value = "Data Sources"
    ref_ws['A16'].font = bold_font
    ref_ws['A17'].value = "Molecular Weight"
    ref_ws['B17'].value = "IUPAC 2021 Standard Atomic Weights"
    ref_ws['A18'].value = "LHV Values"
    ref_ws['B18'].value = "NIST Chemistry WebBook"
    ref_ws['A19'].value = "CAS Numbers"
    ref_ws['B19'].value = "PubChem Database"

    ref_ws['A22'].value = "Category Definitions"
    ref_ws['A22'].font = bold_font
    categories = [
        "Alkanes: Saturated hydrocarbons (CnH2n+2)",
        "Alkenes: Unsaturated hydrocarbons with C=C",
        "Alkynes: Hydrocarbons with C≡C",
        "Aromatics: Benzene rings and derivatives",
        "Cyclic Hydrocarbons: Ring structures",
        "Alcohols & Phenols: -OH functional groups",
        "Carboxylic Acids: -COOH functional groups",
        "Aldehydes & Ketones: C=O functional groups",
        "Ethers & Esters: -O- and -COO- bonds",
        "Amines & Amides: Nitrogen-containing organics",
        "Halogenated Compounds: Cl, Br, F substitution",
        "Industrial Gases: Common process gases",
        "Inorganic Acids & Bases: Non-organic acids/bases",
        "Common Solvents: Laboratory and industrial solvents"
    ]
    for idx, cat in enumerate(categories, 23):
        ref_ws.cell(row=idx, column=1).value = cat

    # Set column widths for Reference
    ref_ws.column_dimensions['A'].width = 25
    ref_ws.column_dimensions['B'].width = 60

    # Protect Reference worksheet
    ref_ws.protection.sheet = True
    ref_ws.protection.password = "reference"

    # ===== WORKBOOK PROPERTIES =====
    wb.properties.title = "Chemical Compound Database Calculator"
    wb.properties.author = "Chemical Engineering Tools"
    wb.properties.subject = "Stream composition calculator with LHV calculations"
    wb.properties.keywords = "chemical compounds, LHV, stream composition"

    return wb

def main():
    print("Loading compound data...")
    compounds = load_compounds()
    print(f"Loaded {len(compounds)} compounds")

    print("Creating Excel workbook...")
    wb = create_workbook(compounds)

    print("Saving workbook to output/chemical_compound_calculator.xlsx...")
    wb.save('output/chemical_compound_calculator.xlsx')

    print("✓ Workbook created successfully!")
    print(f"✓ File size: {__import__('os').path.getsize('output/chemical_compound_calculator.xlsx') / 1024 / 1024:.2f} MB")

if __name__ == "__main__":
    main()

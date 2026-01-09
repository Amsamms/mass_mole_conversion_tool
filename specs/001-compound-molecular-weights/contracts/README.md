# Contracts Directory

## Not Applicable for This Feature

This feature implements a standalone Excel workbook and does not expose any API contracts.

### Why No API Contracts?

The Chemical Compound Calculator is:
- A self-contained Excel file (.xlsx)
- Operated entirely within Excel/LibreOffice Calc
- Uses native Excel formulas (no external calls)
- Does not communicate with external services

### Relevant Documentation Instead

For this Excel-based tool, the equivalent of API contracts are:

| Concept | Excel Equivalent | Location |
|---------|------------------|----------|
| Data Schema | Worksheet structure & columns | [data-model.md](../data-model.md) |
| Input Contract | Input cell formats & validation | [data-model.md](../data-model.md) → "Calculator Worksheet" |
| Output Contract | Result cell locations & formats | [data-model.md](../data-model.md) → "Stream Results Section" |
| Calculation Logic | Excel formulas | [data-model.md](../data-model.md) → "Key Formulas" |

### If APIs Were Needed in the Future

If this tool were to be extended with a web interface or REST API, contracts would be defined here for:

- `POST /calculate/convert` - Convert mole% ↔ mass%
- `POST /calculate/stream-lhv` - Calculate stream LHV
- `GET /compounds` - List all compounds
- `GET /compounds/{id}` - Get single compound details

Such extensions are **out of scope** for the current feature.

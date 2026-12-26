# Sales & Target Performance — Power BI
An AI-assisted, reproducible portfolio case study on sales and budget performance. All 1,440 orders and 288 monthly budget records are synthetic, not commercial or client data.

## Open the editable report
1. Download/extract the entire project directory (keep the Report and SemanticModel folders together).
2. Install a recent Power BI Desktop for Windows; enable Power BI Project and enhanced report format preview options if required by your version.
3. Open `SalesPerformance.pbip`. Refresh the model and check the KPIs; Power Query sources are embedded, so no external file path or credentials are needed.
4. Use the year, region, and category slicers to explore revenue, target attainment and profitability.

The report is native PBIP/PBIR source, not a PBIX. Its report definitions passed Microsoft's Power BI authoring CLI validation (zero errors/warnings). Desktop rendering, Power Query refresh and DAX execution have **not** been verified on Windows. The HTML preview is an independent interactive reproduction, not a Desktop screenshot.

## Model and analysis
- 2 facts (Sales, Budget) and 3 dimensions (Date, Region, Product); six one-to-many relationships.
- Power Query M loads embedded data and applies column types. Monthly budget targets use a distinct fact grain.
- Eleven DAX measures: revenue, profit, gross margin, orders, AOV, target, variance, attainment, prior-year revenue, YoY and YTD revenue.
- Four KPI cards, three slicers, four performance charts.
- SQLite views and subqueries independently reconcile orders and budget targets without double counting. Seven automated checks cover data integrity, aggregations, KPI arithmetic, embedded sources and report bindings.

## Reproduce
```bash
python build_project.py
python tests.py
# Optional: regenerate independent preview (requires matplotlib)
python build_preview.py
# Optional: validate native report definitions
npx @microsoft/powerbi-report-authoring-cli validate SalesPerformance.Report --format text --no-schema
```

Data is in `data/`; SQL in `validation.sql`; measure definitions in `measures.dax`; the model and report folders contain editable project sources. See [Power BI projects](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-overview) and [PBIR report formats](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-report).

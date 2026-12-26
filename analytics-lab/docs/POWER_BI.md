# Rebuild the retail report in Power BI Desktop
The HTML dashboard in outputs/retail.html is the tested deliverable. This guide and the DAX measure definitions are a handoff kit, not a native PBIX file; DAX was not executed in Power BI Desktop.

1. Import data/sales.csv, choose the table name Sales, set order_date to Date, identifier fields to whole number, prices to decimal and discount to decimal.
2. Create a date dimension: Calendar = CALENDAR(DATE(2025,1,1), DATE(2025,12,31)). Mark it as a date table.
3. Relate Calendar[Date] (one) to Sales[order_date] (many), single direction.
4. Add each measure from power_bi_measures.dax separately. Set INR currency formats and percentage formats.
5. Add six KPI cards (net revenue, profit, orders, margin, AOV, refund rate), a monthly revenue line chart, category profit bars, region and date slicers.
6. Reconcile the unfiltered FY2025 values to outputs/metrics.json. Date and region filters should change additive metrics and rates. For refund rates under a status filter, the measure's numerator explicitly uses Refunded; denominator ignores only the status filter.
7. Excel: import sales_clean.csv using Data > From Text/CSV, insert a PivotTable with month/region dimensions and sum of revenue/gross_profit. Distinct order count requires adding the data to the Data Model. Do not count order lines as orders.

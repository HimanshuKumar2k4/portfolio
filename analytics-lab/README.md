# Data Analyst Portfolio Lab

Five reproducible analytics case studies prepared with AI assistance for Himanshu Kumar's portfolio. All data is generated from fixed random seeds. There are no employers, customers or actual commercial results represented here.

## Case studies
| Case | Business question | Deliverables |
|---|---|---|
| Sales & target performance | How does revenue compare to budget across regions and categories? | [Editable Power BI project (PBIP/PBIR)](power-bi-sales-performance/README.md), DAX, Power Query, star schema, SQL reconciliation, HTML preview |
| Retail sales | Which regions and categories drive revenue and gross profit? | Interactive HTML dashboard, native Excel dashboard, chart, tables, Power BI rebuild kit |
| E-commerce SQL | How do monthly revenue, category rank, repeat purchases and AOV vary? | Five SQL queries; CTEs, LAG, DENSE_RANK, GROUP BY, DISTINCTCOUNT equivalents |
| Churn | What characteristics are associated with cancellation? | EDA by contract and support tickets, holdout logistic regression, metrics |
| Segmentation | How can customers be grouped on RFM behavior? | RFM features, scaled K-means, silhouette-based cluster selection, cluster profiles |

## Run & test
Python 3.10+ recommended.
```bash
python -m venv .venv
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python run.py
python -m unittest discover -s tests -v
```
Open outputs/retail.html, outputs/sql.html, outputs/churn.html and outputs/segments.html in a browser. The charts are adjacent files in outputs. Scripts write deterministic CSV data and summary outputs. The large input CSV files are generated locally by run.py, not checked into the portfolio repository. The included Retail_Sales_Excel_Dashboard.xlsx is an editable Excel snapshot from the generated 2025 dataset, with a regional dropdown, formulas and trend chart. The Python script regenerates the CSV and HTML outputs, not the workbook itself. No account, API key or paid service required.

## Data dictionary
Sales: each line belongs to order_id and line_id (unique together). One order has one region, customer, date and status. quantity, unit_price and unit_cost are per-product; discount is a fraction (0.10 = 10%). Only Completed contributes realized revenue or gross profit. Refund rate uses distinct orders; gross margin = gross profit / revenue; AOV = revenue / distinct completed orders. Gross profit excludes unspecified overhead/tax/shipping.

Churn: unique customer_id; tenure_months, support_tickets, contract, monthly_charge (INR), late_payments, churn (0/1). Generated cancellation probabilities depend on the predictors. This is not actual subscription data. Model performance cannot be generalized.

Segmentation: recency (days before 2026-01-01), frequency (distinct completed orders), monetary (completed revenue in INR); log1p transform, StandardScaler, K-means k=2–6 evaluated with silhouette score. Cluster numbering is arbitrary, conclusions are hypotheses.

SQL: queries executed in SQLite; see sql/analysis.sql. MySQL 8 syntax for date operations should be adapted before using it in MySQL. The retail DAX guide is a handoff. The separate Sales & Target Performance project contains native PBIP/PBIR report and model sources, validated structurally but not yet executed in Power BI Desktop.

## Review checklist
- Read the business definitions and inspect datasets.
- Re-run tests and check reports; know why distinct order IDs are required.
- Be able to explain CTEs, LAG, DENSE_RANK, train/test split, ROC-AUC and silhouette score.
- Open the native Power BI project in Desktop and validate refresh, visuals and DAX results before claiming Desktop execution.
- Report these as AI-assisted portfolio demonstrations, not paid employment or client outcomes.

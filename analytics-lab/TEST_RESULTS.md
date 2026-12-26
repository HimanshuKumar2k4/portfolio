# Verification (26 December 2026)
- Python generation completed successfully.
- Eight unit tests passed: deterministic generation, duplicate cleanup, invalid discount rejection, unique keys/refunds, retail KPI reconciliation, SQL reconciliation, churn analysis, segmentation.
- Five SQLite SQL queries executed.
- Excel workbook reopened and validated; formula-derived KPI totals reconcile with the synthetic dataset; region dropdown and changing region tested during workbook construction; no formula errors.
- Retail total: 3,000 synthetic orders, 2,726 completed, INR 17,885,445 net revenue, INR 6,333,635 gross profit, 35.41% gross margin, 4.57% refund rate.
- Churn: 2,400 simulated customers; 600 holdout records; ROC-AUC 0.667.
- RFM: 686 synthetic customers; 2 selected clusters; silhouette 0.362.
- Power BI DAX guide was not executed in Desktop. MySQL was not executed. These are synthetic demonstrations, not real organization outcomes.

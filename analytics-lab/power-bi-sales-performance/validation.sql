-- Reconcile actuals and budgets without joining monthly targets to transaction rows.
CREATE VIEW monthly_actuals AS
SELECT substr(Date, 1, 7) AS month, RegionKey, ProductKey,
       SUM(Revenue) AS revenue, SUM(Cost) AS cost, COUNT(DISTINCT OrderID) AS orders
FROM Sales GROUP BY 1, 2, 3;
CREATE VIEW monthly_performance AS
SELECT a.month, a.RegionKey, a.ProductKey, a.revenue, a.cost, a.orders, b.Target AS target
FROM monthly_actuals a JOIN Budget b
  ON a.month=substr(b.Date,1,7) AND a.RegionKey=b.RegionKey AND a.ProductKey=b.ProductKey;
-- Subquery: identify categories performing below their respective targets.
SELECT d.Category, SUM(x.revenue) AS revenue, SUM(x.target) AS target
FROM (SELECT ProductKey, revenue, target FROM monthly_performance) x
JOIN Product d ON d.ProductKey=x.ProductKey
GROUP BY d.Category HAVING SUM(x.revenue)<SUM(x.target)
ORDER BY revenue;

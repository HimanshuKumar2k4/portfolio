import unittest
import pandas as pd
import numpy as np
from run import make_sales,clean_sales,retail,sql_cases,make_churn,churn_analysis,segment
class TestPortfolio(unittest.TestCase):
 @classmethod
 def setUpClass(cls):
    cls.raw=make_sales();cls.df=clean_sales(cls.raw)
 def test_determinism(self):
    pd.testing.assert_frame_equal(self.raw,make_sales())
 def test_keys_and_refunds(self):
    self.assertFalse(self.df.duplicated(["order_id","line_id"]).any())
    self.assertTrue((self.df.loc[self.df.status.ne("Completed"),"revenue"]==0).all())
    self.assertTrue((self.df.loc[self.df.status.ne("Completed"),"gross_profit"]==0).all())
 def test_duplicate_cleaning(self):
    self.assertEqual(len(clean_sales(pd.concat([self.raw,self.raw.iloc[:1]]))),len(self.raw))
 def test_invalid_discount(self):
    raw=self.raw.copy();raw.loc[0,"discount"]=1.1
    with self.assertRaises(ValueError):clean_sales(raw)
 def test_metrics_reconcile(self):
    metrics,monthly,categories,groups=retail(self.df)
    for data in (monthly,categories,groups):
      self.assertAlmostEqual(data.revenue.sum(),metrics["revenue"],places=2)
      self.assertAlmostEqual(data.gross_profit.sum(),metrics["gross_profit"],places=2)
    self.assertEqual(groups.orders.sum(), metrics["orders"])
    self.assertAlmostEqual(metrics["aov"],metrics["revenue"]/metrics["orders"],places=2)
 def test_sql_reconcile(self):
    results=sql_cases(self.df); metrics,*_=retail(self.df)
    self.assertEqual(len(results),5)
    self.assertAlmostEqual(results["monthly_revenue"].revenue.sum(),metrics["revenue"],places=2)
    self.assertAlmostEqual(results["category_profit"].gross_profit.sum(),metrics["gross_profit"],places=2)
    self.assertEqual(results["regional_aov"].orders.sum(),metrics["orders"])
    self.assertTrue(pd.isna(results["monthly_revenue"].iloc[0].mom_pct))
    self.assertTrue(results["category_rank"].groupby("region").revenue_rank.min().eq(1).all())
 def test_churn(self):
    raw=make_churn();metrics,groups,tickets=churn_analysis(raw)
    self.assertEqual(groups.customers.sum(),len(raw));self.assertEqual(tickets.churned.sum(),raw.churn.sum())
    self.assertEqual(metrics["test_size"],600)
    self.assertTrue(.5<=metrics["test_roc_auc"]<=1)
 def test_segments(self):
    metrics,summary,scores=segment(self.df)
    self.assertEqual(summary.customers.sum(),metrics["customers"])
    self.assertAlmostEqual(summary.total_revenue.sum(),self.df.revenue.sum(),places=2)
    self.assertEqual(metrics["clusters"],int(scores.sort_values("silhouette",ascending=False).iloc[0].clusters))
if __name__=="__main__":unittest.main()

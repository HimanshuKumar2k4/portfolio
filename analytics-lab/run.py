"""Reproducible portfolio case studies; all records are synthetic, not employer data."""
from pathlib import Path
import json, sqlite3, html
import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score, roc_auc_score, classification_report
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

ROOT=Path(__file__).resolve().parent
DATA=ROOT/"data"; OUT=ROOT/"outputs"
def save(df,name):
    df.to_csv(OUT/f"{name}.csv",index=False)
def make_sales():
    rng=np.random.default_rng(124)
    products={"Electronics":(3400,2100),"Home":(1100,600),"Fashion":(800,430),"Grocery":(350,240)}
    rows=[]
    for order in range(1,3001):
        date=pd.Timestamp("2025-01-01")+pd.Timedelta(days=int(rng.integers(365)))
        region=rng.choice(["North","South","East","West"],p=[.31,.27,.18,.24])
        customer=int(rng.integers(1,701))
        status=rng.choice(["Completed","Refunded","Cancelled"],p=[.91,.05,.04])
        for line in range(1,int(rng.integers(2,5))):
            cat=rng.choice(list(products)); price,cost=products[cat]
            rows.append((order,line,date.date().isoformat(),customer,region,cat,int(rng.integers(1,5)),price,cost,float(rng.choice([0,.05,.10,.15])),status))
    return pd.DataFrame(rows,columns=["order_id","line_id","order_date","customer_id","region","category","quantity","unit_price","unit_cost","discount","status"])
def clean_sales(raw):
    df=raw.drop_duplicates(["order_id","line_id"]).copy()
    if df.isna().any().any() or (df.quantity<=0).any() or not df.discount.between(0,1).all():
        raise ValueError("Invalid sales fields")
    df["revenue"]=np.where(df.status.eq("Completed"),df.quantity*df.unit_price*(1-df.discount),0.)
    df["gross_profit"]=np.where(df.status.eq("Completed"),df.revenue-df.quantity*df.unit_cost,0.)
    df["month"]=pd.to_datetime(df.order_date).dt.strftime("%Y-%m")
    return df
def retail(df):
    c=df[df.status.eq("Completed")]
    metrics={"revenue":round(c.revenue.sum(),2),"gross_profit":round(c.gross_profit.sum(),2),"orders":int(c.order_id.nunique()),"customers":int(c.customer_id.nunique())}
    metrics["margin_pct"]=round(100*metrics["gross_profit"]/metrics["revenue"],2)
    metrics["aov"]=round(metrics["revenue"]/metrics["orders"],2)
    metrics["refund_rate_pct"]=round(100*df[df.status.eq("Refunded")].order_id.nunique()/df.order_id.nunique(),2)
    monthly=c.groupby("month",as_index=False).agg(revenue=("revenue","sum"),gross_profit=("gross_profit","sum"),orders=("order_id","nunique"))
    categories=c.groupby("category",as_index=False).agg(revenue=("revenue","sum"),gross_profit=("gross_profit","sum"))
    save(monthly,"retail_monthly");save(categories,"retail_categories")
    groups=c.groupby(["month","region"],as_index=False).agg(revenue=("revenue","sum"),gross_profit=("gross_profit","sum"),orders=("order_id","nunique"))
    return metrics,monthly,categories,groups
def sql_cases(df):
    con=sqlite3.connect(":memory:")
    df.iloc[:,:11].to_sql("sales",con,index=False)
    content=(ROOT/"sql/analysis.sql").read_text()
    results={}
    for part in content.split("-- name: ")[1:]:
        name,query=part.split("\n",1)
        result=pd.read_sql_query(query,con)
        results[name]=result;save(result,"sql_"+name)
    con.close()
    return results
def make_churn():
    rng=np.random.default_rng(622)
    n=2400
    tenure=rng.integers(1,73,n); tickets=rng.poisson(1.5,n); contract=rng.choice(["Monthly","Annual","Two-year"],n,p=[.5,.32,.18]); spend=rng.uniform(400,2800,n).round(2)
    late=rng.binomial(3,.18,n)
    logits=-1.7+.22*tickets+.45*late-.026*tenure+.85*(contract=="Monthly")+.00018*(spend-1500)
    prob=1/(1+np.exp(-logits))
    return pd.DataFrame({"customer_id":np.arange(1,n+1),"tenure_months":tenure,"support_tickets":tickets,"contract":contract,"monthly_charge":spend,"late_payments":late,"churn":rng.binomial(1,prob)})
def churn_analysis(df):
    assert df.customer_id.is_unique and df.churn.isin([0,1]).all()
    groups=df.groupby("contract",as_index=False).agg(customers=("customer_id","size"),churned=("churn","sum"))
    groups["churn_rate_pct"]=(100*groups.churned/groups.customers).round(2)
    save(groups,"churn_contract")
    by_ticket=df.assign(ticket_band=pd.cut(df.support_tickets,[-1,0,2,99],labels=["0","1-2","3+"])).groupby("ticket_band",observed=True,as_index=False).agg(customers=("customer_id","size"),churned=("churn","sum"))
    by_ticket["churn_rate_pct"]=(100*by_ticket.churned/by_ticket.customers).round(2);save(by_ticket,"churn_tickets")
    x=df.drop(columns=["customer_id","churn"]);y=df.churn
    x_train,x_test,y_train,y_test=train_test_split(x,y,test_size=.25,random_state=42,stratify=y)
    pre=ColumnTransformer([("numeric",StandardScaler(),["tenure_months","support_tickets","monthly_charge","late_payments"]),("contract",OneHotEncoder(handle_unknown="ignore"),["contract"])])
    model=make_pipeline(pre,LogisticRegression(max_iter=2000));model.fit(x_train,y_train)
    scores=model.predict_proba(x_test)[:,1]
    metrics={"customers":len(df),"churned":int(y.sum()),"churn_pct":round(100*y.mean(),2),"test_roc_auc":round(roc_auc_score(y_test,scores),3),"test_size":len(y_test)}
    rep=classification_report(y_test,model.predict(x_test),output_dict=True,zero_division=0)
    (OUT/"churn_model_metrics.json").write_text(json.dumps(rep,indent=2))
    return metrics,groups,by_ticket
def segment(df):
    c=df[df.status.eq("Completed")].copy()
    c["order_date"]=pd.to_datetime(c.order_date)
    ref=pd.Timestamp("2026-01-01")
    rfm=c.groupby("customer_id",as_index=False).agg(last_order=("order_date","max"),frequency=("order_id","nunique"),monetary=("revenue","sum"))
    rfm["recency"]=(ref-rfm.last_order).dt.days
    features=["recency","frequency","monetary"]
    x=StandardScaler().fit_transform(np.log1p(rfm[features]))
    scores=[]
    for k in range(2,7):
        km=KMeans(n_clusters=k,n_init=20,random_state=42).fit(x)
        scores.append((k,float(silhouette_score(x,km.labels_)),float(km.inertia_)))
    best=max(scores,key=lambda v:v[1])[0]
    rfm["cluster"]=KMeans(n_clusters=best,n_init=20,random_state=42).fit_predict(x)
    summary=rfm.groupby("cluster",as_index=False).agg(customers=("customer_id","size"),avg_recency=("recency","mean"),avg_frequency=("frequency","mean"),avg_spend=("monetary","mean"),total_revenue=("monetary","sum"))
    summary=summary.round(2)
    # Stable descriptive labels based on rank, not unsupported claims about people.
    summary["segment"]=["Segment "+str(i+1) for i in summary.cluster]
    save(rfm,"customer_rfm");save(summary,"segment_summary")
    score_frame=pd.DataFrame(scores,columns=["clusters","silhouette","inertia"]);save(score_frame,"segment_model_selection")
    return {"customers":len(rfm),"clusters":best,"silhouette":round(max(v[1] for v in scores),3)},summary,score_frame
def chart(df,x,y,title,filename,kind="bar"):
    fig,ax=plt.subplots(figsize=(9,4.4));fig.patch.set_facecolor("#f7fafc");ax.set_facecolor("#f7fafc")
    if kind=="line":ax.plot(df[x].astype(str),df[y],marker="o",color="#137f82",linewidth=2.4)
    else:ax.bar(df[x].astype(str),df[y],color="#137f82",width=.55)
    ax.set_title(title,loc="left",weight="bold",pad=12);ax.spines[["top","right","left"]].set_visible(False);ax.grid(axis="y",alpha=.2);ax.set_axisbelow(True)
    ax.tick_params(axis="x",rotation=25 if len(df)>7 else 0);fig.tight_layout();fig.savefig(OUT/filename,dpi=150);plt.close(fig)
def report(name,title,subtitle,metrics,sections,chart_file,notes,extra=""):
    cards="".join(f'<div class="card"><small>{html.escape(label)}</small><strong>{html.escape(str(value))}</strong></div>' for label,value in metrics.items())
    tables="".join(f"<section><h2>{html.escape(label)}</h2><div class='scroll'>{table.to_html(index=False,border=0,escape=True)}</div></section>" for label,table in sections)
    text=f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><style>
    *{{box-sizing:border-box}}body{{margin:0;background:#eef3f5;color:#173141;font:15px system-ui,sans-serif}}main{{max-width:1100px;margin:auto;padding:32px 22px 60px}}header{{background:#142f3e;color:white;padding:28px;border-radius:16px}}h1{{margin:8px 0;font-size:clamp(27px,4vw,42px)}}h2{{font-size:20px;margin:0 0 16px}}small{{color:#50717b}}header small{{color:#9ed9d2}}.metrics{{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin:22px 0}}.card,section{{background:white;padding:20px;border:1px solid #d5e0e3;border-radius:13px}}.card strong{{display:block;margin-top:9px;font-size:24px}}section{{margin-bottom:18px}}img{{max-width:100%;height:auto}}.scroll{{overflow:auto}}table{{border-collapse:collapse;width:100%;font-size:14px}}th,td{{padding:11px;text-align:left;border-bottom:1px solid #e4ebed;white-space:nowrap}}th{{background:#e7f1f0}}p{{line-height:1.6}}select{{padding:9px;border:1px solid #cadada;border-radius:7px}}.note{{border-left:4px solid #137f82;padding-left:15px}}a{{color:#137f82}}
    </style></head><body><main><header><small>HIMANSHU KUMAR / DATA ANALYTICS CASE STUDY</small><h1>{title}</h1><p>{subtitle}</p></header><div class="metrics">{cards}</div>{extra}<section><h2>Key visualization</h2><img src="{chart_file}" alt="{title} visualization"></section>{tables}<section class="note"><h2>Interpretation and limitations</h2><p>{notes}</p><p><strong>Data provenance:</strong> deterministic synthetic demonstration data. Not actual business outcomes.</p></section></main></body></html>"""
    (OUT/name).write_text(text)
def main():
    DATA.mkdir(exist_ok=True);OUT.mkdir(exist_ok=True)
    raw=make_sales();raw.to_csv(DATA/"sales.csv",index=False)
    df=clean_sales(raw);df.to_csv(DATA/"sales_clean.csv",index=False)
    r,monthly,categories,groups=retail(df);s=sql_cases(df)
    churn=make_churn();churn.to_csv(DATA/"churn.csv",index=False);c,contracts,tickets=churn_analysis(churn);g,segments,scores=segment(df)
    chart(monthly,"month","revenue","Monthly net revenue (INR)","retail_trend.png","line")
    chart(s["category_profit"],"category","gross_profit","Gross profit by category (INR)","sql_profit.png")
    chart(contracts,"contract","churn_rate_pct","Churn rate by contract (%)","churn_contract.png")
    chart(segments,"segment","avg_spend","Average customer revenue by segment (INR)","segments.png")
    fmt=lambda n:f"INR {n:,.0f}"
    # Interactive regional dashboard: additive amounts/order count because an order has one region/month.
    group_json=groups.to_json(orient="records")
    extra=f'''<section><h2>Explore region performance</h2><label for="region">Region </label><select id="region"><option>All</option>{"".join("<option>"+x+"</option>" for x in sorted(groups.region.unique()))}</select><div id="regional" class="metrics" aria-live="polite"></div></section><script>const rows={group_json};const select=document.getElementById("region");const update=()=>{{const v=rows.filter(r=>select.value==="All"||r.region===select.value);const sum=k=>v.reduce((a,r)=>a+r[k],0);const money=n=>new Intl.NumberFormat("en-IN",{{style:"currency",currency:"INR",maximumFractionDigits:0}}).format(n);const vals=[["Revenue",money(sum("revenue"))],["Profit",money(sum("gross_profit"))],["Orders",sum("orders").toLocaleString()],["AOV",money(sum("orders")?sum("revenue")/sum("orders"):0)]];document.getElementById("regional").innerHTML=vals.map(([k,v])=>'<div class="card"><small>'+k+'</small><strong>'+v+'</strong></div>').join("");}};select.addEventListener("change",update);update();</script>'''
    if (OUT/"Retail_Sales_Excel_Dashboard.xlsx").exists():
        extra += '<section><h2>Excel workbook</h2><a href="Retail_Sales_Excel_Dashboard.xlsx" download>Download editable Excel dashboard</a></section>'
    report("retail.html","Retail sales and business performance","FY 2025 | Completed order line revenue after discounts",{"Net revenue":fmt(r["revenue"]),"Gross profit":fmt(r["gross_profit"]),"Orders":r["orders"],"Margin":f'{r["margin_pct"]}%',"Average order":fmt(r["aov"]),"Refund rate":f'{r["refund_rate_pct"]}%'},[("Monthly results",monthly.round(2)),("Category results",categories.round(2))],"retail_trend.png","Compare high-revenue categories with profit, not revenue alone. Refunded and cancelled orders are excluded from net sales; shipping, taxes and overhead are not modeled.",extra)
    report("sql.html","E-commerce SQL analysis","CTEs, window functions, customer retention and category ranking",{"Completed orders":r["orders"],"Repeat rate":str(s["customer_repeat"].iloc[0].repeat_rate_pct)+"%","Customers":r["customers"]},[(k.replace("_"," ").title(),v) for k,v in s.items()],"sql_profit.png","Use region-level ranks and margins to guide further investigation. Month-over-month comparisons do not prove causality; results are based on generated records.")
    report("churn.html","Customer churn analysis","Subscription behavior and exploratory risk segmentation",{"Customers":c["customers"],"Churned":c["churned"],"Churn rate":f'{c["churn_pct"]}%',"Holdout ROC-AUC":c["test_roc_auc"]},[("Churn by contract",contracts),("Churn by support-ticket band",tickets)],"churn_contract.png","Compare rates across groups alongside denominators. Use these associations to form retention hypotheses. Logistic regression is a demonstration only; synthetic holdout performance is not production validity.")
    report("segments.html","Customer segmentation","RFM features from completed retail orders; K-means",{"Customers":g["customers"],"Selected clusters":g["clusters"],"Silhouette":g["silhouette"]},[("RFM cluster profile",segments),("Candidate models",scores.round(3))],"segments.png","Cluster numbers are arbitrary. Compare recency, frequency and monetary profiles to develop differentiated outreach hypotheses; validate with real business data before action.")
    metrics={"retail":r,"churn":c,"segments":g,"sql":{"queries":len(s),"repeat_rate_pct":float(s["customer_repeat"].iloc[0].repeat_rate_pct)}}
    (OUT/"metrics.json").write_text(json.dumps(metrics,indent=2,default=lambda x:x.item() if hasattr(x,"item") else str(x)))
    print(json.dumps(metrics,indent=2,default=str))
if __name__=="__main__":main()

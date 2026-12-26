"""Build a portable Power BI semantic model, PBIR visuals and data from synthetic orders.
Run after creating the PBIP shell with Microsoft's powerbi-report-author scaffold.
"""
from pathlib import Path
import base64, csv, datetime as dt, gzip, hashlib, io, json, random, uuid
from collections import defaultdict
ROOT = Path(__file__).resolve().parent
DATA = ROOT / 'data'
MODEL = ROOT / 'SalesPerformance.SemanticModel'
REPORT = ROOT / 'SalesPerformance.Report/definition'
SCHEMA = 'https://developer.microsoft.com/json-schemas/fabric/'
DATA.mkdir(exist_ok=True); MODEL.mkdir(exist_ok=True)

def write_json(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(obj, indent=2, ensure_ascii=False)+'\n', encoding='utf-8')

def write_csv(name, headers, rows):
    p=DATA / (name+'.csv')
    with p.open('w', newline='', encoding='utf-8') as f:
        w=csv.writer(f,lineterminator='\n');w.writerow(headers);w.writerows(rows)
    return p

REGIONS=[(1,'North'),(2,'South'),(3,'East'),(4,'West')]
PRODUCTS=[(1,'Electronics'),(2,'Home & Living'),(3,'Accessories')]
rng=random.Random(20261226)
sales=[]; targets=[]; idx=0
for year in (2024,2025):
    for month in range(1,13):
        for rk,region in REGIONS:
            for pk,category in PRODUCTS:
                # Monthly targets set independently, not calculated from actuals.
                planned=round((33500+rk*4500+pk*1800)*(1+0.10*(year-2024))*(1+0.14*(month in (10,11,12))))
                targets.append((f'{year}-{month:02d}-01',rk,pk,planned))
                for _ in range(5):
                    idx+=1; units=rng.randint(2,10)
                    unit_price=[0,2400,1800,1050][pk]*(1+0.06*(year-2024))
                    factor=(0.95+rk*0.06)*(1+0.12*(month in (10,11,12)))*rng.uniform(.78,1.24)
                    revenue=round(units*unit_price*factor); cost=round(revenue*rng.uniform(.54,.81))
                    sales.append((f'S{idx:05d}',f'{year}-{month:02d}-{rng.randint(1,28):02d}',rk,pk,units,revenue,cost))
calendar=[]
d=dt.date(2024,1,1)
while d<=dt.date(2025,12,31):
    calendar.append((d.isoformat(),d.year,d.strftime('%Y-%m'),d.year*100+d.month));d+=dt.timedelta(days=1)

files={
 'Calendar':write_csv('calendar',['Date','Year','Year Month','Month Key'],calendar),
 'Region':write_csv('regions',['Region Key','Region'],REGIONS),
 'Product':write_csv('products',['Product Key','Category'],PRODUCTS),
 'Sales':write_csv('sales',['Order ID','Date','Region Key','Product Key','Units','Revenue INR','Cost INR'],sales),
 'Budget':write_csv('budget',['Date','Region Key','Product Key','Target INR'],targets),
}

def col(name, typ, hidden=False, key=False, fmt=None, sort=None):
    c={'name':name,'dataType':typ,'sourceColumn':name,'summarizeBy':'none'}
    if hidden: c['isHidden']=True
    if key: c['isKey']=True
    if fmt:c['formatString']=fmt
    if sort:c['sortByColumn']=sort
    return c

def model_table(name, columns, desc, measures=None, data_category=None):
    # Embedded gzip CSV keeps the PBIP portable and refreshable without path edits.
    encoded=base64.b64encode(gzip.compress(files[name].read_bytes(),mtime=0)).decode()
    types={'string':'type text','int64':'Int64.Type','dateTime':'type date','double':'type number','decimal':'Currency.Type'}
    typing=', '.join('{"'+c['sourceColumn']+'", '+types[c['dataType']]+'}' for c in columns)
    expression=['let',f'    Raw = Binary.Decompress(Binary.FromText("{encoded}", BinaryEncoding.Base64), Compression.GZip),',
                '    CSV = Csv.Document(Raw, [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),',
                '    Headers = Table.PromoteHeaders(CSV, [PromoteAllScalars=true]),',
                f'    Typed = Table.TransformColumnTypes(Headers, {{{typing}}}, "en-US")','in','    Typed']
    (DATA/(name+'.pq')).write_text('\n'.join(expression)+'\n')
    table={'name':name,'description':desc,'columns':columns,'partitions':[{'name':name,'mode':'import','source':{'type':'m','expression':expression}}]}
    if measures:table['measures']=measures
    if data_category:table['dataCategory']=data_category
    return table
money='₹#,##0;(₹#,##0);₹0'
measure_defs=[
 ('Revenue','SUM(Sales[Revenue INR])',money,'Gross sales revenue in INR.'),
 ('Gross Profit','[Revenue] - SUM(Sales[Cost INR])',money,'Revenue minus cost.'),
 ('Gross Margin %','DIVIDE([Gross Profit], [Revenue])','0.0%','Gross profit as a share of revenue.'),
 ('Orders','DISTINCTCOUNT(Sales[Order ID])','#,##0','Distinct orders.'),
 ('Average Order Value','DIVIDE([Revenue], [Orders])',money,'Revenue per distinct order.'),
 ('Target','SUM(Budget[Target INR])',money,'Independent monthly target.'),
 ('Target Variance','[Revenue] - [Target]',money,'Actual less budget.'),
 ('Target Attainment %','DIVIDE([Revenue], [Target])','0.0%','Actual / target.'),
 ('Revenue Last Year',"CALCULATE([Revenue], SAMEPERIODLASTYEAR('Calendar'[Date]))",money,'Revenue in matching prior-year dates.'),
 ('Revenue YoY %','DIVIDE([Revenue] - [Revenue Last Year], [Revenue Last Year])','0.0%','Year-over-year change; blank if no prior period.'),
 ('Revenue YTD',"TOTALYTD([Revenue], 'Calendar'[Date])",money,'Year-to-date revenue.'),
]
measures=[{'name':n,'expression':e,'formatString':f,'description':d} for n,e,f,d in measure_defs]
(ROOT/'measures.dax').write_text('\n\n'.join(n+' = '+e for n,e,_,_ in measure_defs)+'\n')
tables=[
 model_table('Calendar',[col('Date','dateTime',key=True,fmt='yyyy-MM-dd'),col('Year','int64'),col('Year Month','string',sort='Month Key'),col('Month Key','int64',hidden=True)],'Contiguous daily date dimension, 2024–2025.',data_category='Time'),
 model_table('Region',[col('Region Key','int64',hidden=True,key=True),col('Region','string')],'Four sales regions.'),
 model_table('Product',[col('Product Key','int64',hidden=True,key=True),col('Category','string')],'Three product categories.'),
 model_table('Sales',[col('Order ID','string',hidden=True,key=True),col('Date','dateTime',hidden=True),col('Region Key','int64',hidden=True),col('Product Key','int64',hidden=True),col('Units','int64',hidden=True),col('Revenue INR','int64',hidden=True),col('Cost INR','int64',hidden=True)],'One row per synthetic sales order.',measures),
 model_table('Budget',[col('Date','dateTime',hidden=True),col('Region Key','int64',hidden=True),col('Product Key','int64',hidden=True),col('Target INR','int64',hidden=True)],'One monthly target per region and product category.'),
]
rels=[]
for fact in ('Sales','Budget'):
    for dim,key in [('Calendar','Date'),('Region','Region Key'),('Product','Product Key')]:
        rels.append({'name':str(uuid.uuid5(uuid.NAMESPACE_URL,f'{fact}-{dim}')),'fromTable':fact,'fromColumn':key,'toTable':dim,'toColumn':key,'fromCardinality':'many','toCardinality':'one','crossFilteringBehavior':'oneDirection','isActive':True})
write_json(MODEL/'definition.pbism',{'$schema':SCHEMA+'item/semanticModel/definitionProperties/1.0.0/schema.json','version':'4.0','settings':{'qnaEnabled':False}})
write_json(MODEL/'model.bim',{'name':'SalesPerformance','compatibilityLevel':1600,'model':{'culture':'en-US','sourceQueryCulture':'en-US','defaultPowerBIDataSourceVersion':'powerBI_V3','discourageImplicitMeasures':True,'tables':tables,'relationships':rels,'annotations':[{'name':'PBI_QueryOrder','value':json.dumps(list(files))},{'name':'__PBI_TimeIntelligenceEnabled','value':'0'}]}})
write_json(MODEL/'.platform',{'$schema':SCHEMA+'gitIntegration/platformProperties/2.0.0/schema.json','metadata':{'type':'SemanticModel','displayName':'SalesPerformance'},'config':{'version':'2.0','logicalId':str(uuid.uuid5(uuid.NAMESPACE_URL,'Himanshu-SalesPerformance-Model'))}})
# Report shell created by official CLI. Visual fields mapped to actual model schema.
page_id=json.loads((REPORT/'pages/pages.json').read_text())['pageOrder'][0]
page=REPORT/'pages'/page_id
page_obj=json.loads((page/'page.json').read_text());page_obj.update(width=1280,height=720);write_json(page/'page.json',page_obj)
visual_schema=SCHEMA+'item/report/definition/visualContainer/2.9.0/schema.json'
def prop(table,name,kind='Measure'):
    return {'field':{kind:{'Expression':{'SourceRef':{'Entity':table}},'Property':name}},'queryRef':table+'.'+name,'nativeQueryRef':name}
def literal(s):return {'expr':{'Literal':{'Value':s}}}
def title(name):return {'title':[{'properties':{'show':literal('true'),'text':literal("'"+name+"'"),'fontSize':literal('13D')}}]}
def visual(label, typ, x,y,w,h,roles,sort=None,objects=None):
    vid=hashlib.sha1(label.encode()).hexdigest()[:20]; n=len(list(page.glob('visuals/*/visual.json')))+1
    q={'queryState':{role:{'projections':projections} for role,projections in roles.items()}}
    if sort:q['sortDefinition']={'sort':[{'field':sort[0]['field'],'direction':sort[1]}],'isDefaultSort':True}
    v={'visualType':typ,'query':q,'visualContainerObjects':title(label),'drillFilterOtherVisuals':True}
    if objects:v['objects']=objects
    if typ=='slicer':v['visualContainerObjects']={'padding':[{'properties':{k:literal('8D') for k in ['top','bottom','left','right']}}]}
    write_json(page/'visuals'/vid/'visual.json',{'$schema':visual_schema,'name':vid,'position':{'x':x,'y':y,'z':n*1000,'width':w,'height':h,'tabOrder':n*1000},'visual':v})
# 4 individual KPI cards allow their own readable formats.
for i,n in enumerate(['Revenue','Gross Profit','Gross Margin %','Target Attainment %']):
    visual(n,'cardVisual',16+i*316,104,300,124,{'Data':[prop('Sales',n)]})
for i,(table,field) in enumerate([('Calendar','Year'),('Region','Region'),('Product','Category')]):
    visual(field,'slicer',16+i*232,16,220,80,{'Values':[prop(table,field,'Column')]},objects={'data':[{'properties':{'mode':literal("'Dropdown'")}}]})
month=prop('Calendar','Year Month','Column')
visual('Monthly actual vs target','lineChart',16,240,800,244,{'Category':[month],'Y':[prop('Sales','Revenue'),prop('Sales','Target')]},(month,'Ascending'))
region=prop('Region','Region','Column')
visual('Region performance','clusteredBarChart',828,240,436,244,{'Category':[region],'Y':[prop('Sales','Revenue'),prop('Sales','Target')]},(prop('Sales','Revenue'),'Descending'))
category=prop('Product','Category','Column')
visual('Profit by category','clusteredColumnChart',16,496,624,208,{'Category':[category],'Y':[prop('Sales','Gross Profit')]},(prop('Sales','Gross Profit'),'Descending'))
visual('Revenue growth YoY','lineChart',652,496,612,208,{'Category':[month],'Y':[prop('Sales','Revenue YoY %')]},(month,'Ascending'))
print('Built',len(sales),'orders,',len(targets),'targets,',len(rels),'relationships,',len(measures),'DAX measures and',len(list(page.glob('visuals/*/visual.json'))),'visuals')

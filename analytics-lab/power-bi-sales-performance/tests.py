"""Reconciliation, Power Query source integrity and report/model binding tests."""
import base64,csv,gzip,json,re,sqlite3,unittest,datetime as dt
from collections import Counter,defaultdict
from pathlib import Path
ROOT=Path(__file__).resolve().parent
DATA=ROOT/'data'; MODEL=json.loads((ROOT/'SalesPerformance.SemanticModel/model.bim').read_text())['model']
TABLE_MAP={'Calendar':'calendar','Region':'regions','Product':'products','Sales':'sales','Budget':'budget'}

def rows(name):
    with (DATA/(name+'.csv')).open() as f:return list(csv.DictReader(f))
S=rows('sales');B=rows('budget');C=rows('calendar');R=rows('regions');P=rows('products')

class TestPerformance(unittest.TestCase):
    def test_unique_order_and_budget_grain(self):
        self.assertEqual(len(S),1440);self.assertEqual(len({x['Order ID'] for x in S}),1440)
        self.assertEqual(len(B),288);self.assertEqual(len({(x['Date'],x['Region Key'],x['Product Key']) for x in B}),288)
    def test_contiguous_daily_calendar(self):
        self.assertEqual(len(C),731); self.assertEqual((C[0]['Date'],C[-1]['Date']),('2024-01-01','2025-12-31'))
        self.assertTrue(all((dt.date.fromisoformat(b['Date'])-dt.date.fromisoformat(a['Date'])).days==1 for a,b in zip(C,C[1:])))
    def test_relationship_integrity(self):
        valid={'Date':{x['Date'] for x in C},'Region Key':{x['Region Key'] for x in R},'Product Key':{x['Product Key'] for x in P}}
        for fact in (S,B):
            for k,values in valid.items():self.assertTrue(all(x[k] in values for x in fact))
        self.assertEqual(len(MODEL['relationships']),6)
    def test_power_query_embeds_exact_data(self):
        for t in MODEL['tables']:
            expr='\n'.join(t['partitions'][0]['source']['expression']);enc=re.search(r'Binary.FromText\("([^\"]+)"',expr)[1]
            self.assertEqual(gzip.decompress(base64.b64decode(enc)),(DATA/(TABLE_MAP[t['name']]+'.csv')).read_bytes())
            self.assertIn('Table.TransformColumnTypes',expr)
            self.assertEqual([c['sourceColumn'] for c in t['columns']],list(rows(TABLE_MAP[t['name']])[0]))
    def test_sql_reconciliation_and_group_grain(self):
        con=sqlite3.connect(':memory:');con.executescript('CREATE TABLE Sales(OrderID TEXT, Date TEXT, RegionKey INTEGER, ProductKey INTEGER, Units INTEGER, Revenue INTEGER, Cost INTEGER); CREATE TABLE Budget(Date TEXT, RegionKey INTEGER, ProductKey INTEGER, Target INTEGER); CREATE TABLE Product(ProductKey INTEGER, Category TEXT);')
        con.executemany('INSERT INTO Sales VALUES (?,?,?,?,?,?,?)',[tuple(x.values()) for x in S]); con.executemany('INSERT INTO Budget VALUES (?,?,?,?)',[tuple(x.values()) for x in B]);con.executemany('INSERT INTO Product VALUES (?,?)',[tuple(x.values()) for x in P]);con.executescript((ROOT/'validation.sql').read_text())
        total=con.execute('select count(*),sum(revenue),sum(cost),sum(orders),sum(target) from monthly_performance').fetchone()
        self.assertEqual(total,(288,sum(int(x['Revenue INR']) for x in S),sum(int(x['Cost INR']) for x in S),1440,sum(int(x['Target INR']) for x in B)))
        py=defaultdict(lambda:[0,0,0,0]);
        for x in S:
            k=(x['Date'][:7],int(x['Region Key']),int(x['Product Key']));p=py[k];p[0]+=int(x['Revenue INR']);p[1]+=int(x['Cost INR']);p[2]+=1
        for x in B:py[(x['Date'][:7],int(x['Region Key']),int(x['Product Key']))][3]+=int(x['Target INR'])
        self.assertEqual({tuple(x[:3]):list(x[3:]) for x in con.execute('select * from monthly_performance')},dict(py))
        self.assertEqual(con.execute('select count(*) from (select ProductKey from monthly_performance group by ProductKey having sum(revenue)<sum(target))').fetchone()[0],sum(sum(v[0] for k,v in py.items() if k[2]==r)<sum(v[3] for k,v in py.items() if k[2]==r) for r in (1,2,3)))
    def test_dax_measure_inventory_and_visual_bindings(self):
        model={t['name']:{'Column':{c['name'] for c in t['columns']},'Measure':{m['name'] for m in t.get('measures',[])}} for t in MODEL['tables']}
        self.assertEqual(len(model['Sales']['Measure']),11)
        fs=list((ROOT/'SalesPerformance.Report/definition/pages').glob('*/visuals/*/visual.json'));self.assertEqual(len(fs),11)
        for p in fs:
            v=json.loads(p.read_text());pos=v['position'];self.assertLessEqual(pos['x']+pos['width'],1280);self.assertLessEqual(pos['y']+pos['height'],720)
            for role in v['visual']['query']['queryState'].values():
                for proj in role['projections']:
                    (kind,field),=proj['field'].items();self.assertIn(field['Property'],model[field['Expression']['SourceRef']['Entity']][kind])
        self.assertEqual(len({json.loads(p.read_text())['name'] for p in fs}),11)
    def test_kpi_and_monthly_target_no_double_count(self):
        self.assertTrue(all(int(x['Revenue INR'])>int(x['Cost INR'])>0 for x in S))
        def total(y,month=None):return sum(int(x['Revenue INR']) for x in S if x['Date'].startswith(y+('-'+month if month else '')))
        y24,y25=total('2024'),total('2025');self.assertGreater(y24,0);self.assertGreater(y25,0)
        self.assertEqual(sum(total('2025',f'{m:02d}') for m in range(1,13)),y25)
        target=sum(int(x['Target INR']) for x in B);self.assertGreater(target,0)
        self.assertTrue(0<sum(int(x['Revenue INR'])-int(x['Cost INR']) for x in S)/sum(int(x['Revenue INR']) for x in S)<1)
        print(f'2024 revenue ₹{y24:,}; 2025 revenue ₹{y25:,}; YoY {(y25/y24-1)*100:.1f}%; total target ₹{target:,}')

if __name__=='__main__':unittest.main(verbosity=2)

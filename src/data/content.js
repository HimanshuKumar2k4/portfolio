export const person = {
  name: 'Himanshu Kumar', title: 'Data Analyst | SQL • Python • Excel • Power BI',
  role: 'Data Analyst', email: 'hk.himanshu.2k4@gmail.com', phone: '+91 8840971931',
  phoneHref:'tel:+918840971931', linkedin:'https://www.linkedin.com/in/himanshu-kumar-32271b2b1/',
  github:'https://github.com/HimanshuKumar2k4', location:'India', photo:'/assets/profile.png',
  resume:'/assets/Himanshu_Kumar_Resume.pdf'
}
export const nav = [
  {id:'home',label:'Home'},{id:'about',label:'About'},{id:'skills',label:'Skills'},
  {id:'projects',label:'Projects'},{id:'journey',label:'Learning'},{id:'education',label:'Education'},
  {id:'certificates',label:'Certificates'},{id:'research',label:'Research'},{id:'contact',label:'Contact'}
]
export const heroFacts = [{value:'5',label:'Analytics case studies'},{value:'2026',label:'B.Tech graduate'},{value:'15',label:'Project tests passed'}]
export const about = [
  "I'm a Computer Science graduate interested in transforming raw data into business insights through SQL, Python, visualization and reporting.",
  "My focus is exploratory analysis, KPI reporting, customer analytics and business intelligence. My portfolio includes reproducible case studies using synthetic datasets and documented analysis methods.",
  "I'm seeking an entry-level Data Analyst or Business Intelligence Analyst role where I can help teams understand performance and make informed decisions."
]
export const interests = ['Data Analytics','Business Intelligence','SQL Analysis','KPI Reporting','Data Visualization','Customer Analytics','Business Analytics','Statistical Analysis']
export const skills = [
  {group:'SQL & Databases',icon:'db',items:['SQL','MySQL','Joins','Aggregations','CTEs','Window Functions','Subqueries','Views']},
  {group:'Data Analysis',icon:'chart',items:['Data Cleaning','Exploratory Data Analysis (EDA)','Statistical Analysis','Data Validation','KPI Reporting']},
  {group:'Visualization & BI',icon:'bar',items:['Power BI','DAX','Power Query (M)','Data Modeling','Star Schema','Microsoft Excel','SUMIFS','Tableau','Matplotlib','Seaborn']},
  {group:'Python & Libraries',icon:'code',items:['Python','Pandas','NumPy','Scikit-learn']},
  {group:'Customer Analytics',icon:'brain',items:['Customer Segmentation','RFM Analysis','Churn Analysis','K-Means','Model Evaluation']},
  {group:'Tools',icon:'tool',items:['Git','GitHub','VS Code','Jupyter Notebook']}
]
const base='/assets/case-studies/'
export const projects = [
  {title:'Sales & Target Performance | Power BI',summary:'Editable native Power BI project exploring sales, profit and budget attainment across 1,440 synthetic orders and 288 monthly targets.',
    points:['11 DAX measures, Power Query transformations and six star-schema relationships','11 visuals, including KPI cards, comparison charts and year, region and category slicers','SQL views and subqueries reconcile targets and actuals; seven tests passed. PBIR validated; Desktop execution pending.'],
    tech:['Power BI','DAX','Power Query','Star Schema','SQL'],github:'https://github.com/HimanshuKumar2k4/portfolio/tree/main/analytics-lab/power-bi-sales-performance',download:base+'SalesPerformance_PowerBI_Project.zip',downloadLabel:'Power BI project (.zip)',demo:base+'power-bi-sales-performance.html',image:base+'power-bi-sales-performance.png'},
  {title:'Retail Sales & Business Performance',summary:'A reproducible analysis of 3,000 synthetic retail orders. Explore net revenue, gross profit, margin, AOV and refunds.',
    points:['Cleaned order-line data and reconciled distinct order counts','Built interactive HTML and formula-driven Excel dashboards with region filters','Prepared Power BI data model and DAX rebuild guide (not executed in Power BI Desktop)'],
    tech:['Python','Pandas','Excel','Business Intelligence','KPI Reporting','DAX'],github:'https://github.com/HimanshuKumar2k4/portfolio/tree/main/analytics-lab',download:base+'Retail_Sales_Excel_Dashboard.xlsx',demo:base+'retail.html',image:base+'retail_trend.png'},
  {title:'E-commerce SQL Analysis',summary:'Five tested SQL queries examine transaction performance, retention and regional revenue rankings.',
    points:['CTEs, GROUP BY, LAG and DENSE_RANK window functions','Calculated month-over-month change, repeat purchases and average order value','Reconciled SQL output against Python summary totals'],
    tech:['SQL','SQLite','CTEs','Window Functions','Data Validation'],github:'https://github.com/HimanshuKumar2k4/portfolio/tree/main/analytics-lab',demo:base+'sql.html',image:base+'sql_profit.png'},
  {title:'Customer Churn Analysis',summary:'Exploratory analysis of 2,400 simulated subscription customers, with a holdout model for demonstration.',
    points:['Compared churn by contract and support-ticket frequency','Calculated churn rate with group denominators','Evaluated logistic regression using a stratified train/test split and ROC-AUC'],
    tech:['Python','Pandas','Scikit-learn','EDA','Data Visualization'],github:'https://github.com/HimanshuKumar2k4/portfolio/tree/main/analytics-lab',demo:base+'churn.html',image:base+'churn_contract.png'},
  {title:'Customer Segmentation | RFM',summary:'A customer analytics case study using recency, frequency and monetary features from completed orders.',
    points:['Created RFM profiles for 686 synthetic customers','Scaled log-transformed features, evaluated K-means with silhouette scores','Summarized clusters and proposed retention hypotheses'],
    tech:['Python','Pandas','K-Means','RFM','Customer Analytics'],github:'https://github.com/HimanshuKumar2k4/portfolio/tree/main/analytics-lab',demo:base+'segments.html',image:base+'segments.png'},
  {title:'Customer Segmentation | Existing Repository',summary:'An existing ML practice project on mall customer demographics and spending patterns.',
    points:['Exploratory analysis and visualizations','K-means clustering and cluster selection methods'],
    tech:['Python','R','K-Means'],github:'https://github.com/HimanshuKumar2k4/Customer_segmentation',demo:''},
  {title:'SecureChat',summary:'A privacy-focused messaging web application repository, separate from my analytics case studies.',
    points:['React and TypeScript frontend','Temporary messaging and file-sharing design described in the repository'],
    tech:['React','TypeScript','Tailwind CSS'],github:'https://github.com/HimanshuKumar2k4/SecureChat',demo:''}
]
export const journey = [
  {title:'Data Analysis & Business Intelligence',items:['Data cleaning and validation','SQL-based analysis','Excel, DAX and Power Query practice','Dashboard design','KPI reporting','Business insights']},
  {title:'Analytics Portfolio Practice',items:['Power BI sales and budget analysis','Retail performance metrics','E-commerce SQL analysis','Customer churn analysis','RFM segmentation','Reproducible tests']}
]
export const education = [
  {degree:'B.Tech in Computer Science and Engineering',school:'Dr. APJ Abdul Kalam Technical University, Lucknow',years:'2022 – 2026',details:['Computer Science & Engineering','Core areas: programming, data structures, algorithms and databases']},
  {degree:'Senior Secondary (Class XII) – Science (PCM)',school:'DAV Public School, Robertsganj, Sonbhadra, Uttar Pradesh',years:'2021',percentage:'92.2%',details:['Central Board of Secondary Education (CBSE)','Aggregate: 461/500 marks','Mathematics: 95/100 • Physics: 95/100 • Chemistry: 96/100']},
  {degree:'Secondary Education (Class X)',school:"St. Joseph's Convent School, Robertsganj, Sonbhadra, Uttar Pradesh",years:'2019',percentage:'82.2%',details:['Central Board of Secondary Education (CBSE)','Main five subjects: 411/500 marks • Best five including additional IT: 88.8% (444/500)','Mathematics: 95/100 • Science: 86/100 • Information Technology: 97/100']}
]
export const certificates = [
  {title:'Programming using C++',issuer:'Infosys Springboard',date:'Dec 12, 2023',summary:'Course completion covering C++ programming, object-oriented concepts, data structures and problem-solving.',skills:['C++','Data Structures','OOP'],image:'/assets/certificates/infosys-cpp.jpg',link:'https://www.linkedin.com/feed/update/urn:li:activity:7479442533312372736/',verify:''},
  {title:'Certificate of Achievement',issuer:'HRIT University',date:'Apr 4, 2026',summary:'Presented “AI Powered Medical Chatbot” at the National Conference (NGAISL-2026) on Next Gen Artificial Intelligence: From Smart Learning to Smart Living.',skills:['Research','Artificial Intelligence'],image:'/assets/certificates/hrit-achievement.jpg',link:'https://www.linkedin.com/feed/update/urn:li:activity:7479447776360230913/',verify:''},
  {title:'Project Engineer – 5G Network',issuer:'Telecom Sector Skill Council (TSSC)',date:'Apr 10, 2026',summary:'Certificate for Skill Competency recognized by NCVET, with training support from Ericsson. Completed 630 hours of training.',skills:['5G Networks','Telecom','Network Architecture'],image:'/assets/certificates/tssc-5g-network.jpg',link:'https://www.linkedin.com/feed/update/urn:li:activity:7479461420607262720/',verify:''}
]
export const research = {title:'AI-Based Medical Chatbot Using Cloud Computing',abstract:'The paper presents a cloud-enabled conversational healthcare system built around natural language processing and machine learning. It discusses scalable deployment, basic security measures, and evaluation through accuracy, precision, recall and response time. The system is intended for preliminary informational support, not a replacement for clinicians.',area:'Artificial intelligence, NLP, machine learning and cloud computing',authors:'Rinee, Md. Parwez Alam, Ghanshyam Prajapati, Himanshu Kumar, Dr. A.P. Srivastava, Mohd. Shahanawaz',venue:'International Research Journal of Engineering and Technology (IRJET), Vol. 13, Issue 04',date:'April 2026',pdf:'https://www.irjet.net/archives/V13/i4/IRJET-V13I04314.pdf',link:'https://www.irjet.net/volume13-issue4'}

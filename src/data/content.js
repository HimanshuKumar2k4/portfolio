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
export const heroFacts = [{value:'4',label:'Analytics case studies'},{value:'2026',label:'B.Tech graduate'},{value:'8',label:'Project tests passed'}]
export const about = [
  "I'm a Computer Science graduate interested in transforming raw data into business insights through SQL, Python, visualization and reporting.",
  "My focus is exploratory analysis, KPI reporting, customer analytics and business intelligence. My portfolio includes reproducible case studies using synthetic datasets and documented analysis methods.",
  "I'm seeking an entry-level Data Analyst or Business Intelligence Analyst role where I can help teams understand performance and make informed decisions."
]
export const interests = ['Data Analytics','Business Intelligence','SQL Analysis','KPI Reporting','Data Visualization','Customer Analytics','Business Analytics','Statistical Analysis']
export const skills = [
  {group:'SQL & Databases',icon:'db',items:['SQL','MySQL','Joins','Aggregations','CTEs','Window Functions']},
  {group:'Data Analysis',icon:'chart',items:['Data Cleaning','Exploratory Data Analysis (EDA)','Statistical Analysis','Data Validation','KPI Reporting']},
  {group:'Visualization & BI',icon:'bar',items:['Power BI','Microsoft Excel','Tableau','Matplotlib','Seaborn']},
  {group:'Python & Libraries',icon:'code',items:['Python','Pandas','NumPy','Scikit-learn']},
  {group:'Customer Analytics',icon:'brain',items:['Customer Segmentation','RFM Analysis','Churn Analysis','K-Means','Model Evaluation']},
  {group:'Tools',icon:'tool',items:['Git','GitHub','VS Code','Jupyter Notebook']}
]
const base='/assets/case-studies/'
export const projects = [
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
export const finalProject = {
  title:'AI Medical Chatbot Using Cloud Computing',badge:'Final-year academic project',
  intro:'An academic project exploring AI-enabled healthcare information support and cloud computing.',
  overview:'Explores how a chatbot interface and cloud services can support access to general healthcare information.',
  problem:'Making healthcare information easier to access through a conversational interface.',
  objectives:'Explore conversational assistance and cloud-based application design.',
  architecture:'',chatbot:'',cloud:'',tech:[],screenshots:[],documentation:'',github:'',demo:''
}
export const journey = [
  {title:'Data Analysis & Business Intelligence',items:['Data cleaning and validation','SQL-based analysis','Excel and Power BI training','Dashboard design','KPI reporting','Business insights']},
  {title:'Analytics Portfolio Practice',items:['Retail performance metrics','E-commerce SQL analysis','Customer churn analysis','RFM segmentation','Reproducible tests']}
]
export const training = {course:'Data Analytics & Business Analytics',org:'Anudip Foundation',status:'Training (current status to be confirmed)',note:'Training and coursework, not employment.'}
export const education = {degree:'B.Tech in Computer Science and Engineering',school:'Dr. APJ Abdul Kalam Technical University, Lucknow',years:'2022 – 2026',details:['Computer Science & Engineering','Core areas: programming, data structures, algorithms and databases']}
export const certificates = [{title:'C++ Certificate',issuer:'',date:'',summary:'Programming fundamentals, data structures and algorithms (listed in resume).',skills:['C++','Data Structures','Algorithms'],image:'',link:'',verify:''}]
export const research = {title:'AI-Based Medical Chatbot Using Cloud Computing',abstract:'The paper presents a cloud-enabled conversational healthcare system built around natural language processing and machine learning. It discusses scalable deployment, basic security measures, and evaluation through accuracy, precision, recall and response time. The system is intended for preliminary informational support, not a replacement for clinicians.',area:'Artificial intelligence, NLP, machine learning and cloud computing',authors:'Rinee, Md. Parwez Alam, Ghanshyam Prajapati, Himanshu Kumar, Dr. A.P. Srivastava, Mohd. Shahanawaz',venue:'International Research Journal of Engineering and Technology (IRJET), Vol. 13, Issue 04',date:'April 2026',pdf:'https://www.irjet.net/archives/V13/i4/IRJET-V13I04314.pdf',link:'https://www.irjet.net/volume13-issue4'}

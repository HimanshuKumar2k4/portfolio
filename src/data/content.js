// Edit everything about your portfolio here. Components just render this file.

export const person = {
  name: 'Himanshu Kumar',
  title: 'Data Analyst | Aspiring Data Scientist | AI/ML Enthusiast',
  role: 'Data Analyst',
  email: 'hk.himanshu.2k4@gmail.com',
  phone: '+91 8840971931',
  phoneHref: 'tel:+918840971931',
  linkedin: 'https://www.linkedin.com/in/himanshu-kumar-32271b2b1/',
  github: 'https://github.com/HimanshuKumar2k4',
  location: 'India',
  photo: '/assets/profile.png', // add your photo here, see public/assets/README.txt
  resume: '/assets/Himanshu_Kumar_Resume.pdf' // add your PDF here
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Learning' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'research', label: 'Research' },
  { id: 'contact', label: 'Contact' }
]

// Facts only. No invented numbers.
export const heroFacts = [
  { value: '3', label: 'Projects' },
  { value: '2026', label: 'B.Tech graduate' },
  { value: '1', label: 'Certificate' }
]

export const about = [
  "I'm a Computer Science graduate who enjoys working with data: finding patterns, building analytical solutions and turning them into visuals people can act on.",
  "My focus is data analytics, business analytics and machine learning. I'm currently building on that through Data Analytics & Business Analytics training with Anudip Foundation, alongside my own projects in Python.",
  "I'm looking for opportunities where I can keep learning, work on real data and grow into a data scientist."
]

export const interests = [
  'Data Analytics', 'Business Analytics', 'Data Science', 'Machine Learning', 'Artificial Intelligence',
  'Data Visualization', 'Business Intelligence', 'Python Development', 'SQL & Databases', 'Software Development'
]

export const skills = [
  { group: 'Programming Languages', icon: 'code', items: ['Python', 'C++', 'SQL'] },
  { group: 'Data Analytics', icon: 'chart', items: ['Data Cleaning', 'Data Analysis', 'Exploratory Data Analysis (EDA)', 'Statistical Analysis', 'Data Interpretation', 'Feature Engineering', 'Predictive Analytics'] },
  { group: 'Visualization & BI', icon: 'bar', items: ['Power BI', 'Tableau', 'Microsoft Excel', 'Matplotlib', 'Seaborn'] },
  { group: 'Libraries & Frameworks', icon: 'layers', items: ['Pandas', 'NumPy', 'Scikit-learn'] },
  { group: 'Database', icon: 'db', items: ['MySQL'] },
  { group: 'Web Technologies', icon: 'globe', items: ['HTML', 'CSS'] },
  { group: 'Tools', icon: 'tool', items: ['Git', 'GitHub', 'VS Code'] },
  { group: 'Other Skills', icon: 'brain', items: ['Analytical Thinking', 'Problem Solving', 'Communication', 'Business Insights', 'ML Model Evaluation'] }
]

export const projects = [
  {
    title: 'Customer Segmentation',
    summary: 'A machine learning project that groups customers by purchasing behavior to support targeted marketing and business decisions.',
    points: [
      'Data cleaning and preprocessing',
      'Exploratory data analysis to find patterns and trends',
      'K-Means clustering, with the Elbow Method to choose cluster count',
      'Visualizations and customer segmentation insights'
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/HimanshuKumar2k4/Customer_segmentation',
    demo: ''
  },
  {
    title: 'Password Manager',
    summary: 'A desktop app built with Python and Tkinter to store and manage saved credentials securely.',
    points: [
      'Encrypted password storage',
      'Master password protection',
      'Add, update, delete and view entries',
      'Strong password generator and a simple interface'
    ],
    tech: ['Python', 'Tkinter', 'Cryptography', 'JSON'],
    github: 'https://github.com/HimanshuKumar2k4/Password_manager',
    demo: ''
  }
]

// Final-year project: fill the fields below when ready. Empty values show as placeholders.
export const finalProject = {
  title: 'AI Medical Chatbot Using Cloud Computing',
  badge: 'Final-year project',
  intro: 'An AI-powered medical chatbot integrated with cloud computing concepts.',
  overview: '',
  problem: '',
  objectives: '',
  architecture: '',
  chatbot: '',
  cloud: '',
  tech: [],
  screenshots: [],        // e.g. ['/assets/medbot/1.png']
  documentation: '',      // link or /assets/medbot/report.pdf
  github: '',
  demo: ''
}

export const journey = [
  {
    title: 'Data Analysis & Business Intelligence',
    items: ['Data analysis', 'Data visualization', 'Reporting', 'SQL-based data operations', 'Excel and Power BI', 'Data preprocessing', 'Feature engineering', 'Predictive analytics', 'Generating insights for decision-making']
  },
  {
    title: 'Data Science & Machine Learning',
    items: ['Python-based data analysis', 'Exploratory data analysis', 'Data preprocessing', 'Machine learning models', 'Model evaluation', 'Predictive modeling', 'Data visualization']
  }
]

export const training = {
  course: 'Data Analytics & Business Analytics',
  org: 'Anudip Foundation',
  status: 'Currently pursuing',
  note: 'Training and coursework, not employment.'
}

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  school: 'Dr. APJ Abdul Kalam Technical University, Lucknow',
  years: '2022 – 2026',
  details: ['Core areas: programming, data structures and algorithms, databases', 'Self-driven projects in data analytics, machine learning and Python development']
}

export const certificates = [
  {
    title: 'C++ Certificate',
    issuer: '', // add issuing organization
    date: '',   // add completion date
    summary: 'Certification covering C++, programming fundamentals, data structures, and algorithms.',
    skills: ['C++', 'Programming Fundamentals', 'Data Structures', 'Algorithms'],
    image: '',  // e.g. '/assets/certs/cpp-certificate.jpg'
    link: '',   // file or credential URL
    verify: ''  // verification URL
  }
]

export const research = {
  title: '',
  abstract: '',
  area: '',
  authors: '',
  venue: '',
  date: '',
  pdf: '',
  link: ''
}

// Central content file. Edit text here; components only read from it.
// Sources: latest résumé (Dec 2026), the project solution packs and Aj's confirmations.
export const profile = {
 "full": "Ajaykumar Arulrajakumar",
 "short": "Ajaykumar A",
 "role": "Data Analyst",
 "roles": [
  "Data Analyst",
  "Financial Analyst",
  "Business Analyst"
 ],
 "city": "Bengaluru, India",
 "email": "vtsa.ajaykumar@gmail.com",
 "phone": "+91 81474 48293",
 "tel": "tel:+918147448293",
 "whatsapp": "https://wa.me/918147448293",
 "linkedin": "https://www.linkedin.com/in/a-ajaykumar/",
 "github": "https://github.com/AjaykumarArulrajakumar",
 "repo": "https://github.com/AjaykumarArulrajakumar/data-analyst-portfolio",
 "summary": "Certified Data Analyst with six years in fintech, aviation and retail operations. At PayPal, analysed escalation, quality and SLA data and turned it into root-cause fixes with Product, Risk and Policy. Builds end-to-end analyses in SQL, Python and Power BI on real datasets of up to 528,000 rows, plus an AI review-triage pipeline. MSc in Supply Chain Management.",
 "openTo": "Open to Data Analyst, Financial Analyst, Business Analyst, Supply Chain Analyst and other analyst roles in fintech, payments, banking, e-commerce, supply chain and logistics. Bengaluru, hybrid or remote.",
 "resume": "/resume.pdf"
} as const;

export const metrics = [
 {
  "display": "1.1M",
  "to": 1.1,
  "suffix": "M",
  "label": "rows analysed",
  "caption": "Across eight projects",
  "detail": "Flights, orders, invoices, transactions, reviews",
  "mark": "Data",
  "category": "Data scale",
  "icon": "database"
 },
 {
  "display": "99,173",
  "to": 99173,
  "suffix": "",
  "label": "reviews triaged by AI",
  "caption": "Scheduled pipeline with guardrails",
  "detail": "Human review and 10 passing tests",
  "mark": "AI",
  "category": "AI automation",
  "icon": "sparkles"
 },
 {
  "display": "30%",
  "to": 30,
  "suffix": "%",
  "label": "operational load cut",
  "caption": "Automation found in operational data",
  "detail": "IndiGo Airlines, faster turnarounds",
  "mark": "6E",
  "category": "IndiGo Airlines",
  "icon": "plane"
 },
 {
  "display": "3.87 times",
  "to": 3.87,
  "suffix": " times",
  "label": "late-delivery risk found",
  "caption": "When a seller misses the ship-by date",
  "detail": "ShopNest deep dive, chi-square p < 0.001",
  "mark": "SN",
  "category": "ShopNest",
  "icon": "package"
 },
 {
  "display": "6",
  "to": 6,
  "suffix": "",
  "label": "years in operations",
  "caption": "Fintech, aviation and retail",
  "detail": "PayPal, Domino's, IndiGo ('Fittest of All' award)",
  "mark": "Ops",
  "category": "Operations",
  "icon": "briefcase"
 },
 {
  "display": "10",
  "to": 10,
  "suffix": "",
  "label": "certifications earned",
  "caption": "Including Certified Data Analyst, Platinum",
  "detail": "Six SkilloVilla, CMI Level 7, two LinkedIn Learning, The Fresh Connection",
  "mark": "SV",
  "category": "Certification",
  "icon": "badge"
 },
 {
  "display": "8",
  "to": 8,
  "suffix": "",
  "label": "end-to-end case studies",
  "caption": "SQL, Python, Power BI and n8n",
  "detail": "Each with code, charts and caveats",
  "mark": "CS",
  "category": "Portfolio",
  "icon": "chart"
 },
 {
  "display": "5",
  "to": 5,
  "suffix": "",
  "label": "languages",
  "caption": "English, Hindi, Tamil, Kannada, Tulu",
  "detail": "Works US time-zone shifts",
  "mark": "Aa",
  "category": "Languages",
  "icon": "globe"
 }
];

export const skills = [
 {
  "sym": "Sq",
  "name": "SQL",
  "family": "Query",
  "desc": "CTEs, window functions (LAG, ROW_NUMBER, NTILE), cohort joins and percentiles on tables of 300k+ rows.",
  "usedIn": "Airline, ShopNest, payments, retail, food delivery",
  "logo": null
 },
 {
  "sym": "Pg",
  "name": "PostgreSQL",
  "family": "Query",
  "desc": "The SQL dialect every case-study script is written in.",
  "usedIn": "All case studies",
  "logo": "/logos/postgresql.svg"
 },
 {
  "sym": "Dk",
  "name": "DuckDB",
  "family": "Query",
  "desc": "Runs the PostgreSQL-style scripts directly on CSV files, fast enough for 500k-row tables on a laptop.",
  "usedIn": "All case studies",
  "logo": "/logos/duckdb.svg"
 },
 {
  "sym": "Wf",
  "name": "Window functions",
  "family": "Query",
  "desc": "LAG for delay carry-over between an aircraft's legs, NTILE for seller tiers, running totals for ABC classes and cohorts.",
  "usedIn": "Airline, ShopNest, payments, retail",
  "logo": null
 },
 {
  "sym": "Py",
  "name": "Python",
  "family": "Code",
  "desc": "Data preparation, statistics and automation scripts, organised as small tested modules.",
  "usedIn": "All case studies, AI triage",
  "logo": "/logos/python.svg"
 },
 {
  "sym": "Pd",
  "name": "pandas",
  "family": "Code",
  "desc": "Joins, group-bys, date handling and reshaping before analysis and charting.",
  "usedIn": "All case studies",
  "logo": "/logos/pandas.svg"
 },
 {
  "sym": "St",
  "name": "Statistics",
  "family": "Code",
  "desc": "Chi-square, Welch t-test, Mann-Whitney, Wilson intervals, regression with controls.",
  "usedIn": "Payments, food delivery, airline, ShopNest",
  "logo": null
 },
 {
  "sym": "Pt",
  "name": "pytest",
  "family": "Code",
  "desc": "Tests that prove each pipeline rule works, including retries, schema failures and privacy redaction.",
  "usedIn": "AI triage (10 tests)",
  "logo": "/logos/pytest.svg"
 },
 {
  "sym": "Pb",
  "name": "Power BI",
  "family": "Visualise",
  "desc": "Star-schema models, drill-through pages and what-if parameters, built around a business question.",
  "usedIn": "ShopNest capstone dashboard",
  "logo": null
 },
 {
  "sym": "Dx",
  "name": "DAX",
  "family": "Visualise",
  "desc": "Measures for rates, percentiles and running totals that match the SQL figures.",
  "usedIn": "ShopNest",
  "logo": null
 },
 {
  "sym": "Pq",
  "name": "Power Query",
  "family": "Visualise",
  "desc": "Cleaning and typing nine related tables, conditional columns and relationship design.",
  "usedIn": "ShopNest",
  "logo": null
 },
 {
  "sym": "Ex",
  "name": "Excel",
  "family": "Visualise",
  "desc": "Advanced formulas, pivots and dashboards; certified Beginner to Advanced.",
  "usedIn": "SkilloVilla certification",
  "logo": null
 },
 {
  "sym": "Mp",
  "name": "matplotlib",
  "family": "Visualise",
  "desc": "Charts whose titles state the finding.",
  "usedIn": "All case studies",
  "logo": "/logos/matplotlib.svg"
 },
 {
  "sym": "Kp",
  "name": "KPI design",
  "family": "Visualise",
  "desc": "KPIs and dashboards built around a decision leadership has to make.",
  "usedIn": "PayPal reporting, all dashboards",
  "logo": null
 },
 {
  "sym": "Ai",
  "name": "LLM APIs",
  "family": "AI and automation",
  "desc": "Structured JSON output from a model, scored against real outcomes rather than trusted blindly.",
  "usedIn": "AI review triage",
  "logo": null
 },
 {
  "sym": "Js",
  "name": "JSON Schema",
  "family": "AI and automation",
  "desc": "A strict contract on model output; anything that breaks it goes to a person.",
  "usedIn": "AI review triage",
  "logo": "/logos/json.svg"
 },
 {
  "sym": "Gh",
  "name": "GitHub Actions",
  "family": "AI and automation",
  "desc": "A daily schedule that runs tests, triages new reviews and publishes a digest.",
  "usedIn": "AI review triage",
  "logo": "/logos/githubactions.svg"
 },
 {
  "sym": "Au",
  "name": "Ops automation",
  "family": "AI and automation",
  "desc": "Automation found in operational data, cutting operational load by 30%.",
  "usedIn": "IndiGo",
  "logo": null
 },
 {
  "sym": "N8",
  "name": "n8n",
  "family": "AI and automation",
  "desc": "Webhook-triggered workflows with IF and Switch routing, JavaScript Code nodes, Google Sheets and Gmail, tested end to end.",
  "usedIn": "n8n sales funnel",
  "logo": null
 },
 {
  "sym": "Pe",
  "name": "Prompt engineering",
  "family": "AI and automation",
  "desc": "Prompt chains fed a sourced evidence pack, every claim tagged, then an AI critique loop. SkilloVilla Generative AI programme.",
  "usedIn": "n8n sales funnel, AI review triage",
  "logo": null
 },
 {
  "sym": "Co",
  "name": "Cohort analysis",
  "family": "Methods",
  "desc": "Churn cohorts by failure count (0, 1, 2 or more).",
  "usedIn": "Payments",
  "logo": null
 },
 {
  "sym": "Sg",
  "name": "Segmentation",
  "family": "Methods",
  "desc": "Splitting customers and orders into groups that behave differently: ABC and RFM classes, churn by failure reason, late rate by route, distance and seller tier.",
  "usedIn": "Retail, payments, ShopNest, food delivery",
  "logo": null
 },
 {
  "sym": "Sm",
  "name": "Scenario modelling",
  "family": "Methods",
  "desc": "What-if rules tested on held-out data, such as three delivery-promise rules learned on 2017 and tested on 2018 orders.",
  "usedIn": "ShopNest",
  "logo": null
 },
 {
  "sym": "Sc",
  "name": "Supply chain",
  "family": "Domain",
  "desc": "Delivery promises, carrier lead times, safety stock and reorder points, backed by an MSc in Supply Chain Management.",
  "usedIn": "ShopNest, retail, food delivery",
  "logo": null
 },
 {
  "sym": "Fp",
  "name": "Payments",
  "family": "Domain",
  "desc": "Failure reasons, disputes, churn and SLAs, learned inside PayPal's customer solutions team.",
  "usedIn": "Payments",
  "logo": null
 },
 {
  "sym": "Ql",
  "name": "Quality and SLA metrics",
  "family": "Methods",
  "desc": "Quality, SLA adherence and compliance measured across thousands of interactions.",
  "usedIn": "PayPal, IndiGo",
  "logo": null
 },
 {
  "sym": "Av",
  "name": "Aviation",
  "family": "Domain",
  "desc": "Turnarounds, on-time performance, delay cascades and shift SLAs, from four years in IndiGo airport operations and a BBA in Aviation.",
  "usedIn": "IndiGo, airline delay case study",
  "logo": null
 },
 {
  "sym": "Fm",
  "name": "FMCG and retail",
  "family": "Domain",
  "desc": "Demand seasonality, ABC and RFM segmentation, safety stock and reorder points for fast-moving stock.",
  "usedIn": "Retail inventory case study",
  "logo": null
 },
 {
  "sym": "Qs",
  "name": "QSR",
  "family": "Domain",
  "desc": "Order flow, delivery times, labour cost % and store P&L, from running a Domino's store in the UK.",
  "usedIn": "Domino's, food delivery case study",
  "logo": null
 }
];

/** 24x24 line icons (stroke) for tools without a brand logo, keyed by symbol. */
export const skillIcons: Record<string, string> = {
 "Sq": "<ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5\"/><path d=\"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"/>",
 "Wf": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M9 9v11M15 9v11\"/>",
 "St": "<path d=\"M2 20c4 0 5-14 10-14s6 14 10 14\"/><path d=\"M12 6v14\" stroke-dasharray=\"2 2\"/>",
 "Pb": "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>",
 "Dx": "<path d=\"M18 4H6l6 8-6 8h12\"/>",
 "Pq": "<path d=\"M3 4h18l-7 8v6l-4 2v-8z\"/>",
 "Ex": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18M3 15h18M9 3v18\"/>",
 "Kp": "<path d=\"M4 18a8 8 0 1 1 16 0\"/><path d=\"M12 18l4-6\"/><circle cx=\"12\" cy=\"18\" r=\"1.5\"/>",
 "Ai": "<path d=\"M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z\"/><path d=\"M19 3v4M17 5h4\"/>",
 "N8": "<circle cx=\"5\" cy=\"12\" r=\"2.5\"/><circle cx=\"19\" cy=\"6\" r=\"2.5\"/><circle cx=\"19\" cy=\"18\" r=\"2.5\"/><path d=\"M7.5 12h4l5-6M11.5 12l5 6\"/>",
 "Pe": "<path d=\"M4 5h16v11H9l-5 4z\"/><path d=\"M8 9h8M8 12h5\"/>",
 "Au": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1\"/>",
 "Co": "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2 20c0-3.9 3.1-6 7-6s7 2.1 7 6\"/><circle cx=\"17\" cy=\"7\" r=\"2.5\"/><path d=\"M17 12c2.8 0 5 1.6 5 4.5\"/>",
 "Sg": "<path d=\"M12 3a9 9 0 1 0 9 9h-9z\"/><path d=\"M15 3.5A9 9 0 0 1 20.5 9H15z\"/>",
 "Sm": "<circle cx=\"6\" cy=\"5\" r=\"2\"/><circle cx=\"6\" cy=\"19\" r=\"2\"/><circle cx=\"18\" cy=\"12\" r=\"2\"/><path d=\"M6 7v10M6 12h4c3 0 4-0 6 0\"/>",
 "Sc": "<path d=\"M2 6h12v10H2zM14 10h4l4 3v3h-8z\"/><circle cx=\"6\" cy=\"18\" r=\"2\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/>",
 "Fp": "<rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M2 10h20M6 15h4\"/>",
 "Av": "<path d=\"M2 16l20-6-2-2-7 2-5-6H6l3 7-5 1.5L2 11z\"/><path d=\"M2 21h20\"/>",
 "Fm": "<path d=\"M3 7h18l-2 13H5z\"/><path d=\"M8 7a4 4 0 0 1 8 0\"/>",
 "Qs": "<path d=\"M3 11h18l-1.5 9h-15z\"/><path d=\"M12 3l8 8H4z\"/>",
 "Ql": "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>"
};

export const skillFamilies = ["Query", "Code", "Visualise", "AI and automation", "Methods", "Domain"];

export const experience = [
 {
  "when": "2015 - 2018",
  "endYear": "2018",
  "title": "BBA, Aviation and Airway Management",
  "place": "Bharathiar University, Coimbatore",
  "details": [],
  "kind": "edu"
 },
 {
  "when": "Aug 2017 - Aug 2021",
  "endYear": "2021",
  "title": "Regional Executive, Operations",
  "place": "IndiGo Airlines, Bengaluru",
  "details": [
   "Spotted automation opportunities in operational data and drove adoption, cutting operational load by 30% and speeding aircraft turnarounds.",
   "Owned real-time scheduling, shift adherence and SLA tracking across day and night shifts in a 24/7 airport hub.",
   "Won the company-wide 'Fittest of All' award for sustained operational excellence."
  ],
  "kind": "work"
 },
 {
  "when": "2021 - 2023",
  "endYear": "2023",
  "title": "MSc, Logistics, Materials and Supply Chain Management",
  "place": "Nottingham Trent University, UK",
  "details": [
   "Includes The Fresh Connection value-chain simulation: demand and supply decisions from performance data."
  ],
  "kind": "edu"
 },
 {
  "when": "Dec 2022 - Jan 2023",
  "endYear": "2023",
  "title": "Store Manager, Operations and P&L",
  "place": "Domino's, Nottingham, UK | Full-time",
  "details": [
   "Owned the store P&L for a 10 to 15 person team, tracking sales, labour cost % and order-level service times against daily targets.",
   "Analysed order-flow data to isolate friction costing minutes per order, redesigning the workflow to cut delivery times."
  ],
  "kind": "work"
 },
 {
  "when": "Jun 2023",
  "endYear": "2023",
  "title": "CMI Level 7 Diploma in Strategic Management and Leadership Practice",
  "place": "Chartered Management Institute (Ofqual regulated)",
  "details": ["Ofqual-regulated UK qualification, number 603/4837/9. Awarded 30 June 2023."],
  "kind": "edu"
 },
 {
  "when": "Jul 2024 - Jul 2026",
  "endYear": "2026",
  "title": "Customer Solutions Specialist",
  "place": "PayPal, Bengaluru",
  "details": [
   "Analysed escalation and feedback data from social channels across AMER, EMEA and APAC, delivering recurring insight reports to senior leadership.",
   "Partnered with Product, Policy and Risk to prioritise root-cause fixes, presenting interaction data as the supporting evidence.",
   "Measured quality, SLA adherence and compliance across thousands of interactions through structured review cycles.",
   "Built the multi-channel response library, standardising quality measurement team-wide and reducing new-agent ramp-up time."
  ],
  "kind": "work"
 },
 {
  "when": "Dec 2026",
  "endYear": "2026",
  "title": "Certified Data Analyst, Platinum",
  "place": "SkilloVilla, Data Analytics and Generative AI programme",
  "details": [],
  "kind": "edu"
 }
];

export const certifications = [
 {
  "name": "Certified Data Analyst, Data Analytics and Generative AI (Platinum)",
  "issuer": "SkilloVilla",
  "date": "Dec 2026",
  "verify": null,
  "docs": [
   {"label": "Certificate", "file": "/certs/skillovilla-certified-data-analyst.webp", "thumb": "/certs/skillovilla-certified-data-analyst-thumb.webp"}
  ]
 },
 {
  "name": "Python Fundamentals",
  "issuer": "SkilloVilla",
  "date": "Sep 2026",
  "verify": null,
  "docs": [
   {"label": "Certificate", "file": "/certs/skillovilla-python.webp", "thumb": "/certs/skillovilla-python-thumb.webp"}
  ]
 },
 {
  "name": "Data Visualization in Power BI",
  "issuer": "SkilloVilla",
  "date": "Aug 2026",
  "verify": null,
  "docs": [
   {"label": "Certificate", "file": "/certs/skillovilla-power-bi.webp", "thumb": "/certs/skillovilla-power-bi-thumb.webp"}
  ]
 },
 {
  "name": "Structured Problem Solving and Case Studies",
  "issuer": "SkilloVilla",
  "date": "Aug 2026",
  "verify": null,
  "docs": [
   {"label": "Certificate", "file": "/certs/skillovilla-problem-solving.webp", "thumb": "/certs/skillovilla-problem-solving-thumb.webp"}
  ]
 },
 {
  "name": "SQL: Beginner to Advanced",
  "issuer": "SkilloVilla",
  "date": "Jul 2026",
  "verify": null,
  "docs": [
   {"label": "Certificate", "file": "/certs/skillovilla-sql.webp", "thumb": "/certs/skillovilla-sql-thumb.webp"}
  ]
 },
 {
  "name": "Excel: Beginner to Advanced",
  "issuer": "SkilloVilla",
  "date": "Jun 2026",
  "verify": null,
  "docs": [
   {"label": "Certificate", "file": "/certs/skillovilla-excel.webp", "thumb": "/certs/skillovilla-excel-thumb.webp"}
  ]
 },
 {
  "name": "CMI Level 7 Diploma in Strategic Management and Leadership Practice",
  "issuer": "Chartered Management Institute | Ofqual 603/4837/9",
  "date": "Jun 2023",
  "verify": null,
  "docs": [
   {"label": "Diploma certificate", "file": "/certs/cmi-level7-diploma.webp", "thumb": "/certs/cmi-level7-diploma-thumb.webp"},
   {"label": "Unit certificate", "file": "/certs/cmi-level7-units.webp", "thumb": "/certs/cmi-level7-units-thumb.webp"}
  ]
 },
 {
  "name": "Become a Data Analyst",
  "issuer": "LinkedIn Learning",
  "date": "Jun 2022",
  "verify": null,
  "link": "https://www.linkedin.com/learning/certificates/25f330fad7b903165344e091f77aff0707bbd06df66693bacee565ef189eb9f5",
  "docs": []
 },
 {
  "name": "Master Microsoft Excel",
  "issuer": "LinkedIn Learning",
  "date": "May 2022",
  "verify": null,
  "credentialId": "AUPFTe1U7xL4MxvSKz_W18R_L01E",
  "link": "https://www.linkedin.com/learning/certificates/ea18d6adf427c28e623cd5bdd346589cd1621008d02cafd4377d6ec7e2489add",
  "docs": []
 },
 {
  "name": "The Fresh Connection: Value Chain Management business simulation",
  "issuer": "The Fresh Connection",
  "date": "Feb 2022",
  "verify": null,
  "credentialId": "WN75NSG7HMBUCCBU",
  "link": "https://game.thefreshconnection.eu/certificate/WN75NSG7HMBUCCBU",
  "docs": []
 }
];

const allProjects = [
 {
  "slug": "shopnest",
  "key": "sn",
  "short": "ShopNest delivery",
  "title": "E-commerce Delivery Deep Dive (ShopNest)",
  "tag": "E-commerce",
  "dataLabel": "Real data",
  "synthetic": false,
  "signature": "Reconciliation and a held-out scenario test",
  "problem": "This extends my ShopNest Power BI capstone. The dashboard showed <b>where</b> delays happen; this deep dive explains <b>why</b>, and reconciles the dashboard's 7,827 delayed orders to 6,535 truly late plus 1,292 delivered on the promised day after midnight.",
  "result": "6.8% of delivered orders arrive late, and the carrier leg is the cause, not the promise. When a seller misses the ship-by date, the order is <b>3.9 times as likely to arrive late</b>, and an order 8 or more days late drops the average review from 4.28 to 1.69 stars.",
  "dataset": {
   "note": "96,455 delivered orders across nine real Olist (Brazil) marketplace tables, 2016 to 2018.",
   "source": "Olist Brazilian E-Commerce Public Dataset (Kaggle, CC BY-NC-SA 4.0)",
   "url": "https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce"
  },
  "tools": [
   "DuckDB SQL (PostgreSQL syntax)",
   "Haversine in SQL",
   "Python: pandas, SciPy",
   "Chi-square, Mann-Whitney",
   "Out-of-time validation",
   "Power BI capstone"
  ],
  "tone": "teal",
  "method": [
   "Parsed timestamps; one review and one main seller per order",
   "Seller-to-customer distance with the Haversine formula",
   "Split each order into approval, seller handling and carrier transit",
   "Late rate by month, route, distance, state and seller (13 SQL queries)",
   "Chi-square and Mann-Whitney tests; seller scorecard with NTILE",
   "Three promise-date rules learned on 2017, tested on held-out 2018 orders"
  ],
  "findings": [
   {
    "label": "Late rate, delivered orders",
    "value": "6.8% (6,533 of 96,455)"
   },
   {
    "label": "Carrier transit, late vs on time",
    "value": "27.9 vs 8.0 days"
   },
   {
    "label": "Late when seller missed ship-by date",
    "value": "20.8% vs 5.4% (3.9 times, p < 0.001)"
   },
   {
    "label": "Same state vs interstate",
    "value": "4.5% vs 8.0% late"
   },
   {
    "label": "Biggest problem route",
    "value": "São Paulo to Rio: 17.6% of all late orders"
   },
   {
    "label": "Review score, on time vs 8 or more days late",
    "value": "4.28 vs 1.69 stars"
   },
   {
    "label": "Promise rule (P95 + peak buffer), 2018 test",
    "value": "Late 7.7% to 3.9%, promise 22.8 to 28.0 days"
   }
  ],
  "charts": [
   {
    "file": "/charts/sn_stage.webp",
    "caption": "Where the time goes: late orders lose it with the carrier"
   },
   {
    "file": "/charts/sn_reviews.webp",
    "caption": "Each extra day late costs review stars"
   },
   {
    "file": "/charts/sn_month.webp",
    "caption": "Late rate by month: Nov to Mar spikes"
   },
   {
    "file": "/charts/sn_dist.webp",
    "caption": "Late rate rises with distance"
   }
  ],
  "code": [
   "shopnest_delivery_deep_dive.sql",
   "shopnest_stats_charts.py",
   "shopnest_delivery_deep_dive_results.txt"
  ],
  "recommendations": [
   "Fix São Paulo to Rio first: one route holds 17.6% of late orders. Review the carrier contract or add a second carrier.",
   "Enforce the seller ship-by date; put the 21 worst sellers on an improvement plan.",
   "Add carrier capacity and longer promises for November to March.",
   "Quote longer promises on purpose for North and Northeast states: a late order costs up to 2.6 stars, an early one costs nothing."
  ],
  "caveat": "Promises are already generous on average (12.6 days actual vs 23.7 promised), so shortening them raises lateness. Cutting lateness through promises alone means quoting about 5 more days; the real fix is operational.",
  "repo": "https://github.com/AjaykumarArulrajakumar/data-analyst-portfolio/tree/main/01-shopnest-delivery-deep-dive"
 },
 {
  "slug": "ai-review-triage",
  "key": "ai",
  "short": "AI review triage",
  "title": "AI Customer Review Triage Pipeline",
  "tag": "AI automation",
  "dataLabel": "Real data",
  "synthetic": false,
  "signature": "Guardrailed GenAI pipeline",
  "problem": "Mirrors my customer solutions work at PayPal: reading customer feedback at scale and getting it to the team that can fix it, with guardrails a risk team would sign off on.",
  "result": "A scheduled GenAI pipeline that triages <b>99,173 real customer reviews</b> (42,825 with text) by topic, sentiment and urgency, routes each to one of six teams, and writes a weekly digest. Every answer is scored against facts the model never sees: the customer's own stars and the order's real delivery record.",
  "dataset": {
   "note": "ShopNest (Olist) reviews joined to each order's delivery record. Python, LLM API with JSON Schema, pytest, GitHub Actions.",
   "source": "Olist order reviews, joined to each order's delivery record",
   "url": "https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce"
  },
  "tools": [
   "Python",
   "LLM API + JSON Schema",
   "PII redaction",
   "Prompt-injection screen",
   "pytest (10 tests)",
   "GitHub Actions"
  ],
  "tone": "navy",
  "method": [
   "Daily GitHub Actions trigger picks up only new reviews",
   "Skips empty text; prompt-injection attempts go to a person",
   "Redacts emails, CPF tax IDs and phone numbers before the model",
   "Model returns validated JSON: topic, sentiment, urgency, summary",
   "Business rules check claims against the real delivery record",
   "Routes to six teams; scores the run; writes the weekly digest"
  ],
  "findings": [
   {
    "label": "Reviews processed",
    "value": "99,173 (42,825 with text)"
   },
   {
    "label": "Delivery complaints",
    "value": "13.3% of written reviews, avg 1.95 stars"
   },
   {
    "label": "Of those, on orders really late or undelivered",
    "value": "55%"
   },
   {
    "label": "Wrong or missing item complaints",
    "value": "5.6%, almost never late (6.7%): a fulfilment issue"
   },
   {
    "label": "Delivery claims on on-time orders, last week",
    "value": "44 of 91, queued to check before refund"
   },
   {
    "label": "Baseline: sentiment matches stars",
    "value": "66.5%; auto-routed 66.8%"
   },
   {
    "label": "Automated tests",
    "value": "10 passing"
   }
  ],
  "charts": [
   {
    "file": "/charts/ai_topics.webp",
    "caption": "What customers write about, by topic"
   },
   {
    "file": "/charts/ai_conf.webp",
    "caption": "Baseline sentiment vs the customer's own stars"
   }
  ],
  "code": [
   "pipeline.py",
   "schema.py",
   "test_pipeline.py",
   "prompt.md"
  ],
  "recommendations": [
   "Send delivery complaints on orders recorded as on time to a check-the-carrier-scan queue before any refund.",
   "Route wrong-item complaints to fulfilment, not logistics: they are not delivery problems.",
   "Run the LLM on the same 300-review test sample and replace the keyword baseline only where it scores higher."
  ],
  "caveat": "The numbers shown are from the rule-based baseline, which sets the benchmark. The Claude model plugs into the same slot with an API key and is scored on the same 300-review sample.",
  "repo": "https://github.com/AjaykumarArulrajakumar/data-analyst-portfolio/tree/main/02-ai-review-triage"
 },
 {
  "slug": "n8n-sales-funnel",
  "key": "n8n",
  "short": "n8n sales funnel",
  "title": "AI Sales Funnel Automation in n8n",
  "tag": "Marketing automation",
  "dataLabel": "Test data | 13 submissions",
  "synthetic": true,
  "syntheticNote": "The workflow was tested with 13 submissions I wrote to cover every route, not with real students. Google Sheets and Gmail were swapped for local stand-ins in the test, so it proves the logic and routing, not the Google connection.",
  "signature": "n8n workflow plus GenAI prompt chain",
  "problem": "A solo creator launching a Rs 599 study toolkit has no team to answer every sign-up. My SkilloVilla Generative AI capstone: research the buyer with AI, write honest sales copy, then automate the funnel so every lead gets the right email without anyone typing it.",
  "result": "A <b>15-node n8n workflow</b> that cleans each sign-up, rejects bad input, sorts the student's challenge into one of four types (Hinglish included), saves the lead, sends a matching email and logs what was sent. In an end-to-end test, <b>13 of 13 runs succeeded and 12 of 13 leads went where expected</b>; the one mixed answer was flagged for review, as designed.",
  "dataset": {
   "note": "13 test submissions written to cover every branch: each challenge type, Hinglish, messy input, a rejected form, a tie and a failed email send. Run on n8n 1.123.97. The buyer research used a sourced evidence pack (student surveys, ASCI and CCPA advertising rules).",
   "source": "Self-written test submissions (SkilloVilla AI Programme capstone, Nov 2026)",
   "url": null
  },
  "tools": [
   "n8n (webhook, IF, Switch, Code)",
   "JavaScript",
   "Google Sheets",
   "Gmail",
   "Prompt chaining",
   "AI critique loop"
  ],
  "tone": "teal",
  "method": [
   "6-stage AI prompt chain researched price, value, objections, trust and ROI, every point tagged to a source",
   "AI critique loop rewrote the sales copy over 4 rounds, fixing the prompt rather than just the copy",
   "Webhook receives the Get Free Preview form; a Code node cleans and validates it",
   "Invalid sign-ups go to a Rejected log instead of disappearing",
   "Keyword scoring picks one of four challenge types; ties and weak matches are flagged with the runner-up saved",
   "Lead saved once per email, a matching email sent, and every send logged as sent or failed"
  ],
  "findings": [
   {
    "label": "Test runs succeeded",
    "value": "13 of 13"
   },
   {
    "label": "Leads routed as expected",
    "value": "12 of 13, the miss flagged"
   },
   {
    "label": "Workflow size",
    "value": "15 nodes, 2 decision points"
   },
   {
    "label": "Duplicate sign-ups",
    "value": "Update one row, matched on email"
   },
   {
    "label": "Scale limit found",
    "value": "About 30 leads a minute on one Google account"
   }
  ],
  "charts": [
   {
    "file": "/charts/n8n_flow.webp",
    "caption": "The workflow: every lead is saved, emailed and logged"
   },
   {
    "file": "/charts/n8n_tests.webp",
    "caption": "Test results by expected route"
   }
  ],
  "code": [
   "workflow.json",
   "classify_challenge.js",
   "normalise_validate.js",
   "email_log_row.js"
  ],
  "recommendations": [
   "Review flagged leads weekly, add keywords, and re-run all 13 test answers after every change.",
   "Add an AI step only for flagged leads, forced to answer with one of the five labels, so clear cases cost nothing.",
   "Before 1,000 leads a day: move email to a transactional service, leads to Postgres, and run n8n in queue mode.",
   "Connect Razorpay payment links per lead and verify the webhook signature, then report preview-to-purchase by challenge type."
  ],
  "caveat": "Keyword rules can't read negation (\"focus isn't my problem\") or typos. The generative AI is in the research and copy stages; the routing itself is rule-based so every decision can be explained.",
  "repo": "https://github.com/AjaykumarArulrajakumar/data-analyst-portfolio/tree/main/05-n8n-sales-funnel"
 },
 {
  "slug": "ai-rca-assistant",
  "key": "rca",
  "short": "AI RCA assistant",
  "title": "AI Revenue Root-Cause Assistant",
  "tag": "Revenue analytics",
  "dataLabel": "Real data | 541,909 rows",
  "synthetic": false,
  "signature": "Automated weekly RCA in n8n",
  "problem": "Every Monday someone asks why revenue moved last week, and an analyst spends the morning slicing data to answer. I built an n8n assistant that does that first pass on its own: it spots the weeks that moved, tests the likely causes, ranks them and suggests what to do, using a real UK online retailer's sales.",
  "result": "Over <b>49 weeks</b> it flagged <b>16 weeks that moved 25% or more</b> and traced <b>12 of them to a specific cause</b>, such as a GBP 168,470 order placed and cancelled in the same week, an Easter and royal wedding short week, and one customer spending GBP 71,600 against a usual GBP 181. Each flagged week gets its top three causes, a confidence level and an action.",
  "dataset": {
   "note": "UCI Online Retail: every transaction of a UK online gift retailer, Dec 2010 to Dec 2011. DuckDB SQL turns 541,909 lines into weekly facts by country, customer, order and cancellation. UK bank holiday dates checked against public calendars.",
   "source": "UCI Machine Learning Repository, Online Retail dataset",
   "url": "https://archive.ics.uci.edu/dataset/352/online+retail"
  },
  "tools": [
   "n8n (Schedule, Code, IF, HTTP)",
   "DuckDB SQL",
   "Python",
   "JavaScript",
   "Google Gemini API",
   "Prompt engineering"
  ],
  "tone": "teal",
  "method": [
   "DuckDB SQL builds weekly facts: revenue, orders, customers, trading days, top orders, cancellations and customer swings",
   "Each week is compared with its previous 4 weeks; a move of 25% or more is flagged",
   "11 cause checks run in order: closure, bank holiday, reversed order, big order, cancellations, volume, order value, country, customer, new buyers, guests",
   "The baseline is cleaned of orders that were cancelled the same week, so one reversal cannot distort the next month",
   "Causes are ranked by share of the change; the top three get a confidence level and a recommended action",
   "For flagged weeks, Gemini rewrites the facts as a short note, restricted to the computed numbers; with no key it falls back to a rule template"
  ],
  "findings": [
   {
    "label": "Weeks checked",
    "value": "49"
   },
   {
    "label": "Weeks flagged",
    "value": "16, 12 with a specific cause"
   },
   {
    "label": "Confidence",
    "value": "6 high, 8 medium, 2 low"
   },
   {
    "label": "Largest reversal found",
    "value": "GBP 168,470 order cancelled same week"
   },
   {
    "label": "Workflow size",
    "value": "19 nodes, runs every Monday"
   }
  ],
  "charts": [
   {
    "file": "/charts/rca_timeline.webp",
    "caption": "Weekly revenue with flagged weeks coloured by their main cause"
   },
   {
    "file": "/charts/rca_flow.webp",
    "caption": "The workflow: SQL facts in, ranked causes and actions out"
   }
  ],
  "code": [
   "workflow.json",
   "rca_engine.js",
   "write_summary.js",
   "weekly_facts.sql"
  ],
  "recommendations": [
   "Exclude orders placed and cancelled in the same week from sales reporting, and hold unusually large orders for review before booking.",
   "Judge bank holiday and post-closure weeks against the same week last year, not the previous month.",
   "Capture an email or account at checkout: guest orders drove 3 flagged weeks that could not be traced to a buyer.",
   "Connect the email step and a free Gemini key so the report lands in the team inbox every Monday at 8."
  ],
  "caveat": "The Gemini step is built and wired, but I tested it without an API key, so every note in this run came from the rule-based fallback. The causes and numbers come from SQL and code, not from the AI, so they can be checked. 4 flagged weeks only had broad causes (more orders, higher order value).",
  "repo": "https://github.com/AjaykumarArulrajakumar/data-analyst-portfolio/tree/main/04-ai-rca-assistant"
 },
 {
  "slug": "payments-churn",
  "key": "pay",
  "short": "Payment churn",
  "title": "Payment Failure Analysis & Churn Risk",
  "tag": "Financial",
  "dataLabel": "Synthetic data | method demo",
  "synthetic": true,
  "signature": "Cohort and churn analysis",
  "problem": "For a payment platform, every failed transaction is a churn trigger: users rarely complain, they quietly switch. This maps to my work at PayPal, where failures, disputes and escalations land in front of customer teams.",
  "result": "Users who hit <b>2 or more failed payments churn at 33.4%</b>, 4.2 times the 7.9% rate of everyone else (chi-square p < 0.001). 37% of failures are fixable in-house, and gateway timeouts are the largest fixable cause.",
  "dataset": {
   "note": "40,000 transactions and 5,987 users over 149 days. Synthetic, because real payment-failure data is never published; the patterns were planted, so this shows method, not facts about any company.",
   "source": "Synthetic transactions generated for this project (real payment-failure data is not published)",
   "url": null
  },
  "tools": [
   "Advanced SQL: CTEs, cohort joins",
   "Window functions",
   "Chi-square, Wilson CI, Fisher",
   "Revenue-at-risk sizing"
  ],
  "tone": "navy",
  "method": [
   "Failure rates by type, method and country corridor",
   "Fixable vs external classification with window-function shares",
   "Churn cohorts via a CTE counting failures per user",
   "Fee revenue held by churned users, by cohort",
   "Chi-square, Wilson intervals and a Fisher exact test"
  ],
  "findings": [
   {
    "label": "Overall failure rate",
    "value": "6.57% (2,626 of 40,000)"
   },
   {
    "label": "International vs merchant",
    "value": "12.38% vs 5.62%"
   },
   {
    "label": "Worst corridor",
    "value": "Mexico international, 17.4%"
   },
   {
    "label": "Fixable share of failures",
    "value": "37.2%"
   },
   {
    "label": "Churn, 2 or more failures vs the rest",
    "value": "33.4% vs 7.9%"
   },
   {
    "label": "Fee revenue lost to fixable failures",
    "value": "$2,170 in 149 days"
   },
   {
    "label": "Transactions above $800",
    "value": "No significant difference (p = 0.52)"
   }
  ],
  "charts": [
   {
    "file": "/charts/p3_churn.webp",
    "caption": "Churn jumps after the second failure"
   },
   {
    "file": "/charts/p3_reasons.webp",
    "caption": "Failure reasons: fixable vs external"
   }
  ],
  "code": [
   "p3_payments_churn.sql",
   "p3_stats_charts.py",
   "p3_payments_churn_results.txt"
  ],
  "recommendations": [
   "Fix gateway timeouts first: $1,374 of the $2,170 lost fee revenue.",
   "Prioritise international and bank-transfer flows, which fail at about twice the average.",
   "Trigger a retention action after a user's second failure, where churn jumps from 8% to 33%."
  ],
  "caveat": "Synthetic data with planted patterns. The next step is a rerun on real NPCI UPI decline statistics.",
  "repo": "https://github.com/AjaykumarArulrajakumar/data-analyst-portfolio/tree/main/03-case-studies"
 },
 {
  "slug": "airline-cascade",
  "key": "air",
  "short": "Airline cascade",
  "title": "Airline Delay Cascade & Schedule Resilience",
  "tag": "Aviation",
  "dataLabel": "Real data",
  "synthetic": false,
  "signature": "Window functions at scale",
  "problem": "Air-traffic-control capacity is aviation's binding constraint, and crew costs rise 5 to 7% a year, so schedule padding must be surgical, not blanket. This is the IndiGo airport-ops chapter, in data.",
  "result": "Delays compound through the day: flights leaving 15 or more minutes late rise from <b>6.3% at 5am to 37.8% at 9pm</b>. When an aircraft's previous flight lands 60 or more minutes late, 85.3% of its next departures are late too, and each inbound minute adds 0.53 minutes downstream.",
  "dataset": {
   "note": "336,776 real flights departing New York (EWR, JFK, LGA) in 2013, US Bureau of Transportation Statistics.",
   "source": "US BTS on-time data, New York airports 2013 (nycflights13)",
   "url": "https://github.com/tidyverse/nycflights13"
  },
  "tools": [
   "Window functions: LAG, ROW_NUMBER",
   "Big-table SQL (336k rows)",
   "Percentile analysis",
   "Regression with controls"
  ],
  "tone": "navy",
  "method": [
   "Profiled and excluded 8,255 cancelled and 2,512 untracked flights",
   "Cascade curve: delay rate by scheduled hour",
   "ROW_NUMBER over aircraft and date to number each leg",
   "LAG in a two-CTE query to pair each leg with the previous arrival",
   "90th-percentile route reliability instead of averages",
   "Regression of departure delay on inbound delay, controlling for hour"
  ],
  "findings": [
   {
    "label": "Delayed 15 min or more, 5am vs 9pm",
    "value": "6.3% vs 37.8%"
   },
   {
    "label": "Avg delay, leg 1 vs leg 3",
    "value": "10.5 vs 24.3 min"
   },
   {
    "label": "Next flight late after an inbound 60 min or more late",
    "value": "85.3%"
   },
   {
    "label": "Propagation, controlled for hour",
    "value": "0.53 min per inbound minute"
   },
   {
    "label": "Worst airport",
    "value": "Newark: 25.3% late"
   },
   {
    "label": "Least reliable route",
    "value": "EWR to Richmond, P90 delay 96.5 min"
   },
   {
    "label": "Peak months",
    "value": "July and June, double the autumn delay"
   }
  ],
  "charts": [
   {
    "file": "/charts/p2_hour.webp",
    "caption": "Delays build through the day"
   },
   {
    "file": "/charts/p2_prop.webp",
    "caption": "A late inbound aircraft drags the next departure"
   }
  ],
  "code": [
   "p2_airline_cascade.sql",
   "p2_stats_charts.py",
   "p2_airline_cascade_results.txt"
  ],
  "recommendations": [
   "Protect the first wave: every minute saved on an inbound leg saves about half a minute downstream.",
   "Add buffer to afternoon and evening departures at Newark and on the worst P90 routes, not across the board.",
   "Plan June, July and December with spare aircraft and crew."
  ],
  "caveat": "The file holds New York departures only, so the return leg into New York is missing. The cascade pattern holds; the national BTS file would allow complete rotations.",
  "repo": "https://github.com/AjaykumarArulrajakumar/data-analyst-portfolio/tree/main/03-case-studies"
 },
 {
  "slug": "retail-inventory",
  "key": "ret",
  "short": "Retail inventory",
  "title": "Retail Demand & Inventory Optimisation",
  "tag": "FMCG",
  "dataLabel": "Real data plus synthetic inventory",
  "synthetic": true,
  "signature": "ABC and RFM segmentation",
  "problem": "A stockout loses the sale to a competitor ten minutes away, and overstock ties up cash. Knowing which few products and customers carry the revenue decides where stock and attention go. My MSc in supply chain, applied.",
  "result": "<b>21% of SKUs earn 80% of revenue</b>, and revenue swings 2.9 times between February and November. 31% of customers (Champions) bring 73% of revenue, while 643 once-frequent customers worth <b>£1.03 million</b> have gone quiet.",
  "dataset": {
   "note": "541,909 real invoice lines from a UK online retailer, Dec 2010 to Dec 2011 (UCI), cleaned to 527,790. Plus 19,200 synthetic SKU-week rows for the reorder-point method.",
   "source": "UCI Online Retail dataset",
   "url": "https://archive.ics.uci.edu/dataset/352/online+retail"
  },
  "tools": [
   "SQL window functions: running totals, NTILE",
   "Large-scale cleaning (540k rows)",
   "ABC & RFM segmentation",
   "Safety stock & reorder points",
   "Python (pandas)"
  ],
  "tone": "navy",
  "method": [
   "Audited and documented every removed row before cleaning",
   "ABC analysis with a running-total window function",
   "12 months of seasonality",
   "RFM scoring with NTILE(4), mapped to segments",
   "Reorder points: demand times lead time, plus 1.65 times sigma times the square root of lead time"
  ],
  "findings": [
   {
    "label": "Class A SKUs",
    "value": "824 (21.1%) = 80.0% of revenue"
   },
   {
    "label": "Class C SKUs",
    "value": "2,109 (53.9%) = 5.0% of revenue"
   },
   {
    "label": "Peak vs trough month",
    "value": "Nov £1.46m vs Feb £0.51m"
   },
   {
    "label": "Champions",
    "value": "1,333 customers = 73.2% of revenue"
   },
   {
    "label": "At risk (were frequent)",
    "value": "643 customers, £1.03m"
   },
   {
    "label": "Stockouts, 7-day vs 21-day lead time (synthetic)",
    "value": "61.0% vs 77.6% of weeks"
   }
  ],
  "charts": [
   {
    "file": "/charts/p4_abc.webp",
    "caption": "ABC Pareto: a fifth of SKUs carry the revenue"
   },
   {
    "file": "/charts/p4_month.webp",
    "caption": "Demand climbs from September to a November peak"
   }
  ],
  "code": [
   "p4_retail_inventory.sql",
   "p4_charts.py",
   "p4_retail_inventory_results.txt"
  ],
  "recommendations": [
   "Hold the deepest safety stock on the 824 class A SKUs; review the 2,109 class C SKUs for delisting.",
   "Start building stock in August, ahead of the September climb.",
   "Run a win-back campaign for the 643 at-risk customers.",
   "Move long lead-time SKUs to formula-based reorder points."
  ],
  "caveat": "The synthetic inventory file under-supplies seasonal peaks (stockouts in about two-thirds of weeks), so only the lead-time pattern and the reorder-point method are presented from it.",
  "repo": "https://github.com/AjaykumarArulrajakumar/data-analyst-portfolio/tree/main/03-case-studies"
 },
 {
  "slug": "supplier-scorecard",
  "key": "sup",
  "short": "Supplier scorecard",
  "title": "Supplier Scorecard & Logistics Mode Analysis",
  "tag": "Supply chain",
  "dataLabel": "Real data plus synthetic scorecard",
  "synthetic": true,
  "signature": "Scenario and what-if modelling",
  "problem": "When sea lead times jump, as with Red Sea diversions, the question is which orders to move to air, and at what cost. Blanket switching is unaffordable, so the decision has to be made line by line.",
  "result": "Air delivers on time <b>90.4% vs 82.5% for ocean</b>, but costs about 6 times as much per kg ($10.01 vs $1.68). The regional distribution centre carries 51% of shipments and is on time only 81.9%, against 94.7% for direct vendors.",
  "dataset": {
   "note": "10,324 real USAID SCMS pharma shipments (2006 to 2015), plus 12,000 synthetic shipments from 25 suppliers for the weighted scorecard.",
   "source": "USAID Supply Chain Shipment Pricing Data (data.gov)",
   "url": "https://catalog.data.gov/dataset?q=Supply+Chain+Shipment+Pricing+Data"
  },
  "tools": [
   "Weighted composite scoring",
   "KPI design: OTIF, defects, freight %",
   "Scenario simulation",
   "Chi-square"
  ],
  "tone": "navy",
  "method": [
   "Cleaned modes, dates and 3,977 text freight values",
   "On-time rate and freight cost per kg by mode, chi-square tested",
   "Country and vendor reliability rankings",
   "Weighted scorecard: 50% on-time, 30% quality, 20% cost, min-max normalised",
   "Bottom-quartile flags with NTILE",
   "+12-day sea shock and supplier consolidation scenarios"
  ],
  "findings": [
   {
    "label": "On time: air vs ocean",
    "value": "90.4% vs 82.5% (p < 0.001)"
   },
   {
    "label": "Median freight per kg: air vs ocean",
    "value": "$10.01 vs $1.68"
   },
   {
    "label": "Regional DC vs direct vendors",
    "value": "81.9% vs 94.7% on time"
   },
   {
    "label": "Least reliable country",
    "value": "Congo DRC, 75.1% on time"
   },
   {
    "label": "Sea shock +12 days (synthetic)",
    "value": "Late sea shipments 502 to 2,437"
   },
   {
    "label": "Bottom 5 to top 5 consolidation (synthetic)",
    "value": "Defects −67%, delay days −74%"
   }
  ],
  "charts": [
   {
    "file": "/charts/p5_mode.webp",
    "caption": "Mode trade-off: punctuality vs cost per kg"
   },
   {
    "file": "/charts/p5_sup.webp",
    "caption": "Supplier scorecard: on-time vs defects"
   }
  ],
  "code": [
   "p5_supplier_scorecard.sql",
   "p5_scenarios_charts.py",
   "p5_supplier_scorecard_results.txt"
  ],
  "recommendations": [
   "Fix the regional distribution centre first: half the volume, 13 points less punctual.",
   "When sea lanes slip, upgrade only critical, low-weight, high-value lines to air.",
   "Put SUP-01, SUP-07 and SUP-03 on improvement plans; shift volume to SUP-18, SUP-16 and SUP-11."
  ],
  "caveat": "Ocean has only 371 shipments, so its figures are indicative. The supplier scorecard runs on synthetic data because SCMS has no defect field.",
  "repo": "https://github.com/AjaykumarArulrajakumar/data-analyst-portfolio/tree/main/03-case-studies"
 },
 {
  "slug": "food-delivery",
  "key": "food",
  "short": "Food delivery",
  "title": "Food Delivery: The On-Time Promise",
  "tag": "Food & Q-commerce",
  "dataLabel": "Real data plus synthetic store data",
  "synthetic": true,
  "signature": "Hypothesis testing and feature engineering",
  "problem": "Food and quick-commerce delivery now compete on minutes, and every late order costs a refund or a customer. This is the Domino's chapter, in data: which stage, distance and rider factors break the promise.",
  "result": "Riders rated below 4.5 take <b>35.0 minutes vs 24.4</b> for everyone else (Welch t-test p < 0.001, Cohen's d = 1.33). In store-level data, the 30-minute promise breaks on distance and dispatch: 83% of 4 to 6 km orders arrive late, and dispatch wait triples at peak hours.",
  "dataset": {
   "note": "45,593 real Indian food delivery orders with rider details and coordinates, plus 30,000 synthetic store orders with time split by stage.",
   "source": "Public Kaggle food-delivery dataset (45,593 Indian orders)",
   "url": null
  },
  "tools": [
   "Geospatial feature engineering",
   "Hypothesis testing",
   "Funnel decomposition",
   "Python (pandas, SciPy)",
   "Unit-economics recommendation"
  ],
  "tone": "navy",
  "method": [
   "Haversine distance from raw coordinates, written in SQL",
   "Removed 431 orders over 30 km as coordinate errors",
   "Delivery time by distance, rider rating, age and vehicle",
   "Welch t-test and effect size on the rating gap",
   "Stage split: prep, dispatch wait and road time",
   "Late rate by hour, weekday, distance band and weather"
  ],
  "findings": [
   {
    "label": "Riders below 4.5 vs 4.5 and above",
    "value": "35.0 vs 24.4 min"
   },
   {
    "label": "Under 5 km vs 10 to 15 km",
    "value": "22.1 vs 29.9 min"
   },
   {
    "label": "Motorcycle vs scooter",
    "value": "27.6 vs 24.5 min"
   },
   {
    "label": "Late rate under 2 km vs 4 to 6 km (synthetic)",
    "value": "25% vs 83%"
   },
   {
    "label": "Dispatch wait, peak vs off-peak (synthetic)",
    "value": "8.4 vs 3.7 min"
   },
   {
    "label": "Road time per km, clear vs heavy rain (synthetic)",
    "value": "3.12 vs 5.52 min"
   }
  ],
  "charts": [
   {
    "file": "/charts/p1_dist.webp",
    "caption": "The promise breaks beyond about 4 km"
   },
   {
    "file": "/charts/p1_stage.webp",
    "caption": "Late orders lose time on the road and waiting for dispatch"
   }
  ],
  "code": [
   "p1_food_delivery.sql",
   "p1_stats_charts.py",
   "p1_food_delivery_results.txt"
  ],
  "recommendations": [
   "Cap the promised radius at about 4 km at peak, or quote a longer time beyond it.",
   "Add rider capacity for 1pm and 7 to 9pm, when dispatch wait triples.",
   "Switch to a weather-adjusted promise when it rains.",
   "Test coaching for riders rated below 4.5, then measure whether times improve."
  ],
  "caveat": "The rating gap is correlation, not proof of cause: slow deliveries may earn low ratings. The synthetic store file runs slow (68% late), so its store ranking is not used.",
  "repo": "https://github.com/AjaykumarArulrajakumar/data-analyst-portfolio/tree/main/03-case-studies"
 }
];

/** The eight featured case studies (Aj, Dec 14). Supplier scorecard stays in the repo but off the site. */
const FEATURED = ["shopnest", "ai-review-triage", "n8n-sales-funnel", "ai-rca-assistant", "payments-churn", "airline-cascade", "retail-inventory", "food-delivery"];
export const projects = allProjects.filter((p) => FEATURED.includes(p.slug));

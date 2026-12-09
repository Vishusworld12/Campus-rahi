import type { Programme } from "./types";
import { COLLEGES } from "./colleges";

/**
 * Programme catalogues per institution (keyed by college slug).
 * ONLY programmes/branches listed on each institution's official site
 * (researched 9 Dec 2026). A programme offered by several institutions
 * appears under each with that institution's own fees/eligibility —
 * never copied across institutions.
 *
 * Fee figures marked "official" come from the institution's own fee pages/PDFs.
 * Where a university prices by merit band or domicile, the official range is
 * shown. Where no official figure exists we show none ("Fee information not
 * yet verified" in the UI) — aggregator estimates are marked "aggregator".
 */
export const PROGRAMMES: Record<string, Programme[]> = {
  "shivalik-university": [
    {
      slug: "btech",
      name: "B.Tech",
      level: "UG",
      stream: "engineering",
      school: "School of Engineering & Emerging Technology",
      duration: "4 years",
      semesters: 8,
      mode: "Full-time on campus",
      eligibility: "10+2 with Physics & Mathematics; admission via official portal counselling",
      annualFee: "₹1,83,000 (CSE group) / ₹1,24,000 (ECE, Mechanical, Civil)",
      feeSource: "official",
      feeNote: "Official 2026-27 fee structure on sudoon.ac.in",
      lateralEntry: true,
      branches: [
        { slug: "cse", name: "Computer Science Engineering (CSE)", note: "Specialisations: AI & ML, Data Science, Cyber Security, Full Stack Development" },
        { slug: "cse-ai-ml", name: "CSE (AI & Machine Learning)" },
        { slug: "cse-data-science", name: "CSE (Data Science)" },
        { slug: "ece", name: "Electronics & Communication Engineering", note: "EV Technology, Embedded Systems & IoT, VLSI Design & Semiconductor Technology, AI & IoT, Advanced Communication Systems" },
        { slug: "mechanical", name: "Mechanical Engineering", note: "Robotics & Automation, Additive Manufacturing, Drone Technology, Renewable Energy & Energy Storage" },
        { slug: "civil", name: "Civil Engineering", note: "Structural, Transportation, Environmental" },
      ],
      careers: ["Software engineer", "Core engineering roles", "Data/AI roles", "Higher studies (M.Tech/GATE)"],
      sourceUrl: "https://sudoon.ac.in/school-of-engineering",
    },
    {
      slug: "bpharm",
      name: "B.Pharm",
      level: "UG",
      stream: "pharmacy",
      school: "School of Pharmaceutical Sciences",
      duration: "4 years",
      semesters: 8,
      eligibility: "10+2 with PCM/PCB as per PCI norms",
      annualFee: "₹1,03,400",
      feeSource: "official",
      branches: [],
      note: "PCI-approved. GPAT prep, pharmacovigilance/QbD/regulatory-affairs certifications, CDRI Lucknow animal-handling certification.",
      careers: ["Pharma industry QA/QC", "Regulatory affairs", "Hospital pharmacist", "GPAT → M.Pharm"],
      sourceUrl: "https://sudoon.ac.in/school-of-pharmaceutical-sciences",
    },
    {
      slug: "bba",
      name: "BBA",
      level: "UG",
      stream: "management",
      school: "School of Management & Commerce",
      duration: "3 years",
      semesters: 6,
      eligibility: "10+2 in any stream",
      annualFee: "₹82,500",
      feeSource: "official",
      branches: [
        { slug: "digital-marketing", name: "Digital Marketing" },
        { slug: "business-analytics", name: "Business Analytics" },
        { slug: "fintech", name: "FinTech" },
      ],
      careers: ["Business analyst", "Marketing & sales", "Banking", "MBA route"],
      sourceUrl: "https://sudoon.ac.in/school-of-management",
    },
    {
      slug: "mba",
      name: "MBA",
      level: "PG",
      stream: "management",
      school: "School of Management & Commerce",
      duration: "2 years",
      semesters: 4,
      eligibility: "Graduation in any discipline",
      annualFee: "₹2,10,000",
      feeSource: "official",
      branches: [
        { slug: "digital-marketing", name: "Digital Marketing" },
        { slug: "business-analytics", name: "Business Analytics" },
        { slug: "fintech", name: "FinTech" },
      ],
      note: "IIM Sirmaur certification & mentorship tie-up.",
      careers: ["Management roles", "Consulting", "FinTech & analytics"],
      sourceUrl: "https://sudoon.ac.in/school-of-management",
    },
    {
      slug: "bca",
      name: "BCA",
      level: "UG",
      stream: "computer-applications",
      school: "School of Computer Applications",
      duration: "3 years",
      semesters: 6,
      eligibility: "10+2 in any stream (mathematics preferred)",
      annualFee: "₹82,500",
      feeSource: "official",
      branches: [
        { slug: "ai-genai", name: "AI & Generative AI", note: "In association with Samatrix" },
        { slug: "digital-marketing", name: "Digital Marketing" },
      ],
      careers: ["Software developer", "Cloud/DevOps", "IT analyst", "MCA route"],
      sourceUrl: "https://sudoon.ac.in/school-of-computing-applications",
    },
    {
      slug: "bsc-agriculture",
      name: "B.Sc (Hons.) Agriculture",
      level: "UG",
      stream: "agriculture",
      school: "School of Agricultural Sciences",
      duration: "4 years",
      semesters: 8,
      eligibility: "10+2 with PCB/PCM/Agriculture",
      annualFee: "₹79,750",
      feeSource: "official",
      branches: [],
      note: "8+ labs and 11+ farm units — hydroponics, apiculture, dairy, mushroom unit, polyhouse, precision farming.",
      careers: ["Agri-tech companies", "Food processing", "Banking (AO)", "Research (ICAR route)"],
      sourceUrl: "https://sudoon.ac.in/school-of-agricultural-studies",
    },
    {
      slug: "btech-lateral",
      name: "B.Tech (Lateral Entry)",
      level: "UG",
      stream: "engineering",
      school: "School of Engineering & Emerging Technology",
      duration: "3 years",
      semesters: 6,
      eligibility: "Engineering diploma holders; documents per official admission checklist",
      feeSource: "official",
      feeNote: "As per branch fee of the regular B.Tech programme",
      branches: [],
      lateralEntry: true,
      careers: ["Same outcomes as regular B.Tech"],
      sourceUrl: "https://sudoon.ac.in/admissions/admission-process",
    },
  ],

  /* ============ GRAPHIC ERA (DEEMED TO BE) UNIVERSITY — full official catalogue, Dec 2026.
     Fees = official "Intake 2027" pages; tuition/semester at no-scholarship band (merit bands reduce it).
     One-time: admission ₹17–27k + caution ₹5k + other charges ₹21,500/yr. Hostel ₹1.20–2.30L/yr. */
  "graphic-era-university": [
    { slug: "btech-cse", name: "B.Tech CSE", level: "UG", stream: "engineering", school: "Dept of Computer Science & Engineering", duration: "4 years", eligibility: "12th PCM — merit bands from 70% / JEE Main 80%ile / CUET 175; JEE/CUET/GECET", entrance: "JEE Main / CUET / GECET", annualFee: "₹2,50,000/sem tuition (yr 1, no-scholarship band)", totalFee: "₹20,26,345 (course total, no-scholarship band)", feeSource: "official", lateralEntry: true, branches: [
      { slug: "cse", name: "CSE (Core)" }, { slug: "cse-ai-ds", name: "CSE (AI & Data Science)" }, { slug: "cse-ai-ml", name: "CSE (AI & ML)" }, { slug: "cse-cybersecurity", name: "CSE (Cybersecurity)" }, { slug: "cse-iot", name: "CSE (IoT)" }, { slug: "cse-hons", name: "CSE (Hons.)", note: "Hons. tracks in AI & DS, AI & ML, Cybersecurity" }, { slug: "cse-regional", name: "CSE (Regional Language Quota)" },
    ], sourceUrl: "https://geu.ac.in/program" },
    { slug: "btech", name: "B.Tech (other branches)", level: "UG", stream: "engineering", duration: "4 years", eligibility: "12th PCM (PCB for Biotechnology); merit bands / JEE / CUET / GECET", annualFee: "₹1,50,000–1,70,000/sem tuition by branch", totalFee: "₹12.19–13.77 L (course total by branch, no-scholarship band)", feeSource: "official", lateralEntry: true, branches: [
      { slug: "ece", name: "Electronics & Communication Engineering" }, { slug: "vlsi", name: "Electronics Engg (VLSI Design & Technology)" }, { slug: "civil", name: "Civil Engineering", note: "Construction Management, GIS & Remote Sensing stream" }, { slug: "aerospace", name: "Aerospace Engineering" }, { slug: "biotechnology", name: "Biotechnology", note: "Spec.: Sustainable Sciences, Computational & Synthetic Biology" }, { slug: "mechanical", name: "Mechanical Engineering", note: "Incl. (Hons.) Robotics & Automation" }, { slug: "electrical-computer", name: "Electrical & Computer Engineering", note: "Incl. Electric Vehicle specialisation" },
    ], note: "Working-professional 3-yr B.Tech (post-diploma) also offered in Civil (₹6,00,000 total), ECE (₹4,30,513) and Mechanical. 18 lateral-entry B.Tech routes for diploma/B.Sc holders.", sourceUrl: "https://geu.ac.in/program" },
    { slug: "bba", name: "BBA / BBA (Hons.)", level: "UG", stream: "management", duration: "3 years (Hons. 4 years)", eligibility: "12th merit bands from ~70% / CUET ~131", annualFee: "₹1,05,000/sem tuition", totalFee: "₹6,27,950 (3-yr) / ₹8,58,372 (Hons. 4-yr); Global Immersion ₹8,59,750", feeSource: "official", branches: [
      { slug: "general", name: "BBA (Finance / Marketing / HR)" }, { slug: "ai-ds", name: "AI & Data Science" }, { slug: "business-analytics", name: "Business Analytics (Grant Thornton)" }, { slug: "fintech", name: "FinTech (EY)" }, { slug: "entrepreneurship", name: "Entrepreneurship" }, { slug: "aviation", name: "Aviation Management" }, { slug: "hospital-administration", name: "Hospital Administration" }, { slug: "acca", name: "International Finance & Accounting with ACCA" }, { slug: "ecommerce-digital-marketing", name: "E-commerce & Digital Marketing (Hons.)" }, { slug: "event-pr", name: "Event Management & PR" }, { slug: "global-immersion", name: "BBA Global Immersion" },
    ], sourceUrl: "https://geu.ac.in/program" },
    { slug: "bcom", name: "B.Com / B.Com (Hons.)", level: "UG", stream: "commerce", duration: "3 years (Hons. 4 years)", annualFee: "₹90,000/sem tuition", totalFee: "₹5,33,235 (3-yr) / ₹7,28,046 (Hons. 4-yr)", feeSource: "official", branches: [
      { slug: "hons", name: "B.Com (Hons.) / with Research" }, { slug: "accounting-taxation", name: "Accounting, Auditing & Taxation" }, { slug: "banking-finance", name: "Banking & Finance" }, { slug: "acca", name: "International Finance & Accounting with ACCA" }, { slug: "financial-analytics", name: "Financial Analytics & BI (EY)" }, { slug: "us-cpa", name: "with US CPA" }, { slug: "cma", name: "with CMA" },
    ], sourceUrl: "https://geu.ac.in/program" },
    { slug: "bca", name: "BCA", level: "UG", stream: "computer-applications", duration: "3 years (Hons. 4 years)", eligibility: "12th merit bands from 65% / CUET ~125", annualFee: "₹85,000/sem tuition", totalFee: "₹5,04,260 (plain) / ₹5,37,130 (Cyber Security) / ₹5,66,105 (AI & DS) / ₹7,73,485 (Hons. AI & DS with Research, 4-yr)", feeSource: "official", branches: [
      { slug: "general", name: "BCA / BCA (Hons.)" }, { slug: "cyber-security", name: "Cyber Security" }, { slug: "ai-ds", name: "AI & Data Science" }, { slug: "industry-integrated", name: "Industry Integrated" },
    ], sourceUrl: "https://geu.ac.in/program" },
    { slug: "bsc-it", name: "B.Sc IT / B.Sc (Hons.) Computer Science", level: "UG", stream: "computer-applications", duration: "3 years (Hons. 4 years)", totalFee: "₹4,75,760 (B.Sc IT 3-yr) / ₹5,04,260 (Industry Integrated) / ₹6,88,598 (Hons. CS 4-yr)", feeSource: "official", branches: [], sourceUrl: "https://geu.ac.in/program" },
    { slug: "law-integrated", name: "B.A. LL.B. / B.B.A. LL.B. (Hons.)", level: "Integrated", stream: "law", duration: "5 years", eligibility: "12th merit bands from 70%; CLAT considered in bands", annualFee: "₹2,05,700/sem tuition", totalFee: "₹21,45,374 (no-scholarship band)", feeSource: "official", branches: [
      { slug: "ba-llb", name: "B.A. LL.B. (Hons.)" }, { slug: "bba-llb", name: "B.B.A. LL.B. (Hons.)" },
    ], sourceUrl: "https://geu.ac.in/program" },
    { slug: "llb", name: "LL.B. (Hons.)", level: "UG", stream: "law", duration: "3 years", eligibility: "Graduation", branches: [], feeNote: "Fee not published on the official fee index", sourceUrl: "https://geu.ac.in/program" },
    { slug: "bdes", name: "B.Des", level: "UG", stream: "design", school: "School of Design", duration: "4 years", eligibility: "12th min 55–60% / CUET ≥65%ile", annualFee: "₹2,25,000/sem tuition", totalFee: "₹18,23,111", feeSource: "official", branches: [
      { slug: "animation-game", name: "Animation & Game Design" }, { slug: "fashion", name: "Fashion Apparel & Textile" }, { slug: "graphic-visual", name: "Graphic & Visual Communication" }, { slug: "industrial-product", name: "Industrial Product" }, { slug: "interior-spatial", name: "Interior & Spatial Experience" }, { slug: "ux-interaction", name: "UX & Interaction" },
    ], sourceUrl: "https://geu.ac.in/program" },
    { slug: "bsc-design", name: "B.Sc / B.Sc (Hons.) Design", level: "UG", stream: "design", duration: "4 years", annualFee: "₹1,85,000/sem tuition", totalFee: "₹15,07,521 (₹13,21,321 Product & Interior)", feeSource: "official", branches: [
      { slug: "graphic-interaction", name: "Graphic & Interaction" }, { slug: "animation-vfx", name: "Animation & VFX" }, { slug: "product-interior", name: "Product & Interior" }, { slug: "game-design", name: "Game Design" }, { slug: "fashion-apparel", name: "Fashion Apparel & Accessory" },
    ], sourceUrl: "https://geu.ac.in/program" },
    { slug: "bsc-nursing", name: "B.Sc Nursing", level: "UG", stream: "nursing", duration: "4 years", eligibility: "12th PCB merit bands from 70%", annualFee: "₹1,32,000/sem tuition", totalFee: "₹10,68,400", feeSource: "official", branches: [], sourceUrl: "https://geu.ac.in/program" },
    { slug: "bpt", name: "BPT (Physiotherapy)", level: "UG", stream: "medical", duration: "4 years (per official fee table)", annualFee: "₹90,000/sem tuition", totalFee: "₹7,28,046", feeSource: "official", feeNote: "Official fee table shows 4 years; BPT nationally usually runs 4.5 yrs incl. internship — confirm", branches: [], sourceUrl: "https://geu.ac.in/program" },
    { slug: "paramedical", name: "Paramedical & Allied Health (UG)", level: "UG", stream: "medical", duration: "3–4 years by course", totalFee: "₹4,46,310 (BMLT/BMRIT/OT, 3-yr) / ₹6,09,700 (4-yr B.Sc courses) / ₹4,58,850 (Optometry) / ₹5,32,133 (Public Health)", feeSource: "official", branches: [
      { slug: "bmlt", name: "BMLT (Medical Lab Technology)" }, { slug: "bmrit", name: "BMRIT (Radiography & Imaging)" }, { slug: "operation-theatre", name: "B.Sc Operation Theatre" }, { slug: "emergency-trauma", name: "B.Sc Emergency & Trauma Care Tech" }, { slug: "anaesthesia", name: "B.Sc Anaesthesia Tech" }, { slug: "critical-care", name: "B.Sc Critical Care" }, { slug: "respiratory-therapy", name: "B.Sc Respiratory Therapy" }, { slug: "renal-dialysis", name: "B.Sc Renal Dialysis" }, { slug: "cardiac-perfusion", name: "B.Sc Cardiac Perfusion" }, { slug: "optometry", name: "B.Sc Optometry" }, { slug: "medical-microbiology", name: "B.Sc Medical Microbiology" }, { slug: "public-health", name: "B.Sc Public Health" },
    ], sourceUrl: "https://geu.ac.in/program" },
    { slug: "bsc-sciences", name: "B.Sc / B.Sc (Hons.) Sciences", level: "UG", stream: "science", duration: "3 years (Hons. 4 years)", totalFee: "₹4.46–6.89 L by subject (official totals)", feeSource: "official", branches: [
      { slug: "biotechnology", name: "Biotechnology / (Hons.)" }, { slug: "forensic-science", name: "Forensic Science / (Hons.)" }, { slug: "microbiology", name: "Microbiology (Hons.)" }, { slug: "geology", name: "Geology (Hons.)" }, { slug: "food-technology", name: "Food Technology / (Hons.)" }, { slug: "nutrition-dietetics", name: "Nutrition & Dietetics / (Hons.)" }, { slug: "clinical-psychology", name: "Clinical Psychology (Hons.) / with Research" }, { slug: "aeronautics", name: "Aeronautics (3-yr)" },
    ], sourceUrl: "https://geu.ac.in/program" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture", level: "UG", stream: "agriculture", duration: "4 years", annualFee: "₹80,000/sem tuition", totalFee: "₹6,49,150", feeSource: "official", branches: [], sourceUrl: "https://geu.ac.in/program" },
    { slug: "ba", name: "B.A. / B.A. (Hons.)", level: "UG", stream: "arts", duration: "3 years (Hons. 4 years)", annualFee: "₹39,700/sem tuition (plain B.A.)", totalFee: "Economics ₹4,85,364 • English ₹3,55,490 • Political Science ₹3,55,490 • Psychology ₹3,88,360–5,30,803 • Social Welfare ₹3,57,437 (official)", feeSource: "official", branches: [
      { slug: "economics", name: "Economics (Hons.)" }, { slug: "english", name: "English (Hons.)" }, { slug: "political-science", name: "Political Science (Hons. / with Research)" }, { slug: "psychology", name: "Psychology / (Hons.)" }, { slug: "sociology", name: "Sociology (Hons.)" }, { slug: "social-welfare", name: "Social Welfare" }, { slug: "civil-services", name: "B.A. with Civil Services Exam Prep" },
    ], sourceUrl: "https://geu.ac.in/program" },
    { slug: "bhm", name: "Bachelor of Hotel Management", level: "UG", stream: "hotel-management", duration: "4 years (B.Sc HM 3 years)", eligibility: "12th min 55%", annualFee: "₹90,000/sem tuition", totalFee: "₹7,22,057 (BHM) / ₹5,29,340 (B.Sc HM)", feeSource: "official", branches: [], sourceUrl: "https://geu.ac.in/program" },
    { slug: "diploma-hm", name: "Diploma in Hotel Management (Industry Integrated)", level: "Diploma", stream: "hotel-management", duration: "2 years (1 academic + 1 industry)", eligibility: "10+2 any stream 50% (45% reserved)", branches: [], feeNote: "Fee not published", sourceUrl: "https://geu.ac.in/program" },
    { slug: "ccho", name: "Certificate Course in Hotel Operations", level: "Certificate", stream: "hotel-management", duration: "1 year", eligibility: "Graduation", totalFee: "₹79,800", feeSource: "official", branches: [], sourceUrl: "https://geu.ac.in/program" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years", eligibility: "Graduation bands; CAT/XAT ≥60%ile or MAT/CMAT ≥85%ile minimum band; GECET accepted", annualFee: "₹2,55,000/sem tuition", totalFee: "₹9,86,100 (Global Immersion ₹11,95,100)", feeSource: "official", branches: [
      { slug: "general", name: "MBA (Core)" }, { slug: "business-analytics", name: "Business Analytics (Grant Thornton)" }, { slug: "impact", name: "MBA (IMPACT)" }, { slug: "ai-ds", name: "MBA AI & Data Science" }, { slug: "global-immersion", name: "MBA Global Immersion" },
    ], sourceUrl: "https://geu.ac.in/program" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", duration: "2 years", annualFee: "₹1,10,000/sem tuition", totalFee: "₹4,25,600 (plain) / ₹4,63,600 (AI & DS or Cyber Security)", feeSource: "official", branches: [
      { slug: "general", name: "MCA (Core)" }, { slug: "ai-ds", name: "AI & Data Science" }, { slug: "cyber-security", name: "Cyber Security" },
    ], sourceUrl: "https://geu.ac.in/program" },
    { slug: "mtech", name: "M.Tech", level: "PG", stream: "engineering", duration: "2 years", totalFee: "CSE ₹5,41,500 • CSE AI&DS ₹5,79,500 • VLSI ₹3,12,550 • Biotech ₹3,12,550 • Structural ₹2,71,700 • CAD/CAM ₹2,71,700 • Geo-Informatics ₹2,71,700 (official)", feeSource: "official", branches: [
      { slug: "cse", name: "CSE" }, { slug: "cse-ai-ds", name: "CSE with AI & Data Science" }, { slug: "vlsi", name: "VLSI System Design" }, { slug: "biotechnology", name: "Biotechnology" }, { slug: "ev-technology", name: "Electric Vehicle Technology", note: "Official fee-page title conflicts (says Environmental Engineering) — flagged" }, { slug: "structural", name: "Structural Engineering (+ working professionals)" }, { slug: "cad-cam", name: "CAD/CAM" }, { slug: "geo-informatics", name: "Geo-Informatics" },
    ], sourceUrl: "https://geu.ac.in/fee" },
    { slug: "msc", name: "M.Sc", level: "PG", stream: "science", duration: "2 years (1-yr NEP variants in some subjects)", annualFee: "₹65,000/sem tuition (most)", totalFee: "₹2.15–3.30 L by subject (official)", feeSource: "official", branches: [
      { slug: "biotechnology", name: "Biotechnology", note: "Also 1-yr variant ₹1,42,500" }, { slug: "bioinformatics", name: "Bioinformatics" }, { slug: "forensic-science", name: "Forensic Science" }, { slug: "food-technology", name: "Food Technology" }, { slug: "foods-nutrition", name: "Foods & Nutrition" }, { slug: "microbiology", name: "Microbiology" }, { slug: "biochemistry", name: "Biochemistry" }, { slug: "environmental-science", name: "Environmental Science" }, { slug: "applied-geology", name: "Applied Geology" }, { slug: "it", name: "IT" }, { slug: "chemistry", name: "Chemistry (Inorganic / Organic)", note: "Fee not published" },
    ], sourceUrl: "https://geu.ac.in/fee" },
    { slug: "ma", name: "M.A.", level: "PG", stream: "arts", duration: "2 years", totalFee: "~₹2.50–2.53 L by subject (official)", feeSource: "official", branches: [
      { slug: "english", name: "English", note: "Also 1-yr variant ₹1,23,500" }, { slug: "economics", name: "Economics" }, { slug: "political-science", name: "Political Science" }, { slug: "sociology", name: "Sociology", note: "Fee not published" }, { slug: "applied-psychology", name: "Applied Psychology" }, { slug: "physiotherapy", name: "M.A. Physiotherapy" },
    ], sourceUrl: "https://geu.ac.in/fee" },
    { slug: "mcom", name: "M.Com", level: "PG", stream: "commerce", duration: "2 years", branches: [], feeNote: "Fee not published", sourceUrl: "https://geu.ac.in/program" },
    { slug: "llm", name: "LL.M.", level: "PG", stream: "law", duration: "1 year", eligibility: "Law graduation", totalFee: "₹2,16,030", feeSource: "official", branches: [], sourceUrl: "https://geu.ac.in/fee" },
    { slug: "mhm", name: "Master in Hotel Management", level: "PG", stream: "hotel-management", duration: "2 years", totalFee: "₹1,93,800", feeSource: "official", branches: [], sourceUrl: "https://geu.ac.in/fee" },
    { slug: "mdes", name: "M.Des / M.Sc Design", level: "PG", stream: "design", duration: "2 years", eligibility: "Graduation ≥60%", annualFee: "₹1,95,000/sem tuition (M.Des)", totalFee: "M.Des ₹7,50,500 • M.Sc Design ₹6,25,100–7,18,200", feeSource: "official", branches: [
      { slug: "design-futures", name: "Design Futures" }, { slug: "fashion", name: "Fashion Apparel & Textile" }, { slug: "graphic-visual", name: "Graphic & Visual Communication" }, { slug: "industrial-product", name: "Industrial Product" }, { slug: "interior-spatial", name: "Interior & Spatial Experience" }, { slug: "ux-interaction", name: "UX & Interaction" },
    ], sourceUrl: "https://geu.ac.in/program" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", duration: "Per UGC regulations", eligibility: "Master's 55% or 4-yr UG 75%; NET/GATE exempt from written test, others online MCQ + interview", branches: [], note: "27 disciplines: Aerospace, Bioinformatics, Biosciences, Forensic Sciences, Biotechnology, Chemistry, Civil, Commerce, Computer Application, CSE, Electrical, ECE, Environmental Science, Food Technology, Hotel Management, Economics, English, Political Science, Psychology, Sociology, Management Studies, Mathematics, Mechanical, Microbiology, Geology, Petroleum Engg, Physics. Fellowships ₹32–36k/month; fees not published.", sourceUrl: "https://geu.ac.in/program/phd" },
  ],

  /* ============ GRAPHIC ERA HILL UNIVERSITY (Dehradun campus) — full official catalogue, Dec 2026.
     Band-based fees ("Intake 2027"): Year-1 net payable, All-India quota, best-scholarship→no-scholarship.
     Separate lower Uttarakhand/hill-state fee on 50% of seats. Admission strictly on qualifying-exam merit. */
  "graphic-era-hill-university": [
    { slug: "btech-cse", name: "B.Tech CSE / AI & Data Science", level: "UG", stream: "engineering", duration: "4 years", eligibility: "12th PCM 60–95% bands / JEE Main ≥75–97.5%ile / CUET 110–178", annualFee: "Yr 1 ₹2.77–3.94 L (band-based, official)", totalFee: "₹12.24–16.94 L (band-based)", feeSource: "official", branches: [
      { slug: "cse", name: "CSE (Core)" }, { slug: "cse-hons-ai-ds", name: "CSE (Hons.) AI & Data Science" }, { slug: "cse-hons-ml-ai", name: "CSE (Hons.) ML & AI" }, { slug: "cse-hons-cybersecurity", name: "CSE (Hons.) Cybersecurity" }, { slug: "cse-iot", name: "CSE (IoT)" }, { slug: "ai-ds", name: "B.Tech AI & Data Science" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/ug/" },
    { slug: "btech", name: "B.Tech (Civil / Mechanical / ECE)", level: "UG", stream: "engineering", duration: "4 years", annualFee: "Yr 1 ₹1.48–2.57 L (band-based)", totalFee: "₹6.20–11.0 L (band-based by branch)", feeSource: "official", lateralEntry: true, branches: [
      { slug: "civil", name: "Civil Engineering", note: "Also GIS & Remote Sensing, Construction Mgmt; working-professionals route for diploma holders" }, { slug: "mechanical", name: "Mechanical Engineering", note: "Hons. Robotics & Automation, (Hons) Automobile; minors in CSE/Aerospace" }, { slug: "ece", name: "ECE", note: "Embedded Systems & Robotics, IoT, VLSI Design & Technology" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/ug/" },
    { slug: "bca", name: "BCA", level: "UG", stream: "computer-applications", duration: "3 years", eligibility: "12th ≥65% bands / CUET", totalFee: "₹3.50–4.19 L (plain) / ₹3.79–4.48 L (AI & DS, Cyber Security)", feeSource: "official", branches: [
      { slug: "general", name: "BCA / Industry Integrated" }, { slug: "ai-ds", name: "BCA with AI & DS / (Hons.) AI & DS" }, { slug: "cyber-security", name: "BCA (Hons.) Cyber Security" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/ug/" },
    { slug: "bsc-it", name: "B.Sc IT", level: "UG", stream: "computer-applications", duration: "3 years", totalFee: "₹3.21–3.96 L (band-based)", feeSource: "official", branches: [{ slug: "industry-integrated", name: "Industry Integrated" }], sourceUrl: "https://gehu.ac.in/dehradun/level/ug/" },
    { slug: "bba", name: "BBA / BBA (Hons.)", level: "UG", stream: "management", duration: "3 years (Hons. 4 years)", eligibility: "12th ≥60% / CUET ≥110", totalFee: "₹3.58–4.85 L (3-yr) / ₹4.95–6.65 L (Hons. 4-yr)", feeSource: "official", branches: [
      { slug: "general", name: "BBA (Core)" }, { slug: "ecommerce-digital-marketing", name: "E-commerce & Digital Marketing" }, { slug: "ai-ds", name: "AI & Data Science" }, { slug: "entrepreneurship", name: "Entrepreneurship" }, { slug: "airport-airline", name: "Airport & Airline Management" }, { slug: "business-analytics", name: "Business Analytics" }, { slug: "acca", name: "International Finance & Accounting with ACCA", note: "+₹22k/sem" }, { slug: "hospital-administration", name: "Hons. Hospital Administration" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/ug/" },
    { slug: "bcom", name: "B.Com (Hons.)", level: "UG", stream: "commerce", duration: "4 years (CPA variant 3 years)", totalFee: "₹4.55–5.94 L (Hons.) / ₹3.29–4.33 L (CPA 3-yr, +₹25k/sem CPA fee)", feeSource: "official", branches: [
      { slug: "hons", name: "B.Com (Hons.) / with Research" }, { slug: "acca", name: "International Finance & Accounting with ACCA UK" }, { slug: "cma", name: "Corporate Accounting & Financial Analysis with CMA US" }, { slug: "accounting-taxation", name: "Accounting, Auditing & Taxation" }, { slug: "banking-finance", name: "Banking & Finance" }, { slug: "cpa", name: "Corporate Public Accountant (CPA, 3-yr)" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/ug/" },
    { slug: "bvoc", name: "B.Voc Accounting & Finance (BFSI)", level: "UG", stream: "commerce", duration: "3 years", branches: [], feeNote: "Fee not published", sourceUrl: "https://gehu.ac.in/dehradun/bfsi/" },
    { slug: "bsc-sciences", name: "B.Sc / B.Sc (Hons.) Sciences", level: "UG", stream: "science", duration: "3–4 years", eligibility: "12th ≥60% / CUET ≥110", totalFee: "₹2.73–3.33 L (3-yr) / ₹3.76–4.57 L (Hons. 4-yr)", feeSource: "official", branches: [
      { slug: "mathematics", name: "Mathematics (Hons.) / with Research" }, { slug: "physics", name: "Physics (Hons.) / with Research" }, { slug: "chemistry", name: "Chemistry / (Hons.)" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/ug/" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture", level: "UG", stream: "agriculture", duration: "4 years", branches: [], feeNote: "Official fee page renders client-side only — figure not verified", sourceUrl: "https://gehu.ac.in/dehradun/agriculture/" },
    { slug: "law-integrated", name: "BA LL.B / BBA LL.B (Integrated)", level: "Integrated", stream: "law", duration: "5 years", totalFee: "₹8.56–10.0 L (band-based)", feeSource: "official", branches: [
      { slug: "ba-llb", name: "BA LL.B" }, { slug: "bba-llb", name: "BBA LL.B" },
    ], note: "BCI-approved; no standalone LL.B at the Dehradun campus.", sourceUrl: "https://gehu.ac.in/dehradun/law/" },
    { slug: "bpharm", name: "B.Pharma", level: "UG", stream: "pharmacy", duration: "4 years", totalFee: "₹7.16–7.86 L (band-based)", feeSource: "official", branches: [], sourceUrl: "https://gehu.ac.in/dehradun/level/ug/" },
    { slug: "ba", name: "BA English / (Hons.)", level: "UG", stream: "arts", duration: "3–4 years", totalFee: "₹2.37–3.20 L (3-yr) / ₹3.28–4.39 L (Hons. 4-yr)", feeSource: "official", branches: [], sourceUrl: "https://gehu.ac.in/dehradun/level/ug/" },
    { slug: "ba-jmc", name: "BA Journalism & Mass Communication", level: "UG", stream: "arts", duration: "3 years", totalFee: "₹3.38–4.31 L (band-based)", feeSource: "official", branches: [], sourceUrl: "https://gehu.ac.in/dehradun/level/ug/" },
    { slug: "bdes", name: "B.Des", level: "UG", stream: "design", duration: "4 years", totalFee: "Fashion ₹4.40–6.81 L • Animation & Gaming ₹3.94–6.69 L • UX ₹8.40–11.62 L (band-based)", feeSource: "official", branches: [
      { slug: "fashion", name: "Fashion Design" }, { slug: "animation-gaming", name: "Animation & Gaming" }, { slug: "ux-interaction", name: "UX & Interaction Design" }, { slug: "interior", name: "Interior Design", note: "Fee page not published" }, { slug: "product", name: "Product Design", note: "Fee page not published" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/ug/" },
    { slug: "bsc-animation", name: "B.Sc Animation & Gaming / BFA", level: "UG", stream: "design", duration: "3 years (BFA 4 years)", totalFee: "₹3.63–4.52 L (B.Sc) / ₹3.84–6.14 L (BFA)", feeSource: "official", branches: [
      { slug: "animation-gaming", name: "B.Sc Animation & Gaming" }, { slug: "bfa", name: "BFA (Fine Arts)" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/ug/" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years", eligibility: "Graduation bands or CAT/XAT/MAT/CMAT", totalFee: "₹5.29–7.12 L (band-based)", feeSource: "official", branches: [
      { slug: "ai-ds", name: "AI & Data Science" }, { slug: "business-analytics", name: "Business Analytics" }, { slug: "hrm", name: "HRM" }, { slug: "logistics-scm", name: "Logistics & Supply Chain" }, { slug: "marketing", name: "Marketing" }, { slug: "hospital-administration", name: "Hospital Administration" }, { slug: "finance", name: "Finance" }, { slug: "it", name: "IT" }, { slug: "international-business", name: "International Business" }, { slug: "agribusiness", name: "Agribusiness Management", note: "Fee page renders client-side only" }, { slug: "fashion", name: "MBA Fashion Management", note: "₹1.49–2.64 L total; eligibility 4-yr BFA/BVA" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/pg/" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", duration: "2 years", totalFee: "₹3.31–3.72 L (plain) / ₹3.50–3.91 L (AI & DS)", feeSource: "official", branches: [
      { slug: "general", name: "MCA (Core)" }, { slug: "ai-ds", name: "AI & Data Science" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/pg/" },
    { slug: "pg-arts-commerce", name: "M.Com / M.A.", level: "PG", stream: "arts", duration: "2 years", totalFee: "M.Com ₹1.69–2.27 L • MA English ₹1.73–2.41 L • MA JMC ₹1.88–2.52 L (band-based)", feeSource: "official", branches: [
      { slug: "mcom", name: "M.Com" }, { slug: "english", name: "MA English" }, { slug: "jmc", name: "MA Journalism & Mass Communication" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/pg/" },
    { slug: "llm", name: "LL.M", level: "PG", stream: "law", annualFee: "Yr 1 ₹1.06–1.29 L (band-based)", feeSource: "official", branches: [], note: "Duration not stated on the official page.", sourceUrl: "https://gehu.ac.in/dehradun/level/pg/" },
    { slug: "mpharm", name: "M.Pharm (Pharmaceutics)", level: "PG", stream: "pharmacy", duration: "2 years", totalFee: "₹2.01–2.52 L (band-based)", feeSource: "official", branches: [], sourceUrl: "https://gehu.ac.in/dehradun/level/pg/" },
    { slug: "msc", name: "M.Sc", level: "PG", stream: "science", duration: "2 years", totalFee: "Physics ₹1.78–2.17 L • Data Science & Statistics ₹1.77–2.16 L • Agronomy/Horticulture ₹1.93–2.43 L • Genetics & Plant Breeding ₹2.16–2.71 L (band-based)", feeSource: "official", branches: [
      { slug: "physics", name: "Physics" }, { slug: "data-science-statistics", name: "Data Science & Statistics" }, { slug: "environmental-science", name: "Environmental Science", note: "No fee page" }, { slug: "agronomy", name: "Agronomy" }, { slug: "horticulture", name: "Horticulture (Vegetable Sciences)" }, { slug: "genetics-plant-breeding", name: "Genetics & Plant Breeding" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/pg/" },
    { slug: "msc-animation", name: "M.Sc Animation & Multimedia / MFA", level: "PG", stream: "design", duration: "2 years", eligibility: "4-yr BFA/BVA ≥60%", totalFee: "₹1.39–2.46 L (M.Sc) / ₹1.25–2.32 L (MFA)", feeSource: "official", branches: [
      { slug: "animation-multimedia", name: "M.Sc Animation & Multimedia" }, { slug: "mfa", name: "MFA" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/pg/" },
    { slug: "diploma-engineering", name: "Diploma in Engineering", level: "Diploma", stream: "engineering", duration: "3 years", totalFee: "₹2,25,103 (+₹17k admission)", feeSource: "official", branches: [
      { slug: "cse", name: "CSE" }, { slug: "civil", name: "Civil" }, { slug: "mechanical", name: "Mechanical" }, { slug: "automobile", name: "Automobile" },
    ], sourceUrl: "https://gehu.ac.in/dehradun/level/diploma/" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", duration: "Per UGC regulations", eligibility: "Master's ≥55%/CGPA 5.5 (50%/5.0 SC-ST); GATE/NET/SLET or university test + interview", branches: [], note: "15 disciplines: CSE, ECE, Mechanical, Management Studies, English, Commerce, Fashion Design, Visual Arts, Physics, Mathematics, Media & Mass Communication, Chemistry, Environmental Sciences, Pharmacy, Law. Fees not published.", sourceUrl: "https://gehu.ac.in/dehradun/research/doctoral-programs/" },
  ],

  /* ============ UPES DEHRADUN — full official catalogue (2026-27 cycle), Dec 2026.
     Per-programme fee table sits behind an interactive filter and could not be extracted;
     only static official figures are shown. Application fee ₹1,750. */
  "upes-dehradun": [
    { slug: "btech-cse", name: "B.Tech CSE", level: "UG", stream: "engineering", school: "School of Computer Science", duration: "4 years", eligibility: "10+2 50% with PCM 50%", entrance: "UPESEAT / JEE Main / Board merit / SAT / CUET", annualFee: "₹5,16,600 (1st year, official)", feeSource: "official", branches: [
      { slug: "ai-ml", name: "AI & ML" }, { slug: "data-science", name: "Data Science" }, { slug: "big-data", name: "Big Data Engineering" }, { slug: "cloud-computing", name: "Cloud Computing & Virtualization" }, { slug: "cyber-security", name: "Cyber Security & Digital Forensics" }, { slug: "devops", name: "DevOps" }, { slug: "full-stack", name: "Full Stack Development" }, { slug: "iot", name: "IoT" }, { slug: "graphics-gaming", name: "Graphics & Gaming" }, { slug: "core", name: "Core CS" },
    ], note: "Also: B.Tech CS & Economics, B.Tech CSE (Immersive Technologies), B.Tech Mathematics & Computing (70% X/XII + PCM), B.Tech Robotics, AI & Autonomous Systems.", sourceUrl: "https://www.upes.ac.in/school-of-computer-science" },
    { slug: "btech-engineering", name: "B.Tech (School of Advanced Engineering)", level: "UG", stream: "engineering", school: "School of Advanced Engineering", duration: "4 years", eligibility: "10+2 50% with PCM 50%", entrance: "UPESEAT / JEE Main / Board merit / SAT / CUET", annualFee: "Applied Petroleum ₹4,59,000; Chemical/Mechanical/Electrical ₹3,01,000 (1st year, official)", feeSource: "official", lateralEntry: true, branches: [
      { slug: "applied-petroleum", name: "Applied Petroleum Engineering", note: "Renewable Energy Systems & Storage, Gas Engineering Informatics, Intelligent Petroleum Systems" }, { slug: "aerospace", name: "Aerospace Engineering", note: "Defence Technology, Avionics, Space Technology" }, { slug: "chemical", name: "Chemical Engineering", note: "RE Systems & Storage, Refining & Petrochemicals, Intelligent Process Engg" }, { slug: "mechanical", name: "Mechanical Engineering", note: "Advanced Manufacturing, RE Systems & Storage, Mechatronics, Automotive" }, { slug: "civil", name: "Civil Engineering", note: "Transportation Infrastructure, Environmental Engg, Smart Infrastructure" }, { slug: "electrical", name: "Electrical Engineering", note: "E-Mobility & Intelligent Systems, Smart Grid & Energy Systems" }, { slug: "electronics-computer", name: "Electronics & Computer Engineering", note: "Microelectronics, Communication Technology, AI & ML Applications" }, { slug: "fire-safety", name: "Fire & Safety Engineering" }, { slug: "sustainability", name: "Sustainability Engineering" }, { slug: "semiconductor-vlsi", name: "Semiconductor, VLSI & AI Hardware" }, { slug: "robotics-automation", name: "Intelligent Robotics & Automation" }, { slug: "smart-manufacturing", name: "Smart Manufacturing & Industrial Intelligence" },
    ], note: "Global Pathway 2+2 variants (Queensland/Aberdeen/Edinburgh) for Chemical, Electrical, Mechanical, Civil, Applied Petroleum. Lateral entry: B.Tech only, into 3rd semester — 3-yr engg diploma ≥60%, ≤10% batch, written test + PI, no branch change.", sourceUrl: "https://www.upes.ac.in/school-of-advanced-engineering" },
    { slug: "btech-health", name: "B.Tech (Health Sciences)", level: "UG", stream: "engineering", school: "School of Health Sciences & Technology", duration: "4 years", branches: [
      { slug: "biotechnology", name: "Biotechnology", note: "Computational Biology & Drug Discovery, Genome Engineering & Precision Therapeutics" }, { slug: "biomedical", name: "Biomedical Engineering", note: "Biomedical Robotics, Biomanufacturing & Regenerative Engg" }, { slug: "food-technology", name: "Food Technology", note: "Food Innovation & Smart Processing, Food Packaging & Shelf Life Engg" }, { slug: "bioinformatics", name: "Bioinformatics", note: "AI & Computational Biology, Health Informatics & Precision Medicine" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-health-sciences-and-technology" },
    { slug: "bsc-hons-cs", name: "B.Sc (Hons.) Computer Science", level: "UG", stream: "computer-applications", school: "School of Computer Science", duration: "3+1 years (NEP)", branches: [
      { slug: "ai-ml", name: "AI & ML" }, { slug: "cyber-security", name: "Cyber Security & Digital Forensics" }, { slug: "data-science", name: "Data Science" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-computer-science" },
    { slug: "bca", name: "BCA (Hons.)", level: "UG", stream: "computer-applications", school: "School of Computer Science", duration: "3 years", branches: [
      { slug: "data-science", name: "Data Science" }, { slug: "ai-ml", name: "AI & ML" }, { slug: "cyber-security", name: "Cyber Security & Digital Forensics" }, { slug: "cloud-devops", name: "Cloud and DevOps" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-computer-science" },
    { slug: "bsc-sciences", name: "B.Sc (Hons.) Sciences", level: "UG", stream: "science", school: "School of Advanced Engineering", duration: "3+1 years (NEP)", branches: [
      { slug: "chemistry", name: "Chemistry", note: "Polymer, Industrial" }, { slug: "physics", name: "Physics", note: "Astronomy & Astrophysics, Material Science & Nanotech, Computational Physics" }, { slug: "mathematics", name: "Mathematics", note: "Pure, Applied" }, { slug: "geology", name: "Geology", note: "Geo-Informatics" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-advanced-engineering" },
    { slug: "bba", name: "BBA", level: "UG", stream: "management", school: "School of Business", duration: "3 years (4-yr pathway also shown)", entrance: "UPESMET-UG / UGAT / CUET / Board merit", annualFee: "₹3,74,000 (1st year, official)", feeSource: "official", branches: [
      { slug: "core", name: "Core (Marketing / Finance / HR / Operations)" }, { slug: "healthcare", name: "Healthcare Management" }, { slug: "data-science-ai", name: "Data Science & AI (EY)" }, { slug: "oil-gas", name: "Oil & Gas Marketing" }, { slug: "analytics-big-data", name: "Analytics & Big Data" }, { slug: "digital-business", name: "Digital Business" }, { slug: "logistics", name: "Logistics Management" }, { slug: "aviation", name: "Aviation Management" }, { slug: "events-pr", name: "Events, PR & Corporate Communications" }, { slug: "foreign-trade", name: "Foreign Trade" }, { slug: "green-energy", name: "Green Energy & Sustainability" },
    ], note: "Global Pathway 2+1 & 2+2 options (NTU/Essex/Queensland/Bond/Goldsmiths).", sourceUrl: "https://www.upes.ac.in/school-of-business" },
    { slug: "bcom-hons", name: "B.Com (Hons.)", level: "UG", stream: "commerce", school: "School of Business", duration: "3+1 years", branches: [
      { slug: "general", name: "General" }, { slug: "accounting-finance", name: "Accounting & Finance (EY)" }, { slug: "banking-insurance", name: "Banking & Insurance (EY)" }, { slug: "international-finance", name: "International Finance (EY)" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-business" },
    { slug: "bba-mba", name: "BBA–MBA (Integrated)", level: "Integrated", stream: "management", duration: "5 years", branches: [
      { slug: "marketing", name: "Marketing" }, { slug: "finance", name: "Finance" }, { slug: "hr", name: "HR" }, { slug: "operations", name: "Operations" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-business" },
    { slug: "bcom-mba", name: "B.Com (Hons.)–MBA (Integrated)", level: "Integrated", stream: "commerce", duration: "5 years", branches: [
      { slug: "ecommerce", name: "E-Commerce" }, { slug: "banking-insurance", name: "Banking & Insurance" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-business" },
    { slug: "ba-llb", name: "BA LL.B (Hons.)", level: "Integrated", stream: "law", school: "School of Law", duration: "5 years", entrance: "ULSAT or CLAT/Board (≤20% seats)", branches: [
      { slug: "sports-law", name: "Sports Law" }, { slug: "fashion-law", name: "Fashion Law" }, { slug: "constitutional", name: "Constitutional Law" }, { slug: "criminal", name: "Criminal Law" }, { slug: "corporate", name: "Corporate Law" }, { slug: "taxation", name: "Taxation Law" }, { slug: "ipr", name: "IPR" }, { slug: "energy-environment", name: "Energy & Environment Law" }, { slug: "banking-insolvency", name: "Banking & Insolvency" }, { slug: "disruptive-tech", name: "Disruptive Technologies Law" }, { slug: "international-economic", name: "International Economic Law" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-law" },
    { slug: "bba-llb", name: "BBA LL.B (Hons.)", level: "Integrated", stream: "law", school: "School of Law", duration: "5 years", entrance: "ULSAT or CLAT/Board", branches: [], note: "Same specialisation basket as BA LL.B (11 tracks).", sourceUrl: "https://www.upes.ac.in/school-of-law" },
    { slug: "llb", name: "LL.B (3-year) / BA (AI and Law)", level: "UG", stream: "law", duration: "3 years", eligibility: "LL.B: graduation 50% + PI", branches: [], sourceUrl: "https://www.upes.ac.in/school-of-law" },
    { slug: "llm", name: "LL.M", level: "PG", stream: "law", duration: "1 year", entrance: "ULSAT-LLM / CLAT-PG", branches: [
      { slug: "corporate-commercial", name: "Corporate & Commercial Law" }, { slug: "adr", name: "Alternative Dispute Resolution" }, { slug: "ipr", name: "IPR" }, { slug: "environmental-energy", name: "Environmental & Energy Law" }, { slug: "cyber-digital", name: "Cyber Security & Digital Laws" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-law" },
    { slug: "bdes", name: "B.Des", level: "UG", stream: "design", school: "School of Design", duration: "4 years", entrance: "UPESDAT or NID/NIFT/UCEED/JEE/Board/CUET + portfolio + interview", annualFee: "₹5,52,000 (1st year, official)", feeSource: "official", branches: [
      { slug: "animation-vfx", name: "Animation & VFX" }, { slug: "graphics", name: "Graphics Design" }, { slug: "interaction", name: "Interaction Design" }, { slug: "industrial-product", name: "Industrial & Product Design" }, { slug: "mobility-vehicle", name: "Mobility & Vehicle Design" }, { slug: "interior-architectural", name: "Interior Architectural Design" }, { slug: "game-design", name: "Game Design" },
    ], note: "NTU 2+2 option available.", sourceUrl: "https://www.upes.ac.in/school-of-design" },
    { slug: "mdes", name: "M.Des", level: "PG", stream: "design", duration: "2 years", entrance: "CEED/NID/NIFT or UPESDAT + portfolio + interview", branches: [
      { slug: "visual-communication", name: "Visual Communication", note: "Graphic, Interaction" }, { slug: "industrial-design", name: "Industrial Design", note: "Industrial & Product, Mobility & Vehicle" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-design" },
    { slug: "bpharm", name: "B.Pharm", level: "UG", stream: "pharmacy", school: "School of Health Sciences & Technology", duration: "4 years", entrance: "UPESPAT / JEE / NEET / Board / CUET", branches: [], sourceUrl: "https://www.upes.ac.in/school-of-health-sciences-and-technology" },
    { slug: "allied-health", name: "Allied Health Sciences (UG)", level: "UG", stream: "medical", school: "School of Health Sciences & Technology", duration: "3+1 / 4 years", eligibility: "B.MLS: 10+2 50% PCB, age ≥17 — no entrance exam", totalFee: "B.MLS ₹8,60,000 + ₹10k registration; B.AOTT ₹8,60,000 (official totals)", feeSource: "official", branches: [
      { slug: "bmls", name: "B.MLS (Medical Lab Sciences, with Virohan)" }, { slug: "baott", name: "B.AOTT (Anaesthesia & OT Technology, with Virohan)" }, { slug: "microbiology", name: "B.Sc (Hons.) Microbiology", note: "Food & Agricultural, Medical & Pharmaceutical" }, { slug: "healthcare-clinical-research", name: "B.Sc (Hons.) Healthcare & Clinical Research", note: "Clinical Pharmacokinetics, Clinical Trial Ops & Mgmt" }, { slug: "food-nutrition", name: "B.Sc (Hons.) Food, Nutrition & Dietetics" }, { slug: "nutrition-dietetics", name: "Bachelor of Nutrition & Dietetics (Hons.), 4 yrs incl. internship" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-health-sciences-and-technology" },
    { slug: "ba-liberal", name: "BA (Hons.) Liberal Studies", level: "UG", stream: "arts", school: "School of Liberal Studies & Humanities", duration: "3+1 years", entrance: "PI and/or CUET", branches: [
      { slug: "english", name: "English" }, { slug: "history", name: "History" }, { slug: "political-science", name: "Political Science" }, { slug: "sociology", name: "Sociology" }, { slug: "philosophy", name: "Philosophy" }, { slug: "diplomacy-foreign-policy", name: "Diplomacy & Foreign Policy" }, { slug: "environment-sustainability", name: "Environmental & Sustainability Studies" }, { slug: "governance-public-admin", name: "Governance & Public Administration" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-liberal-studies" },
    { slug: "bsc-liberal", name: "B.Sc (Hons.) Economics / Psychology", level: "UG", stream: "arts", duration: "3+1 years", branches: [
      { slug: "economics-finance", name: "Economics & Finance" }, { slug: "economics-data-science", name: "Economics with Data Science" }, { slug: "psychology-behaviour", name: "Psychology & Behaviour" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-liberal-studies" },
    { slug: "ba-jmc", name: "BA Journalism & Mass Communication / Digital & Mass Media", level: "UG", stream: "arts", duration: "3 years", annualFee: "₹2,42,600 (1st year, official — JMC)", feeSource: "official", branches: [
      { slug: "jmc", name: "Journalism & Mass Communication", note: "Goldsmiths 2+2 option" }, { slug: "digital-mass-media", name: "Digital & Mass Media" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-liberal-studies" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", school: "School of Business", duration: "2 years", entrance: "UPESMET or MAT/CMAT ≥70%ile, CAT/XAT ≥50%ile, GMAT ≥400, NMAT ≥120, CUET-PG + PI", branches: [
      { slug: "core", name: "Core (Marketing / Finance / HR / Operations / Entrepreneurship / Digital Business)" }, { slug: "oil-gas", name: "Oil & Gas Management" }, { slug: "power", name: "Power Management" }, { slug: "international-business", name: "International Business" }, { slug: "logistics-scm", name: "Logistics & Supply Chain" }, { slug: "aviation", name: "Aviation Management" }, { slug: "business-analytics", name: "Business Analytics (KPMG)" }, { slug: "strategy-consulting", name: "Strategy & Consulting (KPMG)" }, { slug: "esg", name: "ESG (KPMG)" }, { slug: "strategic-financial", name: "Strategic Financial Management (EY)" }, { slug: "ai-business", name: "AI for Business (EY)" }, { slug: "fintech", name: "FinTech (EY)" }, { slug: "investment-banking", name: "Investment Banking & Capital Markets (EY)" }, { slug: "global", name: "MBA Global 1+1 (GISMA/Queensland/VCU/UCW)" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-business" },
    { slug: "mba-healthcare", name: "MBA Healthcare Management", level: "PG", stream: "management", school: "School of Health Sciences & Technology", duration: "2 years (1 academic + 1 internship)", totalFee: "₹15,90,000 + ₹10k registration (official)", feeSource: "official", branches: [], sourceUrl: "https://www.upes.ac.in/school-of-health-sciences-and-technology" },
    { slug: "mtech", name: "M.Tech", level: "PG", stream: "engineering", duration: "2 years", entrance: "GATE/NET preferred", branches: [
      { slug: "cse", name: "CSE", note: "AI & ML, Cyber Security & DF, Data Science" }, { slug: "chemical", name: "Chemical" }, { slug: "renewable-energy", name: "Renewable Energy" }, { slug: "e-mobility", name: "E-Mobility" }, { slug: "cfd", name: "Computational Fluid Dynamics" }, { slug: "hse", name: "Health, Safety & Environment" }, { slug: "robotics", name: "Robotics" }, { slug: "sustainability", name: "Sustainability" }, { slug: "petroleum", name: "Petroleum" }, { slug: "construction-tech", name: "Construction Technology & Management" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-advanced-engineering" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", duration: "2 years", branches: [
      { slug: "ai-ml", name: "AI & ML" }, { slug: "cyber-security", name: "Cyber Security & Digital Forensics" }, { slug: "data-science", name: "Data Science" }, { slug: "cloud-devops", name: "Cloud and DevOps" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-computer-science" },
    { slug: "msc", name: "M.Sc", level: "PG", stream: "science", duration: "2 years", branches: [
      { slug: "chemistry", name: "Chemistry", note: "Organic, Polymer Science, Instrumental Chemical Analysis" }, { slug: "physics", name: "Physics", note: "Astronomy & Astrophysics, Material Science & Nanotech" }, { slug: "mathematics", name: "Mathematics", note: "Pure, Applied" }, { slug: "statistics-data-science", name: "Statistics & Data Science" }, { slug: "applied-geology", name: "(Hons.) Applied Geology" }, { slug: "nutrition-dietetics", name: "Nutrition & Dietetics", note: "Dietetics & Holistic Wellness, Nutrigenomics & Functional Food" }, { slug: "microbiology", name: "Microbiology", note: "Food & Environmental, Medical & Pharmaceutical" },
    ], sourceUrl: "https://www.upes.ac.in" },
    { slug: "ma", name: "MA Mass Communication / Clinical Psychology", level: "PG", stream: "arts", duration: "2 years", branches: [
      { slug: "journalism-digital", name: "Journalism & Digital Media" }, { slug: "advertising-pr", name: "Advertising & PR" }, { slug: "film-tv", name: "Film Studies & TV Production" }, { slug: "clinical-psychology", name: "MA Clinical Psychology" },
    ], sourceUrl: "https://www.upes.ac.in/school-of-liberal-studies" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", duration: "Per UGC regulations; Jan & Jul intakes", eligibility: "Master's ≥55%; UPES RET + proposal + interview (NET-JRF/INSPIRE exempt)", branches: [], note: "25 disciplines per the official fee tool — incl. CSE, Engineering, Physics, Chemistry, Mathematics, Geosciences, Business/Management/Economics, Law, Design, Health Sciences, Pharmacy, Microbiology, Food & Nutrition, Biotech, Biomedical Engg, Liberal Studies, English, History, Political Science, Psychology, Communication & Journalism.", sourceUrl: "https://research.upes.ac.in" },
  ],

  /* ============ DIT UNIVERSITY — full official catalogue, Dec 2026.
     Fees = official 2026-27 first-year, All-India category, per installment (2/yr; MBA 3/yr) — annual ≈ 2× installment.
     Uttarakhand/Himalayan-state quota: 25% tuition scholarship. One-time ₹10k admission + ₹5k caution. */
  "dit-university": [
    { slug: "btech-cse", name: "B.Tech CSE (+ specialisations)", level: "UG", stream: "engineering", school: "School of Computing", duration: "4 years", eligibility: "10th 60% + 10+2 60% (Physics, Maths, English + elective); JEE-rank counselling or direct merit", annualFee: "₹3,82,600/yr (₹1,91,300 per installment, official 2026-27)", feeSource: "official", lateralEntry: true, branches: [
      { slug: "cse", name: "CSE (Core)" }, { slug: "ai-ml-robotics", name: "AI, Machine Learning & Robotics" }, { slug: "data-science-analytics", name: "Data Science & Analytics" }, { slug: "iot-edge", name: "IoT & Edge Computing" }, { slug: "cybersecurity-privacy", name: "Cybersecurity & Privacy" }, { slug: "cloud-blockchain", name: "Cloud Computing & Blockchain" }, { slug: "full-stack-devops", name: "Full Stack & DevOps" }, { slug: "chip-design", name: "Chip Design" },
    ], note: "Lateral entry (3-yr, into 2nd year): B.Tech-CSE LE ₹1,76,900/installment; B.Tech-IT LE; B.Tech-Core LE ₹1,09,250/installment — Diploma (Engg)/B.Sc 50%.", sourceUrl: "https://www.dituniversity.edu.in/ug-programs" },
    { slug: "btech", name: "B.Tech (other branches)", level: "UG", stream: "engineering", school: "School of Engineering & Technology", duration: "4 years", eligibility: "10+2 PCM 50–55% by branch; JEE/merit", annualFee: "IT ₹2,65,100/yr; Civil/ECE/Mechanical/Petroleum ₹2,36,600/yr (official 2026-27)", feeSource: "official", lateralEntry: true, branches: [
      { slug: "it", name: "Information Technology" }, { slug: "robotics-ai", name: "Robotics & AI" }, { slug: "civil", name: "Civil Engineering", note: "Also Construction Planning & Mgmt; Smart Infrastructure & Sustainable City Planning" }, { slug: "ece", name: "ECE", note: "Also ICT specialisation" }, { slug: "electrical", name: "Electrical Engineering", note: "Also Electric Vehicle specialisation" }, { slug: "mechanical", name: "Mechanical Engineering", note: "Automobile; Robotics & Automation tracks" }, { slug: "petroleum", name: "Petroleum Engineering", note: "Also Oil & Gas Data Science specialisation" },
    ], sourceUrl: "https://www.dituniversity.edu.in/ug-programs" },
    { slug: "bca", name: "BCA", level: "UG", stream: "computer-applications", duration: "3 years", eligibility: "10+2 50% with Maths/CS/IT (bridge course if absent)", annualFee: "₹1,45,700/yr (official)", feeSource: "official", branches: [], sourceUrl: "https://www.dituniversity.edu.in/ug-programs" },
    { slug: "bsc-cs", name: "B.Sc Computer Science", level: "UG", stream: "computer-applications", duration: "3 years (Hons./with Research 4 years)", eligibility: "10+2 55% with Maths", branches: [
      { slug: "ai-ml", name: "AI & ML (3-yr / Hons. with Research 4-yr)" }, { slug: "data-science", name: "Data Science (3-yr / Hons. / Hons. with Research)" },
    ], sourceUrl: "https://www.dituniversity.edu.in/ug-programs" },
    { slug: "bsc-game-design", name: "B.Sc Digital Game Design", level: "UG", stream: "design", duration: "3 years", annualFee: "₹1,36,000/yr (official)", feeSource: "official", branches: [], sourceUrl: "https://www.dituniversity.edu.in/ug-programs" },
    { slug: "barch", name: "B.Arch", level: "UG", stream: "architecture", school: "School of Architecture and Planning", duration: "5 years", eligibility: "10+2 45% (Physics+Maths) or 10+3 diploma 45%; NATA/CoA test/JEE (Arch)", annualFee: "₹2,70,100/yr (official)", feeSource: "official", branches: [], sourceUrl: "https://www.dituniversity.edu.in/ug-programs" },
    { slug: "bdes", name: "B.Des", level: "UG", stream: "design", school: "School of Design", duration: "4 years", eligibility: "10+2 50% or AICTE 3-yr diploma 50%", annualFee: "Interior ₹2,09,300/yr; UX ₹2,35,100/yr (official; Product/Animation fees not published)", feeSource: "official", branches: [
      { slug: "product", name: "Product Design" }, { slug: "animation-immersive", name: "Animation & Immersive Design" }, { slug: "interior", name: "Interior Design" }, { slug: "ux", name: "UX Design" },
    ], sourceUrl: "https://www.dituniversity.edu.in/ug-programs" },
    { slug: "ba", name: "B.A. / B.A. (Hons.)", level: "UG", stream: "arts", school: "School of Liberal Arts & Management", duration: "3 years (Hons./with Research 4 years)", eligibility: "10+2 50%", annualFee: "₹1,12,000/yr (Hons. Economics, official; others unpublished)", feeSource: "official", branches: [
      { slug: "economics", name: "Economics" }, { slug: "english", name: "English" }, { slug: "psychology", name: "Psychology" },
    ], sourceUrl: "https://www.dituniversity.edu.in/ug-programs" },
    { slug: "bsc", name: "B.Sc Sciences", level: "UG", stream: "science", school: "School of Physical Sciences", duration: "3 years (Hons./with Research 4 years)", eligibility: "10+2 50% relevant subjects", annualFee: "₹1,12,000/yr (Physics, official; others unpublished)", feeSource: "official", branches: [
      { slug: "physics", name: "Physics" }, { slug: "chemistry", name: "Chemistry" }, { slug: "mathematics", name: "Mathematics" }, { slug: "statistics", name: "Statistics" },
    ], sourceUrl: "https://www.dituniversity.edu.in/ug-programs" },
    { slug: "bpharm", name: "B.Pharm", level: "UG", stream: "pharmacy", school: "Faculty of Pharmacy", duration: "4 years", eligibility: "10+2 PCM/B + English; merit/UKSEE", annualFee: "₹1,97,800/yr (official)", feeSource: "official", lateralEntry: true, branches: [], note: "B.Pharm Lateral Entry (3-yr): D.Pharm 50%; ₹89,550/installment.", sourceUrl: "https://www.dituniversity.edu.in/ug-programs" },
    { slug: "bsc-nursing", name: "B.Sc Nursing", level: "UG", stream: "nursing", school: "College of Nursing", duration: "4 years", eligibility: "10+2 PCB 50%, age 17–35", entrance: "DITU Nursing Entrance Test", annualFee: "₹2,20,600/yr (official)", feeSource: "official", branches: [], sourceUrl: "https://www.dituniversity.edu.in/ug-programs" },
    { slug: "allied-health", name: "Allied Health (UG)", level: "UG", stream: "medical", school: "College of Healthcare Professions", duration: "3–4 years + internship", eligibility: "10+2 PCB (PCM accepted for some), age ≥17; merit", annualFee: "BPT ₹1,51,700/yr • B.Optometry ₹1,50,300/yr • BMLS ₹1,39,400/yr • B.AOTT ₹1,50,300/yr (official)", feeSource: "official", branches: [
      { slug: "bpt", name: "BPT (4 yrs + 1-yr internship)" }, { slug: "boptometry", name: "B.Optometry (4 yrs + internship)" }, { slug: "bmls", name: "BMLS (3 yrs + internship)" }, { slug: "baott", name: "B.AOTT (3 yrs + internship)" },
    ], sourceUrl: "https://www.dituniversity.edu.in/ug-programs" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", duration: "2 years", eligibility: "Graduation 50% (BCA/B.Sc CS/IT or Maths/Stats)", annualFee: "₹2,06,700 (year 1, official)", feeSource: "official", branches: [], sourceUrl: "https://www.dituniversity.edu.in/pg-programs" },
    { slug: "mtech-cse", name: "M.Tech CSE", level: "PG", stream: "engineering", duration: "2 years", eligibility: "BE/B.Tech/MCA/M.Sc 60%; GATE/NET preferred", annualFee: "₹1,43,100/yr (official)", feeSource: "official", branches: [
      { slug: "ai-ml-robotics", name: "AI, ML & Robotics" }, { slug: "data-science", name: "Data Science & Engineering" }, { slug: "iot", name: "IoT" }, { slug: "computer-vision", name: "Computer Vision & Biometrics" }, { slug: "ai-ds", name: "AI & Data Science" },
    ], sourceUrl: "https://www.dituniversity.edu.in/pg-programs" },
    { slug: "mtech-civil", name: "M.Tech Civil", level: "PG", stream: "engineering", duration: "2 years", eligibility: "BE/B.Tech Civil 50%", annualFee: "₹1,36,300/yr (Structural, official)", feeSource: "official", branches: [
      { slug: "structural", name: "Structural" }, { slug: "geotechnical", name: "Geotechnical" }, { slug: "transportation", name: "Transportation" }, { slug: "water-resources", name: "Water Resource Engineering" },
    ], sourceUrl: "https://www.dituniversity.edu.in/pg-programs" },
    { slug: "mdes-ux", name: "M.Des — UX (with IMAGINXP)", level: "PG", stream: "design", duration: "2 years", eligibility: "Any bachelor's 50%; screening + interview", annualFee: "₹2,25,200 (year 1 incl. industrial tour, official)", feeSource: "official", branches: [], sourceUrl: "https://www.dituniversity.edu.in/pg-programs" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years (6 trimesters)", eligibility: "UG 50%; CAT/MAT/XAT/CMAT/UKSEE/DUET + GD/PI", annualFee: "₹3,16,800 (year 1 — 3 installments, official)", feeSource: "official", branches: [
      { slug: "marketing", name: "Marketing" }, { slug: "finance", name: "Finance" }, { slug: "business-analytics", name: "Business Analytics" }, { slug: "hrm", name: "HRM" },
    ], sourceUrl: "https://www.dituniversity.edu.in/pg-programs" },
    { slug: "ma", name: "M.A.", level: "PG", stream: "arts", duration: "2 years", annualFee: "English ₹93,700/yr • Clinical Psychology ₹1,73,200/yr (official; Economics/Counselling unpublished)", feeSource: "official", branches: [
      { slug: "english", name: "English" }, { slug: "economics", name: "Economics" }, { slug: "clinical-psychology", name: "Clinical Psychology" }, { slug: "counselling-psychology", name: "Counselling Psychology" },
    ], sourceUrl: "https://www.dituniversity.edu.in/pg-programs" },
    { slug: "msc", name: "M.Sc", level: "PG", stream: "science", duration: "2 years", annualFee: "₹99,700/yr (Chemistry/Maths/RS-GIS/Forensic, official; Physics unpublished)", feeSource: "official", branches: [
      { slug: "physics", name: "Physics" }, { slug: "chemistry", name: "Chemistry" }, { slug: "mathematics", name: "Mathematics" }, { slug: "remote-sensing-gis", name: "Remote Sensing & GIS" }, { slug: "forensic-science", name: "Forensic Science" },
    ], sourceUrl: "https://www.dituniversity.edu.in/pg-programs" },
    { slug: "mpharm", name: "M.Pharm", level: "PG", stream: "pharmacy", duration: "2 years", eligibility: "B.Pharm 55%; GPAT/DUET/UKSEE", annualFee: "₹1,70,200/yr (Pharmaceutics, official; Pharmacology unpublished)", feeSource: "official", branches: [
      { slug: "pharmaceutics", name: "Pharmaceutics" }, { slug: "pharmacology", name: "Pharmacology" },
    ], sourceUrl: "https://www.dituniversity.edu.in/pg-programs" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", duration: "Per DITU Ph.D Ordinance; June & Dec intakes", eligibility: "PG 55%/6.0 CGPA; NET/GATE/SRF preferred (GPAT for Pharmacy); DUET + PI", annualFee: "₹1,05,300/yr tuition (+₹10k admission, ₹5k caution, ₹1,500 registration — official)", feeSource: "official", branches: [], note: "20 disciplines: Computer Science, CSE, Architecture & Planning, Civil, Electrical, ECE, Mechanical, Petroleum, Economics, English, Management, Psychology, Design, Pharmacy, Chemistry, Physics, Mathematics (FT & PT).", sourceUrl: "https://www.dituniversity.edu.in/doctoral-programs" },
  ],

  /* ============ UTTARANCHAL UNIVERSITY — full official catalogue, Dec 2026.
     UU publishes fees per programme page, slabbed by merit (4 bands) and quota
     (Uttarakhand vs All-India); ranges below are the official page ranges. */
  "uttaranchal-university": [
    { slug: "btech", name: "B.Tech", level: "UG", stream: "engineering", school: "Uttaranchal Institute of Technology (UIT)", duration: "4 years", eligibility: "10+2 PCM 60% (SC/ST 55%); merit/JEE (Main)/aptitude test + interview — no mandatory entrance", annualFee: "₹2,26,490–2,95,026 (UK quota) / ₹2,49,300–3,25,000 (All-India) — official merit slabs (CSE page)", feeSource: "official", lateralEntry: true, branches: [
      { slug: "cse", name: "CSE" }, { slug: "cse-cloud", name: "CSE (Cloud Computing)" }, { slug: "cse-big-data", name: "CSE (Big Data Analytics)" }, { slug: "cse-ai-ml", name: "CSE (AI & ML)" }, { slug: "cse-cyber", name: "CSE (Cyber Security)" }, { slug: "ece", name: "ECE" }, { slug: "ece-ai-ml", name: "ECE (AI & ML)" }, { slug: "ece-iot", name: "ECE (IoT)" }, { slug: "ece-semiconductor", name: "ECE (Semiconductor Chip Design)" }, { slug: "civil", name: "Civil" }, { slug: "aerospace", name: "Aerospace" }, { slug: "mechanical", name: "Mechanical" }, { slug: "biotechnology", name: "Biotechnology" },
    ], note: "Lateral entry (LEET) into 2nd year for CSE (+Hons specs), Aerospace, Civil, Mechanical — 3-yr/2-yr Diploma or B.Sc-PCM, 60%.", sourceUrl: "https://www.uudoon.in/engineering/btech-cse-engineering" },
    { slug: "bba", name: "BBA", level: "UG", stream: "management", school: "Uttaranchal Institute of Management (UIM)", duration: "3 years", eligibility: "10+2 any stream 50% (SC/ST 45%)", annualFee: "₹1,17,136–1,48,996 (UK) / ₹1,28,488–1,64,000 (All-India) — official", feeSource: "official", branches: [
      { slug: "general", name: "BBA (Core)" }, { slug: "hr", name: "HR" }, { slug: "banking-finance", name: "Banking & Finance" }, { slug: "digital-marketing", name: "Digital Marketing" }, { slug: "tourism-event", name: "Tourism & Event Management" }, { slug: "acca", name: "with ACCA" }, { slug: "cma", name: "with CMA" },
    ], sourceUrl: "https://www.uudoon.in/management/bba" },
    { slug: "bcom", name: "B.Com", level: "UG", stream: "commerce", duration: "3 years", branches: [
      { slug: "general", name: "B.Com" }, { slug: "cma", name: "with CMA" }, { slug: "acca", name: "with ACCA" },
    ], sourceUrl: "https://www.uudoon.in" },
    { slug: "bsc", name: "B.Sc / B.Sc (Hons.) Sciences", level: "UG", stream: "science", school: "School of Applied & Life Sciences", duration: "3 years (Hons./Hons. with Research 4 years)", branches: [
      { slug: "chemistry", name: "Chemistry" }, { slug: "mathematics", name: "Mathematics" }, { slug: "food-technology", name: "Food Technology" }, { slug: "biotechnology", name: "Biotechnology" }, { slug: "microbiology", name: "Microbiology" }, { slug: "life-science-cbz", name: "Life Science (CBZ)" }, { slug: "data-science", name: "Data Science" }, { slug: "forensic-science", name: "Forensic Science" },
    ], sourceUrl: "https://www.uudoon.in/admissions/after12th" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture", level: "UG", stream: "agriculture", school: "School of Agriculture", duration: "4 years", branches: [], sourceUrl: "https://www.uudoon.in" },
    { slug: "ba", name: "B.A. / B.A. (Hons.)", level: "UG", stream: "arts", school: "School of Liberal Arts", duration: "3 years (Hons./with Research 4 years)", branches: [
      { slug: "english", name: "English" }, { slug: "psychology", name: "Psychology" },
    ], note: "B.Lib.I.Sc (1-yr) also offered.", sourceUrl: "https://www.uudoon.in" },
    { slug: "ba-jmc", name: "B.A. Journalism & Mass Communication", level: "UG", stream: "arts", school: "Uttaranchal School of Journalism & Mass Communication", duration: "3 years", branches: [], sourceUrl: "https://www.uudoon.in" },
    { slug: "bca", name: "BCA / BCA (Honors)", level: "UG", stream: "computer-applications", school: "Uttaranchal School of Computing Sciences", duration: "3 years (Honors/with Research 4 years)", branches: [
      { slug: "general", name: "BCA (Core)" }, { slug: "cyber-security", name: "Cyber Security (CompTIA)" }, { slug: "data-analytics", name: "Data Analytics" }, { slug: "ai-ml", name: "AI & ML (Samatrix)" },
    ], sourceUrl: "https://www.uudoon.in" },
    { slug: "bsc-it", name: "B.Sc IT / (Honors)", level: "UG", stream: "computer-applications", duration: "3 years (Honors/with Research 4 years)", branches: [], sourceUrl: "https://www.uudoon.in" },
    { slug: "bsc-nursing", name: "B.Sc Nursing", level: "UG", stream: "nursing", school: "Uttaranchal College of Nursing", duration: "4 years", eligibility: "10+2 PCB + English 60% (SC/ST/OBC 55%), age ≥17; merit-based", annualFee: "₹2,52,606 (UK) / ₹2,72,528 (All-India) — official", feeSource: "official", branches: [], sourceUrl: "https://www.uudoon.in/nursing/bsc-nursing" },
    { slug: "bpharm", name: "B.Pharm", level: "UG", stream: "pharmacy", school: "Uttaranchal Institute of Pharmaceutical Sciences", duration: "4 years", eligibility: "10+2 Physics+Chemistry+Maths/Biology 60% (SC/ST 55%)", annualFee: "₹1,48,450–1,91,200 (UK) / ₹1,64,500–2,12,500 (All-India) — official merit slabs", feeSource: "official", lateralEntry: true, branches: [], sourceUrl: "https://www.uudoon.in/pharmaceutical-sciences/bachelor-of-pharmacy" },
    { slug: "pharmd", name: "Pharm.D", level: "UG", stream: "pharmacy", duration: "6 years", branches: [], sourceUrl: "https://www.uudoon.in" },
    { slug: "dpharm", name: "D.Pharm", level: "Diploma", stream: "pharmacy", duration: "2 years", branches: [], sourceUrl: "https://www.uudoon.in" },
    { slug: "hotel-management", name: "Hotel & Hospitality Management", level: "UG", stream: "hotel-management", school: "Uttaranchal School of Hotel & Hospitality Management", duration: "BHMCT 4 years; B.Sc HHA 3 years", lateralEntry: true, branches: [
      { slug: "bhmct", name: "BHMCT (4-yr)" }, { slug: "bsc-hha", name: "B.Sc Hotel & Hospitality Administration (3-yr)" },
    ], sourceUrl: "https://www.uudoon.in" },
    { slug: "diploma-hm", name: "Diploma in Hotel Management", level: "Diploma", stream: "hotel-management", duration: "2 years", lateralEntry: true, branches: [], note: "1-yr Certificate in Hotel Management also offered.", sourceUrl: "https://www.uudoon.in" },
    { slug: "allied-health", name: "Allied Health Sciences (UG)", level: "UG", stream: "medical", school: "Uttaranchal College of Health Sciences", duration: "3–4 years by course", lateralEntry: true, branches: [
      { slug: "bmlt", name: "BMLT (3.5-yr)" }, { slug: "bmrit", name: "B.Sc Medical Radiography & Imaging Tech (3.5-yr)" }, { slug: "bpt", name: "BPT (4-yr)" }, { slug: "boptom", name: "B.Optom (4-yr)" }, { slug: "bott", name: "BOTT (3-yr)" },
    ], sourceUrl: "https://www.uudoon.in" },
    { slug: "law-integrated", name: "B.A. LL.B. / B.B.A. LL.B. (Hons.)", level: "Integrated", stream: "law", school: "Law College Dehradun", duration: "5 years", eligibility: "10+2 45% (OBC 42%, SC/ST 40%); BCI age norms; merit-based", annualFee: "₹2,08,700–2,72,600 (UK) / ₹2,28,680–2,98,100 (All-India) — official merit slabs (BA LL.B page)", feeSource: "official", branches: [
      { slug: "ba-llb", name: "B.A. LL.B. (Hons.)" }, { slug: "bba-llb", name: "B.B.A. LL.B. (Hons.)" },
    ], sourceUrl: "https://www.uudoon.in/law/ba-llb" },
    { slug: "llb", name: "LL.B. (Hons.)", level: "UG", stream: "law", duration: "3 years (after graduation)", branches: [], sourceUrl: "https://www.uudoon.in" },
    { slug: "llm", name: "LL.M.", level: "PG", stream: "law", duration: "1 year", branches: [{ slug: "constitutional-administrative", name: "Constitutional & Administrative Law" }], sourceUrl: "https://www.uudoon.in" },
    { slug: "mtech", name: "M.Tech", level: "PG", stream: "engineering", duration: "2 years", branches: [
      { slug: "cse", name: "CSE" }, { slug: "aerospace", name: "Aerospace" }, { slug: "environmental", name: "Environmental" }, { slug: "construction-tech", name: "Construction Technology & Management" }, { slug: "thermal", name: "Thermal" }, { slug: "executive-energy", name: "Executive M.Tech (Energy Mgmt & Sustainability)" },
    ], sourceUrl: "https://www.uudoon.in/admissions/after-graduation" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years", eligibility: "Graduation 50% (SC/ST 45%) + MAT/CAT/CMAT/XAT/UU Entrance Test + interview", annualFee: "₹2,10,592–2,73,012 (UK) / ₹2,29,748–2,98,000 (All-India) — official merit slabs", feeSource: "official", branches: [
      { slug: "general", name: "MBA (electives: HR, Finance, Marketing, Retail, Media, IT, IB, Business Analytics, Logistics & SCM, Digital Marketing, Banking)" }, { slug: "logistics-scm", name: "Logistics & SCM" }, { slug: "it", name: "IT" }, { slug: "digital-marketing", name: "Digital Marketing" }, { slug: "international-business", name: "International Business" }, { slug: "business-analytics", name: "Business Analytics" }, { slug: "executive", name: "MBA (Executive)" },
    ], sourceUrl: "https://www.uudoon.in/management/master-of-business-administration" },
    { slug: "mpharm", name: "M.Pharm", level: "PG", stream: "pharmacy", duration: "2 years", branches: [
      { slug: "pharmaceutics", name: "Pharmaceutics" }, { slug: "pharmaceutical-chemistry", name: "Pharmaceutical Chemistry" }, { slug: "pharmacology", name: "Pharmacology" },
    ], sourceUrl: "https://www.uudoon.in" },
    { slug: "msc", name: "M.Sc", level: "PG", stream: "science", duration: "2 years", branches: [
      { slug: "chemistry", name: "Chemistry" }, { slug: "mathematics", name: "Mathematics" }, { slug: "data-science", name: "Data Science" }, { slug: "industrial-chemistry", name: "Industrial Chemistry" }, { slug: "environmental-science", name: "Environmental Science" }, { slug: "food-technology", name: "Food Technology" }, { slug: "food-nutrition", name: "Food Nutrition & Dietetics" }, { slug: "biotechnology", name: "Biotechnology" }, { slug: "microbiology", name: "Microbiology" }, { slug: "botany", name: "Botany" }, { slug: "zoology", name: "Zoology" }, { slug: "forensic-science", name: "Forensic Science" },
    ], sourceUrl: "https://www.uudoon.in/admissions/after-graduation" },
    { slug: "msc-agriculture", name: "M.Sc Agriculture / Agribusiness", level: "PG", stream: "agriculture", duration: "2 years", branches: [
      { slug: "plant-pathology", name: "Plant Pathology" }, { slug: "agronomy", name: "Agronomy" }, { slug: "horticulture", name: "Horticulture (Fruit/Vegetable Science)" }, { slug: "agribusiness", name: "Master in Agribusiness Management" },
    ], sourceUrl: "https://www.uudoon.in" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", duration: "2 years", branches: [
      { slug: "general", name: "MCA (Core)" }, { slug: "ai-ml", name: "AI & ML" }, { slug: "cloud-devops", name: "Cloud Computing (DevOps)" },
    ], sourceUrl: "https://www.uudoon.in" },
    { slug: "health-pg", name: "Health Sciences (PG)", level: "PG", stream: "medical", duration: "2 years", branches: [
      { slug: "mph", name: "MPH (Public Health)" }, { slug: "mpt", name: "MPT (Physiotherapy)" }, { slug: "msc-mlt", name: "M.Sc MLT" }, { slug: "mha", name: "MHA (Hospital Administration)" },
    ], sourceUrl: "https://www.uudoon.in" },
    { slug: "ma", name: "M.A.", level: "PG", stream: "arts", duration: "2 years", branches: [
      { slug: "english", name: "English" }, { slug: "clinical-psychology", name: "Clinical Psychology" }, { slug: "jmc", name: "Journalism & Mass Communication", note: "Listed without a programme page — verify" },
    ], note: "M.L.I.Sc (1-yr) also offered.", sourceUrl: "https://www.uudoon.in" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", duration: "Min 3 years FT / 3.5 years PT", eligibility: "PG 55% (UGC 2022 routes incl. 4-yr UG 75%); UURET entrance (2×/yr) + interview; NET/GATE exempt from written test", branches: [], note: "22 disciplines incl. Mathematics, Biotech/Microbiology/Biochemistry, Chemistry, Physics, Food Science, Botany, Zoology, Environmental Science, Management, Computer Application, English, Pharmaceutical Science, Law, Aerospace, Agriculture, CSE, Mechanical, Civil, Psychology, Energy & Eco-Sustainability, Smart Devices & IoT.", sourceUrl: "https://www.uudoon.in/phd-programs/" },
    { slug: "bams", name: "BAMS (Uttaranchal Ayurvedic Medical College)", level: "UG", stream: "medical", duration: "5.5 years", branches: [], note: "Run via the affiliated Uttaranchal (Ayurvedic) Medical College — details on umcar.in, not published on uudoon.in.", sourceUrl: "https://www.uudoon.in" },
  ],

  /* ============ QUANTUM UNIVERSITY, ROORKEE — full official catalogue, Dec 2026.
     Fees = OFFICIAL first-year totals 2026 (Uttarakhand-domicile / Outside-UK) from the university's fee PDFs.
     Entrance: Q-CARE university test with merit preference; hostel ₹96,000/yr (₹1,18,000 AC). */
  "quantum-university": [
    { slug: "btech", name: "B.Tech / B.Tech (Hons.)", level: "UG", stream: "engineering", school: "School of Technology", duration: "4 years", eligibility: "10+2 PCM(+variants) 50% (Hons. 55%), English passed", entrance: "Q-CARE / JEE Main / state exams", annualFee: "CS ₹1,54,500/₹1,59,500 • Mech/Civil/EE ₹1,15,500/₹1,20,500 • (Hons.) CSE ₹1,64,500/₹1,69,500 • (Hons.) ECE ₹1,35,500/₹1,40,500 (yr-1, UK/outside — official)", feeSource: "official", lateralEntry: true, branches: [
      { slug: "cs", name: "Computer Science" }, { slug: "mechanical", name: "Mechanical (L&T tie-up)" }, { slug: "civil", name: "Civil (L&T tie-up)" }, { slug: "electrical", name: "Electrical" }, { slug: "hons-cse-cyber", name: "(Hons.) CSE — Cyber Security & Digital Forensics (Quick Heal)" }, { slug: "hons-cse-ai-ml", name: "(Hons.) CSE — AI & ML (Samatrix)" }, { slug: "hons-cse-cloud", name: "(Hons.) CSE — Cloud Computing & Virtualization" }, { slug: "hons-cse-full-stack", name: "(Hons.) CSE — Full Stack Development (inurture)" }, { slug: "hons-cse-ai-ds", name: "(Hons.) CSE — AI & Data Science" }, { slug: "hons-cse-ai-robotics", name: "(Hons.) CSE — AI & Robotics" }, { slug: "hons-ece-semiconductor", name: "(Hons.) ECE — Semiconductors (L&T)" },
    ], note: "Lateral entry (official fee PDF): B.Tech LE CS ₹1,54,500/₹1,59,500; Mech/Civil/EE ₹1,19,500/₹1,24,500; (Hons.) CSE LE ₹1,64,500/₹1,74,500; (Hons.) ECE LE ₹1,39,500/₹1,44,500 — Diploma 50%.", sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "btech-mba", name: "B.Tech + MBA (Integrated)", level: "Integrated", stream: "engineering", duration: "5 years", annualFee: "₹1,56,500 / ₹1,61,500 (yr-1, official)", feeSource: "official", branches: [], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "bba-mba", name: "BBA + MBA Family Business Management (Integrated)", level: "Integrated", stream: "management", duration: "5 years", annualFee: "₹1,18,500 / ₹1,21,500 (yr-1, official)", feeSource: "official", branches: [], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "bca", name: "BCA / BCA (Hons.)", level: "UG", stream: "computer-applications", duration: "3 years (Hons. 4 years)", eligibility: "10+2 any stream with Maths/CA, 45% (specialisations 50%)", annualFee: "₹99,000/₹1,02,000 (plain) • ₹1,19,000/₹1,22,000 (AI-ML) • ₹1,13,500/₹1,16,500 (Mobile/Web, IoT) — yr-1 official", feeSource: "official", branches: [
      { slug: "general", name: "BCA (Core)" }, { slug: "ai-ml", name: "AI-ML" }, { slug: "mobile-web", name: "Mobile Application & Web Technology" }, { slug: "iot", name: "IoT" },
    ], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "diploma-engineering", name: "Diploma in Engineering (Polytechnic)", level: "Diploma", stream: "engineering", duration: "3 years", eligibility: "10th 50% with Maths", annualFee: "₹61,000 / ₹65,000 (yr-1, official)", feeSource: "official", lateralEntry: true, branches: [
      { slug: "mechanical", name: "Mechanical" }, { slug: "civil", name: "Civil" }, { slug: "cse", name: "CSE" }, { slug: "electrical", name: "Electrical" },
    ], note: "Diploma LE ₹59,500/₹63,500 — 10+2 PCM 50%.", sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "bba", name: "BBA / BBA (Hons.)", level: "UG", stream: "management", school: "School of Business", duration: "3 years (Hons. 4 years)", eligibility: "10+2 any stream 45% (BI&A 50%)", annualFee: "₹98,500/₹1,01,500 (plain) • ₹1,10,500/₹1,13,500 (Business Intelligence & Analytics) — yr-1 official", feeSource: "official", branches: [
      { slug: "general", name: "BBA (Core)" }, { slug: "import-export", name: "Import & Export Management" }, { slug: "digital-marketing", name: "Digital Marketing" }, { slug: "retail", name: "Retail" }, { slug: "tourism", name: "Tourism" }, { slug: "hospital-management", name: "Hospital Management" }, { slug: "business-intelligence", name: "Business Intelligence & Analytics (Samatrix)" },
    ], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "bcom", name: "B.Com / B.Com (Hons.)", level: "UG", stream: "commerce", duration: "3 years (Hons. 4 years)", eligibility: "10+2 50%", annualFee: "₹69,000/₹72,000 (plain) • ₹1,09,000/₹1,12,000 (Accounting & Taxation with ACCA UK) — yr-1 official", feeSource: "official", branches: [
      { slug: "general", name: "B.Com (Core)" }, { slug: "acca", name: "Accounting & Taxation (ACCA UK)" },
    ], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "bsc", name: "B.Sc / B.Sc (Hons.) Sciences", level: "UG", stream: "science", school: "School of Graduate Studies", duration: "3 years (Hons. 4 years)", eligibility: "10+2 PCM/PCB 50%", annualFee: "₹54,000/₹57,000 (Physics/Maths/Chem/CBZ) • ₹64,000/₹67,000 (Biotechnology) — yr-1 official", feeSource: "official", branches: [
      { slug: "physics", name: "Physics" }, { slug: "mathematics", name: "Mathematics" }, { slug: "chemistry", name: "Chemistry" }, { slug: "cbz", name: "CBZ (Chemistry-Botany-Zoology)" }, { slug: "biotechnology", name: "Biotechnology" },
    ], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "ba", name: "BA / BA (Hons.)", level: "UG", stream: "arts", duration: "3 years (Hons. 4 years)", eligibility: "10+2 50%", annualFee: "₹55,000 / ₹58,000 (yr-1, official)", feeSource: "official", branches: [
      { slug: "english", name: "English" }, { slug: "economics", name: "Economics" }, { slug: "psychology", name: "Psychology" },
    ], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture", level: "UG", stream: "agriculture", school: "School of Agricultural Studies", duration: "4 years", eligibility: "10+2 Physics+Chemistry+(Maths/Bio/Biotech) 45%", annualFee: "₹74,000 / ₹77,000 (yr-1, official)", feeSource: "official", branches: [], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "ba-jmc", name: "BA / BA (Hons.) Journalism & Mass Communication", level: "UG", stream: "arts", school: "School of Media Studies & Design", duration: "3 years (Hons. 4 years)", eligibility: "10+2 50%", annualFee: "₹70,500 / ₹73,500 (yr-1, official)", feeSource: "official", branches: [], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "bsc-animation", name: "B.Sc Animation & VFX", level: "UG", stream: "design", duration: "3 years", eligibility: "10+2 any stream 50%; NID DAT preferred", annualFee: "₹1,41,500 / ₹1,44,500 (yr-1, official)", feeSource: "official", branches: [], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "bpharma", name: "B.Pharma", level: "UG", stream: "pharmacy", school: "School of Health Sciences", duration: "4 years", eligibility: "10+2 Physics+Chemistry+(Maths/Bio/Biotech) 45%", annualFee: "₹1,34,500 / ₹1,39,500 (yr-1, official)", feeSource: "official", lateralEntry: true, branches: [], note: "B.Pharma LE ₹1,39,500/₹1,44,500 — D.Pharm 60%.", sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "dpharma", name: "D.Pharma", level: "Diploma", stream: "pharmacy", duration: "2 years", eligibility: "10+2 science 45%", annualFee: "₹94,500 / ₹97,500 (yr-1, official)", feeSource: "official", branches: [], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "allied-health", name: "Allied Health Sciences (UG)", level: "UG", stream: "medical", duration: "3–3.5 years by course", eligibility: "10+2 PCB/science 45%", annualFee: "BMLT/BPT ₹77,500/₹82,500 • BMRIT/Optometry ₹77,500/₹82,500 • Nutrition & Dietetics ₹73,500/₹76,500 (yr-1, official)", feeSource: "official", lateralEntry: true, branches: [
      { slug: "bmlt", name: "BMLT" }, { slug: "bpt", name: "BPT", note: "Shown 3.5-yr in the official fee PDF — likely grouping quirk; BPT is normally 4.5 yrs" }, { slug: "bmrit", name: "BMRIT" }, { slug: "optometry", name: "B.Sc Optometry" }, { slug: "nutrition-dietetics", name: "B.Sc Nutrition & Dietetics" },
    ], note: "BMRIT LE (2-yr) ₹89,500/₹94,500 official.", sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "bhm", name: "BHM (Hotel Management)", level: "UG", stream: "hotel-management", school: "School of Hospitality & Tourism", duration: "4 years", eligibility: "10+2 45%", annualFee: "₹85,000 / ₹88,000 (yr-1, official)", feeSource: "official", branches: [], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "diploma-hm", name: "Diploma in Hotel Management", level: "Diploma", stream: "hotel-management", duration: "3 years (as printed)", eligibility: "10th 45%", annualFee: "₹61,000 / ₹65,000 (yr-1, official)", feeSource: "official", branches: [], note: "1.5-yr Certificate in Hotel Management also offered — ₹52,000/₹55,000.", sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "law-integrated", name: "BA LLB (Hons.) / BBA LLB (Hons.)", level: "Integrated", stream: "law", school: "School of Law", duration: "5 years", eligibility: "10+2 any stream 50%", annualFee: "₹73,500 / ₹78,500 (yr-1, official)", feeSource: "official", branches: [
      { slug: "ba-llb", name: "BA LLB (Hons.)" }, { slug: "bba-llb", name: "BBA LLB (Hons.)" },
    ], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "mtech", name: "M.Tech", level: "PG", stream: "engineering", duration: "2 years", eligibility: "B.Tech relevant / M.Sc (Phy/Math/CS) / MCA; GATE preferred", annualFee: "₹88,500/₹93,500 (core) • ₹1,10,500/₹1,15,500 (AI & Data Science) — yr-1 official", feeSource: "official", branches: [
      { slug: "thermal", name: "Thermal" }, { slug: "digital-communication", name: "Digital Communication" }, { slug: "cse", name: "CSE" }, { slug: "structural", name: "Structural" }, { slug: "infosec-cyber-forensics", name: "Information Security & Cyber Forensics" }, { slug: "ai-ds", name: "AI & Data Science" },
    ], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", duration: "2 years", eligibility: "BCA/B.Sc (IT/CS) 50%", annualFee: "₹99,000/₹1,02,000 (plain) • ₹1,10,500/₹1,15,500 (AI-ML) — yr-1 official", feeSource: "official", branches: [
      { slug: "general", name: "MCA (Core)" }, { slug: "ai-ml", name: "AI-ML" },
    ], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "mba", name: "MBA / MBA Global", level: "PG", stream: "management", duration: "2 years", eligibility: "Graduation 50%; CAT/CMAT/MAT/XAT/NMAT preferred", annualFee: "₹1,65,000/₹2,35,500 (MBA) • ₹2,27,000/₹2,97,500 (MBA Global) — yr-1 official", feeSource: "official", branches: [
      { slug: "general", name: "MBA" }, { slug: "global", name: "MBA Global" },
    ], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "pg-arts-commerce", name: "M.Com / M.A. / M.Sc (Graduate Studies)", level: "PG", stream: "science", duration: "2 years", annualFee: "₹50,000 / ₹53,000 (M.Com, MA English, MA Economics — yr-1 official)", feeSource: "official", branches: [
      { slug: "mcom", name: "M.Com" }, { slug: "english", name: "M.A. English" }, { slug: "economics", name: "M.A. Economics" }, { slug: "mathematics", name: "M.Sc Mathematics" }, { slug: "physics", name: "M.Sc Physics" },
    ], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "msc-agronomy", name: "M.Sc Agronomy", level: "PG", stream: "agriculture", duration: "2 years", eligibility: "B.Sc Ag/allied 50%", annualFee: "₹70,500 / ₹73,500 (yr-1, official)", feeSource: "official", branches: [], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "msc-nutrition", name: "M.Sc Nutrition & Dietetics", level: "PG", stream: "medical", duration: "2 years", annualFee: "₹72,500 / ₹75,500 (yr-1, official)", feeSource: "official", branches: [], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "mpharma", name: "M.Pharma", level: "PG", stream: "pharmacy", duration: "2 years", eligibility: "Graduation science 50%", annualFee: "₹1,18,500 / ₹1,21,500 (yr-1, official)", feeSource: "official", branches: [
      { slug: "pharmaceutics", name: "Pharmaceutics" }, { slug: "pharmacology", name: "Pharmacology" },
    ], sourceUrl: "https://quantumuniversity.edu.in/fee-structure" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", duration: "Per UGC regulations", eligibility: "UGC-rules eligibility; university Ph.D entrance (NET-qualified exempt to interview)", branches: [], note: "Departments & seats (Jul-2026 cycle): Management 34, Applied Medical Sciences 20, Pharmacy 21, CSE 39, Computer Applications 10, Mechanical 7, Civil 4, Agronomy 4.", sourceUrl: "https://quantumuniversity.edu.in/phd" },
  ],

  /* ============ SWAMI RAMA HIMALAYAN UNIVERSITY — full official catalogue, Dec 2026.
     Fees = official per-semester TUITION (+ one-time admission ₹15–25k, exam ₹5–15.5k/sem,
     hostel ₹54,000/sem, refundable security ₹15–25k, as published). */
  "swami-rama-himalayan-university": [
    { slug: "mbbs", name: "MBBS", level: "UG", stream: "medical", school: "Himalayan Institute of Medical Sciences (HIMS)", duration: "5.5 years (incl. internship)", entrance: "NEET-UG", intake: "150 seats (2025 prospectus)", annualFee: "₹20,50,000/yr tuition + ₹1,00,000 admission + ₹2,00,000 refundable security (official 2024 fee PDF)", feeSource: "official", feeNote: "Older notices show ₹15 L with a UK-resident rebate — verify the current year's fee with the university", branches: [], sourceUrl: "https://srhu.edu.in/admission/" },
    { slug: "md-ms", name: "MD / MS", level: "PG", stream: "medical", school: "HIMS", duration: "3 years", entrance: "NEET-PG", intake: "127 seats", branches: [
      { slug: "anaesthesiology", name: "Anaesthesiology" }, { slug: "anatomy", name: "Anatomy" }, { slug: "biochemistry", name: "Biochemistry" }, { slug: "community-medicine", name: "Community Medicine" }, { slug: "dermatology", name: "Dermatology" }, { slug: "emergency-medicine", name: "Emergency Medicine" }, { slug: "general-medicine", name: "General Medicine" }, { slug: "general-surgery", name: "General Surgery" }, { slug: "ihbt", name: "Immunohaematology & Blood Transfusion" }, { slug: "microbiology", name: "Microbiology" }, { slug: "obg", name: "Obstetrics & Gynaecology" }, { slug: "ophthalmology", name: "Ophthalmology" }, { slug: "orthopaedics", name: "Orthopaedics" }, { slug: "ent", name: "ENT" }, { slug: "pathology", name: "Pathology" }, { slug: "paediatrics", name: "Paediatrics" }, { slug: "pharmacology", name: "Pharmacology" }, { slug: "physiology", name: "Physiology" }, { slug: "psychiatry", name: "Psychiatry" }, { slug: "radiation-oncology", name: "Radiation Oncology" }, { slug: "radio-diagnosis", name: "Radio-diagnosis" }, { slug: "respiratory-medicine", name: "Respiratory Medicine" },
    ], note: "Speciality-wise fees in the official PDF (hims-speciality-Fee_merged.pdf).", sourceUrl: "https://srhu.edu.in/medical-sciences/" },
    { slug: "dm-mch", name: "DM / M.Ch (Super-speciality)", level: "PG", stream: "medical", school: "HIMS", duration: "3 years", entrance: "NEET-SS", branches: [
      { slug: "cardiology", name: "DM Cardiology" }, { slug: "critical-care", name: "DM Critical Care Medicine" }, { slug: "neonatology", name: "DM Neonatology" }, { slug: "neurology", name: "DM Neurology" }, { slug: "neurosurgery", name: "M.Ch Neurosurgery" }, { slug: "surgical-oncology", name: "M.Ch Surgical Oncology" }, { slug: "urology", name: "M.Ch Urology" },
    ], sourceUrl: "https://srhu.edu.in/medical-sciences/" },
    { slug: "bsc-nursing", name: "B.Sc Nursing", level: "UG", stream: "nursing", school: "Himalayan College of Nursing", duration: "4 years", eligibility: "10+2 PCB + English 45% (reserved 40%), age ≥17", entrance: "Nursing Entrance Exam (NEE)", annualFee: "₹1,60,000/sem tuition (official)", feeSource: "official", branches: [], note: "Post Basic B.Sc Nursing (2-yr, ₹1,10,000/sem) — GNM 50%, registered.", sourceUrl: "https://srhu.edu.in/himalayan-college-of-nursing/" },
    { slug: "msc-nursing", name: "M.Sc Nursing", level: "PG", stream: "nursing", duration: "2 years", eligibility: "B.Sc Nursing 55% + 1-yr experience", annualFee: "₹2,00,000/sem tuition (official)", feeSource: "official", branches: [
      { slug: "child-health", name: "Child Health" }, { slug: "community-health", name: "Community Health" }, { slug: "medical-surgical", name: "Medical-Surgical" }, { slug: "mental-health", name: "Mental Health" }, { slug: "obg-nursing", name: "OBG Nursing" },
    ], note: "NPCC — Nurse Practitioner in Critical Care (2-yr residency, ₹2,00,000/sem) also offered.", sourceUrl: "https://srhu.edu.in/himalayan-college-of-nursing/" },
    { slug: "btech-cse", name: "B.Tech CSE", level: "UG", stream: "engineering", school: "School of Science & Technology", duration: "4 years", eligibility: "10+2 PCM/CS 50%", annualFee: "₹1,05,000/sem tuition (official)", feeSource: "official", branches: [
      { slug: "ai-ml", name: "AI & ML" }, { slug: "ds-ml", name: "Data Science & ML" }, { slug: "cyber-security", name: "Cyber Security" }, { slug: "generative-ai", name: "Generative AI" }, { slug: "cloud-mlops", name: "Cloud Computing & MLOps" },
    ], sourceUrl: "https://srhu.edu.in/school-of-science-technology/" },
    { slug: "btech-ece", name: "B.Tech ECE (VLSI Design)", level: "UG", stream: "engineering", duration: "4 years", eligibility: "10+2 45% PCM, 50% aggregate", annualFee: "₹1,00,000/sem tuition (official)", feeSource: "official", branches: [], sourceUrl: "https://srhu.edu.in/school-of-science-technology/" },
    { slug: "bca", name: "BCA", level: "UG", stream: "computer-applications", duration: "3/4 years (NEP)", eligibility: "10+2 45%", annualFee: "₹40,000/sem tuition (official)", feeSource: "official", branches: [], sourceUrl: "https://srhu.edu.in/school-of-science-technology/" },
    { slug: "bsc-data-science", name: "B.Sc Data Science", level: "UG", stream: "computer-applications", duration: "3/4 years", eligibility: "10+2 45% with Maths", annualFee: "₹40,000/sem tuition (official)", feeSource: "official", branches: [], sourceUrl: "https://srhu.edu.in/school-of-science-technology/" },
    { slug: "design-animation", name: "B.Des VFX & Gaming / B.Sc Animation", level: "UG", stream: "design", duration: "B.Des 4 years; B.Sc 3 years", eligibility: "10+2 any 45%", annualFee: "B.Des ₹1,00,000/sem • B.Sc ₹40,000/sem (official)", feeSource: "official", branches: [
      { slug: "bdes-vfx-gaming", name: "B.Des VFX & Gaming" }, { slug: "bsc-animation-vfx", name: "B.Sc Animation, VFX & Gaming" },
    ], sourceUrl: "https://srhu.edu.in/school-of-science-technology/" },
    { slug: "bba", name: "BBA", level: "UG", stream: "management", school: "School of Management Studies", duration: "3 years (Hons./Hons.-Research 4 years)", eligibility: "10+2 50% with English", annualFee: "₹80,000/sem tuition (Tourism & Wellness ₹1,00,000/sem) — official", feeSource: "official", branches: [
      { slug: "business-analytics-ai", name: "Business Analytics & AI (EY)" }, { slug: "us-cma", name: "US-CMA" }, { slug: "core", name: "Core" }, { slug: "tourism-wellness", name: "BBA Tourism & Wellness Management (VFS Global)" },
    ], sourceUrl: "https://srhu.edu.in/school-of-management-studies/" },
    { slug: "bcom", name: "B.Com", level: "UG", stream: "commerce", duration: "3 years (Hons./Research 4 years)", eligibility: "10+2 Commerce/Eco/Maths/CS 50%", annualFee: "₹80,000/sem tuition (official)", feeSource: "official", branches: [
      { slug: "acca", name: "ACCA Global Accounting" }, { slug: "capital-markets", name: "Capital Markets (NISM)" },
    ], sourceUrl: "https://srhu.edu.in/school-of-management-studies/" },
    { slug: "bsc-biosciences", name: "B.Sc / (Hons.) Biosciences", level: "UG", stream: "science", school: "School of Biosciences", duration: "3/4 years", eligibility: "10+2 PCB/PCM 50% (SC/ST 45%)", annualFee: "₹40,000/sem tuition (official)", feeSource: "official", branches: [
      { slug: "microbiology", name: "Microbiology" }, { slug: "biotechnology", name: "Biotechnology" }, { slug: "food-science", name: "Food Science & Technology" },
    ], sourceUrl: "https://srhu.edu.in/school-of-biosciences/" },
    { slug: "bsc-yoga", name: "B.Sc Yoga Science & Holistic Health", level: "UG", stream: "science", school: "School of Yoga Sciences", duration: "3–4 years", eligibility: "10+2 any 45%", annualFee: "₹22,000/sem tuition (official)", feeSource: "official", branches: [], sourceUrl: "https://srhu.edu.in/school-of-yoga-science/" },
    { slug: "bpharm", name: "B.Pharm", level: "UG", stream: "pharmacy", school: "School of Pharmaceutical Sciences", duration: "4 years (lateral entry 3 years)", eligibility: "10+2 Physics+Chemistry+(Maths/Bio)+English 50%", entrance: "CUET-UG or university merit", annualFee: "₹71,500/sem tuition (official)", feeSource: "official", lateralEntry: true, branches: [], sourceUrl: "https://srhu.edu.in/school-of-pharmaceutical-sciences/" },
    { slug: "allied-health", name: "Allied Health Sciences (UG)", level: "UG", stream: "medical", school: "Allied & Healthcare Programs", duration: "3–5 years by course", eligibility: "10+2 PCB (PCM variants accepted for some)", annualFee: "BPT ₹90,000/sem • B.MLS ₹50,000/sem • B.MRIT ₹50,000/sem • B.RTT ₹50,000/sem • B.AOTT ₹50,000/sem • B.Optom ₹50,000/sem • BASLP ₹90,000/sem (official)", feeSource: "official", branches: [
      { slug: "bpt", name: "BPT (4+1 yrs)" }, { slug: "bmls", name: "B.MLS (4 yrs)" }, { slug: "bmrit", name: "B.MRIT (3+1 yrs)" }, { slug: "brtt", name: "B.RTT Radiotherapy (4 yrs)" }, { slug: "baott", name: "B.AOTT (4 yrs)" }, { slug: "boptom", name: "B.Optom (4+1 yrs)" }, { slug: "baslp", name: "BASLP", note: "Duration shown inconsistently on official pages (2-yr in one fee table vs 4+1 nationally) — flagged" },
    ], sourceUrl: "https://srhu.edu.in/allied-healthcare-programs/" },
    { slug: "bvoc", name: "B.Voc (Culinary / Hospitality)", level: "UG", stream: "hotel-management", school: "Centre for Vocational Studies & Skill Development", duration: "3 years", eligibility: "10+2 45%, age ≤27", totalFee: "₹3,59,500 general / ₹2,84,500 UK-domicile (official totals)", feeSource: "official", branches: [
      { slug: "culinary", name: "Culinary Management" }, { slug: "hospitality", name: "Hospitality Management" },
    ], note: "Certificate in Hotel Operations (9-mo, ₹23,000 total) and GDA skill certificate also offered.", sourceUrl: "https://srhu.edu.in/centre-for-vocational-studies/" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years", eligibility: "Graduation 50% + CAT/MAT/GMAT/CMAT/XAT", annualFee: "₹1,75,000/sem tuition (official)", feeSource: "official", branches: [
      { slug: "healthcare-hospital", name: "Healthcare & Hospital Management" }, { slug: "business-analytics-ai", name: "Business Analytics & AI" }, { slug: "supply-chain-risk", name: "Supply Chain & Risk Modelling" }, { slug: "capital-markets-wealth", name: "Capital Markets & Wealth Management" }, { slug: "entrepreneurship", name: "Entrepreneurship" },
    ], sourceUrl: "https://srhu.edu.in/school-of-management-studies/" },
    { slug: "mca-mtech", name: "MCA / M.Tech CSE", level: "PG", stream: "computer-applications", duration: "2 years", eligibility: "Graduation 50% (M.Tech: or GATE)", annualFee: "₹55,000/sem tuition each (official)", feeSource: "official", branches: [
      { slug: "mca", name: "MCA" }, { slug: "mtech-cse", name: "M.Tech CSE" },
    ], sourceUrl: "https://srhu.edu.in/school-of-science-technology/" },
    { slug: "msc", name: "M.Sc (Biosciences & Chemistry)", level: "PG", stream: "science", duration: "2 years", annualFee: "₹50,000/sem tuition (official)", feeSource: "official", branches: [
      { slug: "microbiology", name: "Microbiology" }, { slug: "biochemistry", name: "Biochemistry" }, { slug: "biotechnology", name: "Biotechnology" }, { slug: "environmental-sciences", name: "Environmental Sciences" }, { slug: "pharmaceutical-chemistry", name: "Pharmaceutical Chemistry", note: "Duration shown inconsistently (2-yr vs 5-yr in one fee table) — flagged" },
    ], sourceUrl: "https://srhu.edu.in/school-of-biosciences/" },
    { slug: "msc-yoga", name: "M.Sc Yoga Science / Yoga Therapy", level: "PG", stream: "science", duration: "2 years", annualFee: "₹17,000/sem (Yoga Science) • ₹22,000/sem (Yoga Therapy) — official", feeSource: "official", branches: [
      { slug: "yoga-science", name: "Yoga Science & Holistic Health" }, { slug: "yoga-therapy", name: "Yoga Therapy" },
    ], sourceUrl: "https://srhu.edu.in/school-of-yoga-science/" },
    { slug: "health-pg", name: "Health Sciences (PG)", level: "PG", stream: "medical", duration: "2 years", annualFee: "MPT ₹1,40,000/sem • M.MLS ₹80,000/sem (official; Medical Physics fee not shown)", feeSource: "official", branches: [
      { slug: "mpt", name: "MPT (Physiotherapy)" }, { slug: "mmls", name: "M.MLS" }, { slug: "medical-physics", name: "M.Sc Medical Physics" }, { slug: "clinical-research", name: "M.Sc Clinical Research" }, { slug: "medical-anatomy", name: "M.Sc Medical Anatomy" }, { slug: "medical-physiology", name: "M.Sc Medical Physiology" }, { slug: "medical-pharmacology", name: "M.Sc Medical Pharmacology" }, { slug: "medical-microbiology", name: "M.Sc Medical Microbiology" }, { slug: "medical-biochemistry", name: "M.Sc Medical Biochemistry" }, { slug: "epidemiology", name: "M.Sc Epidemiology" }, { slug: "health-statistics", name: "M.Sc Statistics (Data Science & Health Analytics)" }, { slug: "msw", name: "MSW" }, { slug: "mha", name: "MHA", note: "Details only in brochure PDF" },
    ], sourceUrl: "https://srhu.edu.in/admission/" },
    { slug: "pgd-clinical-psychology", name: "PG Diploma in Clinical Psychology", level: "Diploma", stream: "medical", duration: "12 months", eligibility: "PG in Psychology/allied", entrance: "University Level Entrance Test", branches: [], note: "1-yr clinical fellowships (Critical Care, Interventional Radiology, Neonatology, Onco-Radiology, Paediatric ICU, Fellowship Nursing ₹75,000/sem) also offered.", sourceUrl: "https://srhu.edu.in/department-of-clinical-psychology/" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "medical", duration: "Per UGC regulations", eligibility: "Per Ph.D notice; university entrance", branches: [], note: "~21 areas: Computer Science, Management (Finance/Marketing/HR), Biochemistry, Biotechnology, Microbiology, Yoga Sciences, Nursing (5 specialities), Pharmacy, Epidemiology, Medical Physics, Hospital Administration, Clinical Research, Immunology, Pharmacology, Cancer Biology, Medical Biochemistry, Psychology & Clinical Psychology, Physiology, Neurosciences, Library & Information Science.", sourceUrl: "https://srhu.edu.in/admission/" },
  ],

  /* ============ DEV BHOOMI UTTARAKHAND UNIVERSITY — catalogue from the OFFICIAL admissions portal
     apply.dbuu.ac.in (the main site blocks automated access). Durations/fees/eligibility are NOT
     published on the portal pages fetched — those fields are honestly omitted. */
  "dev-bhoomi-uttarakhand-university": [
    { slug: "btech", name: "B.Tech", level: "UG", stream: "engineering", school: "School of Engineering & Computing", branches: [
      { slug: "cse", name: "CSE" }, { slug: "cse-ai-ml", name: "CSE (AI & ML)" }, { slug: "cse-cyber", name: "CSE (Cyber Security & Forensics)" }, { slug: "cse-data-science", name: "CSE (Data Science)" }, { slug: "cse-ai-ds", name: "CSE (AI & Data Science)" }, { slug: "civil", name: "Civil" }, { slug: "mechanical", name: "Mechanical" }, { slug: "ece", name: "ECE" }, { slug: "electrical", name: "Electrical" }, { slug: "electrical-ev", name: "Electrical (EV Technology)" }, { slug: "aerospace", name: "Aerospace" }, { slug: "biotechnology", name: "Biotechnology (Allied Sciences)" },
    ], note: "Durations/fees not published on accessible official pages.", sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "bca", name: "BCA / B.Sc IT / B.Sc CS", level: "UG", stream: "computer-applications", branches: [
      { slug: "general", name: "BCA (also with Research)" }, { slug: "data-science", name: "BCA Data Science" }, { slug: "ai-ds", name: "BCA AI & Data Science" }, { slug: "full-stack", name: "BCA Full Stack Development" }, { slug: "cyber-security", name: "BCA Cyber Security" }, { slug: "bsc-it", name: "B.Sc IT (with research option)" }, { slug: "bsc-cs-ai-ds", name: "B.Sc (CS) AI & Data Science" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "bba", name: "BBA", level: "UG", stream: "management", school: "School of Management & Commerce", branches: [
      { slug: "hr", name: "HR" }, { slug: "marketing", name: "Marketing" }, { slug: "finance", name: "Finance" }, { slug: "international-business", name: "International Business" }, { slug: "business-analytics", name: "Business Analytics" }, { slug: "digital-marketing", name: "Digital Marketing" }, { slug: "fintech", name: "FinTech & Digital Banking" }, { slug: "ai-ds", name: "AI & Data Science" }, { slug: "acca", name: "with ACCA" }, { slug: "cma", name: "with CMA" }, { slug: "aviation", name: "BBA Aviation & Airport Management" }, { slug: "tourism-event", name: "BBA Tourism & Event Management" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "bcom-hons", name: "B.Com (Hons.)", level: "UG", stream: "commerce", branches: [
      { slug: "general", name: "B.Com (Hons.)" }, { slug: "acca", name: "with ACCA" }, { slug: "cma", name: "with CMA" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "bpharm", name: "B.Pharm / Pharm.D", level: "UG", stream: "pharmacy", school: "School of Pharmacy & Research", lateralEntry: true, branches: [
      { slug: "bpharm", name: "B.Pharm (+ lateral entry)" }, { slug: "pharmd", name: "Pharm.D" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "hotel-management", name: "Hotel Management (UG)", level: "UG", stream: "hotel-management", school: "School of Hotel Management & Tourism", branches: [
      { slug: "bsc-hhm", name: "B.Sc Hotel & Hospitality Management" }, { slug: "bhm", name: "Bachelor of Hotel Management" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture & Allied", level: "UG", stream: "agriculture", school: "School of Agriculture", branches: [
      { slug: "agriculture", name: "Agriculture" }, { slug: "community-science", name: "Community Science" }, { slug: "natural-farming", name: "Natural Farming" }, { slug: "forestry", name: "Forestry" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "bdes", name: "B.Des / Animation", level: "UG", stream: "design", school: "School of Animation, Design & Planning", branches: [
      { slug: "ui-ux", name: "Digital Product Design & UI/UX" }, { slug: "interior", name: "Interior Design" }, { slug: "graphic", name: "Graphic Design" }, { slug: "game-animation", name: "Game Design & Animation" }, { slug: "bsc-animation", name: "B.Sc Animation, VFX & Gaming" }, { slug: "fashion", name: "B.Des / B.Sc Fashion Design" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "barch", name: "B.Arch", level: "UG", stream: "architecture", school: "Dev Bhoomi School of Architecture (CoA-approved)", duration: "5 years", branches: [], note: "Diploma in Architecture (D.Arch) also offered.", sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "ba", name: "BA (Hons.) / BFA", level: "UG", stream: "arts", school: "School of Journalism & Liberal Arts", branches: [
      { slug: "english", name: "English" }, { slug: "jmc", name: "Journalism & Mass Communication" }, { slug: "psychology", name: "Psychology" }, { slug: "bfa", name: "BFA (Fine Arts)" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "bsc-nursing", name: "B.Sc Nursing", level: "UG", stream: "nursing", school: "School of Nursing", duration: "4 years", branches: [], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "bsc-allied", name: "B.Sc (Hons.) Allied Sciences", level: "UG", stream: "science", school: "School of Allied Sciences", branches: [
      { slug: "forensic-science", name: "Forensic Science" }, { slug: "food-technology", name: "Food Technology" }, { slug: "biotechnology", name: "Biotechnology" }, { slug: "chemistry", name: "Chemistry" }, { slug: "zoology", name: "Zoology" }, { slug: "microbiology", name: "Microbiology" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "paramedical", name: "Paramedical (UG)", level: "UG", stream: "medical", school: "Dev Bhoomi Medical College of Paramedical Sciences", branches: [
      { slug: "bpt", name: "BPT" }, { slug: "bmrit", name: "B.MRIT" }, { slug: "baott", name: "B.AOTT" }, { slug: "boptom", name: "B.Optom" }, { slug: "bmls", name: "B.MLS" }, { slug: "bha", name: "BHA (Hospital Administration)" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "law", name: "Law (LL.B & Integrated)", level: "Integrated", stream: "law", school: "School of Law", branches: [
      { slug: "llb", name: "LL.B (3-yr)" }, { slug: "ba-llb", name: "BA LL.B (Hons.) 5-yr" }, { slug: "bba-llb", name: "BBA LL.B (Hons.) 5-yr" }, { slug: "bcom-llb", name: "B.Com LL.B (Hons.) 5-yr" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "mtech", name: "M.Tech", level: "PG", stream: "engineering", branches: [
      { slug: "cse", name: "CSE" }, { slug: "ece-digital-comm", name: "ECE (Digital Communication)" }, { slug: "mechanical", name: "Mechanical (Energy/Thermal/Production)" }, { slug: "electrical-smart-grid", name: "Electrical (Smart Grid)" }, { slug: "civil", name: "Civil (Structural/Geotechnical/Transportation)" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", branches: [
      { slug: "general", name: "MCA (Core)" }, { slug: "ai-ds", name: "AI & Data Science" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", branches: [
      { slug: "logistics-scm", name: "Logistics & SCM" }, { slug: "hr", name: "HR" }, { slug: "marketing", name: "Marketing" }, { slug: "finance", name: "Finance" }, { slug: "international-business", name: "International Business" }, { slug: "digital-marketing", name: "Digital Marketing" }, { slug: "business-analytics", name: "Business Analytics" }, { slug: "agribusiness", name: "Agribusiness" }, { slug: "ai-ds", name: "AI & Data Science" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "mpharm", name: "M.Pharm / M.Sc Pharmaceutical Chemistry", level: "PG", stream: "pharmacy", branches: [
      { slug: "pharmaceutics", name: "Pharmaceutics" }, { slug: "pharmacology", name: "Pharmacology" }, { slug: "pharmaceutical-chemistry", name: "M.Sc Pharmaceutical Chemistry" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "pg-other", name: "PG programmes (Management/Hospitality/Planning/Design/Arts)", level: "PG", stream: "arts", branches: [
      { slug: "mhm", name: "Master in Hotel Management" }, { slug: "mplan", name: "Master of Planning" }, { slug: "mdes-interior", name: "M.Des Interior" }, { slug: "mdes-ui-ux", name: "M.Des Digital Product Design (UI/UX)" }, { slug: "msc-animation", name: "M.Sc Animation & Multimedia" }, { slug: "ma-english", name: "MA English" }, { slug: "ma-jmc", name: "MA Journalism & Mass Communication" }, { slug: "ma-fashion", name: "MA Fashion Design & Merchandising" }, { slug: "mfa", name: "MFA" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "msc", name: "M.Sc (Sciences)", level: "PG", stream: "science", branches: [
      { slug: "microbiology", name: "Microbiology" }, { slug: "food-technology", name: "Food Technology" }, { slug: "biotechnology", name: "Biotechnology" }, { slug: "forensic-science", name: "Forensic Science" }, { slug: "industrial-chemistry", name: "Industrial Chemistry" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "msc-agriculture", name: "M.Sc Agriculture", level: "PG", stream: "agriculture", branches: [
      { slug: "agronomy", name: "Agronomy" }, { slug: "plant-pathology", name: "Plant Pathology" }, { slug: "genetics-plant-breeding", name: "Genetics & Plant Breeding" }, { slug: "horticulture", name: "Horticulture (Vegetable Science)" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "health-pg", name: "MHA / MPH / LL.M", level: "PG", stream: "medical", branches: [
      { slug: "mha", name: "MHA" }, { slug: "mph", name: "MPH" }, { slug: "llm", name: "LL.M" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "diplomas", name: "Diploma programmes", level: "Diploma", stream: "diploma", branches: [
      { slug: "dpharm", name: "D.Pharm" }, { slug: "gnm", name: "GNM (Nursing)" }, { slug: "dhm-fb", name: "Diploma Hotel Mgmt (Food & Beverage Service)" }, { slug: "dhm-bakery", name: "Diploma Hotel Mgmt (Bakery & Confectionery)" }, { slug: "dhm-food-production", name: "Diploma Hotel Mgmt (Food Production)" }, { slug: "darch", name: "Diploma in Architecture" }, { slug: "fashion", name: "Diploma in Fashion Design" }, { slug: "poly-cse", name: "Polytechnic CSE (UBTER)" }, { slug: "poly-civil", name: "Polytechnic Civil" }, { slug: "poly-electrical", name: "Polytechnic Electrical" }, { slug: "poly-mech-production", name: "Polytechnic Mechanical (Production)" }, { slug: "poly-mech-automobile", name: "Polytechnic Mechanical (Automobile)" },
    ], sourceUrl: "https://apply.dbuu.ac.in/" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", branches: [], note: "Offered across schools; the disciplines page was not accessible (main site blocks automated access).", sourceUrl: "https://www.dbuu.ac.in/" },
  ],

  /* ============ NEW INSTITUTIONS (researched 9 Dec 2026, official sites) ============ */

  "tulas-university": [
    { slug: "btech", name: "B.Tech", level: "UG", stream: "engineering", duration: "4 years", branches: [
      { slug: "cse", name: "CSE" }, { slug: "cse-ai-ml", name: "CSE (AI & ML)" }, { slug: "cse-cyber", name: "CSE (Cyber Security)" }, { slug: "cse-data-science", name: "CSE (Data Science)" }, { slug: "civil", name: "Civil" }, { slug: "mechanical", name: "Mechanical" }, { slug: "ece", name: "ECE" }, { slug: "eee", name: "EEE" },
    ], feeNote: "Fees not published openly on the official site (aggregator ≈₹93,000/sem yr-1 for CSE — unverified)", sourceUrl: "https://tulas.edu.in/" },
    { slug: "bca", name: "BCA", level: "UG", stream: "computer-applications", duration: "3 years", branches: [
      { slug: "general", name: "BCA (Core)" }, { slug: "ai-ml", name: "AI & ML" }, { slug: "cyber-security", name: "Cybersecurity" },
    ], sourceUrl: "https://tulas.edu.in/" },
    { slug: "bba", name: "BBA", level: "UG", stream: "management", duration: "3 years", branches: [
      { slug: "general", name: "BBA (Core)" }, { slug: "business-analytics", name: "Business Analytics" }, { slug: "digital-marketing", name: "Digital Marketing" },
    ], sourceUrl: "https://tulas.edu.in/" },
    { slug: "bcom", name: "B.Com / B.Com (Hons.)", level: "UG", stream: "commerce", duration: "3 years", branches: [], note: "Some B.Com (Hons.) pages still show SDSUV affiliation — transition in progress.", sourceUrl: "https://tulas.edu.in/" },
    { slug: "ba-jmc", name: "BA (Hons.) Journalism & Mass Communication", level: "UG", stream: "arts", duration: "3 years", branches: [], sourceUrl: "https://tulas.edu.in/" },
    { slug: "bpharm", name: "B.Pharm", level: "UG", stream: "pharmacy", duration: "4 years", branches: [], sourceUrl: "https://tulas.edu.in/" },
    { slug: "llb", name: "LL.B (3-year)", level: "UG", stream: "law", duration: "3 years", branches: [], sourceUrl: "https://tulas.edu.in/" },
    { slug: "law-integrated", name: "BA LL.B / BBA LL.B (Integrated)", level: "Integrated", stream: "law", duration: "5 years", branches: [{ slug: "ba-llb", name: "BA LL.B" }, { slug: "bba-llb", name: "BBA LL.B" }], sourceUrl: "https://tulas.edu.in/" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture", level: "UG", stream: "agriculture", duration: "4 years", branches: [], sourceUrl: "https://tulas.edu.in/" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years", branches: [
      { slug: "general", name: "MBA (Core)" }, { slug: "digital-marketing", name: "Digital Marketing" }, { slug: "business-analytics-ai", name: "Business Analytics & AI" }, { slug: "fintech", name: "Fintech" }, { slug: "healthcare-hospital", name: "Healthcare & Hospital Management" }, { slug: "hospitality", name: "Hospitality Management" },
    ], sourceUrl: "https://tulas.edu.in/" },
    { slug: "mtech", name: "M.Tech", level: "PG", stream: "engineering", duration: "2 years", branches: [
      { slug: "cse", name: "CSE" }, { slug: "thermal", name: "Thermal" }, { slug: "structural", name: "Structural" },
    ], sourceUrl: "https://tulas.edu.in/" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", duration: "2 years", branches: [{ slug: "general", name: "MCA (Core)" }, { slug: "ai-ml", name: "AI & ML" }], sourceUrl: "https://tulas.edu.in/" },
    { slug: "msc-agronomy", name: "M.Sc Agronomy", level: "PG", stream: "agriculture", duration: "2 years", branches: [], sourceUrl: "https://tulas.edu.in/" },
    { slug: "polytechnic", name: "Polytechnic Diploma", level: "Diploma", stream: "engineering", duration: "3 years", branches: [
      { slug: "civil", name: "Civil" }, { slug: "mechanical", name: "Mechanical" }, { slug: "cse", name: "CSE" },
    ], sourceUrl: "https://tulas.edu.in/" },
    { slug: "dpharm", name: "D.Pharm", level: "Diploma", stream: "pharmacy", duration: "2 years", branches: [], sourceUrl: "https://tulas.edu.in/" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", branches: [], note: "Listed on the official site; disciplines not specified.", sourceUrl: "https://tulas.edu.in/" },
  ],

  "rit-roorkee": [
    { slug: "btech", name: "B.Tech", level: "UG", stream: "engineering", duration: "4 years", branches: [
      { slug: "cse", name: "CSE" }, { slug: "cse-ai-ml", name: "CSE (AI & ML)" }, { slug: "civil", name: "Civil" }, { slug: "electrical", name: "Electrical" }, { slug: "ece", name: "ECE" }, { slug: "mechanical", name: "Mechanical" },
    ], feeNote: "Fees not on the official site (aggregators ≈₹1.05–1.3 L/yr, conflicting — unverified)", sourceUrl: "https://ritroorkee.com/" },
    { slug: "bca", name: "BCA", level: "UG", stream: "computer-applications", duration: "3 years", branches: [], sourceUrl: "https://ritroorkee.com/" },
    { slug: "bba", name: "BBA", level: "UG", stream: "management", duration: "3 years", branches: [], sourceUrl: "https://ritroorkee.com/" },
    { slug: "bed", name: "B.Ed", level: "UG", stream: "education", duration: "2 years", branches: [], sourceUrl: "https://ritroorkee.com/" },
    { slug: "bsc-agriculture", name: "B.Sc Agriculture", level: "UG", stream: "agriculture", duration: "4 years", branches: [], sourceUrl: "https://ritroorkee.com/" },
    { slug: "bsc-nursing", name: "B.Sc Nursing", level: "UG", stream: "nursing", duration: "4 years", branches: [], sourceUrl: "https://ritroorkee.com/" },
    { slug: "paramedical", name: "B.Sc Paramedical / BPT", level: "UG", stream: "medical", branches: [
      { slug: "optometry", name: "Optometry" }, { slug: "mlt", name: "Medical Lab Technology" }, { slug: "ot-technology", name: "OT Technology" }, { slug: "radio-imaging", name: "Radio & Imaging Technology" }, { slug: "medical-microbiology", name: "Medical Microbiology" }, { slug: "bpt", name: "BPT (Physiotherapy)" },
    ], sourceUrl: "https://ritroorkee.com/" },
    { slug: "ba-llb", name: "BA LL.B (Integrated)", level: "Integrated", stream: "law", duration: "5 years", branches: [], sourceUrl: "https://ritroorkee.com/" },
    { slug: "mtech", name: "M.Tech", level: "PG", stream: "engineering", duration: "2 years", branches: [
      { slug: "structural-construction", name: "Structural Engg & Construction" }, { slug: "electrical", name: "Electrical" }, { slug: "production", name: "Production" },
    ], sourceUrl: "https://ritroorkee.com/" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", duration: "2 years", branches: [], sourceUrl: "https://ritroorkee.com/" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years", branches: [], sourceUrl: "https://ritroorkee.com/" },
    { slug: "gnm", name: "GNM (Nursing Diploma)", level: "Diploma", stream: "nursing", duration: "3.5 years", branches: [], sourceUrl: "https://ritroorkee.com/" },
  ],

  "grd-imt-dehradun": [
    { slug: "btech", name: "B.Tech", level: "UG", stream: "engineering", duration: "4 years", branches: [
      { slug: "cse", name: "CSE" }, { slug: "civil", name: "Civil" }, { slug: "mechanical", name: "Mechanical" }, { slug: "electrical", name: "Electrical" }, { slug: "ece", name: "ECE" },
    ], feeNote: "No fees published officially or reliably via aggregators", sourceUrl: "https://grdedu.in/" },
    { slug: "bca", name: "BCA", level: "UG", stream: "computer-applications", duration: "3 years", branches: [], sourceUrl: "https://grdedu.in/" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture", level: "UG", stream: "agriculture", duration: "4 years", branches: [], sourceUrl: "https://grdedu.in/" },
    { slug: "bsc-animation", name: "B.Sc Animation & Multimedia", level: "UG", stream: "design", duration: "3 years", branches: [], sourceUrl: "https://grdedu.in/" },
    { slug: "bba", name: "BBA", level: "UG", stream: "management", duration: "3 years", branches: [], sourceUrl: "https://grdedu.in/" },
    { slug: "bcom", name: "B.Com", level: "UG", stream: "commerce", duration: "3 years", branches: [], sourceUrl: "https://grdedu.in/" },
    { slug: "llb", name: "LL.B", level: "UG", stream: "law", duration: "3 years", branches: [], sourceUrl: "https://grdedu.in/" },
    { slug: "law-integrated", name: "BBA LL.B / BA LL.B (Integrated)", level: "Integrated", stream: "law", duration: "5 years", branches: [{ slug: "bba-llb", name: "BBA LL.B" }, { slug: "ba-llb", name: "BA LL.B" }], sourceUrl: "https://grdedu.in/" },
    { slug: "ba", name: "BA (JMC / Fine Arts)", level: "UG", stream: "arts", duration: "3 years", branches: [
      { slug: "jmc", name: "Journalism & Mass Communication" }, { slug: "fine-arts", name: "Fine Arts" },
    ], sourceUrl: "https://grdedu.in/" },
    { slug: "hotel-hospital", name: "BHM / BHA", level: "UG", stream: "hotel-management", branches: [
      { slug: "bhm", name: "BHM (Hotel Management)" }, { slug: "bha", name: "BHA (Hospital Administration)" },
    ], sourceUrl: "https://grdedu.in/" },
    { slug: "bsc-nursing", name: "B.Sc Nursing / Post Basic B.Sc Nursing", level: "UG", stream: "nursing", duration: "4 years (PB 2 years)", branches: [
      { slug: "bsc-nursing", name: "B.Sc Nursing" }, { slug: "pb-bsc-nursing", name: "Post Basic B.Sc Nursing" },
    ], sourceUrl: "https://grdedu.in/" },
    { slug: "allied-health", name: "Allied Health (UG)", level: "UG", stream: "medical", branches: [
      { slug: "bmls", name: "BMLS" }, { slug: "bmrit", name: "BMRIT" }, { slug: "bpt", name: "BPT" }, { slug: "boptom", name: "B.Optom" }, { slug: "anaesthesia-ot", name: "B.Sc Anaesthesia & OT Technology" },
    ], sourceUrl: "https://grdedu.in/" },
    { slug: "bpharm", name: "B.Pharm", level: "UG", stream: "pharmacy", duration: "4 years", branches: [], sourceUrl: "https://grdedu.in/" },
    { slug: "mtech", name: "M.Tech", level: "PG", stream: "engineering", duration: "2 years", branches: [
      { slug: "cse", name: "CSE" }, { slug: "civil", name: "Civil" }, { slug: "electrical", name: "Electrical" }, { slug: "mechanical-manufacturing", name: "Mechanical (Manufacturing Science)" }, { slug: "ece", name: "ECE" },
    ], sourceUrl: "https://grdedu.in/" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", duration: "2 years", branches: [], sourceUrl: "https://grdedu.in/" },
    { slug: "msc", name: "M.Sc", level: "PG", stream: "science", duration: "2 years", branches: [
      { slug: "physics", name: "Physics" }, { slug: "chemistry", name: "Chemistry" }, { slug: "agriculture", name: "Agriculture" },
    ], sourceUrl: "https://grdedu.in/" },
    { slug: "pg-commerce-arts", name: "M.Com / LL.M / MA / MHM / MHA", level: "PG", stream: "arts", duration: "2 years (LL.M 1–2 years)", branches: [
      { slug: "mcom", name: "M.Com" }, { slug: "llm", name: "LL.M" }, { slug: "ma-jmc", name: "MA (JMC)" }, { slug: "ma-english", name: "MA (English)" }, { slug: "mhm", name: "MHM" }, { slug: "mha", name: "MHA" },
    ], sourceUrl: "https://grdedu.in/" },
    { slug: "mpharm", name: "M.Pharm", level: "PG", stream: "pharmacy", duration: "2 years", branches: [
      { slug: "pharmaceutics", name: "Pharmaceutics" }, { slug: "pharmacognosy", name: "Pharmacognosy" }, { slug: "pharmacology", name: "Pharmacology" }, { slug: "pharmaceutical-chemistry", name: "Pharmaceutical Chemistry" },
    ], sourceUrl: "https://grdedu.in/" },
    { slug: "diplomas", name: "Diploma programmes", level: "Diploma", stream: "diploma", branches: [
      { slug: "dhm", name: "Diploma in Hotel Management" }, { slug: "dpharm", name: "D.Pharm" }, { slug: "gnm", name: "GNM" }, { slug: "poly-cse", name: "Polytechnic CSE" }, { slug: "poly-civil", name: "Polytechnic Civil" }, { slug: "poly-electrical", name: "Polytechnic Electrical" }, { slug: "poly-mechanical", name: "Polytechnic Mechanical" }, { slug: "poly-automobile", name: "Polytechnic Automobile" }, { slug: "poly-ev", name: "Polytechnic Electric Vehicle Technology" },
    ], sourceUrl: "https://grdedu.in/" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", branches: [], note: "Listed; disciplines unspecified.", sourceUrl: "https://grdedu.in/" },
  ],

  "sgrr-university": [
    { slug: "mbbs", name: "MBBS", level: "UG", stream: "medical", school: "School of Medical & Health Sciences", duration: "5.5 years (incl. internship)", entrance: "NEET-UG", branches: [], feeNote: "Official fee page publishes fees only as images (aggregator ≈₹78.75 L total — unverified)", sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "md-ms", name: "MD / MS", level: "PG", stream: "medical", duration: "3 years", entrance: "NEET-PG", branches: [
      { slug: "md", name: "MD (15 specialities)", note: "Incl. General Medicine, Paediatrics, Psychiatry, Radio Diagnosis" }, { slug: "ms", name: "MS (ENT, General Surgery, Gynae & Obs, Ophthalmology, Orthopaedics)" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "bsc-nursing", name: "B.Sc Nursing / Post Basic", level: "UG", stream: "nursing", duration: "4 years (PB 2 years)", branches: [
      { slug: "bsc-nursing", name: "B.Sc Nursing" }, { slug: "pb-bsc-nursing", name: "Post Basic B.Sc Nursing" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "allied-health", name: "Allied Health (UG)", level: "UG", stream: "medical", branches: [
      { slug: "bpt", name: "BPT" }, { slug: "bmlt", name: "BMLT" }, { slug: "bmrit", name: "BMRIT" }, { slug: "ott", name: "B.Sc OTT" }, { slug: "optometry", name: "B.Sc Optometry" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "bpharm", name: "B.Pharm / Pharm.D", level: "UG", stream: "pharmacy", duration: "4 years (Pharm.D 6 years)", lateralEntry: true, branches: [
      { slug: "bpharm", name: "B.Pharm (+ lateral entry)" }, { slug: "pharmd", name: "Pharm.D" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "btech-cse", name: "B.Tech CSE (AI & ML)", level: "UG", stream: "engineering", duration: "4 years", branches: [], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "bca", name: "BCA / B.Sc IT", level: "UG", stream: "computer-applications", duration: "3 years (Hons. 4 years)", branches: [
      { slug: "bca", name: "BCA / BCA (Hons.)" }, { slug: "bsc-it", name: "B.Sc IT / (Hons.)" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "bcom", name: "B.Com / with ACCA", level: "UG", stream: "commerce", duration: "3 years", branches: [{ slug: "general", name: "B.Com" }, { slug: "acca", name: "with ACCA" }], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "bba", name: "BBA / BHA / BHM", level: "UG", stream: "management", duration: "3–4 years", branches: [
      { slug: "bba", name: "BBA" }, { slug: "business-analytics", name: "BBA (Business Analytics)" }, { slug: "bha", name: "BHA (Hospital Administration)" }, { slug: "bhm", name: "BHM (Hotel Management)" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture", level: "UG", stream: "agriculture", duration: "4 years", branches: [], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "bsc", name: "B.Sc (Sciences)", level: "UG", stream: "science", duration: "3 years", branches: [
      { slug: "pcm", name: "PCM" }, { slug: "cbz", name: "CBZ" }, { slug: "pmg", name: "PMG" }, { slug: "zbg", name: "ZBG" }, { slug: "biotechnology", name: "Biotechnology" }, { slug: "microbiology", name: "Microbiology" }, { slug: "food-technology", name: "Food Technology" }, { slug: "food-nutrition", name: "Food Nutrition & Dietetics" }, { slug: "forensic-science", name: "Forensic Science" }, { slug: "yogic-science", name: "Yogic Science" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "ba", name: "BA / BA JMC", level: "UG", stream: "arts", duration: "3 years (Hons. 4 years)", branches: [
      { slug: "ba", name: "BA" }, { slug: "jmc", name: "JMC / (Hons.) / (Hons. with Research)" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "bed", name: "B.Ed", level: "UG", stream: "education", duration: "2 years", branches: [], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "mba-pg", name: "MBA / M.Com / MHA / MCA / M.Ed / MSW", level: "PG", stream: "management", duration: "2 years", branches: [
      { slug: "mba", name: "MBA" }, { slug: "mcom", name: "M.Com" }, { slug: "mha", name: "MHA" }, { slug: "mca", name: "MCA" }, { slug: "med", name: "M.Ed" }, { slug: "msw", name: "MSW" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "ma", name: "M.A.", level: "PG", stream: "arts", duration: "2 years", branches: [
      { slug: "economics", name: "Economics" }, { slug: "history", name: "History" }, { slug: "home-science", name: "Home Science" }, { slug: "mass-comm", name: "Mass Communication" }, { slug: "music", name: "Music" }, { slug: "political-science", name: "Political Science" }, { slug: "psychology", name: "Psychology" }, { slug: "english", name: "English" }, { slug: "geography", name: "MA/M.Sc Geography" }, { slug: "yogic-science", name: "Human Consciousness & Yogic Science" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "msc", name: "M.Sc", level: "PG", stream: "science", duration: "2 years", branches: [
      { slug: "yogic-science", name: "Yogic Science (+ variants)" }, { slug: "biotechnology", name: "Biotechnology" }, { slug: "botany", name: "Botany" }, { slug: "chemistry", name: "Chemistry" }, { slug: "food-technology", name: "Food Technology" }, { slug: "forensic-science", name: "Forensic Science" }, { slug: "geology", name: "Geology" }, { slug: "mathematics", name: "Mathematics" }, { slug: "microbiology", name: "Microbiology" }, { slug: "physics", name: "Physics" }, { slug: "zoology", name: "Zoology" }, { slug: "nursing", name: "Nursing" }, { slug: "mlt", name: "MLT" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "msc-agriculture", name: "M.Sc (Ag.)", level: "PG", stream: "agriculture", duration: "2 years", branches: [
      { slug: "agronomy", name: "Agronomy" }, { slug: "entomology", name: "Entomology" }, { slug: "plant-pathology", name: "Plant Pathology" }, { slug: "soil-science", name: "Soil Science" }, { slug: "genetics-plant-breeding", name: "Genetics & Plant Breeding" }, { slug: "horticulture", name: "Horticulture" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "mpharm", name: "M.Pharm / Pharm.D (PB)", level: "PG", stream: "pharmacy", duration: "2 years", branches: [
      { slug: "pharmaceutics", name: "Pharmaceutics" }, { slug: "pharmacology", name: "Pharmacology" }, { slug: "pharmacognosy", name: "Pharmacognosy" }, { slug: "pharmaceutical-chemistry", name: "Pharmaceutical Chemistry" }, { slug: "quality-assurance", name: "Quality Assurance" }, { slug: "pharmacy-practice", name: "Pharmacy Practice" }, { slug: "pharmd-pb", name: "Pharm.D (Post Baccalaureate)" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "mpt", name: "MPT", level: "PG", stream: "medical", duration: "2 years", branches: [
      { slug: "cardio-pulmonary", name: "Cardio-Pulmonary" }, { slug: "neuro", name: "Neurology" }, { slug: "ortho", name: "Orthopaedics" }, { slug: "paediatrics", name: "Paediatrics" }, { slug: "sports", name: "Sports" }, { slug: "obs-gynae", name: "Obs & Gynae" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "diplomas", name: "Diplomas (ANM / GNM / D.Pharm / PG Diploma)", level: "Diploma", stream: "diploma", branches: [
      { slug: "anm", name: "ANM" }, { slug: "gnm", name: "GNM" }, { slug: "dpharm", name: "D.Pharm" }, { slug: "pgd-guidance", name: "PG Diploma Guidance & Counselling" },
    ], sourceUrl: "https://www.sgrru.ac.in/" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", branches: [], note: "46 disciplines across 11 schools — Education; Agriculture (7); Basic & Applied Sciences (10); Management/Commerce/Hospital Admin; Humanities (12); Pharmaceutical Sciences; Medical & Health Sciences (8); Computer Science; Physiotherapy; Nursing; Yogic Science.", sourceUrl: "https://www.sgrru.ac.in/" },
  ],

  "ims-unison-university": [
    { slug: "bba", name: "BBA / BBA (Hons.)", level: "UG", stream: "management", school: "School of Management", duration: "3 years (Hons. 4 years)", branches: [], feeNote: "Official session-wise fee PDFs at iuu.ac/pdf/fee-structure — figures not machine-readable; aggregator estimates conflict", sourceUrl: "https://www.iuu.ac/" },
    { slug: "bcom", name: "B.Com / B.Com (Hons.)", level: "UG", stream: "commerce", duration: "3 years (Hons. 4 years)", branches: [], sourceUrl: "https://www.iuu.ac/" },
    { slug: "ba-liberal", name: "BA (Hons.) Liberal Arts", level: "UG", stream: "arts", duration: "3–4 years", branches: [], sourceUrl: "https://www.iuu.ac/" },
    { slug: "ba-jmc", name: "BA (Hons.) Journalism & Mass Communication", level: "UG", stream: "arts", duration: "3–4 years", branches: [], sourceUrl: "https://www.iuu.ac/" },
    { slug: "llb", name: "LL.B (3-year)", level: "UG", stream: "law", school: "School of Law", duration: "3 years", branches: [], sourceUrl: "https://www.iuu.ac/" },
    { slug: "law-integrated", name: "BA-LL.B (Hons.) / BBA-LL.B (Hons.)", level: "Integrated", stream: "law", duration: "5 years", branches: [
      { slug: "ba-llb", name: "BA-LL.B (Hons.)" }, { slug: "bba-llb", name: "BBA-LL.B (Hons.)" },
    ], note: "BCI approval letter for 2026-27 published on the official recognition page.", sourceUrl: "https://www.iuu.ac/" },
    { slug: "bhm", name: "BHM (Hotel Management)", level: "UG", stream: "hotel-management", duration: "4 years", branches: [], sourceUrl: "https://www.iuu.ac/" },
    { slug: "bca", name: "BCA", level: "UG", stream: "computer-applications", duration: "3 years", branches: [], sourceUrl: "https://www.iuu.ac/" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years", branches: [
      { slug: "marketing", name: "Marketing" }, { slug: "finance", name: "Finance" }, { slug: "hrm", name: "HRM" }, { slug: "operations", name: "Operations" },
    ], note: "Dual-specialisation option; approx. yr-1 ₹4,14,000 All-India / ₹3,51,000 UK-domicile (aggregator — use official PDFs).", sourceUrl: "https://www.iuu.ac/" },
    { slug: "ma-mass-comm", name: "MA Mass Communication", level: "PG", stream: "arts", duration: "2 years", branches: [], sourceUrl: "https://www.iuu.ac/" },
    { slug: "llm", name: "LL.M", level: "PG", stream: "law", duration: "1 year", branches: [], sourceUrl: "https://www.iuu.ac/" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", duration: "2 years", branches: [], note: "Menu link is a placeholder — offering status unclear; confirm with the university.", sourceUrl: "https://www.iuu.ac/" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "management", branches: [], note: "Management, English, Mass Communication, Law, Hotel Management, Computer Applications.", sourceUrl: "https://www.iuu.ac/" },
  ],

  "icfai-university-dehradun": [
    { slug: "btech", name: "B.Tech", level: "UG", stream: "engineering", school: "ICFAI Tech School", duration: "4 years", totalFee: "₹4,80,000 (UK-domicile) / ₹5,60,000 (non-domicile) + ₹20,000 admission + ₹10,000 refundable deposit (official)", feeSource: "official", lateralEntry: true, branches: [
      { slug: "cse", name: "CSE", note: "Spec.: ML, Cyber Security, Networks, Advanced Computing, Database" }, { slug: "ai-ml", name: "AI & ML", note: "AI in Healthcare, Computer Vision, IoT, Cyber Security" }, { slug: "data-science-ai", name: "Data Science & AI Engineering" }, { slug: "database-big-data", name: "Database Admin & Big Data Engineering" }, { slug: "ece", name: "ECE", note: "Communication, Microwave, VLSI, Embedded" }, { slug: "mechatronics", name: "Mechatronics", note: "Robotics, Medical Robotics, Manufacturing" }, { slug: "civil", name: "Civil", note: "Structural, Geotech, Transportation, Water Resources & Environmental" }, { slug: "mechanical", name: "Mechanical", note: "Manufacturing, Design, Energy, Industrial" },
    ], sourceUrl: "https://iudehradun.edu.in/icfai-tech-school-dehradun/its/ugprograms/btech" },
    { slug: "bca", name: "BCA / B.Sc Data Science / B.Sc (Hons.) Mathematics", level: "UG", stream: "computer-applications", duration: "3 years", branches: [
      { slug: "bca", name: "BCA" }, { slug: "bsc-data-science", name: "B.Sc Data Science" }, { slug: "bsc-mathematics", name: "B.Sc (Hons.) Mathematics" },
    ], sourceUrl: "https://iudehradun.edu.in/" },
    { slug: "bba", name: "BBA", level: "UG", stream: "management", school: "IBS Dehradun", duration: "3 years", branches: [
      { slug: "general", name: "BBA" }, { slug: "financial-investment", name: "Financial Investment Analysis" },
    ], sourceUrl: "https://iudehradun.edu.in/" },
    { slug: "bcom-hons", name: "B.Com (Hons.)", level: "UG", stream: "commerce", duration: "3 years", branches: [], sourceUrl: "https://iudehradun.edu.in/" },
    { slug: "llb", name: "LL.B", level: "UG", stream: "law", school: "ICFAI Law School", duration: "3 years", branches: [], sourceUrl: "https://iudehradun.edu.in/" },
    { slug: "law-integrated", name: "BBA-LL.B (Hons.) / BA-LL.B (Hons.)", level: "Integrated", stream: "law", duration: "5 years", branches: [
      { slug: "bba-llb", name: "BBA-LL.B (Hons.)" }, { slug: "ba-llb", name: "BA-LL.B (Hons.)" },
    ], sourceUrl: "https://iudehradun.edu.in/" },
    { slug: "bed", name: "B.Ed", level: "UG", stream: "education", school: "ICFAI Education School", duration: "2 years", branches: [], note: "NCTE-approved.", sourceUrl: "https://iudehradun.edu.in/" },
    { slug: "bpharm", name: "B.Pharmacy", level: "UG", stream: "pharmacy", school: "School of Pharmaceutical Sciences", duration: "4 years", branches: [], note: "PCI approval 2024-26 published.", sourceUrl: "https://iudehradun.edu.in/" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", school: "IBS Dehradun", duration: "2 years", annualFee: "₹3,51,000 per annum (official)", feeSource: "official", branches: [
      { slug: "marketing", name: "Marketing" }, { slug: "hrm", name: "HRM" }, { slug: "finance", name: "Finance" }, { slug: "operations", name: "Operations" },
    ], note: "Dual-specialisation option.", sourceUrl: "https://iudehradun.edu.in/icfai-business-school-dehradun/ibs/pgprograms/mba" },
    { slug: "mtech-mca", name: "M.Tech / MCA", level: "PG", stream: "engineering", duration: "2 years", branches: [
      { slug: "mtech", name: "M.Tech" }, { slug: "mca", name: "MCA" },
    ], sourceUrl: "https://iudehradun.edu.in/" },
    { slug: "llm", name: "LL.M (1-yr / 2-yr)", level: "PG", stream: "law", duration: "1 or 2 years", branches: [], sourceUrl: "https://iudehradun.edu.in/" },
    { slug: "ma-education", name: "MA Education", level: "PG", stream: "education", duration: "2 years", branches: [], sourceUrl: "https://iudehradun.edu.in/" },
    { slug: "phd", name: "Ph.D. (FT/PT)", level: "PhD", stream: "management", branches: [], note: "Management, Science & Technology, Law, Education.", sourceUrl: "https://iudehradun.edu.in/" },
  ],

  "coer-university": [
    { slug: "btech", name: "B.Tech", level: "UG", stream: "engineering", duration: "4 years", annualFee: "CSE ₹2,00,750/yr tuition (yr-1 total ₹2,40,550) — official 2026-27", feeSource: "official", branches: [
      { slug: "cse", name: "CSE", note: "Spec.: Data Science, AI & ML, Cyber Security, Blockchain" }, { slug: "civil", name: "Civil" }, { slug: "mechanical", name: "Mechanical" }, { slug: "electrical", name: "Electrical", note: "Major: Electric Vehicle Technology" }, { slug: "ece", name: "ECE", note: "Major: VLSI Design" },
    ], note: "Minors in AI/ML, Data Science, Blockchain, IoT, Cybersecurity across branches.", sourceUrl: "https://coeruniversity.ac.in/admissions/course-eligibility-fee-structure" },
    { slug: "bca", name: "BCA", level: "UG", stream: "computer-applications", duration: "3 years", annualFee: "₹84,000/yr tuition (official)", feeSource: "official", branches: [
      { slug: "general", name: "General" }, { slug: "web-dev", name: "Web Development" }, { slug: "ai-ml", name: "AI & ML" }, { slug: "data-science", name: "Data Science" },
    ], sourceUrl: "https://coeruniversity.ac.in/admissions/course-eligibility-fee-structure" },
    { slug: "bba", name: "BBA", level: "UG", stream: "management", duration: "3 years", branches: [
      { slug: "general", name: "General" }, { slug: "hrm", name: "HRM" }, { slug: "tourism", name: "Tourism" }, { slug: "business-analytics", name: "Business Analytics" }, { slug: "project-management", name: "Project Management" }, { slug: "digital-marketing", name: "Digital Marketing" }, { slug: "fintech", name: "Fintech" }, { slug: "aviation", name: "Aviation Management" }, { slug: "travel-hospitality", name: "Travel, Tourism & Hospitality" }, { slug: "logistics-scm", name: "Logistics & SCM" },
    ], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "bcom", name: "B.Com (Hons.) / with CFA", level: "UG", stream: "commerce", duration: "3 years", branches: [{ slug: "hons", name: "B.Com (Hons.)" }, { slug: "cfa", name: "B.Com (Hons.) CFA" }], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture", level: "UG", stream: "agriculture", duration: "4 years", branches: [], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "law", name: "Law (LL.B & Integrated)", level: "Integrated", stream: "law", duration: "3–5 years", branches: [
      { slug: "llb", name: "LL.B (Hons.)" }, { slug: "ba-llb", name: "BA LL.B (Hons.)" }, { slug: "bba-llb", name: "BBA LL.B (Hons.)" },
    ], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "ba-jmc", name: "BA (Hons.) Journalism & Mass Communication", level: "UG", stream: "arts", duration: "3 years", branches: [], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "bsc-nursing", name: "B.Sc Nursing / Post Basic", level: "UG", stream: "nursing", duration: "4 years (PB 2 years)", branches: [
      { slug: "bsc-nursing", name: "B.Sc Nursing" }, { slug: "pb-bsc-nursing", name: "Post Basic B.Sc Nursing" },
    ], note: "INC approval not stated on the official site — flagged.", sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "allied-health", name: "Allied Health (UG)", level: "UG", stream: "medical", branches: [
      { slug: "bpt", name: "BPT" }, { slug: "bmlt", name: "BMLT" }, { slug: "bmrit", name: "BMRIT" }, { slug: "optometry", name: "B.Sc Optometry" }, { slug: "ott", name: "B.Sc OTT" }, { slug: "nutrition-dietetics", name: "B.Sc Nutrition & Dietetics" },
    ], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "bpharm", name: "B.Pharm", level: "UG", stream: "pharmacy", duration: "4 years", branches: [], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "bams", name: "BAMS", level: "UG", stream: "medical", school: "COER Medical College of Ayurveda & Hospital", duration: "5.5 years", branches: [], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "mtech", name: "M.Tech", level: "PG", stream: "engineering", duration: "2 years", branches: [
      { slug: "cse", name: "CSE" }, { slug: "structural", name: "Structural" }, { slug: "mechanical", name: "Mechanical" }, { slug: "power-system", name: "Power System" }, { slug: "energy", name: "Energy" }, { slug: "ev-technology", name: "Electric Vehicles Technology" }, { slug: "ece", name: "ECE" },
    ], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", duration: "2 years", branches: [], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years", annualFee: "₹1,50,000/yr tuition (yr-1 total ₹1,89,800) — official 2026-27", feeSource: "official", branches: [
      { slug: "general", name: "General" }, { slug: "digital-marketing", name: "Digital Marketing" }, { slug: "entrepreneurship", name: "Entrepreneurship" }, { slug: "hrm", name: "HRM" }, { slug: "fintech", name: "Fintech" }, { slug: "business-analytics", name: "Business Analytics" }, { slug: "project-management", name: "Project Management" }, { slug: "aviation", name: "Aviation" }, { slug: "logistics-scm", name: "Logistics & SCM" }, { slug: "healthcare", name: "Health Care Management" }, { slug: "travel-hospitality", name: "Travel, Tourism & Hospitality" },
    ], sourceUrl: "https://coeruniversity.ac.in/admissions/course-eligibility-fee-structure" },
    { slug: "pg-health", name: "MPT / M.Sc MLT / MPH / MHA", level: "PG", stream: "medical", duration: "2 years", branches: [
      { slug: "mpt-neuroscience", name: "MPT Neuroscience" }, { slug: "mpt-sports", name: "MPT Sports Science" }, { slug: "mpt-musculoskeletal", name: "MPT Musculoskeletal" }, { slug: "mpt-cardio", name: "MPT Cardio-Pulmonary" }, { slug: "msc-mlt", name: "M.Sc MLT" }, { slug: "mph", name: "MPH" }, { slug: "mha", name: "MHA" },
    ], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "msc", name: "M.Sc", level: "PG", stream: "science", duration: "2 years", branches: [
      { slug: "material-sciences", name: "Material Sciences" }, { slug: "nanoscience", name: "Nanoscience" }, { slug: "polymer-science", name: "Industrial Polymer Science" }, { slug: "computational-physics", name: "Computational Physics" }, { slug: "renewable-energy", name: "Renewable Energy" }, { slug: "chemistry", name: "Chemistry (Analytical/Forensic/Pharmaceutical)" }, { slug: "dietetics-nutrition", name: "Dietetics & Nutrition" }, { slug: "statistics", name: "Statistics" }, { slug: "data-science", name: "Data Science & Analysis" }, { slug: "maths-ai-ml", name: "Mathematics for AI & ML" },
    ], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "pg-arts", name: "M.Sc Agriculture / LL.M / MA", level: "PG", stream: "arts", duration: "1–2 years", branches: [
      { slug: "msc-agriculture", name: "M.Sc Agriculture" }, { slug: "llm", name: "LL.M (1-yr)" }, { slug: "ma-jmc", name: "MA JMC" }, { slug: "ma-psychology", name: "MA Psychology" }, { slug: "ma-soft-skills", name: "MA Soft Skills & Psychology" },
    ], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "diplomas", name: "Diploma programmes", level: "Diploma", stream: "diploma", branches: [
      { slug: "poly-cse", name: "Polytechnic CSE" }, { slug: "poly-civil", name: "Polytechnic Civil" }, { slug: "poly-mechanical", name: "Polytechnic Mechanical" }, { slug: "poly-electrical", name: "Polytechnic Electrical" }, { slug: "dpharm", name: "D.Pharm" }, { slug: "gnm", name: "GNM" }, { slug: "dialysis", name: "Diploma in Dialysis" }, { slug: "nutrition", name: "Diploma in Nutrition & Dietetics" }, { slug: "aviation-hospitality", name: "Diploma in Aviation & Hospitality Mgmt" }, { slug: "logistics", name: "Diploma in Logistics & SCM" },
    ], sourceUrl: "https://coeruniversity.ac.in/" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", branches: [], note: "CSE, Management (+Aviation/Logistics/Healthcare), Civil, Electrical, Mechanical, ECE, Agriculture, Law, Media Studies, Pharmacy, Public Health, Yoga, Physics, Chemistry, Mathematics, Humanities.", sourceUrl: "https://coeruniversity.ac.in/" },
  ],

  "jigyasa-university": [
    { slug: "btech-cse", name: "B.Tech CSE", level: "UG", stream: "engineering", duration: "4 years", annualFee: "₹1,20,000/yr (official 2026-27)", feeSource: "official", branches: [
      { slug: "ai-ml", name: "AI/ML" }, { slug: "cyber-security", name: "Cyber Security" }, { slug: "data-science", name: "Data Science" }, { slug: "iot", name: "IoT" },
    ], sourceUrl: "https://www.jigyasauniversity.edu.in/fees-structure" },
    { slug: "bca", name: "BCA", level: "UG", stream: "computer-applications", duration: "3 years", annualFee: "₹60,000/yr (official)", feeSource: "official", branches: [
      { slug: "data-science", name: "Data Science" }, { slug: "iot", name: "IoT" },
    ], sourceUrl: "https://www.jigyasauniversity.edu.in/fees-structure" },
    { slug: "bba", name: "BBA / BBA Fintech & Business Analytics", level: "UG", stream: "management", duration: "3 years", annualFee: "₹80,000/yr (official)", feeSource: "official", branches: [
      { slug: "general", name: "BBA" }, { slug: "fintech-analytics", name: "Fintech & Business Analytics" },
    ], sourceUrl: "https://www.jigyasauniversity.edu.in/fees-structure" },
    { slug: "bcom-hons", name: "B.Com (Hons.)", level: "UG", stream: "commerce", duration: "3 years", branches: [], sourceUrl: "https://www.jigyasauniversity.edu.in/" },
    { slug: "ba", name: "BA (JMC / Liberal Arts / Psychology)", level: "UG", stream: "arts", duration: "3 years", branches: [
      { slug: "jmc", name: "Journalism & Mass Communication" }, { slug: "liberal-arts", name: "Liberal Arts" }, { slug: "psychology", name: "Psychology" },
    ], sourceUrl: "https://www.jigyasauniversity.edu.in/" },
    { slug: "bsc-animation", name: "B.Sc Animation & Graphics Design", level: "UG", stream: "design", duration: "3 years", branches: [], sourceUrl: "https://www.jigyasauniversity.edu.in/" },
    { slug: "bhm", name: "BHM (Hotel Management)", level: "UG", stream: "hotel-management", duration: "4 years", branches: [], note: "Hospitality certificates (Barbeque Nation tie-up, Cloud Kitchen) also offered.", sourceUrl: "https://www.jigyasauniversity.edu.in/" },
    { slug: "law", name: "Law (LL.B & Integrated)", level: "Integrated", stream: "law", duration: "3–5 years", annualFee: "BA LL.B ₹95,000/yr (official)", feeSource: "official", branches: [
      { slug: "llb", name: "LL.B" }, { slug: "ba-llb", name: "BA LL.B" }, { slug: "bba-llb", name: "BBA LL.B" },
    ], sourceUrl: "https://www.jigyasauniversity.edu.in/fees-structure" },
    { slug: "bpharm", name: "B.Pharm", level: "UG", stream: "pharmacy", duration: "4 years", annualFee: "₹1,00,000/yr (official)", feeSource: "official", lateralEntry: true, branches: [], sourceUrl: "https://www.jigyasauniversity.edu.in/fees-structure" },
    { slug: "bsc-clinical-research", name: "B.Sc Clinical Research", level: "UG", stream: "science", duration: "3 years", branches: [], sourceUrl: "https://www.jigyasauniversity.edu.in/" },
    { slug: "bed", name: "B.Ed", level: "UG", stream: "education", duration: "2 years", branches: [], note: "NCTE-claimed.", sourceUrl: "https://www.jigyasauniversity.edu.in/" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture", level: "UG", stream: "agriculture", duration: "4 years", branches: [], sourceUrl: "https://www.jigyasauniversity.edu.in/" },
    { slug: "mtech", name: "M.Tech", level: "PG", stream: "engineering", duration: "2 years", branches: [
      { slug: "software-engineering", name: "Software Engineering" }, { slug: "data-science", name: "Data Science" }, { slug: "cyber-security", name: "Cyber Security" },
    ], sourceUrl: "https://www.jigyasauniversity.edu.in/" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years", annualFee: "₹1,20,000/yr (Aviation/Healthcare ₹1,50,000/yr) — official", feeSource: "official", branches: [
      { slug: "general", name: "MBA" }, { slug: "fintech-analytics", name: "Fintech & Business Analytics" }, { slug: "aviation", name: "Aviation" }, { slug: "supply-chain", name: "Supply Chain & Logistics" }, { slug: "healthcare", name: "Healthcare" },
    ], sourceUrl: "https://www.jigyasauniversity.edu.in/fees-structure" },
    { slug: "pg-arts", name: "MA / Master of Hospitality & Tourism", level: "PG", stream: "arts", duration: "2 years", branches: [
      { slug: "jmc", name: "MA JMC" }, { slug: "education", name: "MA Education" }, { slug: "clinical-psychology", name: "MA Clinical Psychology" }, { slug: "hospitality-tourism", name: "Master of Hospitality & Tourism Management" },
    ], sourceUrl: "https://www.jigyasauniversity.edu.in/" },
    { slug: "llm", name: "LL.M (1-yr / 2-yr)", level: "PG", stream: "law", duration: "1 or 2 years", branches: [
      { slug: "one-year", name: "LL.M 1-yr (5 specialisations)" }, { slug: "criminal", name: "LL.M 2-yr Criminal" }, { slug: "constitutional-human-rights", name: "LL.M 2-yr Constitutional & Human Rights" }, { slug: "corporate", name: "LL.M 2-yr Corporate" },
    ], sourceUrl: "https://www.jigyasauniversity.edu.in/" },
    { slug: "pg-science", name: "M.Sc Clinical Research / MPH / M.Sc Agriculture", level: "PG", stream: "science", duration: "2 years", branches: [
      { slug: "clinical-research", name: "M.Sc Clinical Research" }, { slug: "mph", name: "MPH" }, { slug: "agronomy", name: "M.Sc Agriculture (Agronomy)" }, { slug: "genetics-plant-breeding", name: "M.Sc Agriculture (Genetics & Plant Breeding)" },
    ], sourceUrl: "https://www.jigyasauniversity.edu.in/" },
    { slug: "diplomas", name: "D.Pharm / Diploma Hotel Management", level: "Diploma", stream: "diploma", branches: [
      { slug: "dpharm", name: "D.Pharm" }, { slug: "dhm", name: "Diploma in Hotel Management" },
    ], sourceUrl: "https://www.jigyasauniversity.edu.in/" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", annualFee: "₹1,00,000/yr (official)", feeSource: "official", branches: [], note: "Science & Tech, Business Studies, JMC, Legal Studies, Pharmaceutical Sciences, Education, Agriculture.", sourceUrl: "https://www.jigyasauniversity.edu.in/" },
  ],

  "sbs-university": [
    { slug: "bpharm", name: "B.Pharm", level: "UG", stream: "pharmacy", duration: "4 years", branches: [], feeNote: "Fees not published on the official site", sourceUrl: "https://sbsuniversity.edu.in/" },
    { slug: "bpt", name: "BPT (Physiotherapy)", level: "UG", stream: "medical", duration: "4 years + internship", branches: [], sourceUrl: "https://sbsuniversity.edu.in/" },
    { slug: "bsc-biosciences", name: "B.Sc (Hons.) Microbiology / Biotechnology", level: "UG", stream: "science", duration: "3–4 years", branches: [
      { slug: "microbiology", name: "Microbiology" }, { slug: "biotechnology", name: "Biotechnology" }, { slug: "chemistry", name: "Chemistry (Hons.)" }, { slug: "cbz", name: "CBZ" },
    ], sourceUrl: "https://sbsuniversity.edu.in/" },
    { slug: "bba", name: "BBA / BBA (Hons.)", level: "UG", stream: "management", duration: "3 years (Hons./with Research 4 years)", branches: [], sourceUrl: "https://sbsuniversity.edu.in/" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture / Horticulture", level: "UG", stream: "agriculture", duration: "4 years", branches: [
      { slug: "agriculture", name: "Agriculture" }, { slug: "horticulture", name: "Horticulture" },
    ], sourceUrl: "https://sbsuniversity.edu.in/" },
    { slug: "bca", name: "BCA / BCA (Hons.)", level: "UG", stream: "computer-applications", duration: "3 years (Hons./with Research 4 years)", branches: [], sourceUrl: "https://sbsuniversity.edu.in/" },
    { slug: "btech-cs", name: "B.Tech Computer Science (AI & ML)", level: "UG", stream: "engineering", duration: "4 years", branches: [], sourceUrl: "https://sbsuniversity.edu.in/" },
    { slug: "mpharm", name: "M.Pharm / M.Sc Pharmaceutical Chemistry", level: "PG", stream: "pharmacy", duration: "2 years", branches: [
      { slug: "mpharm", name: "M.Pharm" }, { slug: "pharmaceutical-chemistry", name: "M.Sc Pharmaceutical Chemistry" },
    ], sourceUrl: "https://sbsuniversity.edu.in/" },
    { slug: "mpt", name: "MPT", level: "PG", stream: "medical", duration: "2 years", branches: [
      { slug: "neurological", name: "Neurological Disorder" }, { slug: "musculoskeletal-sports", name: "Musculoskeletal & Sports Rehabilitation" },
    ], sourceUrl: "https://sbsuniversity.edu.in/" },
    { slug: "msc", name: "M.Sc", level: "PG", stream: "science", duration: "2 years", branches: [
      { slug: "mlt-pathology", name: "MLT (Pathology)" }, { slug: "microbiology", name: "Microbiology" }, { slug: "chemistry", name: "Chemistry" },
    ], sourceUrl: "https://sbsuniversity.edu.in/" },
    { slug: "msc-agronomy", name: "M.Sc Agriculture (Agronomy)", level: "PG", stream: "agriculture", duration: "2 years", branches: [], sourceUrl: "https://sbsuniversity.edu.in/" },
    { slug: "dpharm", name: "D.Pharm", level: "Diploma", stream: "pharmacy", duration: "2 years", branches: [], sourceUrl: "https://sbsuniversity.edu.in/" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", branches: [], note: "Pharmaceutical Sciences, Physiotherapy, Microbiology.", sourceUrl: "https://sbsuniversity.edu.in/" },
  ],

  "amrapali-university": [
    { slug: "btech", name: "B.Tech", level: "UG", stream: "engineering", duration: "4 years", annualFee: "CSE ₹55,500/sem (UK-domicile) / ₹74,000/sem (All-India) — official", feeSource: "official", lateralEntry: true, branches: [
      { slug: "cse", name: "CSE" }, { slug: "cse-ai-ml", name: "CSE (AI & ML)" }, { slug: "cse-iot-ds", name: "CSE (IoT & Data Science)" }, { slug: "ece", name: "ECE" }, { slug: "mechanical", name: "Mechanical" },
    ], sourceUrl: "https://www.amrapali.ac.in/programme/btech-cse-me" },
    { slug: "bca", name: "BCA", level: "UG", stream: "computer-applications", duration: "3 years", branches: [], sourceUrl: "https://www.amrapali.ac.in/" },
    { slug: "hotel-management", name: "BHMCT / BHM", level: "UG", stream: "hotel-management", duration: "3–4 years", branches: [
      { slug: "bhmct", name: "BHMCT" }, { slug: "bhm", name: "BHM" },
    ], note: "Hotel management is a long-standing strength of the Amrapali group.", sourceUrl: "https://www.amrapali.ac.in/" },
    { slug: "bba", name: "BBA", level: "UG", stream: "management", duration: "3 years", branches: [], sourceUrl: "https://www.amrapali.ac.in/" },
    { slug: "bcom", name: "B.Com", level: "UG", stream: "commerce", duration: "3 years", branches: [], sourceUrl: "https://www.amrapali.ac.in/" },
    { slug: "bpharm", name: "B.Pharm", level: "UG", stream: "pharmacy", duration: "4 years", lateralEntry: true, branches: [], sourceUrl: "https://www.amrapali.ac.in/" },
    { slug: "bed", name: "B.Ed", level: "UG", stream: "education", duration: "2 years", branches: [], sourceUrl: "https://www.amrapali.ac.in/" },
    { slug: "bsc-biotech", name: "B.Sc Biotechnology", level: "UG", stream: "science", duration: "3 years", branches: [], sourceUrl: "https://www.amrapali.ac.in/" },
    { slug: "mtech", name: "M.Tech", level: "PG", stream: "engineering", duration: "2 years", branches: [
      { slug: "ai-ml", name: "AI & ML" }, { slug: "iot-ds", name: "IoT & Data Science" }, { slug: "robotics-automation", name: "Robotics & Automation" },
    ], sourceUrl: "https://www.amrapali.ac.in/" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", duration: "2 years", branches: [
      { slug: "general", name: "MCA (Core)" }, { slug: "data-science", name: "Data Science" },
    ], sourceUrl: "https://www.amrapali.ac.in/" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years", annualFee: "₹75,000/sem (UK-domicile) / ₹1,00,000/sem (All-India) — official", feeSource: "official", branches: [
      { slug: "marketing", name: "Marketing" }, { slug: "finance", name: "Finance" }, { slug: "hr", name: "HR" }, { slug: "business-analytics", name: "Business Analytics" }, { slug: "supply-chain", name: "Supply Chain" }, { slug: "international-business", name: "International Business" }, { slug: "entrepreneurship", name: "Entrepreneurship & Family Business" },
    ], note: "Dual-specialisation option.", sourceUrl: "https://www.amrapali.ac.in/programme/mba" },
    { slug: "pg-other", name: "MHMCT / M.Com / M.Pharm / M.Ed", level: "PG", stream: "hotel-management", duration: "2 years", branches: [
      { slug: "mhmct", name: "MHMCT" }, { slug: "mcom", name: "M.Com" }, { slug: "mpharm", name: "M.Pharm" }, { slug: "med", name: "M.Ed" },
    ], sourceUrl: "https://www.amrapali.ac.in/" },
    { slug: "diplomas", name: "D.Pharm / Diploma in Hospitality Operations", level: "Diploma", stream: "diploma", branches: [
      { slug: "dpharm", name: "D.Pharm" }, { slug: "hospitality-operations", name: "Diploma in Hospitality Operations" },
    ], sourceUrl: "https://www.amrapali.ac.in/" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", branches: [], note: "CSE, EEE, ME, Computer Science, Computer Applications, Hospitality Mgmt, Management, Commerce, Pharmacy, Education.", sourceUrl: "https://www.amrapali.ac.in/" },
  ],

  "surajmal-university": [
    { slug: "btech", name: "B.Tech", level: "UG", stream: "engineering", duration: "4 years", lateralEntry: true, branches: [
      { slug: "cse-ai-ml", name: "CSE with AI/ML" }, { slug: "cse-data-science", name: "CSE with Data Science" }, { slug: "mechanical", name: "Mechanical" }, { slug: "eee", name: "EEE" }, { slug: "ece", name: "ECE" },
    ], feeNote: "Official fee page exists but figures are not machine-readable; aggregator ≈₹85,000/yr — unverified", sourceUrl: "https://www.smu.ac.in/" },
    { slug: "bca", name: "BCA / B.Sc IT", level: "UG", stream: "computer-applications", duration: "3 years (BCA Hons. 4 years)", branches: [
      { slug: "bca", name: "BCA / BCA (Hons.)" }, { slug: "bsc-it", name: "B.Sc IT" },
    ], sourceUrl: "https://www.smu.ac.in/" },
    { slug: "bsc-nursing", name: "B.Sc Nursing", level: "UG", stream: "nursing", duration: "4 years", branches: [], note: "INC approval documents linked on the official site.", sourceUrl: "https://www.smu.ac.in/" },
    { slug: "bpharm", name: "B.Pharm", level: "UG", stream: "pharmacy", duration: "4 years", lateralEntry: true, branches: [], sourceUrl: "https://www.smu.ac.in/" },
    { slug: "allied-health", name: "Paramedical (UG, each with lateral entry)", level: "UG", stream: "medical", lateralEntry: true, branches: [
      { slug: "bmlt", name: "BMLT" }, { slug: "bpt", name: "BPT" }, { slug: "bopt", name: "B.Optometry" }, { slug: "bmrit", name: "BMRIT" },
    ], sourceUrl: "https://www.smu.ac.in/" },
    { slug: "bsc", name: "B.Sc (Microbiology / Food Technology)", level: "UG", stream: "science", duration: "3 years", branches: [
      { slug: "medical-microbiology", name: "Medical Microbiology" }, { slug: "food-technology", name: "Food Technology" },
    ], sourceUrl: "https://www.smu.ac.in/" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture", level: "UG", stream: "agriculture", duration: "4 years", branches: [], sourceUrl: "https://www.smu.ac.in/" },
    { slug: "bcom-bba", name: "B.Com (Hons.) / BBA", level: "UG", stream: "commerce", duration: "3 years", branches: [
      { slug: "bcom", name: "B.Com (Hons.)" }, { slug: "bba", name: "BBA" },
    ], sourceUrl: "https://www.smu.ac.in/" },
    { slug: "mca", name: "MCA", level: "PG", stream: "computer-applications", duration: "2 years", branches: [], sourceUrl: "https://www.smu.ac.in/" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years", branches: [
      { slug: "hr", name: "HR" }, { slug: "finance", name: "Finance" }, { slug: "marketing", name: "Marketing" }, { slug: "startup-management", name: "Startup Management" },
    ], sourceUrl: "https://www.smu.ac.in/" },
    { slug: "pg-science", name: "M.Com / M.Sc", level: "PG", stream: "science", duration: "2 years", branches: [
      { slug: "mcom", name: "M.Com" }, { slug: "food-technology", name: "M.Sc Food Technology" }, { slug: "soil-science", name: "M.Sc Agriculture (Soil Science)" }, { slug: "agronomy", name: "M.Sc Agriculture (Agronomy)" },
    ], sourceUrl: "https://www.smu.ac.in/" },
    { slug: "diplomas", name: "D.Pharm / GNM", level: "Diploma", stream: "diploma", branches: [
      { slug: "dpharm", name: "D.Pharm" }, { slug: "gnm", name: "GNM" },
    ], sourceUrl: "https://www.smu.ac.in/" },
  ],

  "motherhood-university": [
    { slug: "ba-bcom", name: "BA / B.Com", level: "UG", stream: "arts", duration: "3 years", branches: [
      { slug: "ba", name: "BA" }, { slug: "bcom", name: "B.Com / B.Com (Hons.)" },
    ], sourceUrl: "https://mhu.edu.in/" },
    { slug: "bsc", name: "B.Sc", level: "UG", stream: "science", duration: "3 years", branches: [
      { slug: "pcm", name: "PCM" }, { slug: "zbc", name: "ZBC" }, { slug: "cs", name: "Computer Science" }, { slug: "it", name: "IT" },
    ], sourceUrl: "https://mhu.edu.in/" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture", level: "UG", stream: "agriculture", duration: "4 years", branches: [], sourceUrl: "https://mhu.edu.in/" },
    { slug: "education", name: "B.Ed / B.El.Ed", level: "UG", stream: "education", duration: "2–4 years", branches: [
      { slug: "bed", name: "B.Ed" }, { slug: "beled", name: "B.El.Ed" },
    ], sourceUrl: "https://mhu.edu.in/" },
    { slug: "bpharm", name: "B.Pharm", level: "UG", stream: "pharmacy", duration: "4 years", annualFee: "₹1,10,500/yr All-India / ₹87,490/yr UK-domicile (official)", feeSource: "official", lateralEntry: true, branches: [], sourceUrl: "https://mhu.edu.in/fee-structure/" },
    { slug: "bba-bca", name: "BBA / BCA", level: "UG", stream: "management", duration: "3 years", annualFee: "BCA ₹48,000/yr All-India / ₹39,420/yr UK-domicile (official)", feeSource: "official", branches: [
      { slug: "bba", name: "BBA" }, { slug: "bca", name: "BCA" },
    ], sourceUrl: "https://mhu.edu.in/fee-structure/" },
    { slug: "llb", name: "LL.B", level: "UG", stream: "law", duration: "3 years", branches: [], sourceUrl: "https://mhu.edu.in/" },
    { slug: "law-integrated", name: "Integrated Law (BA/B.Com/BBA LL.B)", level: "Integrated", stream: "law", duration: "5 years", branches: [
      { slug: "ba-llb", name: "BA LL.B" }, { slug: "bcom-llb", name: "B.Com LL.B" }, { slug: "bba-llb", name: "BBA LL.B" },
    ], note: "BCA+MCA integrated also offered.", sourceUrl: "https://mhu.edu.in/" },
    { slug: "health-ug", name: "B.Sc Nursing / BPT / BMLT / BMRIT", level: "UG", stream: "nursing", duration: "3–4 years", annualFee: "B.Sc Nursing ₹1,15,000/yr All-India / ₹90,820/yr UK • BPT ₹56,000 / ₹45,340 (official)", feeSource: "official", branches: [
      { slug: "bsc-nursing", name: "B.Sc Nursing" }, { slug: "bpt", name: "BPT" }, { slug: "bmlt", name: "BMLT" }, { slug: "bmrit", name: "BMRIT" },
    ], sourceUrl: "https://mhu.edu.in/fee-structure/" },
    { slug: "ma-mcom", name: "MA / M.Com", level: "PG", stream: "arts", duration: "2 years", branches: [
      { slug: "economics", name: "MA Economics" }, { slug: "english", name: "MA English" }, { slug: "political-science", name: "MA Political Science" }, { slug: "mcom", name: "M.Com" },
    ], sourceUrl: "https://mhu.edu.in/" },
    { slug: "msc", name: "M.Sc", level: "PG", stream: "science", duration: "2 years", branches: [
      { slug: "chemistry", name: "Chemistry" }, { slug: "botany", name: "Botany" }, { slug: "microbiology", name: "Microbiology" }, { slug: "mathematics", name: "Mathematics" }, { slug: "agronomy", name: "Agronomy" }, { slug: "cs", name: "Computer Science" }, { slug: "it", name: "IT" }, { slug: "mlt", name: "MLT" },
    ], sourceUrl: "https://mhu.edu.in/" },
    { slug: "mba-mca", name: "MBA / MCA", level: "PG", stream: "management", duration: "2 years", annualFee: "MBA ₹69,000/yr All-India / ₹55,480/yr UK-domicile (official)", feeSource: "official", branches: [
      { slug: "mba", name: "MBA" }, { slug: "mca", name: "MCA" },
    ], sourceUrl: "https://mhu.edu.in/fee-structure/" },
    { slug: "pg-professional", name: "M.Ed / LL.M / MPT / M.Pharm", level: "PG", stream: "education", duration: "2 years", branches: [
      { slug: "med", name: "M.Ed" }, { slug: "llm", name: "LL.M" }, { slug: "mpt", name: "MPT" }, { slug: "mpharm", name: "M.Pharm" },
    ], sourceUrl: "https://mhu.edu.in/" },
    { slug: "diploma-engineering", name: "Diploma in Engineering", level: "Diploma", stream: "engineering", duration: "3 years", annualFee: "₹37,000/yr All-India / ₹30,500/yr UK-domicile (+₹2,000 registration, ₹6,000 exam/yr — official)", feeSource: "official", lateralEntry: true, branches: [
      { slug: "mechanical", name: "Mechanical" }, { slug: "civil", name: "Civil" }, { slug: "electrical", name: "Electrical" }, { slug: "cse", name: "CSE" },
    ], sourceUrl: "https://mhu.edu.in/fee-structure/" },
    { slug: "diplomas", name: "Diploma in Agriculture / D.Pharm / GNM", level: "Diploma", stream: "diploma", branches: [
      { slug: "agriculture", name: "Diploma in Agriculture" }, { slug: "dpharm", name: "D.Pharm" }, { slug: "gnm", name: "GNM" },
    ], sourceUrl: "https://mhu.edu.in/" },
    { slug: "phd", name: "Ph.D.", level: "PhD", stream: "science", branches: [], note: "Computer Science, IT, Management, Commerce, English, Sociology, Economics, Chemistry, Mathematics, Microbiology, Law, Pharmacy, Education.", sourceUrl: "https://mhu.edu.in/" },
  ],

  "himalayan-institute-of-technology": [
    { slug: "bba", name: "BBA", level: "UG", stream: "management", duration: "3 years", branches: [], feeNote: "No fees published officially", sourceUrl: "https://hitdoon.ac.in/" },
    { slug: "bhm", name: "BHM (Hotel Management)", level: "UG", stream: "hotel-management", duration: "4 years", branches: [], sourceUrl: "https://hitdoon.ac.in/" },
    { slug: "bca", name: "BCA / B.Sc IT", level: "UG", stream: "computer-applications", duration: "3 years", branches: [
      { slug: "bca", name: "BCA" }, { slug: "bsc-it", name: "B.Sc IT" },
    ], sourceUrl: "https://hitdoon.ac.in/" },
    { slug: "bcom", name: "B.Com / B.Com (Hons.)", level: "UG", stream: "commerce", duration: "3 years", branches: [], sourceUrl: "https://hitdoon.ac.in/" },
    { slug: "bsc-agriculture", name: "B.Sc (Hons.) Agriculture", level: "UG", stream: "agriculture", duration: "4 years", branches: [], sourceUrl: "https://hitdoon.ac.in/" },
    { slug: "dhm", name: "Diploma in Hotel Management", level: "Diploma", stream: "hotel-management", branches: [], sourceUrl: "https://hitdoon.ac.in/" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years", branches: [], sourceUrl: "https://hitdoon.ac.in/" },
    { slug: "msc", name: "M.Sc IT / M.Sc Agronomy", level: "PG", stream: "science", duration: "2 years", branches: [
      { slug: "it", name: "IT" }, { slug: "agronomy", name: "Agronomy" },
    ], sourceUrl: "https://hitdoon.ac.in/" },
  ],

  "sparsh-himalaya-university": [
    { slug: "bsc-nursing", name: "B.Sc Nursing", level: "UG", stream: "nursing", duration: "4 years", annualFee: "₹62,500/sem All-India / ₹46,750/sem UK-domicile (+₹25,000 admission, ₹10,000/yr lab-library — official 2026-27)", feeSource: "official", branches: [], sourceUrl: "https://sparshhimalayauniversity.edu.in/" },
    { slug: "bnys", name: "BNYS (Naturopathy & Yogic Sciences)", level: "UG", stream: "medical", duration: "5.5 years", annualFee: "₹1,33,000/yr All-India / ₹1,00,000/yr UK-domicile (official)", feeSource: "official", branches: [], sourceUrl: "https://sparshhimalayauniversity.edu.in/" },
    { slug: "bsc-yogic", name: "B.Sc Yogic Science", level: "UG", stream: "science", duration: "3 years", branches: [], sourceUrl: "https://sparshhimalayauniversity.edu.in/" },
    { slug: "allied-health", name: "BPT / BMLT / BMRIT", level: "UG", stream: "medical", duration: "3–4.5 years", annualFee: "BPT ₹34,000/sem All-India / ₹25,000/sem UK-domicile (official)", feeSource: "official", branches: [
      { slug: "bpt", name: "BPT" }, { slug: "bmlt", name: "BMLT" }, { slug: "bmrit", name: "BMRIT" },
    ], sourceUrl: "https://sparshhimalayauniversity.edu.in/" },
    { slug: "bca", name: "BCA", level: "UG", stream: "computer-applications", duration: "3 years", annualFee: "₹36,000/sem All-India / ₹24,000/sem UK-domicile (official)", feeSource: "official", branches: [], sourceUrl: "https://sparshhimalayauniversity.edu.in/" },
    { slug: "bba", name: "BBA", level: "UG", stream: "management", duration: "3 years", branches: [], sourceUrl: "https://sparshhimalayauniversity.edu.in/" },
    { slug: "ba-bcom", name: "BA / B.Com / BJMC / B.Lib", level: "UG", stream: "arts", duration: "1–3 years", branches: [
      { slug: "ba", name: "BA" }, { slug: "bcom", name: "B.Com" }, { slug: "bjmc", name: "BJMC" }, { slug: "blib", name: "B.Lib" },
    ], sourceUrl: "https://sparshhimalayauniversity.edu.in/" },
    { slug: "mba", name: "MBA", level: "PG", stream: "management", duration: "2 years", annualFee: "₹40,000/sem All-India / ₹30,000/sem UK-domicile (official; a second official table shows ₹50,000–78,000/sem — conflicting, flagged)", feeSource: "official", branches: [
      { slug: "general", name: "MBA" }, { slug: "aviation", name: "Aviation" }, { slug: "hospital-management", name: "Hospital Management" }, { slug: "hospitality", name: "Hospitality" },
    ], sourceUrl: "https://sparshhimalayauniversity.edu.in/" },
    { slug: "pg-health", name: "MPT / M.Sc Yogic Science", level: "PG", stream: "medical", duration: "2 years", branches: [
      { slug: "mpt", name: "MPT" }, { slug: "msc-yogic", name: "M.Sc Yogic Science" },
    ], sourceUrl: "https://sparshhimalayauniversity.edu.in/" },
    { slug: "pg-arts", name: "MA / MJMC / M.Com / M.Lib", level: "PG", stream: "arts", duration: "1–2 years", branches: [
      { slug: "ma", name: "MA" }, { slug: "ma-yoga", name: "MA Yoga" }, { slug: "ma-theatre", name: "MA Theatre" }, { slug: "ma-music", name: "MA Music" }, { slug: "mjmc", name: "MJMC" }, { slug: "mcom", name: "M.Com" }, { slug: "mlib", name: "M.Lib" },
    ], sourceUrl: "https://sparshhimalayauniversity.edu.in/" },
    { slug: "diplomas", name: "Diplomas & PG Diplomas", level: "Diploma", stream: "diploma", branches: [
      { slug: "music", name: "Diploma in Music" }, { slug: "yoga", name: "Diploma in Yoga" }, { slug: "hotel-management", name: "Diploma in Hotel Management" }, { slug: "pgd-jmc", name: "PG Diploma JMC" }, { slug: "pgd-yogic", name: "PG Diploma Yogic Science" }, { slug: "pgdca", name: "PGDCA" },
    ], note: "Certificates: English, Hindi, JMC, Music, Sanskrit, Yoga, RJ, New Media, Content Writing, PR & Digital Marketing, Karmkand.", sourceUrl: "https://sparshhimalayauniversity.edu.in/" },
  ],
};

export const getProgrammes = (collegeSlug: string): Programme[] => PROGRAMMES[collegeSlug] ?? [];

export const getProgramme = (collegeSlug: string, programmeSlug: string) =>
  getProgrammes(collegeSlug).find((p) => p.slug === programmeSlug);

export const getBranch = (collegeSlug: string, programmeSlug: string, branchSlug: string) =>
  getProgramme(collegeSlug, programmeSlug)?.branches.find((b) => b.slug === branchSlug);

export const programmeCount = (collegeSlug: string) => getProgrammes(collegeSlug).length;

export const levelCounts = (collegeSlug: string) => {
  const counts: Record<string, number> = {};
  for (const p of getProgrammes(collegeSlug)) counts[p.level] = (counts[p.level] ?? 0) + 1;
  return counts;
};

/** Colleges offering a programme matching a given stream. */
export const collegesByStream = (stream: string) =>
  COLLEGES.filter((c) => getProgrammes(c.slug).some((p) => p.stream === stream));

/** All distinct branch (programme, branch) pairs across institutions for a stream. */
export const branchesForStream = (stream: string) => {
  const map = new Map<string, { branchSlug: string; branchName: string; programmeName: string; colleges: string[] }>();
  for (const c of COLLEGES) {
    for (const p of getProgrammes(c.slug)) {
      if (p.stream !== stream) continue;
      for (const b of p.branches) {
        const key = b.slug;
        const cur = map.get(key) ?? { branchSlug: b.slug, branchName: b.name, programmeName: p.name, colleges: [] };
        if (!cur.colleges.includes(c.slug)) cur.colleges.push(c.slug);
        map.set(key, cur);
      }
    }
  }
  return [...map.values()];
};

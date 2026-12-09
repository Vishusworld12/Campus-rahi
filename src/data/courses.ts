import type { Stream } from "./types";
import { collegesByStream } from "./programmes";

export interface CourseCategory {
  slug: string;
  stream: Stream;
  name: string;
  emoji: string;
  blurb: string;
  eligibility: string;
  duration: string;
  branches: string[];
  careers: string[];
}

export const COURSES: CourseCategory[] = [
  {
    slug: "engineering",
    stream: "engineering",
    name: "Engineering (B.Tech / M.Tech)",
    emoji: "⚙️",
    blurb: "From CSE and AI to civil and mechanical — Uttarakhand's private universities offer deep specialisation choices.",
    eligibility: "10+2 with Physics + Mathematics (typically ≥45–75% depending on institute); JEE Main/Advanced or institute counselling.",
    duration: "4 years (B.Tech), 3 years lateral entry, 2 years M.Tech",
    branches: ["Computer Science (CSE)", "AI & ML", "Data Science", "ECE", "Mechanical", "Civil", "Electrical", "Biotech"],
    careers: ["Software engineer", "Core engineering roles", "Data/AI roles", "PSUs via GATE", "Higher studies"],
  },
  {
    slug: "computer-applications",
    stream: "computer-applications",
    name: "Computer Applications (BCA / MCA)",
    emoji: "💻",
    blurb: "A practical software route without JEE — strong options across Dehradun's universities.",
    eligibility: "10+2 any stream (mathematics preferred) for BCA; BCA/graduation with maths for MCA.",
    duration: "3 years (BCA), 2 years (MCA)",
    branches: ["Software Development", "AI & GenAI", "Digital Marketing Tech", "Cloud & DevOps", "Cyber Security"],
    careers: ["Developer", "QA/DevOps", "IT analyst", "Product support", "MCA → software engineer"],
  },
  {
    slug: "management",
    stream: "management",
    name: "Management (BBA / MBA)",
    emoji: "📊",
    blurb: "Business programmes with specialisations from FinTech to aviation management.",
    eligibility: "10+2 any stream for BBA; graduation (+CAT/MAT/CUET where applicable) for MBA.",
    duration: "3 years (BBA), 2 years (MBA)",
    branches: ["Marketing", "Finance / FinTech", "HR", "Business Analytics", "Oil & Gas / Aviation (UPES)", "Logistics & Supply Chain"],
    careers: ["Business analyst", "Marketing & sales", "Banking & finance", "Operations", "Entrepreneurship"],
  },
  {
    slug: "medical",
    stream: "medical",
    name: "Medical (MBBS / MD / Allied Health)",
    emoji: "🩺",
    blurb: "NEET-based medical education — SRHU's Himalayan Institute runs its own private teaching hospital.",
    eligibility: "10+2 PCB with NEET qualification (MBBS); programme-specific for allied health.",
    duration: "5.5 years (MBBS incl. internship)",
    branches: ["MBBS", "MD/MS", "BPT (Physiotherapy)", "Allied health sciences", "Yoga sciences"],
    careers: ["Doctor", "Specialist (after PG)", "Physiotherapist", "Hospital administration", "Research"],
  },
  {
    slug: "nursing",
    stream: "nursing",
    name: "Nursing & Paramedical",
    emoji: "🏥",
    blurb: "High-demand healthcare careers; hospital-attached colleges offer the best clinical exposure.",
    eligibility: "10+2 PCB (typically ≥45%); INC/state nursing council norms apply.",
    duration: "4 years (B.Sc Nursing), 2 years (M.Sc)",
    branches: ["B.Sc Nursing", "GNM", "Post-basic B.Sc", "Paramedical diplomas"],
    careers: ["Staff nurse", "Hospital services", "Public health", "Overseas nursing careers"],
  },
  {
    slug: "pharmacy",
    stream: "pharmacy",
    name: "Pharmacy (B.Pharm / D.Pharm)",
    emoji: "💊",
    blurb: "PCI-approved programmes with labs, GPAT prep and pharma-industry recruiters.",
    eligibility: "10+2 PCM/PCB; PCI norms apply.",
    duration: "4 years (B.Pharm), 2 years (D.Pharm)",
    branches: ["Pharmaceutics", "Pharmacology", "Pharmaceutical Chemistry", "Regulatory Affairs", "Pharmacovigilance"],
    careers: ["Pharma industry QA/QC", "Drug regulatory roles", "Hospital pharmacist", "GPAT → M.Pharm", "Own pharmacy"],
  },
  {
    slug: "agriculture",
    stream: "agriculture",
    name: "Agriculture & Allied",
    emoji: "🌾",
    blurb: "Private universities across Dehradun and Roorkee run B.Sc Agriculture with working farm units.",
    eligibility: "10+2 PCB/PCM/Agriculture (typically ≥50%).",
    duration: "4 years (B.Sc Hons. Agriculture)",
    branches: ["Agronomy", "Horticulture", "Soil Science", "Plant Pathology", "Agri-business", "Fisheries", "Veterinary (B.V.Sc)"],
    careers: ["Agri-tech companies", "Food processing", "Banking (AO)", "Civil services (IFS)", "Research (ICAR)"],
  },
  {
    slug: "law",
    stream: "law",
    name: "Law (BA LLB / LLB)",
    emoji: "⚖️",
    blurb: "Integrated five-year law programmes — Uttaranchal University's Law College Dehradun and UPES rank among the region's known schools.",
    eligibility: "10+2 (typically ≥45–50%); CLAT/LSAT/university tests where applicable.",
    duration: "5 years integrated (BA LLB/BBA LLB), 3 years LLB",
    branches: ["Corporate Law", "Criminal Law", "Constitutional Law", "IPR", "Energy Law (UPES)"],
    careers: ["Litigation", "Corporate counsel", "Judiciary exams", "Legal consulting", "Civil services"],
  },
  {
    slug: "commerce",
    stream: "commerce",
    name: "Commerce (B.Com / M.Com)",
    emoji: "🧾",
    blurb: "Accounting and finance foundations, often paired with CA/CS/CMA preparation.",
    eligibility: "10+2 (commerce preferred).",
    duration: "3 years (B.Com)",
    branches: ["B.Com (Hons.)", "Accounting & Taxation", "Banking & Insurance"],
    careers: ["Accounting", "Banking", "CA/CS/CMA route", "Finance operations"],
  },
  {
    slug: "science",
    stream: "science",
    name: "Science (B.Sc / M.Sc)",
    emoji: "🔬",
    blurb: "Pure and applied sciences — B.Sc/M.Sc with lab and research exposure at private universities.",
    eligibility: "10+2 with science subjects.",
    duration: "3 years (B.Sc), 2 years (M.Sc)",
    branches: ["Physics", "Chemistry", "Mathematics", "Biotech", "Environment Science", "Forestry"],
    careers: ["Research (CSIR/NET)", "Teaching", "Lab sciences", "Data analysis", "Civil services"],
  },
  {
    slug: "arts",
    stream: "arts",
    name: "Arts & Humanities",
    emoji: "🎭",
    blurb: "Languages, social sciences, psychology and media programmes at private universities.",
    eligibility: "10+2 any stream.",
    duration: "3 years (BA), 2 years (MA)",
    branches: ["Economics", "Psychology", "Foreign Languages", "Media & Communication", "Political Science"],
    careers: ["Media & content", "Translation/interpretation", "Civil services", "Academia", "Social sector"],
  },
  {
    slug: "hotel-management",
    stream: "hotel-management",
    name: "Hotel Management (BHMCT)",
    emoji: "🏨",
    blurb: "Hospitality and hotel-management programmes feeding Uttarakhand's tourism economy.",
    eligibility: "10+2 any stream.",
    duration: "4 years (BHMCT), 3 years (BHM)",
    branches: ["Food Production", "F&B Service", "Front Office", "Housekeeping"],
    careers: ["Hotels & resorts", "Cruise lines", "Aviation hospitality", "Food entrepreneurship"],
  },
  {
    slug: "architecture",
    stream: "architecture",
    name: "Architecture (B.Arch)",
    emoji: "📐",
    blurb: "B.Arch and design-adjacent programmes — DIT University is the notable private B.Arch school here.",
    eligibility: "10+2 PCM + NATA/JEE Paper 2; CoA norms.",
    duration: "5 years",
    branches: ["Architecture", "Urban Planning", "Interior Design"],
    careers: ["Architect", "Urban planner", "Design consultant", "Govt. planning bodies"],
  },
  {
    slug: "education",
    stream: "education",
    name: "Education (B.Ed / M.Ed)",
    emoji: "🧑‍🏫",
    blurb: "B.Ed and teacher-training programmes at private universities and colleges.",
    eligibility: "Graduation (typically ≥50%) for B.Ed; NCTE norms.",
    duration: "2 years (B.Ed)",
    branches: ["B.Ed", "M.Ed", "BA-B.Ed integrated"],
    careers: ["School teaching (TET/CTET)", "Education administration", "EdTech"],
  },
  {
    slug: "design",
    stream: "design",
    name: "Design (B.Des)",
    emoji: "🎨",
    blurb: "Design programmes at UPES and DBUU — from product to communication design.",
    eligibility: "10+2 any stream; design aptitude tests where applicable.",
    duration: "4 years (B.Des)",
    branches: ["Product Design", "Communication Design", "UX/UI", "Fashion & Textile"],
    careers: ["Product/UX designer", "Visual designer", "Design research", "Freelance studio"],
  },
  {
    slug: "diploma",
    stream: "diploma",
    name: "Diploma & Polytechnic",
    emoji: "🛠️",
    blurb: "Three-year technical diplomas with lateral entry into B.Tech second year.",
    eligibility: "10th pass; private polytechnic admission via institute counselling.",
    duration: "3 years",
    branches: ["Mechanical", "Civil", "Electrical", "Computer Science", "Pharmacy (D.Pharm)"],
    careers: ["Technician roles", "Lateral entry to B.Tech", "Govt. junior engineer exams", "ITI+ progression"],
  },
];

export const getCourse = (slug: string) => COURSES.find((c) => c.slug === slug);

export const collegesForCourse = (slug: string) => {
  const course = getCourse(slug);
  if (!course) return [];
  return collegesByStream(course.stream);
};

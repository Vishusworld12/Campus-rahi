export const SITE = {
  name: "CampusRaahi",
  domain: "https://campusraahi.in",
  tagline: "Your Journey. Your Dream Campus.",
  description:
    "Your complete guide to higher education in Uttarakhand — explore colleges, compare courses and fees, discover campus life, and make informed decisions.",
  region: "Uttarakhand, India",
  consultant: {
    name: "Vishwajeet Singh",
    role: "Admission Support",
    photo: "/images/consultant.jpg",
  },
  whatsapp: "919905753056",
  lastVerified: "9 December 2026",
} as const;

export const NAV = [
  {
    label: "Colleges",
    href: "/colleges",
    children: [
      { label: "All Private Colleges", href: "/colleges" },
      { label: "Colleges in Dehradun", href: "/districts/dehradun" },
      { label: "Colleges in Haridwar (Roorkee)", href: "/districts/haridwar" },
      { label: "Shivalik University (Featured)", href: "/colleges/shivalik-university" },
    ],
  },
  {
    label: "Universities",
    href: "/universities",
    children: [
      { label: "All Private Universities", href: "/universities" },
      { label: "Private Universities", href: "/colleges?type=Private+University" },
      { label: "Deemed Universities", href: "/colleges?type=Deemed+University" },
      { label: "Explore by District", href: "/districts/dehradun" },
    ],
  },
  {
    label: "Courses",
    href: "/courses",
    children: [
      { label: "All Courses", href: "/courses" },
      { label: "Engineering (B.Tech)", href: "/courses/engineering" },
      { label: "Management (BBA/MBA)", href: "/courses/management" },
      { label: "Pharmacy", href: "/courses/pharmacy" },
      { label: "Medical & Health", href: "/courses/medical" },
      { label: "Agriculture", href: "/courses/agriculture" },
    ],
  },
  { label: "Compare", href: "/compare" },
  {
    label: "Admissions",
    href: "/admissions",
    children: [
      { label: "Admission Process Guide", href: "/admissions" },
      { label: "College Finder", href: "/college-finder" },
      { label: "Ask on WhatsApp", href: "/admissions#support" },
    ],
  },
  { label: "Scholarships", href: "/scholarships" },
] as const;

/**
 * Compact menu data for the header mega-menu.
 * Deliberately duplicated in a light form so the client bundle never has to
 * pull in the full COLLEGES / COURSES datasets.
 */
export const COURSE_MENU = [
  { slug: "engineering", label: "Engineering", emoji: "⚙️" },
  { slug: "computer-applications", label: "Computer Applications", emoji: "💻" },
  { slug: "management", label: "Management", emoji: "📊" },
  { slug: "medical", label: "Medical", emoji: "🩺" },
  { slug: "nursing", label: "Nursing & Paramedical", emoji: "🏥" },
  { slug: "pharmacy", label: "Pharmacy", emoji: "💊" },
  { slug: "agriculture", label: "Agriculture", emoji: "🌾" },
  { slug: "law", label: "Law", emoji: "⚖️" },
  { slug: "commerce", label: "Commerce", emoji: "🧾" },
  { slug: "science", label: "Science", emoji: "🔬" },
  { slug: "arts", label: "Arts & Humanities", emoji: "🎭" },
  { slug: "hotel-management", label: "Hotel Management", emoji: "🍽️" },
  { slug: "architecture", label: "Architecture", emoji: "📐" },
  { slug: "education", label: "Education", emoji: "📚" },
  { slug: "design", label: "Design", emoji: "🎨" },
  { slug: "diploma", label: "Diploma & Polytechnic", emoji: "🔧" },
] as const;

/** Districts that currently have at least one published private institution.
 *  Counts are computed server-side and passed into the header, so they can
 *  never drift out of step with the dataset. */
export const DISTRICT_MENU = [
  { slug: "dehradun", label: "Dehradun" },
  { slug: "haridwar", label: "Haridwar / Roorkee" },
  { slug: "nainital", label: "Nainital / Haldwani" },
  { slug: "udham-singh-nagar", label: "Udham Singh Nagar" },
] as const;

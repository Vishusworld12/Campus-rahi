import { SITE } from "./site";

/** Official WhatsApp Click-to-Chat link with an encoded message. Text-only — no calling. */
export function waLink(message?: string): string {
  const text =
    message ??
    "Hi! I'm exploring colleges on CampusRaahi.in and would like some guidance.";
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function waCollegeMessage(collegeName: string): string {
  return `Hi! I'm exploring ${collegeName} on CampusRaahi.in and would like guidance about admissions, fees and courses there.`;
}

export function waCourseMessage(courseName: string, branch?: string): string {
  return `Hi! I'm interested in ${courseName}${branch ? ` (${branch})` : ""} and would like guidance about colleges, eligibility and fees in Uttarakhand. — via CampusRaahi.in`;
}

export interface EnquiryData {
  name: string;
  mobile: string;
  guardianName?: string;
  city?: string;
  state?: string;
  address?: string;
  qualification?: string;
  percentage?: string;
  college?: string;
  course?: string;
  branch?: string;
  session?: string;
  message?: string;
}

/** Builds the structured enquiry message. Only fields the student filled are included. */
export function buildEnquiryMessage(d: EnquiryData): string {
  const line = (label: string, v?: string) => (v && v.trim() ? `${label}: ${v.trim()}\n` : "");
  return (
    `*NEW STUDENT ENQUIRY — CAMPUSRAAHI*\n\n` +
    `Hello, I would like admission guidance.\n\n` +
    `*Student Information*\n` +
    line("Name", d.name) +
    line("Mobile", d.mobile) +
    line("Father's/Guardian's Name", d.guardianName) +
    line("City", d.city) +
    line("State", d.state) +
    line("Address", d.address) +
    line("Qualification", d.qualification) +
    line("Percentage", d.percentage) +
    `\n*Education Preferences*\n` +
    line("College", d.college) +
    line("Course", d.course) +
    line("Branch", d.branch) +
    line("Admission Session", d.session) +
    line("Additional Questions", d.message) +
    `\nSource: CampusRaahi.in`
  );
}

const SCHEMES = [
  {
    id: "nsp-post-matric-sc",
    name: "Post Matric Scholarship for SC Students",
    provider: "Ministry of Social Justice & Empowerment",
    type: "scholarship",
    benefit: "Full tuition fees + maintenance allowance up to ₹13,500/yr",
    summary: "Centrally sponsored scholarship for Scheduled Caste students studying beyond Class 10, covering compulsory fees and a maintenance allowance.",
    eligibility: ["Belongs to Scheduled Caste", "Studying Class 11 or above", "Family income up to ₹2.5 lakh per year"],
    documents: ["Aadhaar card", "Caste certificate", "Income certificate", "Previous year marksheet", "Fee receipt", "Bank passbook (Aadhaar-seeded)", "Passport photo"],
    deadline: "2027-01-31",
    deadlineNote: "Last date set by each state on NSP; Karnataka SC students apply on SSP by 31 Jan 2027.",
    applyUrl: "https://ssp.karnataka.gov.in",
    sourceUrl: "https://scholarships.gov.in",
    sourceName: "National Scholarship Portal",
    rules: { levels: ["post-matric", "undergraduate", "postgraduate", "diploma", "phd"], categories: ["SC"], maxIncome: 250000 },
  },
  {
    id: "nsp-post-matric-st",
    name: "Post Matric Scholarship for ST Students",
    provider: "Ministry of Tribal Affairs",
    type: "scholarship",
    benefit: "Tuition fees + maintenance allowance",
    summary: "Financial assistance for Scheduled Tribe students pursuing post-matric or post-secondary education.",
    eligibility: ["Belongs to Scheduled Tribe", "Studying Class 11 or above", "Family income up to ₹2.5 lakh per year"],
    documents: ["Aadhaar card", "Tribe certificate", "Income certificate", "Previous year marksheet", "Fee receipt", "Bank passbook (Aadhaar-seeded)"],
    deadline: "2026-12-31",
    deadlineNote: "Karnataka ST students apply on SSP by 31 Dec 2026; other states set their own date on NSP.",
    applyUrl: "https://ssp.karnataka.gov.in",
    sourceUrl: "https://tribal.nic.in/Schemes.aspx",
    sourceName: "Ministry of Tribal Affairs",
    rules: { levels: ["post-matric", "undergraduate", "postgraduate", "diploma", "phd"], categories: ["ST"], maxIncome: 250000 },
  },
  {
    id: "pm-yasasvi-obc",
    name: "PM YASASVI Post Matric Scholarship (OBC/EBC/DNT)",
    provider: "Ministry of Social Justice & Empowerment",
    type: "scholarship",
    benefit: "Fees and academic allowance for OBC, EBC and DNT students",
    summary: "Integrated scholarship scheme for Other Backward Classes, Economically Backward Classes and De-notified Tribes for studies after Class 10.",
    eligibility: ["Belongs to OBC / EBC / DNT", "Studying Class 11 or above", "Family income up to ₹2.5 lakh per year"],
    documents: ["Aadhaar card", "OBC certificate", "Income certificate", "Previous year marksheet", "Fee receipt", "Bank passbook (Aadhaar-seeded)"],
    deadline: "2026-12-31",
    deadlineNote: "Karnataka OBC students apply on SSP (Backward Classes Welfare) by 31 Dec 2026; other states on NSP.",
    applyUrl: "https://ssp.karnataka.gov.in",
    sourceUrl: "https://socialjustice.gov.in/schemes",
    sourceName: "Ministry of Social Justice & Empowerment",
    rules: { levels: ["post-matric", "undergraduate", "postgraduate", "diploma"], categories: ["OBC"], maxIncome: 250000 },
  },
  {
    id: "csss-central-sector",
    name: "Central Sector Scheme of Scholarships for College Students",
    provider: "Department of Higher Education",
    type: "scholarship",
    benefit: "₹12,000/yr (UG) and ₹20,000/yr (PG)",
    summary: "Merit scholarship for students above the 80th percentile in Class 12 board exams pursuing regular degree courses.",
    eligibility: ["Above 80th percentile in Class 12", "Pursuing a regular degree course", "Family income up to ₹4.5 lakh per year"],
    documents: ["Aadhaar card", "Class 12 marksheet", "Income certificate", "College admission proof", "Bank passbook (Aadhaar-seeded)"],
    deadline: "2026-12-31",
    deadlineNote: "Fresh applications on NSP until 31 Dec 2026; institute verification after that.",
    applyUrl: "https://scholarships.gov.in",
    sourceUrl: "https://scholarships.gov.in",
    sourceName: "National Scholarship Portal",
    rules: { levels: ["undergraduate", "postgraduate"], maxIncome: 450000, minMarks: 80 },
  },
  {
    id: "aicte-pragati",
    name: "AICTE Pragati Scholarship for Girls",
    provider: "AICTE",
    type: "scholarship",
    benefit: "₹50,000 per year",
    summary: "Supports girl students admitted to AICTE-approved technical degree or diploma programmes.",
    eligibility: ["Girl student", "First year of AICTE-approved degree/diploma", "Family income up to ₹8 lakh per year", "Max two girls per family"],
    documents: ["Aadhaar card", "Income certificate", "Class 10 & 12 marksheets", "Admission letter", "Tuition fee receipt", "Bank passbook (Aadhaar-seeded)"],
    deadline: "2026-12-31",
    deadlineNote: "NSP student application open till 31 Dec 2026 (institute verification till 15 Jan 2027).",
    applyUrl: "https://scholarships.gov.in",
    sourceUrl: "https://www.aicte-india.org/schemes/students-development-schemes",
    sourceName: "AICTE Student Development Schemes",
    rules: { levels: ["undergraduate", "diploma"], gender: ["female"], maxIncome: 800000 },
  },
  {
    id: "aicte-saksham",
    name: "AICTE Saksham Scholarship for Specially-abled Students",
    provider: "AICTE",
    type: "scholarship",
    benefit: "₹50,000 per year",
    summary: "For students with 40% or more disability pursuing AICTE-approved technical education.",
    eligibility: ["Disability of 40% or more", "Enrolled in AICTE-approved degree/diploma", "Family income up to ₹8 lakh per year"],
    documents: ["Aadhaar card", "Disability certificate", "Income certificate", "Admission letter", "Bank passbook (Aadhaar-seeded)"],
    deadline: "2026-12-31",
    deadlineNote: "NSP student application open till 31 Dec 2026. Link your UDID on the UDID portal first.",
    applyUrl: "https://scholarships.gov.in",
    sourceUrl: "https://www.aicte-india.org/schemes/students-development-schemes",
    sourceName: "AICTE Student Development Schemes",
    rules: { levels: ["undergraduate", "diploma"], disability: true, maxIncome: 800000 },
  },
  {
    id: "pre-matric-minority",
    name: "Pre-Matric Scholarship for Minorities",
    provider: "Ministry of Minority Affairs",
    type: "scholarship",
    benefit: "Admission, tuition and maintenance support",
    summary: "Encourages students from minority communities to continue school education from Class 1 to 10.",
    eligibility: ["Belongs to a notified minority community", "Class 1–10", "At least 50% marks in previous exam", "Family income up to ₹1 lakh per year"],
    documents: ["Aadhaar card", "Community self-declaration", "Income certificate", "Previous year marksheet", "Bank passbook"],
    deadline: "2026-10-31",
    deadlineNote: "Pre-matric applications on NSP closed on 31 Oct 2026; watch for the 2027-28 window from June.",
    applyUrl: "https://scholarships.gov.in",
    sourceUrl: "https://scholarships.gov.in",
    sourceName: "National Scholarship Portal",
    rules: { levels: ["school", "pre-matric"], minority: true, maxIncome: 100000, minMarks: 50 },
  },
  {
    id: "nmmss",
    name: "National Means-cum-Merit Scholarship (NMMSS)",
    provider: "Department of School Education & Literacy",
    type: "scholarship",
    benefit: "₹12,000 per year (Class 9–12)",
    summary: "Merit-based support to reduce dropout at Class 8 for students from economically weaker families.",
    eligibility: ["Cleared the NMMS selection exam", "Studying in a government/aided school", "Family income up to ₹3.5 lakh per year", "At least 55% in Class 7"],
    documents: ["Aadhaar card", "NMMS exam result", "Income certificate", "School bonafide certificate", "Bank passbook"],
    deadline: null,
    deadlineNote: "Only students who cleared the NMMS exam can apply on NSP; check the scheme's date on the portal.",
    applyUrl: "https://scholarships.gov.in",
    sourceUrl: "https://scholarships.gov.in",
    sourceName: "National Scholarship Portal",
    rules: { levels: ["school", "pre-matric"], maxIncome: 350000, minMarks: 55 },
  },
  {
    id: "ka-ssp-post-matric",
    name: "Karnataka SSP Post-Matric Scholarship",
    provider: "Government of Karnataka",
    type: "scholarship",
    benefit: "Fee reimbursement + maintenance allowance",
    summary: "Karnataka State Scholarship Portal scheme for SC/ST/OBC/minority students studying beyond Class 10 in Karnataka.",
    eligibility: ["Domicile of Karnataka", "SC/ST/OBC/Minority category", "Studying Class 11 or above", "Income within category limit (₹2.5 lakh SC/ST, ₹1 lakh OBC Cat-1)"],
    documents: ["Aadhaar card", "Caste & income certificate (RD number)", "SATS / USN number", "Previous year marksheet", "Fee receipt", "Bank passbook (Aadhaar-seeded)"],
    deadline: "2026-12-31",
    deadlineNote: "Dates differ by department: SC 31 Jan 2027, ST/Technical/Collegiate 31 Dec 2026, Minority 30 Dec 2026.",
    applyUrl: "https://ssp.karnataka.gov.in",
    sourceUrl: "https://ssp.karnataka.gov.in",
    sourceName: "State Scholarship Portal, Karnataka",
    rules: { levels: ["post-matric", "undergraduate", "postgraduate", "diploma"], states: ["Karnataka"], categories: ["SC", "ST", "OBC", "Minority"], maxIncome: 250000 },
  },
  {
    id: "ka-vidyasiri",
    name: "Vidyasiri – Food & Accommodation Assistance (Karnataka)",
    provider: "Backward Classes Welfare Dept, Karnataka",
    type: "subsidy",
    benefit: "₹1,500 per month for 10 months",
    summary: "Monthly assistance for OBC students in Karnataka who could not get a government hostel seat.",
    eligibility: ["Domicile of Karnataka", "OBC category", "Post-matric course", "Family income up to ₹1 lakh per year", "Did not get a hostel seat"],
    documents: ["Aadhaar card", "Caste & income certificate (RD number)", "Admission proof", "Bank passbook (Aadhaar-seeded)"],
    deadline: "2026-12-31",
    deadlineNote: "Backward Classes Welfare Department schemes on SSP close 31 Dec 2026.",
    applyUrl: "https://ssp.karnataka.gov.in",
    sourceUrl: "https://ssp.karnataka.gov.in",
    sourceName: "State Scholarship Portal, Karnataka",
    rules: { levels: ["post-matric", "undergraduate", "postgraduate", "diploma"], states: ["Karnataka"], categories: ["OBC"], maxIncome: 100000 },
  },
  {
    id: "pm-usp-css-interest",
    name: "PM-Vidyalaxmi Education Loan Interest Subvention",
    provider: "Department of Higher Education",
    type: "loan-subsidy",
    benefit: "3% interest subvention on education loans up to ₹10 lakh",
    summary: "Collateral-free education loans with interest support for students admitted to top-ranked institutions.",
    eligibility: ["Admission to a qualifying higher education institution", "Family income up to ₹8 lakh per year for subvention"],
    documents: ["Aadhaar card", "Admission letter", "Income certificate", "Fee structure", "PAN card"],
    deadline: null,
    deadlineNote: "Open all year — apply after you get admission.",
    applyUrl: "https://pmvidyalaxmi.co.in",
    sourceUrl: "https://pmvidyalaxmi.co.in",
    sourceName: "PM-Vidyalaxmi Portal",
    rules: { levels: ["undergraduate", "postgraduate", "phd"], maxIncome: 800000 },
  },
  {
    id: "ugc-pg-single-girl",
    name: "PG Indira Gandhi Scholarship for Single Girl Child",
    provider: "UGC",
    type: "scholarship",
    benefit: "₹36,200 per year for 2 years",
    summary: "Supports single girl children pursuing a regular postgraduate degree.",
    eligibility: ["Only girl child of the family", "Regular first-year PG course", "Age up to 30 years at admission"],
    documents: ["Aadhaar card", "Single girl child affidavit", "UG marksheet", "PG admission proof", "Bank passbook"],
    deadline: "2026-12-31",
    deadlineNote: "Listed on NSP for 2026-27; confirm the exact date on the scheme page.",
    applyUrl: "https://scholarships.gov.in",
    sourceUrl: "https://scholarships.gov.in",
    sourceName: "National Scholarship Portal",
    rules: { levels: ["postgraduate"], gender: ["female"], maxAge: 30 },
  },
  {
    id: "inspire-she",
    name: "INSPIRE Scholarship for Higher Education (SHE)",
    provider: "Department of Science & Technology",
    type: "scholarship",
    benefit: "₹80,000 per year for natural/basic science",
    summary: "For top performers pursuing BSc/MSc in natural and basic sciences.",
    eligibility: ["Top 1% in Class 12 board or JEE/NEET rank under 10,000", "Pursuing BSc/BS/Int. MSc in natural sciences"],
    documents: ["Aadhaar card", "Class 12 marksheet", "Eligibility note / rank card", "College endorsement form", "Bank passbook"],
    deadline: null,
    deadlineNote: "Applications open once a year on the INSPIRE portal; check the current window there.",
    applyUrl: "https://online-inspire.gov.in",
    sourceUrl: "https://online-inspire.gov.in",
    sourceName: "INSPIRE – DST",
    rules: { levels: ["undergraduate"], minMarks: 90 },
  },
];

"use strict";

const STATES = ["Karnataka", "Maharashtra", "Tamil Nadu", "Kerala", "Andhra Pradesh", "Telangana", "Uttar Pradesh", "Bihar", "Delhi", "West Bengal", "Gujarat", "Rajasthan", "Other"];
const LEVELS = [
  ["school", "School (Class 1–8)"], ["pre-matric", "Class 9–10"], ["post-matric", "Class 11–12 / PUC"],
  ["diploma", "Diploma / ITI"], ["undergraduate", "Undergraduate"], ["postgraduate", "Postgraduate"], ["phd", "PhD"],
];
const CATEGORIES = ["General", "SC", "ST", "OBC", "EWS", "Minority"];
const EMPTY_PROFILE = { name: "", age: 18, gender: "female", state: "Karnataka", category: "General", annualIncome: 200000, level: "undergraduate", marksPercent: 75, disability: false, minority: false };
const CONTACT_EMAIL = "raisingstars1235@gmail.com";

const DICT = {
  navReminders: { en: "My deadlines", hi: "मेरी समय-सीमा", kn: "ನನ್ನ ಗಡುವುಗಳು" },
  heroTitle: { en: "Every scholarship you deserve, in your language.", hi: "हर छात्रवृत्ति जिसके आप हक़दार हैं, आपकी भाषा में।", kn: "ನಿಮಗೆ ಅರ್ಹವಾದ ಪ್ರತಿಯೊಂದು ವಿದ್ಯಾರ್ಥಿವೇತನ, ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ." },
  heroSub: {
    en: "Tell us about yourself once. SchemeBridge checks your eligibility, lists the documents you need and plans your application.",
    hi: "एक बार अपने बारे में बताइए। SchemeBridge पात्रता जाँचता है, ज़रूरी दस्तावेज़ बताता है और आवेदन की योजना बनाता है।",
    kn: "ಒಮ್ಮೆ ನಿಮ್ಮ ಬಗ್ಗೆ ತಿಳಿಸಿ. SchemeBridge ಅರ್ಹತೆ ಪರಿಶೀಲಿಸುತ್ತದೆ, ಬೇಕಾದ ದಾಖಲೆಗಳನ್ನು ತಿಳಿಸುತ್ತದೆ ಮತ್ತು ಅರ್ಜಿ ಯೋಜನೆ ರೂಪಿಸುತ್ತದೆ.",
  },
  yourProfile: { en: "Your profile", hi: "आपकी प्रोफ़ाइल", kn: "ನಿಮ್ಮ ವಿವರ" },
  check: { en: "Check my eligibility", hi: "मेरी पात्रता जाँचें", kn: "ನನ್ನ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ" },
  eligible: { en: "You're eligible", hi: "आप पात्र हैं", kn: "ನೀವು ಅರ್ಹರು" },
  partial: { en: "Partly matches", hi: "आंशिक मेल", kn: "ಭಾಗಶಃ ಹೊಂದಿಕೆ" },
  matches: { en: "Your matches", hi: "आपके लिए योजनाएँ", kn: "ನಿಮಗೆ ಹೊಂದುವ ಯೋಜನೆಗಳು" },
  daysLeft: { en: "days left", hi: "दिन बाकी", kn: "ದಿನ ಬಾಕಿ" },
  remind: { en: "Remind me", hi: "याद दिलाएँ", kn: "ನೆನಪಿಸಿ" },
  reminding: { en: "Reminder on", hi: "रिमाइंडर चालू", kn: "ಜ್ಞಾಪನೆ ಆನ್" },
  docs: { en: "Document checklist", hi: "दस्तावेज़ सूची", kn: "ದಾಖಲೆ ಪಟ್ಟಿ" },
  plan: { en: "Prepare my application plan", hi: "मेरी आवेदन योजना बनाएँ", kn: "ನನ್ನ ಅರ್ಜಿ ಯೋಜನೆ ತಯಾರಿಸಿ" },
  ask: { en: "Ask about any scheme…", hi: "किसी भी योजना के बारे में पूछें…", kn: "ಯಾವುದೇ ಯೋಜನೆಯ ಬಗ್ಗೆ ಕೇಳಿ…" },
  listening: { en: "Listening…", hi: "सुन रहा है…", kn: "ಕೇಳುತ್ತಿದೆ…" },
};
const SPEECH_CODES = { en: "en-IN", hi: "hi-IN", kn: "kn-IN" };
const SUGGESTIONS = {
  en: ["Which scholarships can a girl in engineering get?", "What documents do I need for SSP Karnataka?", "I am OBC with ₹1 lakh income, what can I apply for?"],
  hi: ["इंजीनियरिंग में लड़कियों के लिए कौन सी छात्रवृत्ति है?", "SC छात्रवृत्ति के लिए कौन से दस्तावेज़ चाहिए?"],
  kn: ["ಎಸ್‌ಎಸ್‌ಪಿ ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಯಾವ ದಾಖಲೆಗಳು ಬೇಕು?", "ವಿದ್ಯಾಸಿರಿ ಯೋಜನೆ ಏನು?"],
};
const FAQ = [
  ["How do I start?", "Fill your profile on the Home page and tap 'Check my eligibility'. Open any scheme to see documents, the last date and the official Apply button."],
  ["What is NSP OTR?", "One Time Registration on the National Scholarship Portal. You need an OTR number (made with Aadhaar and face authentication) before applying to NSP schemes, and Karnataka SSP schemes of Social Welfare, Tribal Welfare and Backward Classes also need it."],
  ["My scholarship money did not come. Why?", "Most often your bank account is not Aadhaar-seeded for DBT. Check your seeding status on the Bharat Aadhaar Seeding Enabler (BASE) through your bank or NPCI, then check your application status on the portal."],
  ["Where do I get caste and income certificates in Karnataka?", "Apply at Nadakacheri / Atalji Janasnehi Kendra or online on the Nadakacheri portal. Keep the RD number — SSP asks for it."],
  ["I have a disability. Anything special?", "Register on the UDID portal and give consent to share UDID details before applying on NSP, otherwise the application cannot be submitted."],
  ["Are the dates in this app final?", "They are the 2026-27 last dates shown on the official portals when we last checked. Portals sometimes extend dates, so always check the official page before the last day."],
  ["Can the voice assistant speak Kannada and Hindi?", "Yes. Choose ಕನ್ನ or हिं at the top, then tap the mic on the assistant page. Voice works best in Google Chrome."],
  ["Is this a government website?", "No. SchemeBridge AI is developed by Raising Stars to help students understand official schemes. Always submit your application on the linked official government portal."],
];

function loadState() {
  const initial = { lang: "en", profile: null, saved: [], docs: {} };
  try {
    const saved = JSON.parse(localStorage.getItem("schemebridge.v1") || "null");
    if (!saved || typeof saved !== "object") return initial;
    return {
      lang: ["en", "hi", "kn"].includes(saved.lang) ? saved.lang : "en",
      profile: saved.profile && typeof saved.profile === "object" ? saved.profile : null,
      saved: Array.isArray(saved.saved) ? saved.saved.filter((id) => typeof id === "string") : [],
      docs: saved.docs && typeof saved.docs === "object" ? saved.docs : {},
    };
  } catch (_) { return initial; }
}
let state = loadState();

// Student accounts. The address and publishable key below are safe to ship in a web page;
// each student's saved data is protected by the account rules in the backend.
const BACKEND_URL = "https://c--1ef173f9-49fa-4908-bd62-bf40b9f25e77-prod.lovable.cloud";
const BACKEND_KEY = "sb_publishable_wyWlUGKCFcvsS0TydsxhWQ_rUnt_8Sx";
const HOSTED_URL = "https://scholar-sathi-bridge.lovable.app/coded/index.html";
function backendFetch(input, init = {}) {
  const headers = new Headers(input instanceof Request ? input.headers : undefined);
  if (init.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
  if (headers.get("Authorization") === `Bearer ${BACKEND_KEY}`) headers.delete("Authorization");
  headers.set("apikey", BACKEND_KEY);
  return fetch(input, { ...init, headers });
}
const backend = window.supabase && typeof window.supabase.createClient === "function"
  ? window.supabase.createClient(BACKEND_URL, BACKEND_KEY, { global: { fetch: backendFetch }, auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } })
  : null;
const auth = { user: null, ready: !backend, mode: "sign-in", tab: "email", busy: "", error: "", notice: "", otpSent: false, otpPhone: "", recovery: false, resetDone: false,
  fields: { fullName: "", email: "", password: "", phone: "+91", otp: "", newPassword: "", confirmPassword: "" } };
const ui = { query: "", type: "all", messages: [], autoSpeak: true, listening: false, plans: {}, pending: false, error: "", draft: "" };
let recognition = null;
let toastTimer = null;

const app = document.getElementById("app");
const menuButton = document.getElementById("menu-button");
const menuDrawer = document.getElementById("menu-drawer");
const drawerOverlay = document.getElementById("drawer-overlay");

function t(key) { return (DICT[key] && DICT[key][state.lang]) || key; }
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function saveState() {
  try { localStorage.setItem("schemebridge.v1", JSON.stringify(state)); } catch (_) { /* Storage may be disabled. */ }
}
function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
}
function inr(number) { return `₹${Number(number).toLocaleString("en-IN")}`; }
function daysUntil(iso, now = new Date()) {
  if (!iso) return null;
  return Math.ceil((new Date(`${iso}T23:59:59`).getTime() - now.getTime()) / 86400000);
}
function formatDate(iso) {
  if (!iso) return "See portal";
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
function bellIcon() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>';
}
function externalIcon() {
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h7"/></svg>';
}
function checkEligibility(profile, scheme) {
  const met = [], unmet = [], rules = scheme.rules;
  const push = (ok, label) => (ok ? met : unmet).push(label);
  if (rules.levels) push(rules.levels.includes(profile.level), "Course level");
  if (rules.categories) push(rules.categories.includes(profile.category) || (rules.categories.includes("Minority") && profile.minority), `Category: ${rules.categories.join("/")}`);
  if (rules.maxIncome !== undefined) push(profile.annualIncome <= rules.maxIncome, `Family income ≤ ${inr(rules.maxIncome)}`);
  if (rules.minMarks !== undefined) push(profile.marksPercent >= rules.minMarks, `Marks ≥ ${rules.minMarks}%`);
  if (rules.states) push(rules.states.includes(profile.state), `Resident of ${rules.states.join("/")}`);
  if (rules.gender) push(rules.gender.includes(profile.gender), "Gender criterion");
  if (rules.disability) push(profile.disability, "Disability 40%+");
  if (rules.minority) push(profile.minority, "Minority community");
  if (rules.maxAge !== undefined) push(profile.age <= rules.maxAge, `Age ≤ ${rules.maxAge}`);
  const total = met.length + unmet.length;
  return { scheme, eligible: unmet.length === 0, score: total ? Math.round((met.length / total) * 100) : 100, met, unmet };
}
function matchSchemes(profile) {
  return SCHEMES.map((scheme) => checkEligibility(profile, scheme)).sort((a, b) => Number(b.eligible) - Number(a.eligible) || b.score - a.score);
}
function deadlineLabel(scheme) {
  const days = daysUntil(scheme.deadline);
  if (days === null) return "Check portal";
  return days > 0 ? `${days} ${t("daysLeft")}` : "Closed for 2026-27";
}
function schemeCard(match, showMatch = true) {
  const scheme = match.scheme;
  const days = daysUntil(scheme.deadline);
  const on = state.saved.includes(scheme.id);
  return `<article class="scheme-card">
    <div class="scheme-card-top">
      ${showMatch ? `<span class="match-badge ${match.eligible ? "eligible" : ""}">${match.eligible ? "✓ " + esc(t("eligible")) : "○ " + esc(t("partial")) + " · " + match.score + "%"}</span>` : "<span></span>"}
      <span class="scheme-type">${esc(scheme.type.replace("-", " "))}</span>
    </div>
    <h3>${esc(scheme.name)}</h3>
    <p class="provider">${esc(scheme.provider)}</p>
    <p class="benefit">${esc(scheme.benefit)}</p>
    ${showMatch && match.unmet.length ? `<p class="unmet">Not met: ${esc(match.unmet.join(", "))}</p>` : ""}
    <div class="scheme-card-bottom">
      <span class="days ${days !== null && days < 30 ? "urgent" : ""}">${esc(deadlineLabel(scheme))}</span>
      <div class="card-actions">
        <button class="bell-button ${on ? "on" : ""}" type="button" data-action="reminder" data-id="${esc(scheme.id)}" aria-label="${on ? esc(t("reminding")) : esc(t("remind"))}" title="${on ? esc(t("reminding")) : esc(t("remind"))}">${bellIcon()}</button>
        <a class="button" href="#/scheme/${encodeURIComponent(scheme.id)}">Apply guide →</a>
      </div>
    </div>
  </article>`;
}
function options(values, selected) {
  return values.map((item) => {
    const value = Array.isArray(item) ? item[0] : item;
    const label = Array.isArray(item) ? item[1] : item;
    return `<option value="${esc(value)}" ${value === selected ? "selected" : ""}>${esc(label)}</option>`;
  }).join("");
}

function renderHome() {
  const form = state.profile || EMPTY_PROFILE;
  const results = state.profile ? matchSchemes(state.profile) : [];
  const eligible = results.filter((result) => result.eligible);
  const others = results.filter((result) => !result.eligible && result.score >= 50);
  return `<section class="hero">
    <div class="container hero-grid">
      <div>
        <p class="eyebrow">✦ ${SCHEMES.length} central & Karnataka schemes · official sources</p>
        <h1>${esc(t("heroTitle"))}</h1>
        <p class="hero-description">${esc(t("heroSub"))}</p>
        <ul class="feature-list">
          <li class="feature-item"><span class="feature-icon">◉</span><div><strong>Voice in ಕನ್ನಡ · हिंदी · English</strong><span>Ask questions by speaking</span></div></li>
          <li class="feature-item"><span class="feature-icon">▣</span><div><strong>Document checklist</strong><span>Track every required document</span></div></li>
          <li class="feature-item"><span class="feature-icon">◷</span><div><strong>Deadline reminders</strong><span>Add dates to your phone calendar</span></div></li>
          <li class="feature-item"><span class="feature-icon">✦</span><div><strong>Application plan</strong><span>Step-by-step, dated plan</span></div></li>
        </ul>
      </div>
      <form class="profile-card" id="profile-form" aria-label="${esc(t("yourProfile"))}">
        <h2>${esc(t("yourProfile"))}</h2>
        <div class="form-grid">
          <label class="field full">Full name<input name="name" value="${esc(form.name)}" placeholder="As on Aadhaar" autocomplete="name"></label>
          <label class="field">Age<input name="age" type="number" min="5" max="60" required value="${esc(form.age)}"></label>
          <label class="field">Gender<select name="gender">${options([["female", "Female"], ["male", "Male"], ["other", "Other"]], form.gender)}</select></label>
          <label class="field">State<select name="state">${options(STATES, form.state)}</select></label>
          <label class="field">Category<select name="category">${options(CATEGORIES, form.category)}</select></label>
          <label class="field full">Current course<select name="level">${options(LEVELS, form.level)}</select></label>
          <label class="field">Family income / year (₹)<input name="annualIncome" type="number" min="0" step="10000" required value="${esc(form.annualIncome)}"></label>
          <label class="field">Last exam marks (%)<input name="marksPercent" type="number" min="0" max="100" required value="${esc(form.marksPercent)}"></label>
          <label class="checkbox-field"><input name="disability" type="checkbox" ${form.disability ? "checked" : ""}> Disability (40%+)</label>
          <label class="checkbox-field"><input name="minority" type="checkbox" ${form.minority ? "checked" : ""}> Minority community</label>
        </div>
        <button class="button button-saffron button-block" type="submit">${esc(t("check"))}</button>
        <p class="form-note">${auth.user ? "Saved to your student account." : 'Saved only on this device. <a href="#/auth">Sign in</a> to keep it in your account.'}</p>
      </form>
    </div>
  </section>
  ${state.profile ? `<section class="container page" id="matches">
    <div class="section-heading"><div><h2>${esc(t("matches"))}</h2><p>${eligible.length} eligible · ${others.length} close matches</p></div><a class="button button-outline" href="#/assistant">Not sure? Ask the assistant →</a></div>
    ${eligible.length ? `<div class="scheme-grid">${eligible.map((match) => schemeCard(match)).join("")}</div>` : '<div class="empty-state">No exact matches yet. See the close matches below or ask the assistant.</div>'}
    ${others.length ? `<h3 class="subsection-title">Close matches — check what's missing</h3><div class="scheme-grid">${others.map((match) => schemeCard(match)).join("")}</div>` : ""}
  </section>` : ""}`;
}

function getSearchResults() {
  const term = ui.query.toLowerCase().trim();
  return SCHEMES.filter((scheme) => (ui.type === "all" || scheme.type === ui.type) && (!term || [scheme.name, scheme.provider, scheme.summary, scheme.benefit, ...scheme.eligibility].join(" ").toLowerCase().includes(term)));
}
function searchCards() {
  const results = getSearchResults();
  if (!results.length) return '<div class="empty-state">No schemes match this search. Try another word or choose “all”.</div>';
  return `<div class="scheme-grid">${results.map((scheme) => schemeCard(state.profile ? checkEligibility(state.profile, scheme) : { scheme }, Boolean(state.profile))).join("")}</div>`;
}
function renderSearch() {
  return `<section class="container page">
    <h1 class="page-title">Search schemes</h1>
    <p class="page-subtitle">Search all ${SCHEMES.length} schemes with official 2026–27 dates and application links.</p>
    <div class="search-box"><span>⌕</span><input id="scheme-search" value="${esc(ui.query)}" placeholder="Try 'girls', 'SC', 'Karnataka'…" aria-label="Search schemes" autocomplete="off"></div>
    <div class="filter-row">${["all", "scholarship", "subsidy", "loan-subsidy"].map((type) => `<button class="filter-button" type="button" data-action="filter" data-type="${type}" aria-pressed="${ui.type === type}">${type.replace("-", " ")}</button>`).join("")}</div>
    <p class="result-count" id="result-count">${getSearchResults().length} schemes</p>
    <div id="search-results">${searchCards()}</div>
  </section>`;
}
function updateSearch() {
  const count = document.getElementById("result-count");
  const results = document.getElementById("search-results");
  if (count) count.textContent = `${getSearchResults().length} schemes`;
  if (results) results.innerHTML = searchCards();
}

function messageHtml(message, index) {
  return `<div class="chat-message ${message.role}"><p>${esc(message.text)}</p>${message.sources ? `<div class="sources"><strong>Official sources</strong><ul>${message.sources.map((source) => `<li>[${source.n}] <a class="link" href="#/scheme/${encodeURIComponent(source.id)}">${esc(source.name)}</a> · <a class="link" href="${esc(source.url)}" target="_blank" rel="noreferrer">${esc(source.sourceName)}</a></li>`).join("")}</ul><button class="text-button" type="button" data-action="speak" data-index="${index}">▶ Listen</button></div>` : ""}</div>`;
}
function renderAssistant() {
  const supported = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  return `<section class="narrow page assistant-layout">
    <div class="assistant-header"><div><h1 class="page-title">Voice assistant</h1><p class="page-subtitle">AI answers with official scholarship citations.${!state.profile ? ' <a class="link" href="#/">Add your profile</a> for personal answers.' : ""}</p></div><button class="button button-outline" type="button" data-action="sound" aria-pressed="${ui.autoSpeak}">${ui.autoSpeak ? "🔊 Sound on" : "🔇 Sound off"}</button></div>
    <div class="chat-messages" id="chat-messages" aria-live="polite" aria-busy="${ui.pending}">
      ${!ui.messages.length ? `<div class="empty-state">Try asking:<div class="suggestion-list">${SUGGESTIONS[state.lang].map((suggestion) => `<button class="suggestion" type="button" data-action="suggestion" data-text="${esc(suggestion)}">${esc(suggestion)}</button>`).join("")}</div></div>` : ui.messages.map(messageHtml).join("")}
      ${ui.pending ? '<p class="muted" role="status">Searching official sources…</p>' : ""}
      ${ui.error ? `<p class="danger" role="alert">${esc(ui.error)}</p>` : ""}
    </div>
    <form class="chat-form" id="assistant-form">
      ${supported ? `<button class="round-button ${ui.listening ? "listening" : ""}" type="button" data-action="mic" aria-label="${ui.listening ? "Stop listening" : "Tap to speak"}">${ui.listening ? "■" : '<svg viewBox="0 0 24 24"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3M5 10a7 7 0 0 0 14 0M12 17v5"/></svg>'}</button>` : ""}
      <input id="assistant-input" name="question" maxlength="2000" value="${esc(ui.draft)}" placeholder="${ui.listening ? esc(t("listening")) : esc(t("ask"))}" aria-label="${esc(t("ask"))}" autocomplete="off">
      <button class="round-button send" type="submit" aria-label="Send" ${ui.pending ? "disabled" : ""}><svg viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4Z"/></svg></button>
    </form>
    <p class="static-note">Confirm current dates and rules on the official portal. Your question and profile are sent securely for AI processing.</p>
  </section>`;
}
async function sendQuestion(question) {
  const text = question.trim();
  if (!text || ui.pending) return;
  if (text.length > 2000) { toast("Keep your question under 2,000 characters."); return; }
  if (location.protocol === "file:") {
    ui.error = "Live AI needs the hosted website. Open the active assistant below; local files cannot safely contain an AI key.";
    ui.draft = text;
    render();
    const area = document.getElementById("chat-messages");
    if (area) {
      const link = document.createElement("a");
      link.className = "button";
      link.href = "https://scholar-sathi-bridge.lovable.app/coded/index.html#/assistant";
      link.textContent = "Open hosted AI assistant";
      area.appendChild(link);
    }
    return;
  }
  const history = ui.messages.map(({ role, text }) => ({ role, text }));
  const language = state.lang;
  ui.messages.push({ role: "user", text });
  ui.draft = "";
  ui.error = "";
  ui.pending = true;
  render();
  try {
    const response = await fetch("/api/public/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: text, lang: language, history,
        ...(state.profile ? { profile: JSON.stringify(state.profile) } : {}) }),
    });
    let result;
    try { result = await response.json(); }
    catch (_) { throw new Error("AI is not available on this host. Open the hosted SchemeBridge assistant."); }
    if (!response.ok) throw new Error(result.error || "The assistant could not respond. Please try again.");
    if (typeof result.answer !== "string" || !result.answer.trim() || !Array.isArray(result.sources)) {
      throw new Error("The assistant returned an incomplete answer. Please try again.");
    }
    ui.messages.push({ role: "assistant", text: result.answer, sources: result.sources });
    if (ui.autoSpeak && state.lang === language) speak(result.answer);
  } catch (error) {
    ui.messages.pop();
    ui.draft = text;
    ui.error = error instanceof Error ? error.message : "Could not connect. Check your internet and try again.";
  } finally {
    ui.pending = false;
    render();
    const messages = document.getElementById("chat-messages");
    if (messages) messages.lastElementChild?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text.replace(/\[\d+\]/g, ""));
  utterance.lang = SPEECH_CODES[state.lang];
  const voice = window.speechSynthesis.getVoices().find((item) => item.lang === utterance.lang || item.lang.startsWith(state.lang));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}
function toggleMic() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) return toast("Speech recognition is not supported in this browser. Try Google Chrome.");
  if (ui.listening && recognition) { recognition.stop(); return; }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  recognition = new Recognition();
  recognition.lang = SPEECH_CODES[state.lang];
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.onresult = (event) => {
    let text = "", final = false;
    for (let i = 0; i < event.results.length; i += 1) {
      text += event.results[i][0]?.transcript || "";
      if (event.results[i].isFinal) final = true;
    }
    const input = document.getElementById("assistant-input");
    if (input) input.value = text;
    if (final && text.trim()) sendQuestion(text);
  };
  recognition.onend = () => { ui.listening = false; const button = document.querySelector('[data-action="mic"]'); if (button) button.classList.remove("listening"); };
  recognition.onerror = () => { ui.listening = false; toast("Could not hear you. Please try again or type your question."); };
  ui.listening = true;
  render();
  recognition.start();
}

function renderDeadlines() {
  const list = SCHEMES.filter((scheme) => state.saved.includes(scheme.id)).sort((a, b) => (a.deadline || "9999").localeCompare(b.deadline || "9999"));
  return `<section class="narrow page">
    <div class="section-heading"><h1 class="page-title">${esc(t("navReminders"))}</h1>${list.length ? '<button class="button button-saffron" type="button" data-action="calendar-all">Add all to calendar</button>' : ""}</div>
    <p class="page-subtitle">Calendar reminders alert you 7 days and 1 day before each deadline.</p>
    ${!list.length ? '<div class="empty-state">No reminders yet. Tap the bell on any scheme. <a class="link" href="#/">Find schemes</a></div>' : `<ul class="deadline-list">${list.map((scheme) => {
      const days = daysUntil(scheme.deadline);
      const ready = Math.round(((state.docs[scheme.id]?.length || 0) / scheme.documents.length) * 100);
      return `<li class="deadline-item"><div class="day-tile ${days !== null && days < 30 ? "urgent" : ""}"><div><strong>${days === null ? "—" : Math.max(days, 0)}</strong><span>days</span></div></div><div><a class="deadline-name" href="#/scheme/${encodeURIComponent(scheme.id)}">${esc(scheme.name)}</a><p class="deadline-meta">${scheme.deadline ? formatDate(scheme.deadline) : "Rolling / see portal"} · documents ${ready}% ready</p></div><div class="deadline-item-actions"><a class="button" href="${esc(scheme.applyUrl)}" target="_blank" rel="noreferrer">Apply</a><button class="text-button" type="button" data-action="reminder" data-id="${esc(scheme.id)}">Remove</button></div></li>`;
    }).join("")}</ul>`}
  </section>`;
}

function addDays(date, days) { const next = new Date(date); next.setDate(next.getDate() + days); return next; }
function makePlan(scheme) {
  const today = new Date();
  const have = state.docs[scheme.id] || [];
  const missing = scheme.documents.filter((doc) => !have.includes(doc));
  let target = scheme.deadline ? new Date(`${scheme.deadline}T12:00:00`) : addDays(today, 21);
  if (target <= today) target = addDays(today, 14);
  const capped = (days) => { const desired = addDays(today, days); return desired < target ? desired : target; };
  const day = (date) => date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  return {
    overview: `You have ${have.length} of ${scheme.documents.length} documents ready. Follow these steps for ${scheme.name} and confirm the final date on the official portal.`,
    steps: [
      { when: day(today), title: "Check the official scheme page", detail: `Read the current rules and application instructions at ${scheme.sourceName}.` },
      { when: day(capped(2)), title: "Prepare the missing documents", detail: missing.length ? `Arrange: ${missing.join(", ")}. Karnataka caste/income certificates are available through Nadakacheri; other records may be on DigiLocker.` : "Your checklist is complete. Scan or photograph every document clearly." },
      { when: day(capped(5)), title: "Create or check your portal account", detail: `Open ${scheme.applyUrl} and complete registration, Aadhaar/OTR and bank seeding steps where required.` },
      { when: day(capped(8)), title: "Fill and review the application", detail: "Enter details exactly as printed on your documents. Upload clear files and check your name, course, income and bank details." },
      { when: day(capped(11)), title: "Submit and save the acknowledgement", detail: "Submit before the official last date. Save the application ID, acknowledgement PDF and a screenshot of the final status." },
      { when: day(capped(14)), title: "Track verification", detail: "Ask your institute to verify the application if required, then check the portal regularly for corrections or approval." },
    ],
    tips: ["Never pay an agent for a government scholarship application.", "Use a bank account seeded with Aadhaar for DBT where required.", "Portal dates can change; the official scheme page is the final authority."],
  };
}
function planHtml(plan) {
  return `<p class="plan-overview">${esc(plan.overview)}</p><ol class="plan-list">${plan.steps.map((step, index) => `<li><p class="plan-when">${esc(step.when)}</p><p class="plan-title">${index + 1}. ${esc(step.title)}</p><p class="plan-detail">${esc(step.detail)}</p></li>`).join("")}</ol><ul class="tip-list">${plan.tips.map((tip) => `<li>${esc(tip)}</li>`).join("")}</ul>`;
}
function renderScheme(id) {
  const scheme = SCHEMES.find((item) => item.id === id);
  if (!scheme) return '<section class="narrow page"><div class="empty-state"><h1>Scheme not found</h1><a class="link" href="#/">Back to home</a></div></section>';
  const have = state.docs[scheme.id] || [];
  const match = state.profile ? checkEligibility(state.profile, scheme) : null;
  const percent = Math.round((have.length / scheme.documents.length) * 100);
  const days = daysUntil(scheme.deadline);
  const on = state.saved.includes(scheme.id);
  return `<section class="container page">
    <a class="back-link" href="#/">← All matches</a>
    <div class="detail-grid">
      <div>
        <p class="provider">${esc(scheme.provider)}</p><h1 class="detail-title">${esc(scheme.name)}</h1><p class="benefit">${esc(scheme.benefit)}</p><p class="detail-summary">${esc(scheme.summary)}</p>
        <a class="link small" href="${esc(scheme.sourceUrl)}" target="_blank" rel="noreferrer">Official source: ${esc(scheme.sourceName)} ${externalIcon()}</a>
        <section class="panel"><h2>Eligibility</h2>${match ? `<div>${match.met.map((item) => `<p class="check-result success">✓ ${esc(item)}</p>`).join("")}${match.unmet.map((item) => `<p class="check-result danger">✗ ${esc(item)}</p>`).join("")}</div>` : '<p class="small muted"><a class="link" href="#/">Fill your profile</a> to check personally.</p>'}<ul class="eligibility-list">${scheme.eligibility.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></section>
        <section class="panel"><div class="panel-heading"><h2>${esc(t("docs"))}</h2><strong class="small">${percent}% ready</strong></div><div class="progress"><span style="width:${percent}%"></span></div><ul class="document-list">${scheme.documents.map((doc) => `<li><label class="${have.includes(doc) ? "done" : ""}"><input type="checkbox" data-doc="${esc(doc)}" data-scheme="${esc(scheme.id)}" ${have.includes(doc) ? "checked" : ""}> ${esc(doc)}</label></li>`).join("")}</ul></section>
        <section class="panel"><h2>Check a document photo</h2><p class="small muted">Upload a clear photo to check its file type, size and image clarity. This static version cannot authenticate the document or read its contents.</p><div class="document-controls"><select id="doc-type" aria-label="Document type">${options(scheme.documents, scheme.documents[0])}</select><label class="button file-button">Upload photo<input id="doc-file" type="file" accept="image/*" capture="environment"></label></div><div id="verification-result"></div></section>
      </div>
      <aside class="detail-aside">
        <div class="deadline-card"><p class="deadline-label">Last date 2026–27</p><p class="deadline-date">${formatDate(scheme.deadline)}</p><p class="deadline-days">${days === null ? "" : esc(deadlineLabel(scheme))}</p><p class="deadline-note">${esc(scheme.deadlineNote)}</p><a class="button button-light button-block" href="${esc(scheme.applyUrl)}" target="_blank" rel="noreferrer">Apply on official portal ${externalIcon()}</a><div class="deadline-actions"><button class="button button-saffron" type="button" data-action="reminder" data-id="${esc(scheme.id)}">${on ? "◉ " + esc(t("reminding")) : "○ " + esc(t("remind"))}</button><button class="button button-outline" type="button" data-action="calendar-one" data-id="${esc(scheme.id)}" ${scheme.deadline ? "" : "disabled"}>Add to calendar</button></div></div>
        <section class="panel"><h2>Application plan</h2><p class="small muted">Uses your checklist to plan every step before the deadline.</p><button class="button button-block" type="button" data-action="plan" data-id="${esc(scheme.id)}">${esc(t("plan"))}</button><div id="application-plan">${ui.plans[scheme.id] ? planHtml(ui.plans[scheme.id]) : ""}</div></section>
      </aside>
    </div>
  </section>`;
}
function renderHelp() {
  return `<section class="narrow page"><h1 class="page-title">Help center</h1><p class="page-subtitle">Quick answers for students and parents. Still stuck? Ask the <a class="link" href="#/assistant">assistant</a> or email us.</p><div class="faq-list">${FAQ.map(([question, answer]) => `<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join("")}</div><div class="contact-card"><h2>Contact Raising Stars</h2><p>Questions, corrections or suggestions — we're happy to help students.</p><a class="button button-saffron" href="mailto:${CONTACT_EMAIL}">✉ ${CONTACT_EMAIL}</a></div><p class="tiny muted" style="margin-top:24px">Official helplines: NSP — helpdesk@nsp.gov.in · Karnataka SSP — see ssp.karnataka.gov.in Contact us.</p></section>`;
}

function downloadIcs(schemes) {
  const events = schemes.filter((scheme) => scheme.deadline);
  if (!events.length) return toast("These schemes do not have fixed calendar dates.");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//SchemeBridge//EN"];
  events.forEach((scheme) => {
    lines.push("BEGIN:VEVENT", `UID:${scheme.id}@schemebridge`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${scheme.deadline.replace(/-/g, "")}`, `SUMMARY:Deadline: ${scheme.name}`, `DESCRIPTION:Apply at ${scheme.applyUrl}`, `URL:${scheme.sourceUrl}`, "BEGIN:VALARM", "TRIGGER:-P7D", "ACTION:DISPLAY", "DESCRIPTION:Scholarship deadline in 7 days", "END:VALARM", "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Scholarship deadline tomorrow", "END:VALARM", "END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
  const anchor = document.createElement("a");
  anchor.href = url; anchor.download = "scholarship-deadlines.ics";
  document.body.appendChild(anchor); anchor.click(); anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("Calendar file downloaded.");
}
function handleDocumentFile(input) {
  const file = input.files?.[0];
  const result = document.getElementById("verification-result");
  if (!file || !result) return;
  if (!file.type.startsWith("image/")) { toast("Please choose a JPG or PNG document photo."); input.value = ""; return; }
  if (file.size > 8 * 1024 * 1024) { toast("Please choose an image smaller than 8 MB."); input.value = ""; return; }
  const reader = new FileReader();
  reader.onerror = () => toast("Could not open this photo. Please try another file.");
  reader.onload = () => {
    const image = new Image();
    image.onerror = () => toast("This image could not be read.");
    image.onload = () => {
      const selected = document.getElementById("doc-type")?.value || "Document";
      const clarity = image.width >= 700 && image.height >= 500 ? "Image size is suitable for review." : "The image is small; upload a clearer, higher-resolution photo.";
      result.innerHTML = `<div class="verification-preview"><img src="${esc(reader.result)}" alt="Uploaded document preview"><div><p class="small"><strong>${esc(selected)}</strong></p><p class="small muted">${esc(file.name)} · ${(file.size / 1024).toFixed(0)} KB · ${image.width}×${image.height}px</p><p class="small ${clarity.startsWith("Image") ? "success" : "danger"}">${clarity}</p><p class="tiny muted">Photo attached. Check names, numbers, dates, seals and signatures manually, then tick the checklist when ready. No photo is uploaded to a server.</p></div></div>`;
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
}


// ---------- Student accounts ----------
function normalizeMobile(input) {
  const compact = String(input).replace(/[\s()\-]/g, "");
  if (/^\d{10}$/.test(compact)) return `+91${compact}`;
  if (/^91\d{10}$/.test(compact)) return `+${compact}`;
  if (/^\+[1-9]\d{7,14}$/.test(compact)) return compact;
  return null;
}
function returnUrl() { return /^https?:$/.test(location.protocol) ? location.origin + location.pathname : HOSTED_URL; }
function accountLabel() { return auth.user ? (auth.user.email || auth.user.phone || "Your student account") : ""; }
function profileRow(userId, profile) {
  return { id: userId, name: profile.name || "", age: profile.age, gender: profile.gender, state: profile.state, category: profile.category,
    annual_income: profile.annualIncome, level: profile.level, marks_percent: profile.marksPercent, disability: Boolean(profile.disability), minority: Boolean(profile.minority),
    updated_at: new Date().toISOString() };
}
function profileFromRow(row) {
  return { name: row.name, age: row.age, gender: row.gender, state: row.state, category: row.category, annualIncome: row.annual_income,
    level: row.level, marksPercent: row.marks_percent, disability: row.disability, minority: row.minority };
}
function reportSave(result) {
  if (result && result.error) toast(`Saved on this device, but not yet in your account: ${result.error.message}`);
}
function pushProfile() {
  if (backend && auth.user && state.profile) backend.from("profiles").upsert(profileRow(auth.user.id, state.profile)).then(reportSave);
}
function pushReminder(id, added) {
  if (!backend || !auth.user) return;
  const request = added
    ? backend.from("saved_schemes").insert({ user_id: auth.user.id, scheme_id: id })
    : backend.from("saved_schemes").delete().eq("user_id", auth.user.id).eq("scheme_id", id);
  request.then(reportSave);
}
function pushDocument(schemeId, doc, added) {
  if (!backend || !auth.user) return;
  const request = added
    ? backend.from("scheme_documents").insert({ user_id: auth.user.id, scheme_id: schemeId, document_name: doc })
    : backend.from("scheme_documents").delete().eq("user_id", auth.user.id).eq("scheme_id", schemeId).eq("document_name", doc);
  request.then(reportSave);
}
// Moves progress made on this device into the account, then loads the account's saved data.
async function syncAccount(userId) {
  const local = { profile: state.profile, saved: [...state.saved], docs: { ...state.docs } };
  try {
    const check = (result) => { if (result.error) throw result.error; return result.data; };
    if (local.profile) check(await backend.from("profiles").upsert(profileRow(userId, local.profile)));
    if (local.saved.length) check(await backend.from("saved_schemes").upsert(local.saved.map((scheme_id) => ({ user_id: userId, scheme_id })), { onConflict: "user_id,scheme_id", ignoreDuplicates: true }));
    const documentRows = Object.entries(local.docs).flatMap(([scheme_id, documents]) => (Array.isArray(documents) ? documents : []).map((document_name) => ({ user_id: userId, scheme_id, document_name })));
    if (documentRows.length) check(await backend.from("scheme_documents").upsert(documentRows, { onConflict: "user_id,scheme_id,document_name", ignoreDuplicates: true }));
    const [profileResult, savedResult, documentsResult] = await Promise.all([
      backend.from("profiles").select("*").eq("id", userId).maybeSingle(),
      backend.from("saved_schemes").select("scheme_id").eq("user_id", userId),
      backend.from("scheme_documents").select("scheme_id, document_name").eq("user_id", userId),
    ]);
    const row = check(profileResult), savedRows = check(savedResult), documentRowsLoaded = check(documentsResult);
    if (!auth.user || auth.user.id !== userId) return;
    const docs = {};
    documentRowsLoaded.forEach((item) => { docs[item.scheme_id] = [...(docs[item.scheme_id] || []), item.document_name]; });
    state = { lang: state.lang, profile: row ? profileFromRow(row) : null, saved: savedRows.map((item) => item.scheme_id), docs };
    saveState();
    render();
  } catch (error) {
    toast(`Account data could not be loaded: ${error && error.message ? error.message : "please try again."}`);
  }
}
function googleIcon() {
  return '<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>';
}
function authMessages() {
  return `${auth.notice ? `<p class="auth-notice" role="status">${esc(auth.notice)}</p>` : ""}${auth.error ? `<p class="auth-alert" role="alert">${esc(auth.error)}</p>` : ""}`;
}
function renderAuth() {
  if (!backend) return '<section class="narrow page"><div class="empty-state"><h1>Sign-in could not load</h1><p>Check your internet connection and reload this page.</p></div></section>';
  if (!auth.ready) return '<section class="narrow page"><p class="muted" role="status">Checking your account…</p></section>';
  if (auth.user) {
    return `<section class="container"><div class="auth-card center"><h1 class="page-title">You're signed in</h1><p class="auth-identity">${esc(accountLabel())}</p><p class="auth-sub">Your profile, reminders and document checklist are linked to this account.</p><a class="button" href="#/">Continue to my scholarships</a><button class="button button-outline" type="button" data-action="sign-out">Sign out</button></div></section>`;
  }
  const f = auth.fields, busy = auth.busy ? "disabled" : "";
  const heading = auth.mode === "sign-up" ? "Create your account" : auth.mode === "forgot" ? "Reset your password" : "Welcome back";
  const submitLabel = auth.busy === "email" ? "Please wait…" : auth.mode === "sign-up" ? "Create account" : auth.mode === "forgot" ? "Send reset link" : "Sign in with email";
  const emailPanel = `<form class="auth-form" id="email-form">
      ${auth.mode === "sign-up" ? `<label class="field">Full name<input data-auth-field="fullName" autocomplete="name" required maxlength="100" value="${esc(f.fullName)}"></label>` : ""}
      <label class="field">Email address<input data-auth-field="email" type="email" autocomplete="email" required value="${esc(f.email)}"></label>
      ${auth.mode !== "forgot" ? `<label class="field">Password<input data-auth-field="password" type="password" autocomplete="${auth.mode === "sign-up" ? "new-password" : "current-password"}" required minlength="6" value="${esc(f.password)}"></label>` : ""}
      <button class="button button-saffron button-block" type="submit" ${busy}>${submitLabel}</button>
    </form>
    <div class="auth-links">
      ${auth.mode === "sign-in" ? '<button class="text-button" type="button" data-action="auth-mode" data-mode="forgot">Forgot password?</button><button class="text-button" type="button" data-action="auth-mode" data-mode="sign-up">New student? Create account</button>' : ""}
      ${auth.mode === "sign-up" ? '<button class="text-button" type="button" data-action="auth-mode" data-mode="sign-in">Already have an account? Sign in</button>' : ""}
      ${auth.mode === "forgot" ? '<button class="text-button" type="button" data-action="auth-mode" data-mode="sign-in">Back to sign in</button>' : ""}
    </div>`;
  const mobilePanel = !auth.otpSent ? `<form class="auth-form" id="mobile-form">
      <label class="field">Mobile number<input data-auth-field="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+91 98765 43210" value="${esc(f.phone)}"></label>
      <p class="auth-hint">We'll text a one-time code. No password is needed.</p>
      <button class="button button-saffron button-block" type="submit" ${busy}>${auth.busy === "phone" ? "Sending code…" : "Send SMS code"}</button>
    </form>` : `<form class="auth-form" id="otp-form">
      <label class="field">6-digit SMS code<input class="otp-input" data-auth-field="otp" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required value="${esc(f.otp)}"></label>
      <button class="button button-saffron button-block" type="submit" ${busy}>${auth.busy === "verify" ? "Verifying…" : "Verify and sign in"}</button>
    </form>
    <div class="auth-links"><button class="text-button" type="button" data-action="otp-change">Change number</button><button class="text-button" type="button" data-action="otp-resend" ${busy}>Resend code</button></div>`;
  return `<section class="container auth-grid">
    <div class="auth-intro">
      <p class="eyebrow">Your scholarship workspace</p>
      <h1>Save your progress. Return on any device.</h1>
      <p class="lead">Create a private student account to keep your eligibility profile, deadline reminders and document checklist together.</p>
      <ul><li>• Browse scholarships without an account</li><li>• Move your existing on-device progress into your account</li><li>• Only you can access your saved student information</li></ul>
    </div>
    <div class="auth-card" aria-label="Student sign in">
      <h2>${heading}</h2>
      <p class="auth-sub">Choose Google, your email, or your mobile number.</p>
      <button class="google-button" type="button" data-action="google" ${busy}>${googleIcon()} Continue with Google</button>
      <div class="auth-divider">or</div>
      <div class="auth-tabs" role="tablist" aria-label="Sign-in method">
        <button type="button" role="tab" data-action="auth-tab" data-tab="email" aria-selected="${auth.tab === "email"}">Email</button>
        <button type="button" role="tab" data-action="auth-tab" data-tab="mobile" aria-selected="${auth.tab === "mobile"}">Mobile</button>
      </div>
      ${auth.tab === "email" ? emailPanel : mobilePanel}
      ${authMessages()}
    </div>
  </section>`;
}
function renderResetPassword() {
  if (auth.resetDone) return '<section class="container"><div class="auth-card center"><h1 class="page-title">Password updated</h1><p class="auth-sub">Your new password is saved.</p><a class="button" href="#/">Continue to my scholarships</a></div></section>';
  if (!backend || !auth.recovery) return '<section class="container"><div class="auth-card center"><h1 class="page-title">This reset link is not valid</h1><p class="auth-sub">Reset links work once and expire. Ask for a new one from the sign-in page.</p><a class="button" href="#/auth">Request another reset link</a></div></section>';
  const f = auth.fields;
  return `<section class="container"><div class="auth-card center"><h1 class="page-title">Choose a new password</h1><form class="auth-form" id="reset-form" style="text-align:left">
    <label class="field">New password<input data-auth-field="newPassword" type="password" autocomplete="new-password" required minlength="6" value="${esc(f.newPassword)}"></label>
    <label class="field">Confirm new password<input data-auth-field="confirmPassword" type="password" autocomplete="new-password" required minlength="6" value="${esc(f.confirmPassword)}"></label>
    <button class="button button-saffron button-block" type="submit" ${auth.busy ? "disabled" : ""}>${auth.busy === "reset" ? "Saving…" : "Save new password"}</button>
  </form>${authMessages()}</div></section>`;
}
function setAuthMode(mode) { auth.mode = mode; auth.error = ""; auth.notice = ""; render(); }
function failAuth(error, fallback) { auth.error = error && error.message ? error.message : fallback; }
async function googleSignIn() {
  auth.error = ""; auth.notice = "";
  let framed = false;
  try { framed = window.self !== window.top; } catch (_) { framed = true; }
  if (!/^https?:$/.test(location.protocol)) { auth.error = `Google sign-in works on the hosted website: ${HOSTED_URL}#/auth. You can use email and password here.`; render(); return; }
  if (framed) { auth.error = "Open this page in its own browser tab to sign in with Google."; render(); return; }
  auth.busy = "google"; render();
  const stateToken = [...crypto.getRandomValues(new Uint8Array(16))].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  const target = `/~oauth/initiate?${new URLSearchParams({ provider: "google", redirect_uri: returnUrl(), state: stateToken })}`;
  try {
    const probe = await fetch(target, { method: "HEAD", redirect: "manual" });
    if (probe.status === 404) throw new Error("missing");
    location.href = target;
  } catch (_) {
    auth.busy = "";
    auth.error = `Google sign-in works on the hosted website: ${HOSTED_URL}#/auth. You can use email and password here.`;
    render();
  }
}
async function submitEmail() {
  const f = auth.fields, email = f.email.trim();
  auth.busy = "email"; auth.error = ""; auth.notice = ""; render();
  try {
    if (auth.mode === "forgot") {
      const { error } = await backend.auth.resetPasswordForEmail(email, { redirectTo: returnUrl() });
      if (error) throw error;
      auth.notice = "Check your email for a secure password-reset link.";
    } else if (auth.mode === "sign-up") {
      const { data, error } = await backend.auth.signUp({ email, password: f.password, options: { data: { full_name: f.fullName.trim() }, emailRedirectTo: returnUrl() } });
      if (error) throw error;
      f.password = "";
      if (!data.session) auth.notice = "Your account was created. Check your email and open the confirmation link to sign in.";
      else location.hash = "#/";
    } else {
      const { error } = await backend.auth.signInWithPassword({ email, password: f.password });
      if (error) throw error;
      f.password = "";
      location.hash = "#/";
    }
  } catch (error) { failAuth(error, "Email sign-in could not be completed."); }
  finally { auth.busy = ""; render(); }
}
async function requestCode() {
  const normalized = normalizeMobile(auth.fields.phone);
  if (!normalized) { auth.notice = ""; auth.error = "Enter a valid 10-digit Indian mobile number or an international number with country code."; render(); return; }
  auth.busy = "phone"; auth.error = ""; auth.notice = ""; render();
  try {
    const { error } = await backend.auth.signInWithOtp({ phone: normalized });
    if (error) throw error;
    auth.otpPhone = normalized; auth.otpSent = true; auth.fields.otp = "";
    auth.notice = `We sent a 6-digit code to ${normalized}.`;
  } catch (error) {
    const message = error && error.message ? error.message : "";
    auth.error = /unsupported phone provider|phone (signups|logins) are disabled/i.test(message)
      ? "Mobile sign-in is not switched on yet. Please use Google or your email for now."
      : message || "The SMS code could not be sent.";
  } finally { auth.busy = ""; render(); }
}
async function verifyCode() {
  auth.busy = "verify"; auth.error = ""; render();
  try {
    const { error } = await backend.auth.verifyOtp({ phone: auth.otpPhone, token: auth.fields.otp, type: "sms" });
    if (error) throw error;
    auth.otpSent = false; auth.notice = "";
    location.hash = "#/";
  } catch (error) { failAuth(error, "The SMS code could not be verified."); }
  finally { auth.busy = ""; render(); }
}
async function submitNewPassword() {
  const f = auth.fields;
  if (f.newPassword !== f.confirmPassword) { auth.error = "The two passwords do not match."; render(); return; }
  auth.busy = "reset"; auth.error = ""; render();
  try {
    const { error } = await backend.auth.updateUser({ password: f.newPassword });
    if (error) throw error;
    auth.recovery = false; auth.resetDone = true; f.newPassword = ""; f.confirmPassword = "";
  } catch (error) { failAuth(error, "Your password could not be changed."); }
  finally { auth.busy = ""; render(); }
}
async function signOutAccount() {
  if (!backend) return;
  const { error } = await backend.auth.signOut();
  if (error) { toast(`Sign out failed: ${error.message}`); return; }
  closeMenu();
  if (currentPath() !== "/auth") location.hash = "#/auth";
  toast("You are signed out.");
}
function initAccount() {
  if (!backend) return;
  const callbackError = !location.hash.startsWith("#/") && new URLSearchParams(location.hash.slice(1)).get("error_description");
  if (callbackError) { auth.error = callbackError.replace(/\+/g, " "); history.replaceState(null, "", location.pathname + "#/auth"); }
  backend.auth.onAuthStateChange((event, session) => {
    const user = session ? session.user : null;
    const previousId = auth.user ? auth.user.id : null;
    const wasReady = auth.ready;
    auth.user = user; auth.ready = true;
    if (event === "PASSWORD_RECOVERY") { auth.recovery = true; auth.resetDone = false; location.hash = "#/reset-password"; }
    if (user && user.id !== previousId) setTimeout(() => syncAccount(user.id), 0);
    if (!user && previousId) { state = { lang: state.lang, profile: null, saved: [], docs: {} }; saveState(); }
    if (!wasReady || (user ? user.id : null) !== previousId || event === "PASSWORD_RECOVERY") render();
  });
}

function currentPath() { return location.hash.startsWith("#/") ? location.hash.slice(1) : "/"; }
function setMeta(title, description) {
  document.title = title;
  const set = (selector, value) => { const element = document.querySelector(selector); if (element) element.setAttribute("content", value); };
  set('meta[name="description"]', description);
  set('meta[property="og:title"]', title);
  set('meta[property="og:description"]', description);
}
function closeMenu() {
  menuDrawer.classList.remove("open"); menuDrawer.setAttribute("aria-hidden", "true"); menuButton.setAttribute("aria-expanded", "false"); drawerOverlay.hidden = true; document.body.classList.remove("menu-open");
}
function openMenu() {
  menuDrawer.classList.add("open"); menuDrawer.setAttribute("aria-hidden", "false"); menuButton.setAttribute("aria-expanded", "true"); drawerOverlay.hidden = false; document.body.classList.add("menu-open");
}
function render() {
  const path = currentPath();
  if (path === "/") { app.innerHTML = renderHome(); setMeta("SchemeBridge AI — Find scholarships you're eligible for", "Check eligibility for central and Karnataka scholarships, prepare documents and plan your application."); }
  else if (path === "/search") { app.innerHTML = renderSearch(); setMeta("Search scholarships — SchemeBridge AI", "Search central and Karnataka scholarships with official 2026–27 dates and apply links."); }
  else if (path === "/assistant") { app.innerHTML = renderAssistant(); setMeta("Voice assistant — SchemeBridge AI", "Ask about scholarships in Kannada, Hindi or English and receive answers with official citations."); }
  else if (path === "/deadlines") { app.innerHTML = renderDeadlines(); setMeta("My deadlines — SchemeBridge AI", "Track scholarship deadlines and add reminders to your calendar."); }
  else if (path === "/auth") { app.innerHTML = renderAuth(); setMeta("Sign in or create your student account — SchemeBridge AI", "Sign in with Google, email and password, or a mobile SMS code to save your scholarship profile and application progress."); }
  else if (path === "/reset-password") { app.innerHTML = renderResetPassword(); setMeta("Choose a new password — SchemeBridge AI", "Set a new password for your SchemeBridge AI student account."); }
  else if (path === "/help") { app.innerHTML = renderHelp(); setMeta("Help center — SchemeBridge AI", "Scholarship application help and contact details for Raising Stars."); }
  else if (path.startsWith("/scheme/")) {
    const id = decodeURIComponent(path.slice(8));
    const scheme = SCHEMES.find((item) => item.id === id);
    app.innerHTML = renderScheme(id);
    setMeta(scheme ? `${scheme.name} — SchemeBridge AI` : "Scheme not found — SchemeBridge AI", scheme ? scheme.summary : "Government scheme details");
  } else { app.innerHTML = '<section class="narrow page"><div class="empty-state"><h1>Page not found</h1><a class="link" href="#/">Go home</a></div></section>'; setMeta("Page not found — SchemeBridge AI", "The requested page was not found."); }
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-lang]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.lang === state.lang)));
  document.querySelectorAll("[data-nav]").forEach((link) => link.classList.toggle("active", link.dataset.nav === path));
  const accountLink = document.getElementById("account-link");
  if (accountLink) accountLink.textContent = auth.user ? "My account" : "Sign in";
  const drawerAccount = document.getElementById("drawer-account");
  if (drawerAccount) drawerAccount.innerHTML = `<span>☺</span> ${auth.user ? "My account" : "Sign in"}`;
  const drawerSignOut = document.getElementById("drawer-sign-out");
  if (drawerSignOut) drawerSignOut.hidden = !auth.user;
  const drawerIdentity = document.getElementById("drawer-identity");
  if (drawerIdentity) { drawerIdentity.hidden = !auth.user; drawerIdentity.textContent = auth.user ? `Signed in as ${accountLabel()}` : ""; }
}

menuButton.addEventListener("click", openMenu);
document.getElementById("menu-close").addEventListener("click", closeMenu);
drawerOverlay.addEventListener("click", closeMenu);
menuDrawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
window.addEventListener("hashchange", () => { closeMenu(); render(); window.scrollTo({ top: 0, behavior: "instant" }); });

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "language") { state.lang = button.dataset.lang; saveState(); render(); }
  if (action === "reminder") {
    const id = button.dataset.id;
    state.saved = state.saved.includes(id) ? state.saved.filter((item) => item !== id) : [...state.saved, id];
    saveState(); pushReminder(id, state.saved.includes(id)); render(); toast(state.saved.includes(id) ? "Reminder added." : "Reminder removed.");
  }
  if (action === "filter") {
    ui.type = button.dataset.type;
    document.querySelectorAll('[data-action="filter"]').forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    updateSearch();
  }
  if (action === "suggestion") sendQuestion(button.dataset.text || "");
  if (action === "sound") { ui.autoSpeak = !ui.autoSpeak; if ("speechSynthesis" in window) window.speechSynthesis.cancel(); render(); }
  if (action === "speak") { const message = ui.messages[Number(button.dataset.index)]; if (message) speak(message.text); }
  if (action === "mic" && !ui.pending) toggleMic();
  if (action === "plan") { const scheme = SCHEMES.find((item) => item.id === button.dataset.id); if (scheme) { ui.plans[scheme.id] = makePlan(scheme); document.getElementById("application-plan").innerHTML = planHtml(ui.plans[scheme.id]); toast("Your dated application plan is ready."); } }
  if (action === "calendar-one") { const scheme = SCHEMES.find((item) => item.id === button.dataset.id); if (scheme) downloadIcs([scheme]); }
  if (action === "google" && !auth.busy) googleSignIn();
  if (action === "auth-mode") setAuthMode(button.dataset.mode);
  if (action === "auth-tab") { auth.tab = button.dataset.tab; setAuthMode("sign-in"); }
  if (action === "otp-change") { auth.otpSent = false; auth.fields.otp = ""; auth.notice = ""; auth.error = ""; render(); }
  if (action === "otp-resend" && !auth.busy) requestCode();
  if (action === "sign-out") signOutAccount();
  if (action === "calendar-all") downloadIcs(SCHEMES.filter((scheme) => state.saved.includes(scheme.id)));
});
document.addEventListener("submit", (event) => {
  if (event.target.id === "profile-form") {
    event.preventDefault();
    const data = new FormData(event.target);
    state.profile = {
      name: String(data.get("name") || "").trim(), age: Number(data.get("age")), gender: String(data.get("gender")), state: String(data.get("state")), category: String(data.get("category")),
      annualIncome: Number(data.get("annualIncome")), level: String(data.get("level")), marksPercent: Number(data.get("marksPercent")), disability: data.get("disability") === "on", minority: data.get("minority") === "on",
    };
    saveState(); pushProfile(); render();
    setTimeout(() => document.getElementById("matches")?.scrollIntoView({ behavior: "smooth" }), 50);
    toast("Your scholarship matches are ready.");
  }
  if (["email-form", "mobile-form", "otp-form", "reset-form"].includes(event.target.id)) {
    event.preventDefault();
    if (!backend || auth.busy) return;
    if (event.target.id === "email-form") submitEmail();
    if (event.target.id === "mobile-form") requestCode();
    if (event.target.id === "otp-form") verifyCode();
    if (event.target.id === "reset-form") submitNewPassword();
  }
  if (event.target.id === "assistant-form") {
    event.preventDefault();
    const input = document.getElementById("assistant-input");
    sendQuestion(input?.value || "");
  }
});
document.addEventListener("input", (event) => { if (event.target.dataset && event.target.dataset.authField) auth.fields[event.target.dataset.authField] = event.target.value; if (event.target.id === "assistant-input") ui.draft = event.target.value; if (event.target.id === "scheme-search") { ui.query = event.target.value; updateSearch(); } });
document.addEventListener("change", (event) => {
  const input = event.target;
  if (input.matches("[data-doc][data-scheme]")) {
    const schemeId = input.dataset.scheme, doc = input.dataset.doc;
    const current = state.docs[schemeId] || [];
    state.docs[schemeId] = current.includes(doc) ? current.filter((item) => item !== doc) : [...current, doc];
    saveState(); pushDocument(schemeId, doc, state.docs[schemeId].includes(doc)); render();
  }
  if (input.id === "doc-file") handleDocumentFile(input);
});

initAccount();
render();

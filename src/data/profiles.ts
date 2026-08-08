export type Profile = {
  id: string;
  initials: string;
  name: string;
  role: string;
  years: number;
  passed: number;
  shaky: number;
  skipped: number;
  focus?: string;
};

export const profiles: Profile[] = [
  { id: "sarah-johnson", initials: "SJ", name: "Sarah Johnson", role: "Senior Data Engineer", years: 9, passed: 9, shaky: 2, skipped: 1, focus: "Monitoring, Logging & Observability" },
  { id: "alex-turner", initials: "AT", name: "Alex Turner", role: "Backend Software Engineer", years: 5, passed: 10, shaky: 5, skipped: 0 },
  { id: "emily-chen", initials: "EC", name: "Emily Chen", role: "AI Engineer", years: 6, passed: 10, shaky: 0, skipped: 0 },
  { id: "david-miller", initials: "DM", name: "David Miller", role: "Business Analyst", years: 8, passed: 9, shaky: 7, skipped: 1, focus: "Docker & Kubernetes Deployment" },
  { id: "michael-brown", initials: "MB", name: "Michael Brown", role: "DevOps Engineer", years: 10, passed: 10, shaky: 2, skipped: 0 },
  { id: "wendy-foster", initials: "WF", name: "Wendy Foster", role: "Marketing Manager", years: 12, passed: 8, shaky: 7, skipped: 2, focus: "Security, Privacy & Guardrails" },
  { id: "ethan-brooks", initials: "EB", name: "Ethan Brooks", role: "Computer Science Intern", years: 0, passed: 8, shaky: 0, skipped: 2, focus: "Security, Privacy & Guardrails" },
  { id: "harold-whitfield", initials: "HW", name: "Harold Whitfield", role: "Distinguished Engineer", years: 28, passed: 9, shaky: 3, skipped: 2, focus: "Fine-Tuning: Concepts & When to Use It" },
  { id: "zara-ahmadi", initials: "ZA", name: "Zara Ahmadi", role: "AI Engineer", years: 1, passed: 10, shaky: 0, skipped: 0 },
  { id: "gerald-combs", initials: "GC", name: "Gerald Combs", role: "IT Support Specialist", years: 20, passed: 5, shaky: 7, skipped: 2, focus: "Vector Databases Overview" },
  { id: "mia-alvarez", initials: "MA", name: "Mia Alvarez", role: "UX Researcher", years: 6, passed: 5, shaky: 2, skipped: 5, focus: "Embeddings Explained" },
  { id: "chen-wei", initials: "CW", name: "Chen Wei", role: "Mobile App Developer", years: 7, passed: 10, shaky: 4, skipped: 0 },
  { id: "ravi-patel", initials: "RP", name: "Ravi Patel", role: "Software Engineer", years: 15, passed: 10, shaky: 3, skipped: 0 },
  { id: "bethany-cole", initials: "BC", name: "Bethany Cole", role: "HR Manager", years: 10, passed: 6, shaky: 6, skipped: 4 },
  { id: "noah-kim", initials: "NK", name: "Noah Kim", role: "Principal Architect", years: 20, passed: 8, shaky: 0, skipped: 2, focus: "Fine-Tuning: Concepts & When to Use It" },
  { id: "isabella-rossi", initials: "IR", name: "Isabella Rossi", role: "Software Engineer", years: 5, passed: 4, shaky: 4, skipped: 2, focus: "Embeddings Explained" },
  { id: "tyler-brooks", initials: "TB", name: "Tyler Brooks", role: "Junior Developer", years: 0, passed: 10, shaky: 10, skipped: 0 },
  { id: "diane-foster", initials: "DF", name: "Diane Foster", role: "AI Engineer", years: 4, passed: 10, shaky: 0, skipped: 0 },
  { id: "frank-deluca", initials: "FD", name: "Frank DeLuca", role: "Legacy Systems Engineer", years: 25, passed: 10, shaky: 5, skipped: 0 },
  { id: "priyanka-sharma", initials: "PS", name: "Priyanka Sharma", role: "Software Engineer", years: 5, passed: 7, shaky: 1, skipped: 2, focus: "Reading & Processing Structured Data" }
];
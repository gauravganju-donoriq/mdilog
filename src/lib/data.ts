export type CaseStatus =
  | "Open"
  | "Under Review"
  | "Pending"
  | "Closed"
  | "Archived";

export type MannerOfDeath =
  | "Natural"
  | "Accident"
  | "Suicide"
  | "Homicide"
  | "Undetermined"
  | "Pending";

export type UserRole =
  | "Investigator"
  | "Supervisor"
  | "Forensic Tech"
  | "Pathologist";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface CaseRecord {
  id: string;
  caseNumber: string;
  decedentName: string;
  dateOfDeath: string;
  dateReported: string;
  age: number;
  sex: "Male" | "Female";
  race: string;
  location: string;
  county: string;
  status: CaseStatus;
  mannerOfDeath: MannerOfDeath;
  causeOfDeath: string;
  investigatorId: string;
  pathologistId: string;
  sceneType: string;
  sceneAddress: string;
  sceneConditions: string;
  initialObservations: string;
  nextOfKin: string;
  nextOfKinRelation: string;
  nextOfKinPhone: string;
  toxicologyStatus: "Ordered" | "Pending" | "Complete" | "N/A";
  autopsyStatus: "Scheduled" | "Complete" | "Waived" | "Pending";
  attachmentCount: number;
}

export interface ActivityEntry {
  id: string;
  caseId: string;
  userId: string;
  action: string;
  timestamp: string;
  details: string;
}

export interface Alert {
  id: string;
  type: "overdue" | "review" | "notification" | "urgent";
  title: string;
  message: string;
  timestamp: string;
  caseId?: string;
}

export interface Injury {
  location: string;
  type: string;
  description: string;
  measurement: string;
}

export interface ExternalExam {
  caseId: string;
  bodyDescription: string;
  clothing: string;
  lividity: string;
  rigor: string;
  injuries: Injury[];
  distinguishingMarks: string;
  decompositionNotes: string;
}

export interface Medication {
  name: string;
  dosage: string;
  prescriber: string;
  lastFilled: string;
}

export interface HospitalRecord {
  facility: string;
  dateRange: string;
  summary: string;
}

export interface MedicalHistory {
  caseId: string;
  conditions: string[];
  medications: Medication[];
  allergies: string;
  lastSeenAlive: string;
  lastMealInfo: string;
  primaryPhysician: string;
  hospitalRecords: HospitalRecord[];
}

export interface ToxSpecimen {
  type: string;
  collectionDate: string;
  result: string;
  lab: string;
}

export interface ToxicologyResult {
  caseId: string;
  status: "Ordered" | "Collected" | "Submitted" | "Results";
  specimens: ToxSpecimen[];
  overallFindings: string;
  icdCodes: string[];
}

export interface OrganFindings {
  system: string;
  findings: string;
}

export interface AutopsyFindings {
  caseId: string;
  date: string;
  performedBy: string;
  externalFindings: string;
  internalFindings: OrganFindings[];
  microscopicFindings: string;
  neuropathology: string;
  opinion: string;
}

export interface ChainOfCustodyEntry {
  date: string;
  from: string;
  to: string;
  purpose: string;
}

export interface Specimen {
  id: string;
  caseId: string;
  type: string;
  collectedBy: string;
  collectedDate: string;
  chainOfCustody: ChainOfCustodyEntry[];
  status: "Collected" | "Submitted" | "In Analysis" | "Complete";
  labSubmittedTo: string;
}

export interface PropertyItem {
  id: string;
  caseId: string;
  description: string;
  disposition: "Released" | "Retained" | "Destroyed" | "In Custody";
  releasedTo: string;
  dateLogged: string;
}

export interface DeathCertificate {
  caseId: string;
  status: "Draft" | "Pending Review" | "Signed" | "Filed";
  causeOfDeathLine1: string;
  causeOfDeathLine2: string;
  causeOfDeathLine3: string;
  causeOfDeathLine4: string;
  contributingConditions: string;
  certifierName: string;
  dateOfCertification: string;
  filedDate: string;
  cremationApproved: boolean;
}

export interface CaseTask {
  id: string;
  caseId: string;
  title: string;
  assignedTo: string;
  dueDate: string;
  status: "pending" | "in-progress" | "complete";
  priority: "low" | "medium" | "high" | "urgent";
}

export interface AuditEntry {
  id: string;
  caseId: string;
  userId: string;
  action: string;
  field: string;
  oldValue: string;
  newValue: string;
  timestamp: string;
}

// ── Users ──

export const users: User[] = [
  { id: "u1", name: "Dr. Sarah Mitchell", email: "s.mitchell@mdilog.com", role: "Pathologist" },
  { id: "u2", name: "James Rodriguez", email: "j.rodriguez@mdilog.com", role: "Investigator" },
  { id: "u3", name: "Karen Chen", email: "k.chen@mdilog.com", role: "Supervisor" },
  { id: "u4", name: "Michael Torres", email: "m.torres@mdilog.com", role: "Investigator" },
  { id: "u5", name: "Emily Watson", email: "e.watson@mdilog.com", role: "Forensic Tech" },
  { id: "u6", name: "Dr. Alan Brooks", email: "a.brooks@mdilog.com", role: "Pathologist" },
  { id: "u7", name: "Lisa Patel", email: "l.patel@mdilog.com", role: "Investigator" },
];

// ── Cases ──

export const cases: CaseRecord[] = [
  {
    id: "c1", caseNumber: "MDI-2026-0142", decedentName: "Robert A. Henderson",
    dateOfDeath: "2026-02-18", dateReported: "2026-02-18", age: 72, sex: "Male", race: "White",
    location: "Franklin County, WA", county: "Franklin", status: "Open", mannerOfDeath: "Pending",
    causeOfDeath: "Pending investigation", investigatorId: "u2", pathologistId: "u1",
    sceneType: "Residence", sceneAddress: "1402 Oak Valley Dr, Pasco, WA 99301",
    sceneConditions: "Decedent found in bedroom, no signs of forced entry. Medications on nightstand.",
    initialObservations: "Elderly male found unresponsive by spouse. Livor mortis consistent with position. No trauma observed.",
    nextOfKin: "Margaret Henderson", nextOfKinRelation: "Spouse", nextOfKinPhone: "(509) 555-0142",
    toxicologyStatus: "Ordered", autopsyStatus: "Scheduled", attachmentCount: 12,
  },
  {
    id: "c2", caseNumber: "MDI-2026-0141", decedentName: "Maria L. Santos",
    dateOfDeath: "2026-02-17", dateReported: "2026-02-17", age: 45, sex: "Female", race: "Hispanic",
    location: "Benton County, WA", county: "Benton", status: "Under Review", mannerOfDeath: "Accident",
    causeOfDeath: "Blunt force trauma — motor vehicle collision", investigatorId: "u4", pathologistId: "u1",
    sceneType: "Roadway", sceneAddress: "SR-240 & Leslie Rd, Richland, WA 99354",
    sceneConditions: "Single-vehicle rollover on wet roadway. Vehicle off shoulder into ditch.",
    initialObservations: "Female driver, unrestrained. Significant windshield damage. Ejection suspected.",
    nextOfKin: "Carlos Santos", nextOfKinRelation: "Spouse", nextOfKinPhone: "(509) 555-0198",
    toxicologyStatus: "Pending", autopsyStatus: "Complete", attachmentCount: 24,
  },
  {
    id: "c3", caseNumber: "MDI-2026-0140", decedentName: "Thomas J. Burke",
    dateOfDeath: "2026-02-16", dateReported: "2026-02-16", age: 58, sex: "Male", race: "White",
    location: "Franklin County, WA", county: "Franklin", status: "Open", mannerOfDeath: "Undetermined",
    causeOfDeath: "Pending toxicology and investigation", investigatorId: "u7", pathologistId: "u6",
    sceneType: "Workplace", sceneAddress: "3200 Industrial Way, Pasco, WA 99301",
    sceneConditions: "Found in warehouse break room by coworker at start of shift. No witnesses.",
    initialObservations: "Male found seated in chair, slumped over table. Drug paraphernalia in vicinity.",
    nextOfKin: "Diane Burke", nextOfKinRelation: "Sister", nextOfKinPhone: "(509) 555-0277",
    toxicologyStatus: "Ordered", autopsyStatus: "Scheduled", attachmentCount: 8,
  },
  {
    id: "c4", caseNumber: "MDI-2026-0139", decedentName: "Grace E. Yamamoto",
    dateOfDeath: "2026-02-15", dateReported: "2026-02-15", age: 89, sex: "Female", race: "Asian",
    location: "Benton County, WA", county: "Benton", status: "Closed", mannerOfDeath: "Natural",
    causeOfDeath: "Congestive heart failure", investigatorId: "u2", pathologistId: "u1",
    sceneType: "Nursing Facility", sceneAddress: "600 Gage Blvd, Kennewick, WA 99336",
    sceneConditions: "Decedent found in bed during routine check. Known CHF diagnosis.",
    initialObservations: "Elderly female, expected death per facility staff. DNR on file. No signs of trauma.",
    nextOfKin: "David Yamamoto", nextOfKinRelation: "Son", nextOfKinPhone: "(509) 555-0331",
    toxicologyStatus: "N/A", autopsyStatus: "Waived", attachmentCount: 5,
  },
  {
    id: "c5", caseNumber: "MDI-2026-0138", decedentName: "Derek M. Collins",
    dateOfDeath: "2026-02-14", dateReported: "2026-02-14", age: 34, sex: "Male", race: "Black",
    location: "Franklin County, WA", county: "Franklin", status: "Under Review", mannerOfDeath: "Homicide",
    causeOfDeath: "Gunshot wound to chest", investigatorId: "u4", pathologistId: "u6",
    sceneType: "Residence", sceneAddress: "805 N 5th Ave, Pasco, WA 99301",
    sceneConditions: "Law enforcement on scene. Residence secured. Multiple shell casings recovered.",
    initialObservations: "Male found in living room with apparent GSW. Significant blood loss. LE investigation concurrent.",
    nextOfKin: "Patricia Collins", nextOfKinRelation: "Mother", nextOfKinPhone: "(509) 555-0415",
    toxicologyStatus: "Pending", autopsyStatus: "Complete", attachmentCount: 31,
  },
  {
    id: "c6", caseNumber: "MDI-2026-0137", decedentName: "Helen R. Novak",
    dateOfDeath: "2026-02-13", dateReported: "2026-02-13", age: 67, sex: "Female", race: "White",
    location: "Walla Walla County, WA", county: "Walla Walla", status: "Closed", mannerOfDeath: "Natural",
    causeOfDeath: "Acute myocardial infarction", investigatorId: "u7", pathologistId: "u1",
    sceneType: "Residence", sceneAddress: "215 Pine St, Walla Walla, WA 99362",
    sceneConditions: "Found by neighbor after welfare check request. Known cardiac history.",
    initialObservations: "Female found on bathroom floor. No signs of foul play. Medication bottles present.",
    nextOfKin: "Steven Novak", nextOfKinRelation: "Son", nextOfKinPhone: "(509) 555-0523",
    toxicologyStatus: "N/A", autopsyStatus: "Waived", attachmentCount: 6,
  },
  {
    id: "c7", caseNumber: "MDI-2026-0136", decedentName: "Anthony W. Reed",
    dateOfDeath: "2026-02-12", dateReported: "2026-02-12", age: 28, sex: "Male", race: "White",
    location: "Benton County, WA", county: "Benton", status: "Pending", mannerOfDeath: "Pending",
    causeOfDeath: "Pending autopsy results", investigatorId: "u2", pathologistId: "u6",
    sceneType: "Outdoor", sceneAddress: "Columbia Park Trail, Kennewick, WA 99336",
    sceneConditions: "Body discovered near trail by jogger. Partially concealed by brush.",
    initialObservations: "Decomposition present. Estimated 24-48 hours. Identity pending confirmation.",
    nextOfKin: "Janet Reed", nextOfKinRelation: "Mother", nextOfKinPhone: "(509) 555-0687",
    toxicologyStatus: "Ordered", autopsyStatus: "Scheduled", attachmentCount: 18,
  },
  {
    id: "c8", caseNumber: "MDI-2026-0135", decedentName: "Susan K. Fitzgerald",
    dateOfDeath: "2026-02-11", dateReported: "2026-02-11", age: 53, sex: "Female", race: "White",
    location: "Franklin County, WA", county: "Franklin", status: "Closed", mannerOfDeath: "Suicide",
    causeOfDeath: "Drug toxicity — mixed pharmaceutical", investigatorId: "u4", pathologistId: "u1",
    sceneType: "Residence", sceneAddress: "1810 Road 68, Pasco, WA 99301",
    sceneConditions: "Decedent found in bedroom by adult child. Note present. Empty prescription bottles.",
    initialObservations: "Female found in bed. Multiple empty medication containers. Handwritten note on nightstand.",
    nextOfKin: "Ryan Fitzgerald", nextOfKinRelation: "Son", nextOfKinPhone: "(509) 555-0744",
    toxicologyStatus: "Complete", autopsyStatus: "Complete", attachmentCount: 14,
  },
  {
    id: "c9", caseNumber: "MDI-2026-0134", decedentName: "William P. Ortega",
    dateOfDeath: "2026-02-10", dateReported: "2026-02-10", age: 41, sex: "Male", race: "Hispanic",
    location: "Benton County, WA", county: "Benton", status: "Closed", mannerOfDeath: "Accident",
    causeOfDeath: "Drowning", investigatorId: "u7", pathologistId: "u6",
    sceneType: "Outdoor", sceneAddress: "Columbia River, Richland, WA 99352",
    sceneConditions: "Body recovered from river by search and rescue. Last seen on fishing boat.",
    initialObservations: "Male recovered from water. PFD not worn. Boat found capsized downstream.",
    nextOfKin: "Elena Ortega", nextOfKinRelation: "Spouse", nextOfKinPhone: "(509) 555-0891",
    toxicologyStatus: "Complete", autopsyStatus: "Complete", attachmentCount: 20,
  },
  {
    id: "c10", caseNumber: "MDI-2026-0133", decedentName: "Barbara J. Thompson",
    dateOfDeath: "2026-02-09", dateReported: "2026-02-09", age: 76, sex: "Female", race: "White",
    location: "Franklin County, WA", county: "Franklin", status: "Closed", mannerOfDeath: "Natural",
    causeOfDeath: "Cerebrovascular accident (stroke)", investigatorId: "u2", pathologistId: "u1",
    sceneType: "Hospital", sceneAddress: "Kadlec Regional Medical Center, Richland, WA",
    sceneConditions: "Decedent expired in ICU. Admitted 3 days prior for acute stroke.",
    initialObservations: "Hospital death, medical records reviewed. Attending physician unable to sign. ME jurisdiction accepted.",
    nextOfKin: "Richard Thompson", nextOfKinRelation: "Husband", nextOfKinPhone: "(509) 555-0952",
    toxicologyStatus: "N/A", autopsyStatus: "Waived", attachmentCount: 3,
  },
  {
    id: "c11", caseNumber: "MDI-2026-0132", decedentName: "Jason T. Nguyen",
    dateOfDeath: "2026-02-08", dateReported: "2026-02-08", age: 19, sex: "Male", race: "Asian",
    location: "Benton County, WA", county: "Benton", status: "Closed", mannerOfDeath: "Accident",
    causeOfDeath: "Fentanyl toxicity", investigatorId: "u4", pathologistId: "u6",
    sceneType: "Residence", sceneAddress: "2250 W Canal Dr, Kennewick, WA 99336",
    sceneConditions: "Found by roommate in apartment. Drug paraphernalia present.",
    initialObservations: "Young male found prone on floor. Cyanotic. Drug residue and foil present.",
    nextOfKin: "Linh Nguyen", nextOfKinRelation: "Mother", nextOfKinPhone: "(509) 555-1023",
    toxicologyStatus: "Complete", autopsyStatus: "Complete", attachmentCount: 16,
  },
  {
    id: "c12", caseNumber: "MDI-2026-0131", decedentName: "Catherine M. Walsh",
    dateOfDeath: "2026-02-07", dateReported: "2026-02-07", age: 82, sex: "Female", race: "White",
    location: "Walla Walla County, WA", county: "Walla Walla", status: "Archived", mannerOfDeath: "Natural",
    causeOfDeath: "End-stage renal disease", investigatorId: "u7", pathologistId: "u1",
    sceneType: "Hospice", sceneAddress: "Walla Walla Community Hospice, WA 99362",
    sceneConditions: "Expected death at hospice. Family present. Comfort care only.",
    initialObservations: "Expected death. Hospice records reviewed. No investigation warranted.",
    nextOfKin: "Patrick Walsh", nextOfKinRelation: "Son", nextOfKinPhone: "(509) 555-1145",
    toxicologyStatus: "N/A", autopsyStatus: "Waived", attachmentCount: 2,
  },
  {
    id: "c13", caseNumber: "MDI-2026-0130", decedentName: "Marcus D. Jefferson",
    dateOfDeath: "2026-02-06", dateReported: "2026-02-06", age: 50, sex: "Male", race: "Black",
    location: "Franklin County, WA", county: "Franklin", status: "Closed", mannerOfDeath: "Natural",
    causeOfDeath: "Hypertensive cardiovascular disease", investigatorId: "u2", pathologistId: "u6",
    sceneType: "Residence", sceneAddress: "420 W Clark St, Pasco, WA 99301",
    sceneConditions: "Decedent found in recliner by family member. Known hypertension.",
    initialObservations: "Male found seated in recliner. Remote still in hand. No signs of distress or trauma.",
    nextOfKin: "Tamika Jefferson", nextOfKinRelation: "Spouse", nextOfKinPhone: "(509) 555-1267",
    toxicologyStatus: "N/A", autopsyStatus: "Waived", attachmentCount: 7,
  },
  {
    id: "c14", caseNumber: "MDI-2026-0129", decedentName: "Pamela S. Dixon",
    dateOfDeath: "2026-02-05", dateReported: "2026-02-05", age: 61, sex: "Female", race: "White",
    location: "Benton County, WA", county: "Benton", status: "Archived", mannerOfDeath: "Natural",
    causeOfDeath: "Metastatic pancreatic carcinoma", investigatorId: "u4", pathologistId: "u1",
    sceneType: "Residence", sceneAddress: "3405 W 19th Ave, Kennewick, WA 99338",
    sceneConditions: "Home hospice care. Expected death per oncologist.",
    initialObservations: "Expected death. Hospice nurse present. Medical records confirm terminal diagnosis.",
    nextOfKin: "Gregory Dixon", nextOfKinRelation: "Husband", nextOfKinPhone: "(509) 555-1389",
    toxicologyStatus: "N/A", autopsyStatus: "Waived", attachmentCount: 4,
  },
  {
    id: "c15", caseNumber: "MDI-2026-0128", decedentName: "Raymond E. Kowalski",
    dateOfDeath: "2026-02-04", dateReported: "2026-02-04", age: 37, sex: "Male", race: "White",
    location: "Franklin County, WA", county: "Franklin", status: "Archived", mannerOfDeath: "Suicide",
    causeOfDeath: "Asphyxiation by hanging", investigatorId: "u7", pathologistId: "u6",
    sceneType: "Residence", sceneAddress: "1015 N Oregon Ave, Pasco, WA 99301",
    sceneConditions: "Decedent found by spouse in garage. Ligature present. Note found.",
    initialObservations: "Male found suspended. Law enforcement secured scene. Suicide note addressed to family.",
    nextOfKin: "Michelle Kowalski", nextOfKinRelation: "Spouse", nextOfKinPhone: "(509) 555-1402",
    toxicologyStatus: "Complete", autopsyStatus: "Complete", attachmentCount: 11,
  },
];

// ── Dashboard Stats ──

export const dashboardStats = {
  openCases: 3,
  pendingReview: 2,
  completedThisMonth: 10,
  overdueAlerts: 2,
};

export const casesByMonth = [
  { month: "Sep", count: 18 },
  { month: "Oct", count: 22 },
  { month: "Nov", count: 15 },
  { month: "Dec", count: 20 },
  { month: "Jan", count: 24 },
  { month: "Feb", count: 15 },
];

export const casesByManner: { manner: MannerOfDeath; count: number; fill: string }[] = [
  { manner: "Natural", count: 42, fill: "var(--color-chart-1)" },
  { manner: "Accident", count: 18, fill: "var(--color-chart-2)" },
  { manner: "Suicide", count: 8, fill: "var(--color-chart-3)" },
  { manner: "Homicide", count: 4, fill: "var(--color-chart-4)" },
  { manner: "Undetermined", count: 3, fill: "var(--color-chart-5)" },
  { manner: "Pending", count: 5, fill: "var(--color-muted-foreground)" },
];

// ── Activity Log ──

export const activityLog: ActivityEntry[] = [
  { id: "a1", caseId: "c1", userId: "u2", action: "Case Created", timestamp: "2026-02-18T09:15:00Z", details: "New case initiated from scene notification. Death reported by Pasco PD." },
  { id: "a2", caseId: "c1", userId: "u2", action: "Scene Photos Uploaded", timestamp: "2026-02-18T10:30:00Z", details: "12 scene photographs uploaded from bedroom and surrounding areas." },
  { id: "a3", caseId: "c1", userId: "u1", action: "Autopsy Scheduled", timestamp: "2026-02-18T14:00:00Z", details: "Autopsy scheduled for 2026-02-20 at 08:00." },
  { id: "a4", caseId: "c1", userId: "u5", action: "Toxicology Ordered", timestamp: "2026-02-18T14:30:00Z", details: "Full toxicology panel ordered. Specimens collected and submitted." },
  { id: "a5", caseId: "c1", userId: "u3", action: "Supervisor Review", timestamp: "2026-02-19T08:00:00Z", details: "Initial case review completed. Recommended additional family interview." },
  { id: "a6", caseId: "c2", userId: "u4", action: "Autopsy Complete", timestamp: "2026-02-18T16:00:00Z", details: "Autopsy findings consistent with MVC injuries. Report pending dictation." },
  { id: "a7", caseId: "c5", userId: "u4", action: "Evidence Submitted", timestamp: "2026-02-15T11:00:00Z", details: "Projectile and clothing submitted to crime lab. Chain of custody documented." },
  { id: "a8", caseId: "c5", userId: "u4", action: "Case Created", timestamp: "2026-02-14T08:30:00Z", details: "Homicide case initiated. LE notified, scene secured by Pasco PD." },
  { id: "a9", caseId: "c5", userId: "u6", action: "Autopsy Complete", timestamp: "2026-02-15T16:00:00Z", details: "Autopsy performed. Single GSW to left anterior chest. Projectile recovered." },
  { id: "a10", caseId: "c5", userId: "u3", action: "Supervisor Review", timestamp: "2026-02-16T09:00:00Z", details: "Case flagged for expedited review due to active LE investigation." },
  { id: "a11", caseId: "c5", userId: "u5", action: "Toxicology Ordered", timestamp: "2026-02-14T14:00:00Z", details: "Standard toxicology panel submitted. Rush requested for LE purposes." },
];

// ── Alerts ──

export const alerts: Alert[] = [
  { id: "al1", type: "overdue", title: "Toxicology Results Overdue", message: "Case MDI-2026-0136 toxicology results past 7-day turnaround.", timestamp: "2026-02-20T08:00:00Z", caseId: "c7" },
  { id: "al2", type: "urgent", title: "Homicide Case Update Required", message: "Case MDI-2026-0138 — LE requesting updated findings for active investigation.", timestamp: "2026-02-20T07:30:00Z", caseId: "c5" },
  { id: "al3", type: "review", title: "Supervisor Review Pending", message: "Case MDI-2026-0141 autopsy complete — awaiting supervisor sign-off.", timestamp: "2026-02-19T16:00:00Z", caseId: "c2" },
  { id: "al4", type: "notification", title: "Death Certificate Draft Ready", message: "Case MDI-2026-0139 certificate draft generated and ready for review.", timestamp: "2026-02-19T14:00:00Z", caseId: "c4" },
  { id: "al5", type: "overdue", title: "Case Report Overdue", message: "Case MDI-2026-0140 report deadline approaching — due in 2 days.", timestamp: "2026-02-19T09:00:00Z", caseId: "c3" },
  { id: "al6", type: "notification", title: "New Case Assigned", message: "Case MDI-2026-0142 assigned to James Rodriguez for field investigation.", timestamp: "2026-02-18T09:20:00Z", caseId: "c1" },
  { id: "al7", type: "review", title: "Autopsy Report Ready", message: "Case MDI-2026-0138 autopsy report dictated and ready for final review.", timestamp: "2026-02-17T10:00:00Z", caseId: "c5" },
  { id: "al8", type: "urgent", title: "Public Health Alert", message: "Potential cluster: 3 fentanyl-related deaths in Benton County this month.", timestamp: "2026-02-16T14:00:00Z" },
];

// ── External Exams ──

export const externalExams: ExternalExam[] = [
  {
    caseId: "c1",
    bodyDescription: "Well-nourished, well-developed elderly male. Weight 185 lbs, height 5'10\". No signs of acute trauma.",
    clothing: "Blue pajama pants, white undershirt. No blood staining. Clothing intact.",
    lividity: "Purple, posterior, fixed. Consistent with supine position in bed.",
    rigor: "Present in all extremities. Fully developed, consistent with 12-18 hours postmortem.",
    injuries: [],
    distinguishingMarks: "Surgical scar right knee (TKR). Pacemaker visible under left clavicle. Age spots on dorsal hands.",
    decompositionNotes: "No decomposition. Body well-preserved.",
  },
  {
    caseId: "c5",
    bodyDescription: "Well-nourished, muscular adult male. Weight 195 lbs, height 6'1\". Gunshot wound to chest.",
    clothing: "Gray t-shirt with defect and blood saturation on left anterior chest. Blue jeans, white sneakers. Clothing retained as evidence.",
    lividity: "Red-purple, posterior and dependent. Partially fixed.",
    rigor: "Present in jaw and upper extremities. Developing in lower extremities.",
    injuries: [
      { location: "Left anterior chest", type: "Gunshot entrance wound", description: "Circular defect 0.9 cm diameter with marginal abrasion ring. No soot or stippling.", measurement: "0.9 cm diameter" },
      { location: "Left posterior thorax", type: "Gunshot exit wound", description: "Irregular stellate wound with everted margins.", measurement: "2.3 cm greatest dimension" },
      { location: "Left forearm", type: "Contusion", description: "Linear contusion consistent with defensive posturing.", measurement: "8 cm x 2 cm" },
    ],
    distinguishingMarks: "Tattoo left upper arm — eagle design. Small scar right eyebrow.",
    decompositionNotes: "No decomposition. Body refrigerated upon receipt.",
  },
];

// ── Medical History ──

export const medicalHistories: MedicalHistory[] = [
  {
    caseId: "c1",
    conditions: ["Hypertension (20+ years)", "Type 2 Diabetes Mellitus", "Coronary Artery Disease — stent placement 2022", "Right knee total replacement 2019", "Pacemaker implanted 2024"],
    medications: [
      { name: "Metoprolol", dosage: "50 mg BID", prescriber: "Dr. Patricia Holm", lastFilled: "2026-02-01" },
      { name: "Lisinopril", dosage: "20 mg daily", prescriber: "Dr. Patricia Holm", lastFilled: "2026-02-01" },
      { name: "Metformin", dosage: "1000 mg BID", prescriber: "Dr. Patricia Holm", lastFilled: "2026-01-15" },
      { name: "Aspirin", dosage: "81 mg daily", prescriber: "Dr. Patricia Holm", lastFilled: "2026-01-15" },
      { name: "Atorvastatin", dosage: "40 mg daily", prescriber: "Dr. Patricia Holm", lastFilled: "2026-02-01" },
    ],
    allergies: "Penicillin (rash), Sulfa drugs",
    lastSeenAlive: "2026-02-17 at approximately 22:00 by spouse",
    lastMealInfo: "Dinner at approximately 18:30 — chicken, rice, vegetables per spouse",
    primaryPhysician: "Dr. Patricia Holm, Tri-Cities Internal Medicine",
    hospitalRecords: [
      { facility: "Kadlec Regional Medical Center", dateRange: "2022-06-10 to 2022-06-14", summary: "Cardiac catheterization and stent placement. LAD 80% stenosis." },
      { facility: "Lourdes Medical Center", dateRange: "2024-11-05 to 2024-11-08", summary: "Pacemaker implantation for symptomatic bradycardia." },
    ],
  },
  {
    caseId: "c5",
    conditions: ["Asthma (childhood, resolved)", "No significant chronic conditions"],
    medications: [
      { name: "Albuterol inhaler", dosage: "PRN", prescriber: "Dr. Michael Reeves", lastFilled: "2025-08-20" },
    ],
    allergies: "NKDA (No Known Drug Allergies)",
    lastSeenAlive: "2026-02-14 at approximately 01:30 by neighbor who heard argument",
    lastMealInfo: "Unknown — stomach contents pending autopsy",
    primaryPhysician: "Dr. Michael Reeves, Pasco Family Medicine",
    hospitalRecords: [
      { facility: "Trios Southridge Hospital", dateRange: "2025-03-12", summary: "ER visit for laceration right hand. Sutured and discharged." },
    ],
  },
];

// ── Toxicology Results ──

export const toxicologyResults: ToxicologyResult[] = [
  {
    caseId: "c1",
    status: "Submitted",
    specimens: [
      { type: "Peripheral Blood", collectionDate: "2026-02-18", result: "Pending", lab: "NMS Labs" },
      { type: "Urine", collectionDate: "2026-02-18", result: "Pending", lab: "NMS Labs" },
      { type: "Vitreous Humor", collectionDate: "2026-02-18", result: "Pending", lab: "NMS Labs" },
    ],
    overallFindings: "Results pending — estimated turnaround 7-10 business days.",
    icdCodes: ["R99"],
  },
  {
    caseId: "c5",
    status: "Submitted",
    specimens: [
      { type: "Peripheral Blood", collectionDate: "2026-02-14", result: "Ethanol 0.04 g/dL", lab: "WA State Tox Lab" },
      { type: "Urine", collectionDate: "2026-02-14", result: "Positive: Cannabinoids", lab: "WA State Tox Lab" },
      { type: "Vitreous Humor", collectionDate: "2026-02-14", result: "Pending", lab: "WA State Tox Lab" },
    ],
    overallFindings: "Peripheral blood ethanol below legal limit. Cannabis metabolites detected. No opioids, stimulants, or other substances identified. Vitreous pending.",
    icdCodes: ["X95.9", "W34.00"],
  },
];

// ── Autopsy Findings ──

export const autopsyFindings: AutopsyFindings[] = [
  {
    caseId: "c5",
    date: "2026-02-15",
    performedBy: "Dr. Alan Brooks",
    externalFindings: "Single gunshot entrance wound left anterior chest at 4th intercostal space, midclavicular line. Exit wound left posterior thorax. Defensive contusion left forearm. No other significant external findings.",
    internalFindings: [
      { system: "Cardiovascular", findings: "Perforation of pericardium and left ventricle. 800 mL hemopericardium. Coronary arteries patent. Heart weight 340 g." },
      { system: "Respiratory", findings: "Left hemothorax 600 mL. Left lung laceration along wound track. Right lung unremarkable. Combined lung weight 1100 g." },
      { system: "Gastrointestinal", findings: "Stomach contains approximately 200 mL partially digested food. No lesions. Liver weight 1650 g, unremarkable." },
      { system: "Hepatobiliary", findings: "Liver and gallbladder unremarkable. No cirrhosis or steatosis." },
      { system: "Genitourinary", findings: "Kidneys unremarkable bilaterally. Combined weight 320 g. Bladder contains 150 mL clear urine." },
      { system: "Central Nervous System", findings: "Brain weight 1420 g. No contusions, hemorrhage, or mass lesions. Cerebral vessels patent." },
      { system: "Musculoskeletal", findings: "Rib fractures left 4th and 5th along wound track. No other skeletal injuries." },
    ],
    microscopicFindings: "Myocardial hemorrhage and necrosis along wound track. Pulmonary hemorrhage and edema. All other organs unremarkable microscopically.",
    neuropathology: "No significant neuropathological findings. Brain sections unremarkable.",
    opinion: "Cause of death: Gunshot wound to chest with perforation of heart and left lung. Manner of death: Homicide. The wound track is consistent with a front-to-back, left-to-right trajectory with slight downward angle.",
  },
];

// ── Specimens ──

export const specimens: Specimen[] = [
  { id: "sp1", caseId: "c1", type: "Peripheral Blood", collectedBy: "Emily Watson", collectedDate: "2026-02-18", chainOfCustody: [
    { date: "2026-02-18T11:00:00Z", from: "Scene", to: "Emily Watson", purpose: "Collection" },
    { date: "2026-02-18T15:00:00Z", from: "Emily Watson", to: "ME Office Evidence", purpose: "Storage" },
    { date: "2026-02-19T09:00:00Z", from: "ME Office Evidence", to: "NMS Labs", purpose: "Analysis" },
  ], status: "Submitted", labSubmittedTo: "NMS Labs" },
  { id: "sp2", caseId: "c1", type: "Urine", collectedBy: "Emily Watson", collectedDate: "2026-02-18", chainOfCustody: [
    { date: "2026-02-18T11:05:00Z", from: "Scene", to: "Emily Watson", purpose: "Collection" },
    { date: "2026-02-18T15:00:00Z", from: "Emily Watson", to: "ME Office Evidence", purpose: "Storage" },
    { date: "2026-02-19T09:00:00Z", from: "ME Office Evidence", to: "NMS Labs", purpose: "Analysis" },
  ], status: "Submitted", labSubmittedTo: "NMS Labs" },
  { id: "sp3", caseId: "c1", type: "Vitreous Humor", collectedBy: "Emily Watson", collectedDate: "2026-02-18", chainOfCustody: [
    { date: "2026-02-18T11:10:00Z", from: "Scene", to: "Emily Watson", purpose: "Collection" },
    { date: "2026-02-18T15:00:00Z", from: "Emily Watson", to: "ME Office Evidence", purpose: "Storage" },
  ], status: "Collected", labSubmittedTo: "NMS Labs" },
  { id: "sp4", caseId: "c5", type: "Peripheral Blood", collectedBy: "Emily Watson", collectedDate: "2026-02-14", chainOfCustody: [
    { date: "2026-02-14T10:00:00Z", from: "Autopsy Suite", to: "Emily Watson", purpose: "Collection" },
    { date: "2026-02-14T14:30:00Z", from: "Emily Watson", to: "WA State Tox Lab", purpose: "Analysis" },
  ], status: "Complete", labSubmittedTo: "WA State Tox Lab" },
  { id: "sp5", caseId: "c5", type: "Urine", collectedBy: "Emily Watson", collectedDate: "2026-02-14", chainOfCustody: [
    { date: "2026-02-14T10:05:00Z", from: "Autopsy Suite", to: "Emily Watson", purpose: "Collection" },
    { date: "2026-02-14T14:30:00Z", from: "Emily Watson", to: "WA State Tox Lab", purpose: "Analysis" },
  ], status: "Complete", labSubmittedTo: "WA State Tox Lab" },
  { id: "sp6", caseId: "c5", type: "Projectile (bullet)", collectedBy: "Dr. Alan Brooks", collectedDate: "2026-02-15", chainOfCustody: [
    { date: "2026-02-15T10:30:00Z", from: "Autopsy Suite", to: "Dr. Alan Brooks", purpose: "Recovery during autopsy" },
    { date: "2026-02-15T11:00:00Z", from: "Dr. Alan Brooks", to: "Evidence Locker", purpose: "Secured" },
    { date: "2026-02-15T14:00:00Z", from: "Evidence Locker", to: "Pasco PD Crime Lab", purpose: "Ballistics analysis" },
  ], status: "Submitted", labSubmittedTo: "Pasco PD Crime Lab" },
];

// ── Property Items ──

export const propertyItems: PropertyItem[] = [
  { id: "pr1", caseId: "c1", description: "Gold wedding band", disposition: "Released", releasedTo: "Margaret Henderson (spouse)", dateLogged: "2026-02-18" },
  { id: "pr2", caseId: "c1", description: "Wristwatch — Timex", disposition: "Released", releasedTo: "Margaret Henderson (spouse)", dateLogged: "2026-02-18" },
  { id: "pr3", caseId: "c1", description: "Medication bottles (5) from nightstand", disposition: "Retained", releasedTo: "", dateLogged: "2026-02-18" },
  { id: "pr4", caseId: "c5", description: "Gray t-shirt with bullet defect (evidence)", disposition: "Retained", releasedTo: "", dateLogged: "2026-02-14" },
  { id: "pr5", caseId: "c5", description: "Blue jeans", disposition: "Retained", releasedTo: "", dateLogged: "2026-02-14" },
  { id: "pr6", caseId: "c5", description: "White sneakers (Nike)", disposition: "Retained", releasedTo: "", dateLogged: "2026-02-14" },
  { id: "pr7", caseId: "c5", description: "Wallet with ID, $47 cash, 3 cards", disposition: "Released", releasedTo: "Patricia Collins (mother)", dateLogged: "2026-02-16" },
  { id: "pr8", caseId: "c5", description: "Cell phone — iPhone 15", disposition: "Retained", releasedTo: "", dateLogged: "2026-02-14" },
  { id: "pr9", caseId: "c5", description: "Projectile recovered at autopsy", disposition: "Retained", releasedTo: "", dateLogged: "2026-02-15" },
];

// ── Death Certificates ──

export const deathCertificates: DeathCertificate[] = [
  {
    caseId: "c1", status: "Draft",
    causeOfDeathLine1: "Pending investigation",
    causeOfDeathLine2: "", causeOfDeathLine3: "", causeOfDeathLine4: "",
    contributingConditions: "Hypertension, Type 2 Diabetes Mellitus, Coronary Artery Disease",
    certifierName: "Dr. Sarah Mitchell", dateOfCertification: "", filedDate: "",
    cremationApproved: false,
  },
  {
    caseId: "c4", status: "Filed",
    causeOfDeathLine1: "Congestive heart failure",
    causeOfDeathLine2: "Coronary artery disease",
    causeOfDeathLine3: "Hypertension", causeOfDeathLine4: "",
    contributingConditions: "Type 2 Diabetes Mellitus",
    certifierName: "Dr. Sarah Mitchell", dateOfCertification: "2026-02-16", filedDate: "2026-02-17",
    cremationApproved: true,
  },
  {
    caseId: "c5", status: "Pending Review",
    causeOfDeathLine1: "Gunshot wound to chest",
    causeOfDeathLine2: "Perforation of heart and left lung",
    causeOfDeathLine3: "", causeOfDeathLine4: "",
    contributingConditions: "",
    certifierName: "Dr. Alan Brooks", dateOfCertification: "", filedDate: "",
    cremationApproved: false,
  },
];

// ── Case Tasks ──

export const caseTasks: CaseTask[] = [
  { id: "t1", caseId: "c1", title: "Complete family interview with spouse", assignedTo: "u2", dueDate: "2026-02-21", status: "pending", priority: "high" },
  { id: "t2", caseId: "c1", title: "Obtain primary care physician records", assignedTo: "u2", dueDate: "2026-02-22", status: "in-progress", priority: "medium" },
  { id: "t3", caseId: "c1", title: "Perform autopsy", assignedTo: "u1", dueDate: "2026-02-20", status: "pending", priority: "high" },
  { id: "t4", caseId: "c1", title: "Review toxicology results when available", assignedTo: "u1", dueDate: "2026-03-01", status: "pending", priority: "medium" },
  { id: "t5", caseId: "c5", title: "Coordinate with Pasco PD detective", assignedTo: "u4", dueDate: "2026-02-20", status: "in-progress", priority: "urgent" },
  { id: "t6", caseId: "c5", title: "Finalize autopsy report dictation", assignedTo: "u6", dueDate: "2026-02-19", status: "complete", priority: "high" },
  { id: "t7", caseId: "c5", title: "Submit death certificate for review", assignedTo: "u6", dueDate: "2026-02-21", status: "pending", priority: "high" },
  { id: "t8", caseId: "c5", title: "Follow up on ballistics report", assignedTo: "u4", dueDate: "2026-02-25", status: "pending", priority: "medium" },
  { id: "t9", caseId: "c5", title: "Release personal property to NOK", assignedTo: "u5", dueDate: "2026-02-22", status: "complete", priority: "low" },
];

// ── Audit Trail ──

export const auditEntries: AuditEntry[] = [
  { id: "au1", caseId: "c1", userId: "u2", action: "Created", field: "Case", oldValue: "", newValue: "MDI-2026-0142", timestamp: "2026-02-18T09:15:00Z" },
  { id: "au2", caseId: "c1", userId: "u2", action: "Updated", field: "Scene Conditions", oldValue: "", newValue: "Decedent found in bedroom...", timestamp: "2026-02-18T09:30:00Z" },
  { id: "au3", caseId: "c1", userId: "u5", action: "Updated", field: "Toxicology Status", oldValue: "N/A", newValue: "Ordered", timestamp: "2026-02-18T14:30:00Z" },
  { id: "au4", caseId: "c1", userId: "u1", action: "Updated", field: "Autopsy Status", oldValue: "Pending", newValue: "Scheduled", timestamp: "2026-02-18T14:00:00Z" },
  { id: "au5", caseId: "c1", userId: "u3", action: "Viewed", field: "Full Case", oldValue: "", newValue: "", timestamp: "2026-02-19T08:00:00Z" },
  { id: "au6", caseId: "c5", userId: "u4", action: "Created", field: "Case", oldValue: "", newValue: "MDI-2026-0138", timestamp: "2026-02-14T08:30:00Z" },
  { id: "au7", caseId: "c5", userId: "u4", action: "Updated", field: "Manner of Death", oldValue: "Pending", newValue: "Homicide", timestamp: "2026-02-14T09:00:00Z" },
  { id: "au8", caseId: "c5", userId: "u6", action: "Updated", field: "Autopsy Status", oldValue: "Scheduled", newValue: "Complete", timestamp: "2026-02-15T16:00:00Z" },
  { id: "au9", caseId: "c5", userId: "u6", action: "Updated", field: "Cause of Death", oldValue: "Pending", newValue: "Gunshot wound to chest", timestamp: "2026-02-15T16:30:00Z" },
  { id: "au10", caseId: "c5", userId: "u5", action: "Updated", field: "Property Disposition", oldValue: "In Custody", newValue: "Released to Patricia Collins", timestamp: "2026-02-16T10:00:00Z" },
];

// ── Helpers ──

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function getCaseById(id: string): CaseRecord | undefined {
  return cases.find((c) => c.id === id);
}

export function getActivitiesForCase(caseId: string): ActivityEntry[] {
  return activityLog.filter((a) => a.caseId === caseId);
}

export function getExternalExam(caseId: string): ExternalExam | undefined {
  return externalExams.find((e) => e.caseId === caseId);
}

export function getMedicalHistory(caseId: string): MedicalHistory | undefined {
  return medicalHistories.find((m) => m.caseId === caseId);
}

export function getToxicology(caseId: string): ToxicologyResult | undefined {
  return toxicologyResults.find((t) => t.caseId === caseId);
}

export function getAutopsy(caseId: string): AutopsyFindings | undefined {
  return autopsyFindings.find((a) => a.caseId === caseId);
}

export function getSpecimens(caseId: string): Specimen[] {
  return specimens.filter((s) => s.caseId === caseId);
}

export function getPropertyItems(caseId: string): PropertyItem[] {
  return propertyItems.filter((p) => p.caseId === caseId);
}

export function getDeathCertificate(caseId: string): DeathCertificate | undefined {
  return deathCertificates.find((d) => d.caseId === caseId);
}

export function getCaseTasks(caseId: string): CaseTask[] {
  return caseTasks.filter((t) => t.caseId === caseId);
}

export function getAuditEntries(caseId: string): AuditEntry[] {
  return auditEntries.filter((a) => a.caseId === caseId);
}

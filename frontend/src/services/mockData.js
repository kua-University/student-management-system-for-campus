export const roleCapabilities = {
  Admin: {
    label: "Admin",
    navigation: ["/dashboard", "/campus", "/students", "/courses", "/attendance", "/grades"],
  },
  Instructor: {
    label: "Instructor",
    navigation: ["/dashboard", "/campus", "/courses", "/attendance", "/grades"],
  },
  Student: {
    label: "Student",
    navigation: ["/dashboard", "/campus", "/grades"],
  },
};

export const seededUsers = [
  {
    id: "usr-001",
    name: "Dr. Hana Tesfaye",
    email: "admin@smartcampus.edu.et",
    password: "admin123",
    role: "Admin",
  },
  {
    id: "usr-002",
    name: "Dr. Abel Bekele",
    email: "instructor@smartcampus.edu.et",
    password: "teach123",
    role: "Instructor",
  },
  {
    id: "usr-003",
    name: "Mekdes Alemu",
    email: "student@smartcampus.edu.et",
    password: "learn123",
    role: "Student",
  },
];

export const dashboardContent = {
  Admin: {
    heading: "Lead the Smart Campus School of Computing from one coordinated dashboard.",
    description:
      "Manage admissions, course delivery, student progress, and teaching operations for computing programs with a clearer digital workflow.",
    stats: [
      { label: "Computing students", value: "1,284", detail: "Across software, CS, and IS tracks" },
      { label: "Active modules", value: "24", detail: "Semester II computing-only catalog" },
      { label: "Attendance rate", value: "93%", detail: "Average lab and lecture presence" },
      { label: "Pending approvals", value: "09", detail: "Registrations awaiting review" },
    ],
    highlights: [
      "Review new School of Computing registration requests.",
      "Track instructor workload and lab utilization.",
      "Keep enrollment and course information ready for backend integration.",
    ],
  },
  Instructor: {
    heading: "Run your computing courses with cleaner grading, attendance, and communication tools.",
    description:
      "The instructor view is tuned for course delivery, lab sections, and assessment updates inside the School of Computing.",
    stats: [
      { label: "Assigned modules", value: "05", detail: "Lecture and lab sections combined" },
      { label: "Grade updates", value: "18", detail: "Assessments to publish this week" },
      { label: "Low attendance", value: "07", detail: "Students below recommended rate" },
      { label: "Open support", value: "04", detail: "Student requests awaiting feedback" },
    ],
    highlights: [
      "Publish continuous assessment scores for Web Engineering.",
      "Update lab attendance before the Friday deadline.",
      "Monitor struggling students in Data Structures and Networks.",
    ],
  },
  Student: {
    heading: "Follow your computing courses, grades, and campus updates from one student-friendly space.",
    description:
      "Students only see their own academic information, plus the key notices they need for registration, labs, and support.",
    stats: [
      { label: "Registered modules", value: "06", detail: "Current semester computing load" },
      { label: "Current GPA", value: "3.68", detail: "Based on published course records" },
      { label: "Published grades", value: "05", detail: "One result still pending" },
      { label: "Lab sessions", value: "08", detail: "Scheduled this month" },
    ],
    highlights: [
      "See only your own grades, not other students' records.",
      "Check registration reminders and software lab notices.",
      "Track instructor feedback in a simpler student view.",
    ],
  },
};

export const campusServices = [
  {
    title: "Semester Registration",
    detail: "Students can create accounts, review approved modules, and monitor registration deadlines from one place.",
  },
  {
    title: "Software Lab Access",
    detail: "Lab schedules, machine availability, and practical session reminders support computing coursework each week.",
  },
  {
    title: "Academic Advising",
    detail: "Students can follow registration guidance, performance concerns, and progression advice through role-based views.",
  },
  {
    title: "Instructor Workflows",
    detail: "Instructors update attendance, publish grades, and manage computing course lists using focused teaching tools.",
  },
];

export const campusNotices = [
  {
    title: "Freshman Registration Support",
    content: "First-year computing students should complete account registration before module confirmation opens on Monday.",
  },
  {
    title: "Network Lab Maintenance",
    content: "The networking laboratory is reserved on Thursday afternoon for router configuration exercises and maintenance.",
  },
  {
    title: "Capstone Progress Check",
    content: "Final-year Software Engineering students should submit sprint status updates before advisory review.",
  },
];

export const quickLinks = [
  "Account registration and login",
  "Computing student records",
  "Instructor course management",
  "Attendance and grade updates",
  "Department news and support",
];

export const initialStudents = [
  {
    id: "stu-001",
    fullName: "Mekdes Alemu",
    email: "student@smartcampus.edu.et",
    program: "Software Engineering",
    year: "300",
    status: "Active",
  },
  {
    id: "stu-002",
    fullName: "Samuel Tadesse",
    email: "samuel.tadesse@smartcampus.edu.et",
    program: "Computer Science",
    year: "200",
    status: "Active",
  },
  {
    id: "stu-003",
    fullName: "Betelhem Demissie",
    email: "betelhem.demissie@smartcampus.edu.et",
    program: "Information Systems",
    year: "400",
    status: "Probation",
  },
  {
    id: "stu-004",
    fullName: "Natnael Girma",
    email: "natnael.girma@smartcampus.edu.et",
    program: "Cyber Security",
    year: "300",
    status: "Active",
  },
];

export const initialCourses = [
  {
    id: "crs-001",
    code: "CSC 321",
    title: "Web Engineering",
    instructor: "Dr. Abel Bekele",
    creditUnits: "3",
    enrollment: 96,
  },
  {
    id: "crs-002",
    code: "CSC 315",
    title: "Data Structures and Algorithms",
    instructor: "Dr. Selamawit Kebede",
    creditUnits: "4",
    enrollment: 124,
  },
  {
    id: "crs-003",
    code: "CSC 441",
    title: "Computer Networks",
    instructor: "Dr. Meron Haile",
    creditUnits: "3",
    enrollment: 72,
  },
];

export const attendanceRecords = [
  {
    id: "att-001",
    student: "Mekdes Alemu",
    studentEmail: "student@smartcampus.edu.et",
    course: "CSC 321",
    sessionsHeld: 18,
    present: 17,
    rate: "94%",
  },
  {
    id: "att-002",
    student: "Samuel Tadesse",
    studentEmail: "samuel.tadesse@smartcampus.edu.et",
    course: "CSC 315",
    sessionsHeld: 18,
    present: 16,
    rate: "89%",
  },
  {
    id: "att-003",
    student: "Betelhem Demissie",
    studentEmail: "betelhem.demissie@smartcampus.edu.et",
    course: "CSC 441",
    sessionsHeld: 18,
    present: 13,
    rate: "72%",
  },
  {
    id: "att-004",
    student: "Natnael Girma",
    studentEmail: "natnael.girma@smartcampus.edu.et",
    course: "CSC 321",
    sessionsHeld: 18,
    present: 18,
    rate: "100%",
  },
];

export const gradeRecords = [
  {
    id: "grd-001",
    student: "Mekdes Alemu",
    studentEmail: "student@smartcampus.edu.et",
    course: "CSC 321",
    score: "88",
    grade: "A",
    remark: "Excellent practical work",
  },
  {
    id: "grd-002",
    student: "Samuel Tadesse",
    studentEmail: "samuel.tadesse@smartcampus.edu.et",
    course: "CSC 315",
    score: "74",
    grade: "B+",
    remark: "Strong algorithmic reasoning",
  },
  {
    id: "grd-003",
    student: "Betelhem Demissie",
    studentEmail: "betelhem.demissie@smartcampus.edu.et",
    course: "CSC 441",
    score: "57",
    grade: "C",
    remark: "Needs more lab practice",
  },
  {
    id: "grd-004",
    student: "Natnael Girma",
    studentEmail: "natnael.girma@smartcampus.edu.et",
    course: "CSC 321",
    score: "91",
    grade: "A",
    remark: "Outstanding project delivery",
  },
];

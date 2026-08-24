export interface StudentCourseMaterial {
  id: string;
  topic: string;
  title: string;
  version: string;
  approvedStatus: 'Approved' | 'Curriculum Verified';
  approvedDate: string;
  verifiedBy: string;
  coCode: string;
  fileType: 'PDF Lecture Guide' | 'Interactive Deck' | 'Formula & Cheat Sheet' | 'Lab Exercise Manual' | 'Case Study';
  size: string;
  pagesOrDuration: string;
  summary: string;
  contentBody: string[];
  keyFormulasOrConcepts?: string[];
  sampleQuestions?: string[];
}

export interface StudentLessonTopic {
  id: string;
  unit: string;
  topicNumber: number;
  topicTitle: string;
  plannedHours: number;
  actualHours?: number;
  deliveryMode: 'Classroom Lecture' | 'Lab Session' | 'Flipped Classroom' | 'Tutorial & Problem Solving';
  mappedCO: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  completionDate?: string;
  keyTakeaways: string[];
}

export interface StudentCourseAssessmentItem {
  id: string;
  testCode: string;
  title: string;
  type: 'CIA Test' | 'Formative Quiz' | 'Lab Practical' | 'Assignment';
  durationMinutes: number;
  totalMarks: number;
  status: 'Active Now' | 'Upcoming' | 'Completed' | 'Graded';
  scheduledDate: string;
  windowInfo: string;
  coCoverage: string[];
  bloomsLevels: string;
  scoreObtained?: number;
  grade?: string;
  isAvailableToLaunch?: boolean;
}

export interface StudentCourseResultItem {
  id: string;
  assessmentName: string;
  assessmentType: 'Continuous Internal Assessment' | 'Online MCQ Quiz' | 'Lab Practical & Viva' | 'Peer Assignment';
  date: string;
  scoreObtained: number;
  maxScore: number;
  percentage: number;
  grade: string;
  classAverage: number;
  coAttained: string;
  status: 'Approved & Verified';
  facultyFeedback: string;
  breakdown: { section: string; marksEarned: number; maxMarks: number }[];
}

export interface StudentCourseCoAttainment {
  coCode: string;
  title: string;
  bloomsLevel: string;
  myScore: number;
  classTarget: number;
  classAverage: number;
  status: 'Target Met' | 'Target Exceeded' | 'Needs Attention';
  directAssessmentsCount: number;
}

export interface StudentCourseItem {
  id: string;
  code: string;
  title: string;
  credits: number;
  department: string;
  term: string;
  faculty: {
    name: string;
    designation: string;
    email: string;
    office: string;
    avatarBg: string;
  };
  attendancePct: number;
  gradeEstimate: string;
  overallScore: number;
  syllabusCoveragePct: number;
  testStatusSummary: string;
  activeTestCount: number;
  upcomingTestCount: number;
  completedTestCount: number;
  recentResult: {
    testName: string;
    scorePct: number;
    grade: string;
    date: string;
  };
  description: string;
  prerequisites: string[];
  textbooks: string[];
  referenceLinks: string[];
  lessonPlan: StudentLessonTopic[];
  learningMaterials: StudentCourseMaterial[];
  assessments: StudentCourseAssessmentItem[];
  results: StudentCourseResultItem[];
  coAttainment: StudentCourseCoAttainment[];
}

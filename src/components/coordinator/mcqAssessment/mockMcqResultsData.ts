import { FinalizedMcqTestResult, StudentAttemptSummary } from './mcqResultsTypes';
import { MOCK_DATA_STRUCTURES_QUESTIONS } from '../../student/tests/mockStudentTestData';
import { QuestionResultItem } from '../../student/tests/studentTestTypes';

// Helper to generate realistic student attempts based on 20 questions
function generateClassStudentAttempts(
  questions = MOCK_DATA_STRUCTURES_QUESTIONS.slice(0, 20)
): StudentAttemptSummary[] {
  const studentRoster = [
    { regNo: '24CS1042', name: 'Kavin Raj', scoreRatio: 0.85, status: 'Submitted' as const, timeTaken: 1420, timeStr: 'Feb 22, 2026 10:42 AM' },
    { regNo: '24CS1001', name: 'Aadhya Menon', scoreRatio: 1.00, status: 'Submitted' as const, timeTaken: 1180, timeStr: 'Feb 22, 2026 10:38 AM' },
    { regNo: '24CS1002', name: 'Abishek V.', scoreRatio: 0.90, status: 'Submitted' as const, timeTaken: 1350, timeStr: 'Feb 22, 2026 10:44 AM' },
    { regNo: '24CS1003', name: 'Aditi Sharma', scoreRatio: 0.95, status: 'Submitted' as const, timeTaken: 1210, timeStr: 'Feb 22, 2026 10:39 AM' },
    { regNo: '24CS1004', name: 'Akash Sundaram', scoreRatio: 0.70, status: 'Submitted' as const, timeTaken: 1690, timeStr: 'Feb 22, 2026 10:52 AM' },
    { regNo: '24CS1005', name: 'Ananya Raghavan', scoreRatio: 0.90, status: 'Submitted' as const, timeTaken: 1310, timeStr: 'Feb 22, 2026 10:41 AM' },
    { regNo: '24CS1006', name: 'Arun Balaji', scoreRatio: 0.60, status: 'Submitted' as const, timeTaken: 1780, timeStr: 'Feb 22, 2026 10:54 AM' },
    { regNo: '24CS1007', name: 'Bhavna Nair', scoreRatio: 0.85, status: 'Submitted' as const, timeTaken: 1440, timeStr: 'Feb 22, 2026 10:43 AM' },
    { regNo: '24CS1008', name: 'Charan Prasad', scoreRatio: 0.75, status: 'Submitted' as const, timeTaken: 1550, timeStr: 'Feb 22, 2026 10:47 AM' },
    { regNo: '24CS1009', name: 'Deepika S.', scoreRatio: 0.95, status: 'Submitted' as const, timeTaken: 1260, timeStr: 'Feb 22, 2026 10:40 AM' },
    { regNo: '24CS1010', name: 'Dhanush Kumar', scoreRatio: 0.80, status: 'Submitted' as const, timeTaken: 1500, timeStr: 'Feb 22, 2026 10:46 AM' },
    { regNo: '24CS1011', name: 'Divya Bharathi', scoreRatio: 0.85, status: 'Submitted' as const, timeTaken: 1430, timeStr: 'Feb 22, 2026 10:43 AM' },
    { regNo: '24CS1012', name: 'Gokul Nathan', scoreRatio: 0.50, status: 'Submitted' as const, timeTaken: 1820, timeStr: 'Feb 22, 2026 10:56 AM' },
    { regNo: '24CS1013', name: 'Harini Vasudevan', scoreRatio: 0.90, status: 'Submitted' as const, timeTaken: 1330, timeStr: 'Feb 22, 2026 10:42 AM' },
    { regNo: '24CS1014', name: 'Hemant Joshi', scoreRatio: 0.75, status: 'Submitted' as const, timeTaken: 1610, timeStr: 'Feb 22, 2026 10:49 AM' },
    { regNo: '24CS1015', name: 'Ishwarya R.', scoreRatio: 0.85, status: 'Submitted' as const, timeTaken: 1410, timeStr: 'Feb 22, 2026 10:42 AM' },
    { regNo: '24CS1016', name: 'Jaganathan M.', scoreRatio: 0.70, status: 'Submitted' as const, timeTaken: 1680, timeStr: 'Feb 22, 2026 10:51 AM' },
    { regNo: '24CS1017', name: 'Janani K.', scoreRatio: 0.95, status: 'Submitted' as const, timeTaken: 1220, timeStr: 'Feb 22, 2026 10:39 AM' },
    { regNo: '24CS1018', name: 'Karthik Raja', scoreRatio: 0.80, status: 'Submitted' as const, timeTaken: 1530, timeStr: 'Feb 22, 2026 10:47 AM' },
    { regNo: '24CS1019', name: 'Keerthana M.', scoreRatio: 0.90, status: 'Submitted' as const, timeTaken: 1370, timeStr: 'Feb 22, 2026 10:43 AM' },
    { regNo: '24CS1020', name: 'Lokesh Waran', scoreRatio: 0.65, status: 'Submitted' as const, timeTaken: 1740, timeStr: 'Feb 22, 2026 10:53 AM' },
    { regNo: '24CS1021', name: 'Madhava Krishna', scoreRatio: 0.80, status: 'Submitted' as const, timeTaken: 1490, timeStr: 'Feb 22, 2026 10:45 AM' },
    { regNo: '24CS1022', name: 'Manish Chawla', scoreRatio: 0.75, status: 'Submitted' as const, timeTaken: 1570, timeStr: 'Feb 22, 2026 10:48 AM' },
    { regNo: '24CS1023', name: 'Meghana Rao', scoreRatio: 0.90, status: 'Submitted' as const, timeTaken: 1320, timeStr: 'Feb 22, 2026 10:41 AM' },
    { regNo: '24CS1024', name: 'Mithun Chakravarthy', scoreRatio: 0.85, status: 'Submitted' as const, timeTaken: 1450, timeStr: 'Feb 22, 2026 10:44 AM' },
    { regNo: '24CS1025', name: 'Monisha S.', scoreRatio: 0.95, status: 'Submitted' as const, timeTaken: 1240, timeStr: 'Feb 22, 2026 10:40 AM' },
    { regNo: '24CS1026', name: 'Naveen Vignesh', scoreRatio: 0.60, status: 'Submitted' as const, timeTaken: 1790, timeStr: 'Feb 22, 2026 10:55 AM' },
    { regNo: '24CS1027', name: 'Nithya Sri', scoreRatio: 0.85, status: 'Submitted' as const, timeTaken: 1460, timeStr: 'Feb 22, 2026 10:44 AM' },
    { regNo: '24CS1028', name: 'Pradeep Chandran', scoreRatio: 0.75, status: 'Submitted' as const, timeTaken: 1590, timeStr: 'Feb 22, 2026 10:48 AM' },
    { regNo: '24CS1029', name: 'Pooja Hegde', scoreRatio: 0.90, status: 'Submitted' as const, timeTaken: 1340, timeStr: 'Feb 22, 2026 10:42 AM' },
    { regNo: '24CS1030', name: 'Praveen Daniel', scoreRatio: 0.70, status: 'Submitted' as const, timeTaken: 1670, timeStr: 'Feb 22, 2026 10:51 AM' },
    { regNo: '24CS1031', name: 'Raghavan R.', scoreRatio: 0.80, status: 'Submitted' as const, timeTaken: 1520, timeStr: 'Feb 22, 2026 10:46 AM' },
    { regNo: '24CS1032', name: 'Rithanya S.', scoreRatio: 1.00, status: 'Submitted' as const, timeTaken: 1190, timeStr: 'Feb 22, 2026 10:38 AM' },
    { regNo: '24CS1033', name: 'Rohit Kulkarni', scoreRatio: 0.75, status: 'Submitted' as const, timeTaken: 1580, timeStr: 'Feb 22, 2026 10:48 AM' },
    { regNo: '24CS1034', name: 'Sanjay Dutt V.', scoreRatio: 0.65, status: 'Submitted' as const, timeTaken: 1720, timeStr: 'Feb 22, 2026 10:52 AM' },
    { regNo: '24CS1035', name: 'Saranya Mohan', scoreRatio: 0.90, status: 'Submitted' as const, timeTaken: 1360, timeStr: 'Feb 22, 2026 10:43 AM' },
    { regNo: '24CS1036', name: 'Shreya Iyer', scoreRatio: 0.95, status: 'Submitted' as const, timeTaken: 1250, timeStr: 'Feb 22, 2026 10:40 AM' },
    { regNo: '24CS1037', name: 'Siddharth V.', scoreRatio: 0.85, status: 'Submitted' as const, timeTaken: 1470, timeStr: 'Feb 22, 2026 10:45 AM' },
    { regNo: '24CS1038', name: 'Sneha Venkatesh', scoreRatio: 0.90, status: 'Submitted' as const, timeTaken: 1350, timeStr: 'Feb 22, 2026 10:43 AM' },
    { regNo: '24CS1039', name: 'Srihari Natarajan', scoreRatio: 0.75, status: 'Submitted' as const, timeTaken: 1600, timeStr: 'Feb 22, 2026 10:49 AM' },
    { regNo: '24CS1040', name: 'Subhashree P.', scoreRatio: 0.80, status: 'Submitted' as const, timeTaken: 1510, timeStr: 'Feb 22, 2026 10:46 AM' },
    { regNo: '24CS1041', name: 'Suresh Raina M.', scoreRatio: 0.60, status: 'Submitted' as const, timeTaken: 1800, timeStr: 'Feb 22, 2026 10:55 AM' },
    { regNo: '24CS1043', name: 'Swetha Ramani', scoreRatio: 0.90, status: 'Submitted' as const, timeTaken: 1380, timeStr: 'Feb 22, 2026 10:43 AM' },
    { regNo: '24CS1044', name: 'Tarun Teja', scoreRatio: 0.70, status: 'Submitted' as const, timeTaken: 1660, timeStr: 'Feb 22, 2026 10:50 AM' },
    { regNo: '24CS1045', name: 'Uma Maheshwari', scoreRatio: 0.85, status: 'Submitted' as const, timeTaken: 1480, timeStr: 'Feb 22, 2026 10:45 AM' },
    { regNo: '24CS1046', name: 'Vandana Sen', scoreRatio: 0.95, status: 'Submitted' as const, timeTaken: 1230, timeStr: 'Feb 22, 2026 10:39 AM' },
    { regNo: '24CS1047', name: 'Varun Grover', scoreRatio: 0.75, status: 'Submitted' as const, timeTaken: 1560, timeStr: 'Feb 22, 2026 10:47 AM' },
    { regNo: '24CS1048', name: 'Vignesh Shivan', scoreRatio: 0.80, status: 'Submitted' as const, timeTaken: 1540, timeStr: 'Feb 22, 2026 10:47 AM' },
    { regNo: '24CS1049', name: 'Vijay Anand', scoreRatio: 0.65, status: 'Submitted' as const, timeTaken: 1730, timeStr: 'Feb 22, 2026 10:53 AM' },
    { regNo: '24CS1050', name: 'Vishnu Vardhan', scoreRatio: 0.85, status: 'Submitted' as const, timeTaken: 1450, timeStr: 'Feb 22, 2026 10:44 AM' },
    { regNo: '24CS1051', name: 'Yashaswini K.', scoreRatio: 0.90, status: 'Submitted' as const, timeTaken: 1390, timeStr: 'Feb 22, 2026 10:44 AM' },
    { regNo: '24CS1052', name: 'Yogeshwaran T.', scoreRatio: 0.70, status: 'Submitted' as const, timeTaken: 1650, timeStr: 'Feb 22, 2026 10:50 AM' },
    { regNo: '24CS1053', name: 'Yuvan Shankar', scoreRatio: 0.75, status: 'Submitted' as const, timeTaken: 1620, timeStr: 'Feb 22, 2026 10:49 AM' },
    { regNo: '24CS1054', name: 'Zoya Fathima', scoreRatio: 0.90, status: 'Submitted' as const, timeTaken: 1370, timeStr: 'Feb 22, 2026 10:43 AM' },
    { regNo: '24CS1055', name: 'Abhinav B.', scoreRatio: 0.80, status: 'Submitted' as const, timeTaken: 1530, timeStr: 'Feb 22, 2026 10:47 AM' },
    { regNo: '24CS1056', name: 'Balaram K.', scoreRatio: 0.55, status: 'Submitted' as const, timeTaken: 1810, timeStr: 'Feb 22, 2026 10:56 AM' },
    { regNo: '24CS1057', name: 'Chitra L.', scoreRatio: 0.85, status: 'Submitted' as const, timeTaken: 1440, timeStr: 'Feb 22, 2026 10:44 AM' },
    { regNo: '24CS1058', name: 'Deepak V.', scoreRatio: 0.75, status: 'Submitted' as const, timeTaken: 1590, timeStr: 'Feb 22, 2026 10:48 AM' },
    { regNo: '24CS1059', name: 'Gowri Shankar', scoreRatio: 0.90, status: 'Submitted' as const, timeTaken: 1360, timeStr: 'Feb 22, 2026 10:43 AM' },
    { regNo: '24CS1060', name: 'Indira Priyadarshini', scoreRatio: 0.95, status: 'Submitted' as const, timeTaken: 1270, timeStr: 'Feb 22, 2026 10:40 AM' },
    { regNo: '24CS1061', name: 'Jitendra Mohan', scoreRatio: 0.70, status: 'Submitted' as const, timeTaken: 1680, timeStr: 'Feb 22, 2026 10:51 AM' },
    { regNo: '24CS1062', name: 'Kavitha N.', scoreRatio: 0.80, status: 'Submitted' as const, timeTaken: 1510, timeStr: 'Feb 22, 2026 10:46 AM' },
    { regNo: '24CS1063', name: 'Manonmani E.', scoreRatio: 0.85, status: 'Submitted' as const, timeTaken: 1460, timeStr: 'Feb 22, 2026 10:45 AM' },
    { regNo: '24CS1064', name: 'Naveen Kumar G.', scoreRatio: 0.75, status: 'Submitted' as const, timeTaken: 1600, timeStr: 'Feb 22, 2026 10:49 AM' },
    // 2 in-progress/attempted
    { regNo: '24CS1065', name: 'Rajesh Kannan', scoreRatio: 0.50, status: 'In-Progress' as const, timeTaken: 900, timeStr: 'Attempt in progress (Session open)' },
    { regNo: '24CS1066', name: 'Sameera Banu', scoreRatio: 0.45, status: 'In-Progress' as const, timeTaken: 850, timeStr: 'Attempt in progress (Session open)' },
    // 2 not attempted / absent
    { regNo: '24CS1067', name: 'Tamilselvan R.', scoreRatio: 0.00, status: 'Not Attempted' as const, timeTaken: 0, timeStr: 'Not Started' },
    { regNo: '24CS1068', name: 'Vimal Kumar S.', scoreRatio: 0.00, status: 'Absent' as const, timeTaken: 0, timeStr: 'Absent (Medical Leave)' },
  ];

  const totalQuestions = questions.length;
  const maxScore = totalQuestions;

  return studentRoster.map((st) => {
    const isSubmitted = st.status === 'Submitted';
    const isProgress = st.status === 'In-Progress';
    const isAbsent = st.status === 'Not Attempted' || st.status === 'Absent';

    let correctTarget = Math.round(st.scoreRatio * totalQuestions);
    if (isAbsent) correctTarget = 0;
    if (isProgress) correctTarget = Math.round(correctTarget * 0.6);

    const questionResponses: QuestionResultItem[] = questions.map((q, idx) => {
      const isCorrect = isAbsent ? false : isProgress ? idx < correctTarget : idx < correctTarget;
      const isUnanswered = isAbsent || (isProgress && idx >= correctTarget + 2);
      
      let userAns: 'A' | 'B' | 'C' | 'D' | null = null;
      if (!isUnanswered) {
        if (isCorrect) {
          userAns = q.correctAnswer;
        } else {
          // wrong answer pick alternative
          const otherKeys = (['A', 'B', 'C', 'D'] as const).filter((k) => k !== q.correctAnswer);
          userAns = otherKeys[idx % otherKeys.length];
        }
      }

      return {
        qNo: q.qNo,
        questionText: q.questionText,
        userAnswer: userAns,
        correctAnswer: q.correctAnswer,
        isCorrect: !isUnanswered && isCorrect,
        marksAwarded: !isUnanswered && isCorrect ? q.marks : 0,
        maxMarks: q.marks,
        explanation: q.explanation,
        coCode: q.coCode,
        knowledgeLevel: q.knowledgeLevel,
        options: q.options,
      };
    });

    const correctCount = questionResponses.filter((q) => q.isCorrect).length;
    const incorrectCount = questionResponses.filter((q) => !q.isCorrect && q.userAnswer !== null).length;
    const unansweredCount = questionResponses.filter((q) => q.userAnswer === null).length;
    const score = correctCount;
    const percentage = Number(((score / maxScore) * 100).toFixed(1));

    let grade = 'F (Re-appear)';
    if (percentage >= 90) grade = 'O (Outstanding)';
    else if (percentage >= 80) grade = 'A+ (Excellent)';
    else if (percentage >= 70) grade = 'A (Very Good)';
    else if (percentage >= 60) grade = 'B+ (Good)';
    else if (percentage >= 50) grade = 'B (Above Average)';

    // Bloom's taxonomy breakdown for this student
    const levels = ['K1 Remember', 'K2 Understand', 'K3 Apply', 'K4 Analyze'];
    const knowledgeBreakdown = levels.map((lvl) => {
      const lvlQuestions = questionResponses.filter((q) => (q.knowledgeLevel || '').startsWith(lvl.substring(0, 2)));
      const lvlCorrect = lvlQuestions.filter((q) => q.isCorrect).length;
      const count = lvlQuestions.length || 1;
      return {
        level: lvl,
        totalQuestions: lvlQuestions.length,
        correctQuestions: lvlCorrect,
        percentage: Number(((lvlCorrect / count) * 100).toFixed(1)),
      };
    });

    return {
      studentRegNo: st.regNo,
      studentName: st.name,
      score,
      maxScore,
      percentage,
      status: st.status,
      submittedAt: st.timeStr,
      timeTakenSeconds: st.timeTaken,
      grade,
      correctCount,
      incorrectCount,
      unansweredCount,
      knowledgeBreakdown,
      questionResponses,
    };
  });
}

// 1. PRIMARY FINALIZED TEST (CS301 - Continuous Assessment Quiz 1)
const cs301Quiz1Attempts = generateClassStudentAttempts(MOCK_DATA_STRUCTURES_QUESTIONS.slice(0, 20));

export const MOCK_FINALIZED_MCQ_RESULTS: Record<string, FinalizedMcqTestResult> = {
  test_mcq_001: {
    testId: 'test_mcq_001',
    testCode: 'MCQ-DS-2026-T1',
    testName: 'Continuous Assessment Quiz 1 — Linear & Tree Structures',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    department: 'Computer Science and Engineering',
    batch: 'Batch 2024–2028 (Semester 4 - CSE Sec A & B)',
    version: 'v1.2 Finalized',
    isFinalized: true,
    finalizedAt: 'Feb 22, 2026 at 11:35 AM',
    totalMarks: 20,
    numberOfQuestions: 20,
    durationMinutes: 45,
    instructorName: 'Prof. Priya Selvam',
    summary: {
      students: 68, // Total Enrolled
      attempted: 66, // Attempted
      submitted: 64, // Submitted
      averageScore: 15.4, // Average Score
      highestScore: 20.0, // Highest Score
      lowestScore: 6.0,
      averagePercentage: 77.0,
      passPercentage: 93.8,
      totalMarks: 20,
      totalQuestions: 20,
    },
    scoreDistribution: [
      {
        range: '0–5 Marks (0–25%)',
        scoreRangeText: '0–5 Marks',
        minScore: 0,
        maxScore: 5,
        count: 2,
        percentage: 3.1,
        color: '#EF4444', // Rose/Red
      },
      {
        range: '6–10 Marks (26–50%)',
        scoreRangeText: '6–10 Marks',
        minScore: 6,
        maxScore: 10,
        count: 6,
        percentage: 9.4,
        color: '#F59E0B', // Amber
      },
      {
        range: '11–15 Marks (51–75%)',
        scoreRangeText: '11–15 Marks',
        minScore: 11,
        maxScore: 15,
        count: 24,
        percentage: 37.5,
        color: '#3B82F6', // Blue
      },
      {
        range: '16–20 Marks (76–100%)',
        scoreRangeText: '16–20 Marks',
        minScore: 16,
        maxScore: 20,
        count: 32,
        percentage: 50.0,
        color: '#10B981', // Emerald
      },
    ],
    knowledgeAnalysis: [
      {
        level: 'K1 Remember',
        levelShort: 'K1',
        description: 'Recall of fundamental algorithmic definitions, invariants & syntax',
        questions: 4,
        averagePerformance: 88.5,
        totalMarksAllocated: 4,
        averageMarksObtained: 3.54,
        statusText: 'Exceeded Benchmark',
      },
      {
        level: 'K2 Understand',
        levelShort: 'K2',
        description: 'Comprehension of data structure properties, invariants & workflows',
        questions: 6,
        averagePerformance: 81.2,
        totalMarksAllocated: 6,
        averageMarksObtained: 4.87,
        statusText: 'Attained',
      },
      {
        level: 'K3 Apply',
        levelShort: 'K3',
        description: 'Application of pointer manipulations, traversals & stack arithmetic',
        questions: 7,
        averagePerformance: 73.4,
        totalMarksAllocated: 7,
        averageMarksObtained: 5.14,
        statusText: 'Attained',
      },
      {
        level: 'K4 Analyze',
        levelShort: 'K4',
        description: 'Time/space complexity analysis & amortized proof validations',
        questions: 3,
        averagePerformance: 62.8,
        totalMarksAllocated: 3,
        averageMarksObtained: 1.88,
        statusText: 'Moderate Gap',
      },
    ],
    studentResults: cs301Quiz1Attempts,
  },

  // 2. DIAGNOSTIC PREREQUISITE ASSESSMENT (CS301)
  test_mcq_004: {
    testId: 'test_mcq_004',
    testCode: 'MCQ-DS-2026-P0',
    testName: 'Diagnostic Prerequisite Skills Assessment (C Basics & Memory)',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    department: 'Computer Science and Engineering',
    batch: 'Batch 2024–2028 (Semester 4 - CSE Sec A & B)',
    version: 'v2.0 Finalized',
    isFinalized: true,
    finalizedAt: 'Jan 20, 2026 at 12:00 PM',
    totalMarks: 25,
    numberOfQuestions: 25,
    durationMinutes: 45,
    instructorName: 'Prof. Priya Selvam',
    summary: {
      students: 68,
      attempted: 68,
      submitted: 68,
      averageScore: 20.4,
      highestScore: 24.0,
      lowestScore: 12.0,
      averagePercentage: 81.6,
      passPercentage: 97.1,
      totalMarks: 25,
      totalQuestions: 25,
    },
    scoreDistribution: [
      { range: '0–6 Marks (0–25%)', scoreRangeText: '0–6 Marks', minScore: 0, maxScore: 6, count: 0, percentage: 0.0, color: '#EF4444' },
      { range: '7–12 Marks (26–50%)', scoreRangeText: '7–12 Marks', minScore: 7, maxScore: 12, count: 3, percentage: 4.4, color: '#F59E0B' },
      { range: '13–18 Marks (51–75%)', scoreRangeText: '13–18 Marks', minScore: 13, maxScore: 18, count: 18, percentage: 26.5, color: '#3B82F6' },
      { range: '19–25 Marks (76–100%)', scoreRangeText: '19–25 Marks', minScore: 19, maxScore: 25, count: 47, percentage: 69.1, color: '#10B981' },
    ],
    knowledgeAnalysis: [
      {
        level: 'K1 Remember',
        levelShort: 'K1',
        description: 'Memory allocation keywords, pointer syntax, and struct memory layout',
        questions: 10,
        averagePerformance: 91.2,
        totalMarksAllocated: 10,
        averageMarksObtained: 9.12,
        statusText: 'Exceeded Benchmark',
      },
      {
        level: 'K2 Understand',
        levelShort: 'K2',
        description: 'Call-by-value vs Call-by-reference mechanics and array indexing',
        questions: 8,
        averagePerformance: 84.0,
        totalMarksAllocated: 8,
        averageMarksObtained: 6.72,
        statusText: 'Attained',
      },
      {
        level: 'K3 Apply',
        levelShort: 'K3',
        description: 'Dynamic memory reallocation and pointer arithmetic calculations',
        questions: 5,
        averagePerformance: 74.5,
        totalMarksAllocated: 5,
        averageMarksObtained: 3.73,
        statusText: 'Attained',
      },
      {
        level: 'K4 Analyze',
        levelShort: 'K4',
        description: 'Memory leak detection and dangling pointer risk assessment',
        questions: 2,
        averagePerformance: 65.0,
        totalMarksAllocated: 2,
        averageMarksObtained: 1.30,
        statusText: 'Attained',
      },
    ],
    studentResults: cs301Quiz1Attempts.map((s) => ({
      ...s,
      maxScore: 25,
      score: Math.min(24, Math.round(s.score * 1.25)),
      percentage: Number(((Math.min(24, Math.round(s.score * 1.25)) / 25) * 100).toFixed(1)),
      status: 'Submitted' as const,
      submittedAt: 'Jan 20, 2026 10:45 AM',
    })),
  },

  // 3. UNIT 2 SELF-EVALUATION GATE (CS301)
  test_mcq_006: {
    testId: 'test_mcq_006',
    testCode: 'MCQ-DS-2026-REV',
    testName: 'Unit 2 Self-Evaluation Gate — Trees & Balance Factors',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    department: 'Computer Science and Engineering',
    batch: 'Batch 2024–2028 (Semester 4 - CSE Sec A)',
    version: 'v1.1 Finalized',
    isFinalized: true,
    finalizedAt: 'Feb 19, 2026 at 06:00 PM',
    totalMarks: 10,
    numberOfQuestions: 10,
    durationMinutes: 20,
    instructorName: 'Prof. Priya Selvam',
    summary: {
      students: 68,
      attempted: 66,
      submitted: 66,
      averageScore: 7.65,
      highestScore: 10.0,
      lowestScore: 4.0,
      averagePercentage: 76.5,
      passPercentage: 92.4,
      totalMarks: 10,
      totalQuestions: 10,
    },
    scoreDistribution: [
      { range: '0–2 Marks (0–25%)', scoreRangeText: '0–2 Marks', minScore: 0, maxScore: 2, count: 0, percentage: 0.0, color: '#EF4444' },
      { range: '3–5 Marks (26–50%)', scoreRangeText: '3–5 Marks', minScore: 3, maxScore: 5, count: 5, percentage: 7.6, color: '#F59E0B' },
      { range: '6–8 Marks (51–80%)', scoreRangeText: '6–8 Marks', minScore: 6, maxScore: 8, count: 35, percentage: 53.0, color: '#3B82F6' },
      { range: '9–10 Marks (81–100%)', scoreRangeText: '9–10 Marks', minScore: 9, maxScore: 10, count: 26, percentage: 39.4, color: '#10B981' },
    ],
    knowledgeAnalysis: [
      {
        level: 'K1 Remember',
        levelShort: 'K1',
        description: 'AVL rotation names and height balance formula recall',
        questions: 3,
        averagePerformance: 85.0,
        totalMarksAllocated: 3,
        averageMarksObtained: 2.55,
        statusText: 'Attained',
      },
      {
        level: 'K2 Understand',
        levelShort: 'K2',
        description: 'Binary Search Tree invariant preservation on deletion',
        questions: 3,
        averagePerformance: 79.2,
        totalMarksAllocated: 3,
        averageMarksObtained: 2.38,
        statusText: 'Attained',
      },
      {
        level: 'K3 Apply',
        levelShort: 'K3',
        description: 'Executing single LL, RR and double LR, RL tree rotations',
        questions: 3,
        averagePerformance: 74.0,
        totalMarksAllocated: 3,
        averageMarksObtained: 2.22,
        statusText: 'Attained',
      },
      {
        level: 'K4 Analyze',
        levelShort: 'K4',
        description: 'Identifying critical unbalanced node during consecutive insertions',
        questions: 1,
        averagePerformance: 61.5,
        totalMarksAllocated: 1,
        averageMarksObtained: 0.62,
        statusText: 'Moderate Gap',
      },
    ],
    studentResults: cs301Quiz1Attempts.map((s) => ({
      ...s,
      maxScore: 10,
      score: Math.min(10, Math.round(s.score * 0.5)),
      percentage: Number(((Math.min(10, Math.round(s.score * 0.5)) / 10) * 100).toFixed(1)),
      status: s.status === 'In-Progress' ? 'Submitted' : s.status,
      submittedAt: 'Feb 19, 2026 05:40 PM',
    })),
  },
};

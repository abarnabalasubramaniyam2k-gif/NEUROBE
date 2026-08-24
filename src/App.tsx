import React, { useState } from 'react';
import { UserRole, AiJobItem, AuthUserAccount, UserProfile, NotificationCategory, NotificationItem } from './types';
import { USER_PROFILES, AI_JOB_QUEUE, INITIAL_NOTIFICATIONS } from './mockData';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { AiJobQueueDrawer } from './components/layout/AiJobQueueDrawer';
import { NotificationDrawer } from './components/notifications/NotificationDrawer';
import { UserProfileModal } from './components/profile/UserProfileModal';
import { ReportExportModal } from './components/views/ReportExportModal';
import { HelpHandbookModal } from './components/common/HelpHandbookModal';
import { SystemStatesShowcaseModal } from './components/common/systemStates/SystemStatesShowcaseModal';
import { AuthModule } from './components/auth/AuthModule';

import { SuperAdminView } from './components/views/SuperAdminView';
import { ErpAdminView } from './components/views/ErpAdminView';
import { CourseCoordinatorView } from './components/views/CourseCoordinatorView';
import { CourseInstructorView } from './components/views/CourseInstructorView';
import { StudentView } from './components/views/StudentView';
import { McqAssessmentTest, McqTestStatus, TestScheduleConfig } from './components/coordinator/mcqAssessment/mcqAssessmentTypes';
import { INITIAL_MCQ_TESTS } from './components/coordinator/mcqAssessment/mockMcqAssessmentData';
import { QuestionBankItem } from './components/coordinator/questionBank/questionBankTypes';
import { INITIAL_QUESTION_BANK_DATA } from './components/coordinator/questionBank/mockQuestionBankData';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [currentRole, setCurrentRole] = useState<UserRole>('course_coordinator');
  const [activeModule, setActiveModule] = useState<string>('copo_matrix');
  const [userProfiles, setUserProfiles] = useState<Record<string, UserProfile>>(USER_PROFILES);
  const [jobs, setJobs] = useState<AiJobItem[]>(AI_JOB_QUEUE);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [isJobQueueOpen, setIsJobQueueOpen] = useState<boolean>(false);
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState<boolean>(false);
  const [isSystemStatesModalOpen, setIsSystemStatesModalOpen] = useState<boolean>(false);

  // Shared Global State for Assessment Workflow & Question Bank
  const [mcqTests, setMcqTests] = useState<McqAssessmentTest[]>(INITIAL_MCQ_TESTS);
  const [questionBank, setQuestionBank] = useState<QuestionBankItem[]>(INITIAL_QUESTION_BANK_DATA);

  const handleSaveMcqTest = (newTest: McqAssessmentTest, generatedQuestions?: QuestionBankItem[]) => {
    setMcqTests((prev) => [newTest, ...prev]);
    if (generatedQuestions && generatedQuestions.length > 0) {
      setQuestionBank((prev) => [...generatedQuestions, ...prev]);
    }
  };

  const handleUpdateMcqTestStatus = (testId: string, status: McqTestStatus) => {
    setMcqTests((prev) =>
      prev.map((t) => (t.id === testId ? { ...t, status } : t))
    );
  };

  const handleUpdateScheduleAndActivate = (
    testId: string,
    schedule: TestScheduleConfig,
    secureCode: string,
    activateNow: boolean
  ) => {
    setMcqTests((prev) =>
      prev.map((t) =>
        t.id === testId
          ? {
              ...t,
              schedule,
              secureTestCode: secureCode,
              status: activateNow ? 'Active' : 'Scheduled',
              isApprovedForInstructor: true,
              liveStats: activateNow
                ? {
                    totalEnrolled: t.eligibleStudentsCount || 68,
                    inProgress: 52,
                    submitted: 12,
                    notStarted: 4,
                    averageScorePercentage: 74.2,
                    highestScore: 38,
                    lowestScore: 22,
                    startedAt: 'Just now',
                    timeRemainingMinutes: schedule.durationMinutes || 45,
                  }
                : t.liveStats,
            }
          : t
      )
    );
  };

  const currentUser = userProfiles[currentRole] || USER_PROFILES[currentRole];

  const handleSelectRole = (role: UserRole) => {
    setCurrentRole(role);
    // Set default initial module for role
    switch (role) {
      case 'super_admin':
        setActiveModule('overview');
        break;
      case 'erp_admin':
        setActiveModule('courses');
        break;
      case 'course_coordinator':
        setActiveModule('copo_matrix');
        break;
      case 'course_instructor':
        setActiveModule('ocr_marks');
        break;
      case 'student':
        setActiveModule('student_portfolio');
        break;
    }
  };

  const handleLoginSuccess = (user: AuthUserAccount, role: UserRole) => {
    handleSelectRole(role);
    setIsAuthenticated(true);
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
  };

  // Notification handlers
  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleNotificationAction = (notif: NotificationItem) => {
    setIsNotificationDrawerOpen(false);
    if (notif.targetRoleToSwitch && notif.targetRoleToSwitch !== currentRole) {
      handleSelectRole(notif.targetRoleToSwitch);
    }
    if (notif.targetModule) {
      setActiveModule(notif.targetModule);
    }
  };

  const handleSimulateNotification = (category: NotificationCategory) => {
    const newId = `notif_${Date.now()}`;
    let newNotif: NotificationItem;

    switch (category) {
      case 'ai_job_completed':
        newNotif = {
          id: newId,
          type: 'ai_job_completed',
          title: 'AI Job Completed',
          message: 'NEURO AI completed syllabus extraction for CS301 Data Structures.',
          timestamp: 'Just now',
          createdAt: new Date().toISOString(),
          isRead: false,
          targetRole: 'course_coordinator',
          courseCode: 'CS301',
          courseTitle: 'Data Structures',
          ctaLabel: 'Review Extraction',
          actionType: 'navigate_module',
          targetModule: 'course_workspace',
          targetRoleToSwitch: 'course_coordinator',
        };
        break;
      case 'syllabus_review':
        newNotif = {
          id: newId,
          type: 'syllabus_review',
          title: 'Syllabus Needs Review',
          message: 'Syllabus needs review for CS304 Computer Networks (Unit 4: Transport Layer & TCP Congestion).',
          timestamp: 'Just now',
          createdAt: new Date().toISOString(),
          isRead: false,
          targetRole: 'course_coordinator',
          courseCode: 'CS304',
          courseTitle: 'Computer Networks',
          ctaLabel: 'Review Syllabus',
          actionType: 'navigate_module',
          targetModule: 'course_workspace',
          targetRoleToSwitch: 'course_coordinator',
        };
        break;
      case 'test_scheduled':
        newNotif = {
          id: newId,
          type: 'test_scheduled',
          title: 'Test Scheduled',
          message: 'Data Structures Unit Test starts today at 2:00 PM in Online Lab 4.',
          timestamp: 'Just now',
          createdAt: new Date().toISOString(),
          isRead: false,
          targetRole: 'student',
          courseCode: 'CS301',
          courseTitle: 'Data Structures',
          ctaLabel: 'View Test',
          actionType: 'navigate_module',
          targetModule: 'student_portfolio',
          targetRoleToSwitch: 'student',
        };
        break;
      case 'test_active':
        newNotif = {
          id: newId,
          type: 'test_active',
          title: 'Test Active',
          message: 'Test active: Formative Assessment MCQ Quiz is live now. Submissions closing in 45 mins.',
          timestamp: 'Just now',
          createdAt: new Date().toISOString(),
          isRead: false,
          targetRole: 'student',
          courseCode: 'CS301',
          courseTitle: 'Data Structures',
          ctaLabel: 'Take Test',
          actionType: 'navigate_module',
          targetModule: 'student_portfolio',
          targetRoleToSwitch: 'student',
        };
        break;
      case 'marks_verification':
        newNotif = {
          id: newId,
          type: 'marks_verification',
          title: 'Marks Verification Required',
          message: 'Marks verification required for 68 answer sheets in CS301 Continuous Internal Assessment (CIA 1).',
          timestamp: 'Just now',
          createdAt: new Date().toISOString(),
          isRead: false,
          targetRole: 'course_instructor',
          courseCode: 'CS301',
          courseTitle: 'Data Structures',
          ctaLabel: 'Verify Marks',
          actionType: 'navigate_module',
          targetModule: 'ocr_marks',
          targetRoleToSwitch: 'course_instructor',
        };
        break;
      case 'result_published':
        newNotif = {
          id: newId,
          type: 'result_published',
          title: 'Result Published',
          message: 'Continuous Assessment CIA 1 Results published for CS301 Data Structures. Class average: 78.4%.',
          timestamp: 'Just now',
          createdAt: new Date().toISOString(),
          isRead: false,
          targetRole: 'student',
          courseCode: 'CS301',
          courseTitle: 'Data Structures',
          ctaLabel: 'View Results',
          actionType: 'navigate_module',
          targetModule: 'student_portfolio',
          targetRoleToSwitch: 'student',
        };
        break;
      case 'attainment_calculated':
        newNotif = {
          id: newId,
          type: 'attainment_calculated',
          title: 'Attainment Calculated',
          message: 'Attainment calculated for CS301 Data Structures (Formula v2.4). Overall Target Met at 84.6%.',
          timestamp: 'Just now',
          createdAt: new Date().toISOString(),
          isRead: false,
          targetRole: 'course_coordinator',
          courseCode: 'CS301',
          courseTitle: 'Data Structures',
          ctaLabel: 'Review Attainment',
          actionType: 'navigate_module',
          targetModule: 'target_benchmark',
          targetRoleToSwitch: 'course_coordinator',
        };
        break;
    }

    setNotifications((prev) => [newNotif, ...prev]);
  };

  // Profile handlers
  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    setUserProfiles((prev) => ({
      ...prev,
      [currentRole]: {
        ...prev[currentRole],
        ...updated,
      },
    }));
  };

  const handleChangePassword = (oldPass: string, newPass: string) => {
    if (currentUser.password && oldPass !== currentUser.password) {
      return false;
    }
    setUserProfiles((prev) => ({
      ...prev,
      [currentRole]: {
        ...prev[currentRole],
        password: newPass,
      },
    }));
    return true;
  };

  const handleTriggerNewJob = (
    title: string,
    module: string,
    jobType: import('./types').AiJobCategory = 'Syllabus Extraction',
    course: string = 'CS301 - Data Structures & Algorithms'
  ) => {
    const courseCode = course.split('-')[0].trim();
    const newJob: AiJobItem = {
      id: `job_${Date.now()}`,
      title,
      jobType,
      course,
      courseCode,
      module,
      state: 'Processing',
      progress: 35,
      timestamp: 'Just now',
      createdAt: new Date().toISOString(),
      initiatedBy: `${currentUser.name} (${currentUser.badge || currentUser.roleTitle})`,
      confidenceScore: 96.4,
      details: `Executing neural ${jobType} pipeline on ${course}. Validating against NBA Tier-1 Bloom criteria.`,
      estimatedRemaining: '30 seconds',
    };

    setJobs((prev) => [newJob, ...prev]);

    // Simulate multi-stage progression then completion
    setTimeout(() => {
      setJobs((prev) =>
        prev.map((j) =>
          j.id === newJob.id
            ? { ...j, progress: 78, estimatedRemaining: '10 seconds' }
            : j
        )
      );
    }, 1200);

    setTimeout(() => {
      const generatedResult: import('./types').AiJobResultData = {
        summary: `Successfully completed ${jobType} for ${course}. Extracted outcome benchmarks and verified alignment.`,
        keyOutputs: [
          { label: 'Artifact Type', value: jobType },
          { label: 'Target Course', value: courseCode },
          { label: 'Quality Score', value: '96.8%' },
          { label: 'Status', value: 'Verified' },
        ],
        contentPreview: `[NEURO AI Synthesis Output - ${jobType}]\nCourse: ${course}\nRequester: ${currentUser.name}\nGenerated Artifact: Validated and aligned with NBA Tier-1 outcome parameters.`,
        structuredItems: [
          { title: `${jobType} Benchmark #1`, subtitle: 'Primary outcome criteria met with full syllabus coverage.', tag: 'Primary', score: '98% Conf.' },
          { title: `${jobType} Benchmark #2`, subtitle: 'Secondary mapping validated against Bloom cognitive levels.', tag: 'Validated', score: '95% Conf.' },
        ],
        appliedModule: module,
        downloadableFormat: 'JSON / Academic Dossier',
      };

      setJobs((prev) =>
        prev.map((j) =>
          j.id === newJob.id
            ? {
                ...j,
                state: 'Completed',
                progress: 100,
                timestamp: 'Just now',
                estimatedRemaining: undefined,
                resultData: generatedResult,
              }
            : j
        )
      );

      // Add notification for completed job
      const completedNotif: NotificationItem = {
        id: `notif_${Date.now()}`,
        type: 'ai_job_completed',
        title: 'AI Job Completed',
        message: `NEURO AI completed ${jobType} for ${courseCode}.`,
        timestamp: 'Just now',
        createdAt: new Date().toISOString(),
        isRead: false,
        targetRole: currentRole,
        courseCode,
        courseTitle: course,
        ctaLabel: 'Review Results',
        actionType: 'open_job',
      };
      setNotifications((prev) => [completedNotif, ...prev]);
    }, 2800);
  };

  const handleRetryJob = (jobId: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? {
              ...j,
              state: 'Processing',
              progress: 40,
              errorMessage: undefined,
              details: 'Retrying neural tensor analysis with auto-deskew filter...',
              estimatedRemaining: '20 seconds',
            }
          : j
      )
    );

    setTimeout(() => {
      setJobs((prev) =>
        prev.map((j) => {
          if (j.id !== jobId) return j;
          return {
            ...j,
            state: 'Completed',
            progress: 100,
            timestamp: 'Just now',
            confidenceScore: 97.4,
            estimatedRemaining: undefined,
            details: 'Successfully recovered and parsed answer booklets with enhanced optical deskew.',
            resultData: {
              summary: `Recovered and parsed marks for ${j.course}. All 60 scripts verified.`,
              keyOutputs: [
                { label: 'Scripts Processed', value: '60 Booklets' },
                { label: 'Deskew Applied', value: '100% Corrected' },
                { label: 'Average Score', value: '76.2 / 100' },
                { label: 'Confidence', value: '97.4%' },
              ],
              contentPreview: `Batch OCR Recovery Complete\nCourse: ${j.course}\nResult: 60/60 scripts extracted cleanly.`,
              structuredItems: [
                { title: 'Optical Alignment Restored', subtitle: 'Deskew algorithm compensated for 4.2° scan tilt.', tag: 'Repaired', score: '99% Conf.' },
                { title: 'Mark Table Verified', subtitle: 'Sub-question scores matched to student register numbers.', tag: 'Verified', score: '97% Conf.' },
              ],
              appliedModule: 'ocr_marks',
            },
          };
        })
      );

      // Trigger notification
      const retryNotif: NotificationItem = {
        id: `notif_${Date.now()}`,
        type: 'ai_job_completed',
        title: 'AI Job Recovered & Completed',
        message: `NEURO AI successfully re-processed and verified optical marks.`,
        timestamp: 'Just now',
        createdAt: new Date().toISOString(),
        isRead: false,
        targetRole: currentRole,
        ctaLabel: 'Review Results',
        actionType: 'open_job',
      };
      setNotifications((prev) => [retryNotif, ...prev]);
    }, 2400);
  };

  const handleCancelJob = (jobId: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? { ...j, state: 'Cancelled', details: 'Task cancelled by user.' }
          : j
      )
    );
  };

  const getPageTitleAndBreadcrumbs = () => {
    switch (currentRole) {
      case 'super_admin':
        if (activeModule === 'audit_logs') {
          return {
            title: 'Academic Audit Trail — Institutional Activity & Governance Logs',
            breadcrumbs: ['Executive Council', 'Academic Audit Trail', 'Dean Karthik Rajan'],
          };
        }
        if (activeModule === 'feature_flags') {
          return {
            title: 'Feature Management — AI & OBE Governance Scope',
            breadcrumbs: ['Executive Council', 'Feature Governance', 'Dean Karthik Rajan'],
          };
        }
        if (activeModule === 'usage_limits') {
          return {
            title: 'Usage Limits & Quota Governance — Multi-Tenant Scope',
            breadcrumbs: ['Executive Council', 'Usage Limits & Quotas', 'Dean Karthik Rajan'],
          };
        }
        if (activeModule === 'po_management') {
          return {
            title: 'Program Outcome (PO) Management & Versioning',
            breadcrumbs: ['Executive Council', 'Program Outcomes (PO)', 'Dean Karthik Rajan'],
          };
        }
        if (activeModule === 'roles_permissions') {
          return {
            title: 'Roles & Permissions — Standard OBE Governance Access Policy',
            breadcrumbs: ['Executive Council', 'Roles & Permissions', 'Dean Karthik Rajan'],
          };
        }
        return {
          title: 'Institutional OBE Governance & Accreditation Overview',
          breadcrumbs: ['Executive Council', 'NBA Tier-1 Governance', 'Dean Karthik Rajan'],
        };
      case 'erp_admin':
        if (activeModule === 'audit_logs') {
          return {
            title: 'Academic Audit Trail & Governance Log Stream',
            breadcrumbs: ['Academic ERP Hub', 'Academic Audit Trail', 'Controller Meena Subramanian'],
          };
        }
        if (activeModule === 'user_management') {
          return {
            title: 'Users — Institutional Stakeholder Management',
            breadcrumbs: ['Academic ERP Hub', 'Users', 'Controller Meena Subramanian'],
          };
        }
        if (activeModule === 'course_offerings') {
          return {
            title: 'Course Offerings & Faculty Assignment — Live Academic Term Delivery',
            breadcrumbs: ['Academic ERP Hub', 'Course Offerings', 'Controller Meena Subramanian'],
          };
        }
        if (activeModule === 'bulk_operations') {
          return {
            title: 'Bulk Ingestion & Operations — Dry Run Validation & Error Diagnostics',
            breadcrumbs: ['Academic ERP Hub', 'Bulk Operations', 'Controller Meena Subramanian'],
          };
        }
        if (activeModule === 'roles_permissions') {
          return {
            title: 'Roles & Permissions — Institutional Governance Access Matrix',
            breadcrumbs: ['Academic ERP Hub', 'Roles & Permissions', 'Controller Meena Subramanian'],
          };
        }
        if (
          activeModule === 'academic_setup' ||
          activeModule === 'courses' ||
          activeModule === 'programmes' ||
          activeModule === 'batches' ||
          activeModule === 'departments' ||
          activeModule === 'psos'
        ) {
          const names: Record<string, string> = {
            academic_setup: 'Academic Setup Master',
            departments: 'Departments Master',
            programmes: 'Programmes & Degrees',
            batches: 'Academic Batches (2023–2030)',
            courses: 'Course Catalog Master (L-T-P-C)',
            psos: 'Program Specific Outcomes (PSOs)',
          };
          return {
            title: `${names[activeModule] || 'Academic Setup'} — R2024 CBCS Autonomous`,
            breadcrumbs: ['Academic ERP Hub', names[activeModule] || 'Academic Setup', 'Controller Meena Subramanian'],
          };
        }
        return {
          title: 'Academic Master Data & Curriculum Schemes (R2024)',
          breadcrumbs: ['Central ERP Hub', 'Curriculum Master', 'Controller Meena S.'],
        };
      case 'course_coordinator':
        if (activeModule === 'my_courses') {
          return {
            title: 'Course Coordinator — My Assigned Courses & Academic Preparation',
            breadcrumbs: ['Course Coordinator', 'My Courses', 'Prof. Arun Kumar'],
          };
        }
        if (activeModule === 'course_workspace') {
          return {
            title: 'CS301 Data Structures — Course Workspace (10 Steps)',
            breadcrumbs: ['Course Coordinator', 'CS301 Data Structures', 'Course Workspace', 'Prof. Arun Kumar'],
          };
        }
        if (activeModule === 'copo_matrix') {
          return {
            title: 'CS301 — CO-PO & PSO Articulation Matrix Studio',
            breadcrumbs: ['Course Coordinator', 'CS301', 'CO-PO Matrix', 'Prof. Arun Kumar'],
          };
        }
        if (activeModule === 'question_bank') {
          return {
            title: 'CS301 — Bloom’s Cognitive Taxonomy Question Bank (68 Questions)',
            breadcrumbs: ['Course Coordinator', 'CS301', 'Question Bank', 'Prof. Arun Kumar'],
          };
        }
        return {
          title: 'Course Coordinator — Academic Workflow Studio',
          breadcrumbs: ['Curriculum Hub', 'CS301 Data Structures', 'Prof. Arun Kumar'],
        };
      case 'course_instructor':
        return {
          title: 'CIA-1 Assessment Blueprint & OCR Marks Ingestion',
          breadcrumbs: ['Continuous Assessment', 'CS3401', 'CIA 1 Review', 'Prof. Priya Selvam'],
        };
      case 'student':
        return {
          title: 'Student OBE Competency & Outcome Portfolio',
          breadcrumbs: ['Student Portal', 'Kavin Raj (24CS1042)', 'Outcome Vectors'],
        };
    }
  };

  // If not authenticated, render the Authentication module
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0B0F19]">
        <AuthModule onLoginSuccess={handleLoginSuccess} initialScreen="login" />
      </div>
    );
  }

  const { title: pageTitle, breadcrumbs } = getPageTitleAndBreadcrumbs();
  const activeJobCount = jobs.filter((j) => j.state === 'Processing' || j.state === 'Queued').length;
  const unreadNotificationCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="min-h-screen bg-[#F8F9FF] editorial-bg text-[#1E293B] flex font-sans antialiased">
      {/* Left Midnight Indigo Sidebar */}
      <Sidebar
        currentRole={currentRole}
        onSelectRole={handleSelectRole}
        activeModule={activeModule}
        onSelectModule={setActiveModule}
        currentUser={currentUser}
        onOpenJobQueue={() => setIsJobQueueOpen(true)}
        onOpenNotifications={() => setIsNotificationDrawerOpen(true)}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenHelp={() => setIsHelpModalOpen(true)}
        activeJobCount={activeJobCount}
        unreadNotificationCount={unreadNotificationCount}
        onSignOut={handleSignOut}
      />

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto min-h-screen">
        {/* Top Header */}
        <Header
          currentRole={currentRole}
          onSelectRole={handleSelectRole}
          pageTitle={pageTitle}
          breadcrumbs={breadcrumbs}
          currentUser={currentUser}
          onOpenExportModal={() => setIsExportModalOpen(true)}
          onOpenJobQueue={() => setIsJobQueueOpen(true)}
          onOpenNotifications={() => setIsNotificationDrawerOpen(true)}
          onOpenProfile={() => setIsProfileModalOpen(true)}
          onOpenHelp={() => setIsHelpModalOpen(true)}
          onOpenSystemStates={() => setIsSystemStatesModalOpen(true)}
          activeJobCount={activeJobCount}
          unreadNotificationCount={unreadNotificationCount}
          onSignOut={handleSignOut}
        />

        {/* Dynamic Workspace Views */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto space-y-6">
          {currentRole === 'super_admin' && (
            <SuperAdminView
              activeModule={activeModule}
              onSelectModule={setActiveModule}
              onOpenExportModal={() => setIsExportModalOpen(true)}
              onTriggerAiJob={handleTriggerNewJob}
            />
          )}

          {currentRole === 'erp_admin' && (
            <ErpAdminView
              activeModule={activeModule}
              onSelectModule={setActiveModule}
              onSelectRole={handleSelectRole}
              onTriggerAiJob={handleTriggerNewJob}
            />
          )}

          {currentRole === 'course_coordinator' && (
            <CourseCoordinatorView
              activeModule={activeModule}
              onSelectModule={setActiveModule}
              onTriggerAiJob={handleTriggerNewJob}
              onOpenExportModal={() => setIsExportModalOpen(true)}
              mcqTests={mcqTests}
              questionBank={questionBank}
              onSaveMcqTest={handleSaveMcqTest}
              onUpdateMcqTestStatus={handleUpdateMcqTestStatus}
              onUpdateScheduleAndActivate={handleUpdateScheduleAndActivate}
            />
          )}

          {currentRole === 'course_instructor' && (
            <CourseInstructorView
              onTriggerAiJob={handleTriggerNewJob}
              onOpenExportModal={() => setIsExportModalOpen(true)}
              mcqTests={mcqTests}
              onUpdateScheduleAndActivate={handleUpdateScheduleAndActivate}
              onUpdateTestStatus={handleUpdateMcqTestStatus}
            />
          )}

          {currentRole === 'student' && (
            <StudentView
              onTriggerAiJob={handleTriggerNewJob}
              onOpenExportModal={() => setIsExportModalOpen(true)}
            />
          )}
        </main>
      </div>

      {/* Modals and Drawers */}
      <NotificationDrawer
        isOpen={isNotificationDrawerOpen}
        onClose={() => setIsNotificationDrawerOpen(false)}
        notifications={notifications}
        currentRole={currentRole}
        onNotificationAction={handleNotificationAction}
        onMarkAsRead={handleMarkAsRead}
        onMarkAllAsRead={handleMarkAllAsRead}
        onDeleteNotification={handleDeleteNotification}
        onSimulateNotification={handleSimulateNotification}
      />

      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        currentUser={currentUser}
        onUpdateProfile={handleUpdateProfile}
        onChangePassword={handleChangePassword}
      />

      <AiJobQueueDrawer
        isOpen={isJobQueueOpen}
        onClose={() => setIsJobQueueOpen(false)}
        jobs={jobs}
        onTriggerNewJob={handleTriggerNewJob}
        onRetryJob={handleRetryJob}
        onCancelJob={handleCancelJob}
        onNavigateToModule={(mod) => {
          setActiveModule(mod);
          setIsJobQueueOpen(false);
        }}
      />

      <ReportExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />

      <HelpHandbookModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
      />

      <SystemStatesShowcaseModal
        isOpen={isSystemStatesModalOpen}
        onClose={() => setIsSystemStatesModalOpen(false)}
      />
    </div>
  );
}

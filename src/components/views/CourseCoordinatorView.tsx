import React, { useState, useEffect } from 'react';
import { MyCoursesList } from '../coordinator/MyCoursesList';
import { CourseWorkspace } from '../coordinator/CourseWorkspace';
import { AssignedCourse } from '../coordinator/types';
import { ASSIGNED_COURSES } from '../coordinator/mockCoordinatorData';
import { McqAssessmentTest, McqTestStatus, TestScheduleConfig } from '../coordinator/mcqAssessment/mcqAssessmentTypes';
import { QuestionBankItem } from '../coordinator/questionBank/questionBankTypes';

interface CourseCoordinatorViewProps {
  activeModule?: string;
  onSelectModule?: (module: string) => void;
  onTriggerAiJob: (title: string, module: string) => void;
  onOpenExportModal: () => void;
  mcqTests?: McqAssessmentTest[];
  questionBank?: QuestionBankItem[];
  onSaveMcqTest?: (test: McqAssessmentTest, generatedQuestions?: QuestionBankItem[]) => void;
  onUpdateMcqTestStatus?: (testId: string, status: McqTestStatus) => void;
  onUpdateScheduleAndActivate?: (
    testId: string,
    schedule: TestScheduleConfig,
    secureCode: string,
    activateNow: boolean
  ) => void;
}

export const CourseCoordinatorView: React.FC<CourseCoordinatorViewProps> = ({
  activeModule = 'my_courses',
  onSelectModule,
  onTriggerAiJob,
  onOpenExportModal,
  mcqTests,
  questionBank,
  onSaveMcqTest,
  onUpdateMcqTestStatus,
  onUpdateScheduleAndActivate,
}) => {
  // Default to CS301 (Lead course for Arun Kumar) or courses list based on activeModule
  const [selectedCourse, setSelectedCourse] = useState<AssignedCourse | null>(null);
  const [viewMode, setViewMode] = useState<'courses_list' | 'workspace'>(
    activeModule === 'course_workspace' || activeModule === 'copo_matrix' || activeModule === 'question_bank'
      ? 'workspace'
      : 'courses_list'
  );

  // Sync with activeModule changes from Sidebar
  useEffect(() => {
    if (activeModule === 'my_courses') {
      setViewMode('courses_list');
    } else if (
      activeModule === 'course_workspace' ||
      activeModule === 'copo_matrix' ||
      activeModule === 'question_bank' ||
      activeModule === 'target_benchmark'
    ) {
      if (!selectedCourse) {
        setSelectedCourse(ASSIGNED_COURSES[0]); // CS301
      }
      setViewMode('workspace');
    }
  }, [activeModule]);

  const handleSelectCourse = (course: AssignedCourse) => {
    setSelectedCourse(course);
    setViewMode('workspace');
    if (onSelectModule) {
      onSelectModule('course_workspace');
    }
    onTriggerAiJob(`Opened Course Workspace for ${course.code} (${course.title})`, 'Workspace Navigation');
  };

  const handleBackToCourses = () => {
    setViewMode('courses_list');
    if (onSelectModule) {
      onSelectModule('my_courses');
    }
  };

  if (viewMode === 'workspace' && (selectedCourse || ASSIGNED_COURSES[0])) {
    return (
      <CourseWorkspace
        initialCourse={selectedCourse || ASSIGNED_COURSES[0]}
        onBackToCourses={handleBackToCourses}
        onTriggerAiJob={onTriggerAiJob}
        onOpenExportModal={onOpenExportModal}
        mcqTests={mcqTests}
        questionBank={questionBank}
        onSaveMcqTest={onSaveMcqTest}
        onUpdateMcqTestStatus={onUpdateMcqTestStatus}
        onUpdateScheduleAndActivate={onUpdateScheduleAndActivate}
      />
    );
  }

  return (
    <MyCoursesList
      onSelectCourse={handleSelectCourse}
      onTriggerAiJob={onTriggerAiJob}
    />
  );
};


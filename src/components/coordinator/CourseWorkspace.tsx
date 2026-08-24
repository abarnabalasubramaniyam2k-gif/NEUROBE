import React, { useState } from 'react';
import {
  ArrowLeft,
  GraduationCap,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ChevronRight,
  Sparkles,
  BookOpen,
  Layers,
  FileCheck2,
  ListTodo,
  FileText,
  Activity,
  Users,
  Calendar,
  Award,
  ChevronDown,
  ExternalLink,
  ShieldCheck,
  UserCheck,
  Zap,
  LayoutGrid,
  AlignJustify
} from 'lucide-react';
import { AssignedCourse, AcademicStepInfo, StepId } from './types';
import { ACADEMIC_STEPS_CS301, ASSIGNED_COURSES } from './mockCoordinatorData';
import { SyllabusStep } from './steps/SyllabusStep';
import { CoPoMappingStep } from './steps/CoPoMappingStep';
import { TopicsStep } from './steps/TopicsStep';
import { PedagogyStep } from './steps/PedagogyStep';
import { LessonPlanStep } from './steps/LessonPlanStep';
import { MaterialsStep } from './steps/MaterialsStep';
import { QuestionBankStep } from './steps/QuestionBankStep';
import { CiaTestsStep } from './steps/CiaTestsStep';
import { TeachingEvaluationStep } from './steps/TeachingEvaluationStep';
import { AttainmentStep } from './steps/AttainmentStep';
import { McqAssessmentTest, McqTestStatus, TestScheduleConfig } from './mcqAssessment/mcqAssessmentTypes';
import { QuestionBankItem } from './questionBank/questionBankTypes';

interface CourseWorkspaceProps {
  initialCourse: AssignedCourse;
  onBackToCourses: () => void;
  onTriggerAiJob?: (title: string, module: string) => void;
  onOpenExportModal?: () => void;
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

export const CourseWorkspace: React.FC<CourseWorkspaceProps> = ({
  initialCourse,
  onBackToCourses,
  onTriggerAiJob,
  onOpenExportModal,
  mcqTests,
  questionBank,
  onSaveMcqTest,
  onUpdateMcqTestStatus,
  onUpdateScheduleAndActivate,
}) => {
  const [course, setCourse] = useState<AssignedCourse>(initialCourse);
  const [activeStepId, setActiveStepId] = useState<StepId>('01_syllabus');
  const [steps, setSteps] = useState<AcademicStepInfo[]>(ACADEMIC_STEPS_CS301);
  const [navLayout, setNavLayout] = useState<'horizontal' | 'vertical'>('horizontal');
  const [isSwitchMenuOpen, setIsSwitchMenuOpen] = useState(false);

  const activeStep = steps.find((s) => s.id === activeStepId) || steps[0];
  const activeStepIndex = steps.findIndex((s) => s.id === activeStepId);

  const handleSelectCourse = (newCourse: AssignedCourse) => {
    setCourse(newCourse);
    setIsSwitchMenuOpen(false);
    onTriggerAiJob?.(`Switched Course Workspace to ${newCourse.code} (${newCourse.title})`, 'Workspace Context');
  };

  const handleNextStep = () => {
    if (activeStepIndex < steps.length - 1) {
      setActiveStepId(steps[activeStepIndex + 1].id);
    }
  };

  const handlePreviousStep = () => {
    if (activeStepIndex > 0) {
      setActiveStepId(steps[activeStepIndex - 1].id);
    }
  };

  const renderStepContent = () => {
    switch (activeStepId) {
      case '01_syllabus':
        return <SyllabusStep course={course} stepInfo={activeStep} onTriggerAiJob={onTriggerAiJob} />;
      case '02_copo_mapping':
        return <CoPoMappingStep course={course} stepInfo={activeStep} onTriggerAiJob={onTriggerAiJob} />;
      case '03_topics':
        return <TopicsStep course={course} stepInfo={activeStep} onTriggerAiJob={onTriggerAiJob} />;
      case '04_pedagogy':
        return <PedagogyStep course={course} stepInfo={activeStep} onTriggerAiJob={onTriggerAiJob} />;
      case '05_lesson_plan':
        return <LessonPlanStep course={course} stepInfo={activeStep} onTriggerAiJob={onTriggerAiJob} />;
      case '06_materials':
        return <MaterialsStep course={course} stepInfo={activeStep} onTriggerAiJob={onTriggerAiJob} />;
      case '07_question_bank':
        return (
          <QuestionBankStep
            course={course}
            stepInfo={activeStep}
            onTriggerAiJob={onTriggerAiJob}
          />
        );
      case '08_cia_tests':
        return (
          <CiaTestsStep
            course={course}
            stepInfo={activeStep}
            onTriggerAiJob={onTriggerAiJob}
            mcqTests={mcqTests}
            questionBank={questionBank}
            onSaveMcqTest={onSaveMcqTest}
            onUpdateMcqTestStatus={onUpdateMcqTestStatus}
            onUpdateScheduleAndActivate={onUpdateScheduleAndActivate}
          />
        );
      case '09_teaching_eval':
        return <TeachingEvaluationStep course={course} stepInfo={activeStep} onTriggerAiJob={onTriggerAiJob} />;
      case '10_attainment':
        return <AttainmentStep course={course} stepInfo={activeStep} onTriggerAiJob={onTriggerAiJob} />;
      default:
        return <SyllabusStep course={course} stepInfo={activeStep} onTriggerAiJob={onTriggerAiJob} />;
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* 1. MANDATED COURSE WORKSPACE HEADER */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-md border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />

        <div className="relative z-10 space-y-4">
          {/* Top Bar: Back Button & Switch Course */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToCourses}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer border border-white/10"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to My Courses</span>
            </button>

            {/* Course Switcher Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsSwitchMenuOpen(!isSwitchMenuOpen)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-200 text-xs font-bold transition-colors cursor-pointer border border-indigo-400/30"
              >
                <span>Switch Course: <strong>{course.code}</strong></span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {isSwitchMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-700 rounded-2xl shadow-xl z-50 p-2 space-y-1">
                  {ASSIGNED_COURSES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleSelectCourse(c)}
                      className={`w-full text-left p-2.5 rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-between ${
                        c.id === course.id
                          ? 'bg-indigo-600 text-white font-bold'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <div>
                        <strong className="block font-bold">{c.code} — {c.title}</strong>
                        <span className="text-[10px] opacity-75 font-mono">{c.programme} • {c.term}</span>
                      </div>
                      {c.id === course.id && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Main Header Content */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1 border-t border-white/10">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-indigo-500/30 text-indigo-200 font-mono font-black text-xs border border-indigo-400/30">
                  {course.code}
                </span>

                {/* Coordinator Arun Kumar badge */}
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-purple-500/20 text-purple-200 text-xs font-bold border border-purple-400/30">
                  <GraduationCap className="w-3.5 h-3.5" />
                  Coordinator: Arun Kumar
                </span>

                {/* Instructor access badge */}
                {course.hasInstructorAccess && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-bold border border-emerald-400/30 shadow-xs">
                    <UserCheck className="w-3.5 h-3.5 text-emerald-300" />
                    Instructor Access Badge Active
                  </span>
                )}
              </div>

              {/* Course Title */}
              <h1 className="text-2xl font-black text-white tracking-tight">
                {course.code} {course.title} — Course Workspace
              </h1>

              {/* Programme / Batch / Term Subtitle (Mandated in Prompt) */}
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 font-medium">
                <span className="flex items-center gap-1">
                  <span className="font-bold text-white">Programme:</span> {course.programme}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span className="font-bold text-white">Batch:</span> {course.batch}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span className="font-bold text-white">Academic Term:</span> {course.term} ({course.academicYear})
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-indigo-400" />
                  <strong className="text-white">{course.studentCount} Students</strong>
                </span>
              </div>
            </div>

            {/* Right Side Quick CTAs */}
            <div className="flex items-center gap-2 self-start lg:self-center shrink-0">
              <button
                type="button"
                onClick={onOpenExportModal}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-2 border border-white/10 transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>NBA SAR Dossier</span>
              </button>

              <div className="bg-white/5 p-1 rounded-xl border border-white/10 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setNavLayout('horizontal')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    navLayout === 'horizontal' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Horizontal Navigation"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setNavLayout('vertical')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    navLayout === 'vertical' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Vertical Navigation"
                >
                  <AlignJustify className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. ACADEMIC STEP NAVIGATION (10 MANDATED STEPS) */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-slate-100 text-xs">
          <span className="font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            10-Step Academic Preparation Lifecycle
          </span>
          <span className="font-mono text-indigo-600 font-bold">
            Step {activeStep.stepNumber} of 10 ({activeStep.shortTitle})
          </span>
        </div>

        {/* STEP BUTTONS: Horizontal Scrollable or Wrap */}
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
          {steps.map((step, idx) => {
            const isActive = step.id === activeStepId;
            const isCompleted = step.status === 'Approved' || step.status === 'Completed';
            const isReview = step.status === 'Review';
            const isDraft = step.status === 'Draft' || step.status === 'In Progress';

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStepId(step.id)}
                className={`p-2.5 rounded-xl border text-left transition-all duration-150 relative flex flex-col justify-between cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xs border-slate-900 ring-2 ring-indigo-500/30'
                    : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span
                    className={`font-mono text-[10px] font-black ${
                      isActive ? 'text-indigo-300' : 'text-slate-400'
                    }`}
                  >
                    {step.stepNumber}
                  </span>

                  {/* Completion Status Indicator */}
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  ) : isReview ? (
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  ) : isDraft ? (
                    <Clock className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-slate-300 shrink-0" />
                  )}
                </div>

                <strong
                  className={`text-xs font-bold block truncate ${
                    isActive ? 'text-white' : 'text-slate-800'
                  }`}
                >
                  {step.shortTitle}
                </strong>

                {/* Status Badge text */}
                <span
                  className={`text-[9px] font-semibold mt-1 block truncate ${
                    isActive
                      ? isCompleted
                        ? 'text-emerald-300'
                        : isReview
                        ? 'text-amber-300'
                        : 'text-indigo-200'
                      : isCompleted
                      ? 'text-emerald-700'
                      : isReview
                      ? 'text-amber-700'
                      : 'text-slate-500'
                  }`}
                >
                  {step.status}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. MANDATED 4-PART ORIENTATION BANNER */}
      {/* "User should always know: where they are, what is complete, what needs review, what next action is required." */}
      <div className="bg-gradient-to-br from-indigo-900/5 via-purple-900/5 to-slate-900/5 p-5 rounded-2xl border border-indigo-100 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-indigo-100/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center shadow-xs">
              {activeStep.stepNumber}
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block">
                Academic Workflow Navigator
              </span>
              <h2 className="text-sm font-black text-slate-900">{activeStep.title}</h2>
            </div>
          </div>

          {/* Step Progress & Direct CTA */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-500 block">Step Completion</span>
              <strong className="text-xs font-black text-indigo-700 font-mono">
                {activeStep.progressPct}% Complete
              </strong>
            </div>

            <button
              type="button"
              onClick={() => {
                onTriggerAiJob?.(`Executing Next Required Action: ${activeStep.nextActionRequired}`, activeStep.title);
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{activeStep.nextActionCtaText}</span>
            </button>
          </div>
        </div>

        {/* 4 Cards: Where You Are | What Is Complete | What Needs Review | What Next Action Is Required */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {/* Card 1: Where you are */}
          <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs space-y-1">
            <div className="flex items-center gap-1.5 text-indigo-600 font-bold">
              <BookOpen className="w-3.5 h-3.5" />
              <span className="uppercase text-[10px] tracking-wider">Where You Are</span>
            </div>
            <p className="text-slate-800 font-medium text-[11px] leading-relaxed">
              {activeStep.whereYouAre}
            </p>
          </div>

          {/* Card 2: What is complete */}
          <div className="p-3.5 rounded-xl bg-white border border-emerald-200/80 shadow-2xs space-y-1">
            <div className="flex items-center gap-1.5 text-emerald-600 font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="uppercase text-[10px] tracking-wider">What Is Complete</span>
            </div>
            <p className="text-slate-800 font-medium text-[11px] leading-relaxed">
              {activeStep.whatIsComplete}
            </p>
          </div>

          {/* Card 3: What needs review */}
          <div className="p-3.5 rounded-xl bg-white border border-amber-200/80 shadow-2xs space-y-1">
            <div className="flex items-center gap-1.5 text-amber-600 font-bold">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span className="uppercase text-[10px] tracking-wider">What Needs Review</span>
            </div>
            <p className="text-slate-800 font-medium text-[11px] leading-relaxed">
              {activeStep.whatNeedsReview}
            </p>
          </div>

          {/* Card 4: What next action is required */}
          <div className="p-3.5 rounded-xl bg-white border border-indigo-300 shadow-2xs space-y-1 ring-1 ring-indigo-500/10">
            <div className="flex items-center gap-1.5 text-indigo-700 font-bold">
              <Zap className="w-3.5 h-3.5" />
              <span className="uppercase text-[10px] tracking-wider">Next Action Required</span>
            </div>
            <p className="text-indigo-950 font-bold text-[11px] leading-relaxed">
              {activeStep.nextActionRequired}
            </p>
          </div>
        </div>
      </div>

      {/* 4. ACTIVE STEP WORKSPACE CONTENT */}
      <div className="transition-all">
        {renderStepContent()}
      </div>

      {/* 5. BOTTOM STEP NAVIGATION CONTROLS */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handlePreviousStep}
          disabled={activeStepIndex === 0}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-colors ${
            activeStepIndex === 0
              ? 'opacity-40 cursor-not-allowed text-slate-400 border-slate-200'
              : 'text-slate-700 border-slate-200 hover:bg-slate-100 cursor-pointer'
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Previous Step</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <span>{steps[activeStepIndex].title}</span>
        </div>

        <button
          type="button"
          onClick={handleNextStep}
          disabled={activeStepIndex === steps.length - 1}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
            activeStepIndex === steps.length - 1
              ? 'opacity-40 cursor-not-allowed bg-slate-100 text-slate-400'
              : 'bg-slate-900 hover:bg-slate-800 text-white cursor-pointer shadow-xs'
          }`}
        >
          <span>Next Step</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

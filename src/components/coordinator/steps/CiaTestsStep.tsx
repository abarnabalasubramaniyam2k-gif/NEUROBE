import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  Plus,
  Layers,
  Award,
  CheckCircle2,
  Clock,
  ChevronRight,
  Printer,
  Eye,
  Sliders,
  History,
  Lock,
  ArrowUpDown,
  BookOpen,
  Calendar,
  AlertCircle,
  BrainCircuit,
  ListOrdered,
  Zap
} from 'lucide-react';
import { AssignedCourse, AcademicStepInfo } from '../types';
import {
  CiaTemplate,
  GeneratedCiaPaper,
  TemplateSlot
} from '../ciaPaper/ciaPaperTypes';
import {
  INITIAL_CIA_TEMPLATES,
  INITIAL_GENERATED_PAPERS
} from '../ciaPaper/mockCiaPaperData';
import { CreateTemplateModal } from '../ciaPaper/CreateTemplateModal';
import { AiCiaGenerationDrawer } from '../ciaPaper/AiCiaGenerationDrawer';
import { GeneratedPaperReviewScreen } from '../ciaPaper/GeneratedPaperReviewScreen';
import { McqAssessmentTest, McqTestStatus } from '../mcqAssessment/mcqAssessmentTypes';
import { INITIAL_MCQ_TESTS } from '../mcqAssessment/mockMcqAssessmentData';
import { McqTestsCoordinatorView } from '../mcqAssessment/McqTestsCoordinatorView';
import { INITIAL_QUESTION_BANK_DATA } from '../questionBank/mockQuestionBankData';
import { QuestionBankItem } from '../questionBank/questionBankTypes';

interface CiaTestsStepProps {
  course: AssignedCourse;
  stepInfo: AcademicStepInfo;
  onTriggerAiJob?: (title: string, module: string) => void;
  mcqTests?: McqAssessmentTest[];
  questionBank?: QuestionBankItem[];
  onSaveMcqTest?: (test: McqAssessmentTest, generatedQuestions?: QuestionBankItem[]) => void;
  onUpdateMcqTestStatus?: (testId: string, status: McqTestStatus) => void;
  onUpdateScheduleAndActivate?: (
    testId: string,
    schedule: any,
    secureCode: string,
    activateNow: boolean
  ) => void;
}

export const CiaTestsStep: React.FC<CiaTestsStepProps> = ({
  course,
  stepInfo,
  onTriggerAiJob,
  mcqTests: propsMcqTests,
  questionBank: propsQuestionBank,
  onSaveMcqTest: propsOnSaveMcqTest,
  onUpdateMcqTestStatus: propsOnUpdateMcqTestStatus,
  onUpdateScheduleAndActivate: propsOnUpdateScheduleAndActivate,
}) => {
  // Assessment Category Mode: MCQ Tests vs CIA Blueprint Papers
  const [assessmentCategory, setAssessmentCategory] = useState<'MCQ_TESTS' | 'CIA_PAPERS'>('MCQ_TESTS');

  // Internal state fallback if props not passed
  const [localMcqTests, setLocalMcqTests] = useState<McqAssessmentTest[]>(INITIAL_MCQ_TESTS);
  const [localQuestionBank, setLocalQuestionBank] = useState<QuestionBankItem[]>(INITIAL_QUESTION_BANK_DATA);

  const tests = propsMcqTests || localMcqTests;
  const questions = propsQuestionBank || localQuestionBank;

  const handleSaveMcqTest = (newTest: McqAssessmentTest, generatedQuestions?: QuestionBankItem[]) => {
    if (propsOnSaveMcqTest) {
      propsOnSaveMcqTest(newTest, generatedQuestions);
    } else {
      setLocalMcqTests((prev) => [newTest, ...prev]);
      if (generatedQuestions && generatedQuestions.length > 0) {
        setLocalQuestionBank((prev) => [...generatedQuestions, ...prev]);
      }
    }
    onTriggerAiJob?.(
      `Saved Assessment Test "${newTest.testName}" (${newTest.status}) with ${newTest.numberOfQuestions} questions`,
      'MCQ Assessment Engine'
    );
  };

  const handleUpdateMcqStatus = (testId: string, status: McqTestStatus) => {
    if (propsOnUpdateMcqTestStatus) {
      propsOnUpdateMcqTestStatus(testId, status);
    } else {
      setLocalMcqTests((prev) =>
        prev.map((t) => (t.id === testId ? { ...t, status } : t))
      );
    }
    onTriggerAiJob?.(`Updated Assessment test (${testId}) status to ${status}`, 'MCQ Assessment Engine');
  };

  const handleUpdateScheduleAndActivate = (
    testId: string,
    schedule: any,
    secureCode: string,
    activateNow: boolean
  ) => {
    if (propsOnUpdateScheduleAndActivate) {
      propsOnUpdateScheduleAndActivate(testId, schedule, secureCode, activateNow);
    } else {
      setLocalMcqTests((prev) =>
        prev.map((t) =>
          t.id === testId
            ? {
                ...t,
                schedule,
                secureTestCode: secureCode,
                status: activateNow ? 'Active' : 'Scheduled',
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
    }
    onTriggerAiJob?.(
      activateNow
        ? `Activated Proctored Live Test with Code: ${secureCode}`
        : `Updated Test Schedule for ${testId}`,
      'Assessment Engine'
    );
  };

  // State for CIA Papers
  const [templates, setTemplates] = useState<CiaTemplate[]>(INITIAL_CIA_TEMPLATES);
  const [papers, setPapers] = useState<GeneratedCiaPaper[]>(INITIAL_GENERATED_PAPERS);
  
  // Navigation / View modes for CIA
  const [viewMode, setViewMode] = useState<'TEMPLATES_LIST' | 'PAPER_REVIEW'>('TEMPLATES_LIST');
  const [selectedTemplate, setSelectedTemplate] = useState<CiaTemplate>(templates[0]);
  const [activePaper, setActivePaper] = useState<GeneratedCiaPaper | null>(papers[0]);

  // Modal / Drawer toggles
  const [isCreateTemplateModalOpen, setIsCreateTemplateModalOpen] = useState(false);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);

  // Stats
  const publishedTemplatesCount = templates.filter((t) => t.status === 'Published').length;
  const approvedPapersCount = papers.filter((p) => p.status === 'Approved' || p.status === 'Finalized (Immutable)').length;

  // Actions
  const handleSaveNewTemplate = (newTemplate: CiaTemplate) => {
    setTemplates([newTemplate, ...templates]);
    setSelectedTemplate(newTemplate);
    onTriggerAiJob?.(`Created CIA Blueprint Template: "${newTemplate.templateName}" for ${course.code}`, 'CIA Blueprint');
  };

  const handleOpenAiGeneration = (template: CiaTemplate) => {
    setSelectedTemplate(template);
    setIsAiDrawerOpen(true);
  };

  const handleExecuteAiGeneration = (payload: {
    template: CiaTemplate;
    difficultyMod: string;
    includeAlternativeChoice: boolean;
    includeMarkingScheme: boolean;
    customPrompt?: string;
  }) => {
    const newPaperId = `paper_${payload.template.id}_${Date.now()}`;
    
    // Generate questions matching the slots
    const generatedQuestions = payload.template.slots.map((slot, index) => {
      const qNum = slot.choiceType?.includes('Either/Or')
        ? `${Math.ceil((index + 1) / 2)} (${slot.choiceType.includes('Choice A') ? 'a' : 'b'}${slot.choiceType.includes('Choice B') ? ' [OR]' : ''})`
        : `${index + 1}`;

      return {
        id: `q_gen_${Date.now()}_${index}`,
        slotId: slot.id,
        section: slot.section,
        questionNumber: qNum,
        questionText: `Synthesize a rigorous ${slot.knowledgeLevel} question addressing: "${slot.topic}". Analyze computational time complexity and outline practical engineering constraints.`,
        coCode: slot.coCode,
        topic: slot.topic,
        knowledgeLevel: slot.knowledgeLevel,
        marks: slot.marks,
        questionType: slot.questionType,
        rubricHint: payload.includeMarkingScheme
          ? `Provide step-by-step mathematical proof (${Math.floor(slot.marks / 2)} marks) and diagrammatic analysis (${Math.ceil(slot.marks / 2)} marks).`
          : undefined,
        explanation: 'Detailed pedagogical solution and model answer key generated according to OBE Bloom criteria.',
        isAiGenerated: true,
        aiConfidence: 98,
        aiModel: 'NEURO-Taxonomy-v4.2-Flash',
        status: 'Draft' as const,
        version: 'v1.0',
        lastModified: new Date().toLocaleString()
      };
    });

    const newPaper: GeneratedCiaPaper = {
      id: newPaperId,
      templateId: payload.template.id,
      templateName: payload.template.templateName,
      paperTitle: `${payload.template.assessmentType} Continuous Internal Assessment Question Paper`,
      courseCode: course.code,
      courseTitle: course.title,
      academicYear: '2026 - 2027 (Odd Semester)',
      semester: 'III Semester B.Tech CSE / IT',
      assessmentType: payload.template.assessmentType,
      version: 'v1.0 (NEURO AI Generated)',
      status: 'Draft',
      totalMarks: payload.template.totalMarks,
      durationMinutes: payload.template.durationMinutes,
      examDate: 'Tentative (COE Cycle 1)',
      isImmutable: false,
      questions: generatedQuestions,
      historyLogs: [
        {
          timestamp: new Date().toLocaleString(),
          action: `Synthesized full CIA Question Paper with NEURO AI (${payload.difficultyMod})`,
          actor: 'NEURO AI Synthesizer'
        }
      ]
    };

    setPapers([newPaper, ...papers]);
    setActivePaper(newPaper);
    setViewMode('PAPER_REVIEW');
    onTriggerAiJob?.(`NEURO AI generated CIA Question Paper from template "${payload.template.templateName}"`, 'CIA Question Paper');
  };

  const handleUpdatePaper = (updatedPaper: GeneratedCiaPaper) => {
    setPapers((prev) =>
      prev.map((p) => (p.id === updatedPaper.id ? updatedPaper : p))
    );
    setActivePaper(updatedPaper);
  };

  const handleOpenPaperReview = (p: GeneratedCiaPaper) => {
    const tmpl = templates.find((t) => t.id === p.templateId) || templates[0];
    setSelectedTemplate(tmpl);
    setActivePaper(p);
    setViewMode('PAPER_REVIEW');
  };

  return (
    <div className="space-y-6">
      {/* Assessment Mode Switcher: MCQ Assessment Workflow vs CIA Descriptive Blueprints */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setAssessmentCategory('MCQ_TESTS');
              setViewMode('TEMPLATES_LIST');
            }}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              assessmentCategory === 'MCQ_TESTS'
                ? 'bg-white text-indigo-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BrainCircuit className="w-4 h-4 text-indigo-600" />
            <span>Continuous MCQ Assessments ({tests.length})</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-indigo-50 text-indigo-700 font-extrabold">
              PART A / PART B Workflow
            </span>
          </button>

          <button
            type="button"
            onClick={() => setAssessmentCategory('CIA_PAPERS')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              assessmentCategory === 'CIA_PAPERS'
                ? 'bg-white text-indigo-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-4 h-4 text-purple-600" />
            <span>CIA Question Paper Blueprints ({templates.length})</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-purple-50 text-purple-700 font-extrabold">
              COE Descriptive Exam
            </span>
          </button>
        </div>

        <div className="text-xs text-slate-500 font-medium px-3">
          Course Scope: <strong className="text-slate-800">{course.code} — {course.title}</strong>
        </div>
      </div>

      {/* Render Selected Assessment Mode */}
      {assessmentCategory === 'MCQ_TESTS' ? (
        <McqTestsCoordinatorView
          courseCode={course.code}
          courseTitle={course.title}
          tests={tests}
          questionBank={questions}
          onSaveTest={handleSaveMcqTest}
          onUpdateTestStatus={handleUpdateMcqStatus}
          onUpdateScheduleAndActivate={handleUpdateScheduleAndActivate}
          onTriggerAiJob={onTriggerAiJob}
        />
      ) : viewMode === 'PAPER_REVIEW' && activePaper ? (
        <GeneratedPaperReviewScreen
          paper={activePaper}
          template={selectedTemplate}
          course={course}
          onUpdatePaper={handleUpdatePaper}
          onBackToTemplates={() => setViewMode('TEMPLATES_LIST')}
          onTriggerAiJob={onTriggerAiJob}
        />
      ) : (
        /* CIA Templates Page */
        <div className="space-y-6">
          {/* Header Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" />
                  Continuous Internal Assessment (CIA) Blueprint Architect
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  Autonomous R2024 & COE Regulations
                </span>
              </div>
              <h2 className="text-lg font-black text-slate-900">
                CIA Question Paper Blueprints & Synthesis — {course.code}
              </h2>
              <p className="text-xs text-slate-500">
                Design NBA-compliant examination templates, assign Course Outcomes & Bloom's criteria, and synthesize complete question papers using NEURO AI.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsCreateTemplateModalOpen(true)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-2 shadow-2xs transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 text-indigo-600" />
                <span>Create Template</span>
              </button>

              <button
                type="button"
                onClick={() => handleOpenAiGeneration(selectedTemplate || templates[0])}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Generate CIA Questions with NEURO AI</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Total CIA Templates
              </span>
              <div className="text-xl font-black text-slate-900 font-mono mt-0.5">
                {templates.length} Active Blueprints
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block">
                Published & Approved
              </span>
              <div className="text-xl font-black text-indigo-700 font-mono mt-0.5">
                {publishedTemplatesCount} Verified
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 block">
                Synthesized Question Papers
              </span>
              <div className="text-xl font-black text-emerald-700 font-mono mt-0.5">
                {papers.length} Papers
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 block">
                Bloom / OBE Calibration
              </span>
              <div className="text-xl font-black text-purple-700 font-mono mt-0.5 flex items-center gap-1.5">
                <CheckCircle2 className="w-5 h-5" />
                100% Invariant
              </div>
            </div>
          </div>

          {/* CIA Templates Table Section */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
              <div>
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-600" />
                  CIA Question Paper Templates
                </h3>
                <p className="text-xs text-slate-500">
                  Select a template to inspect slot configurations, or trigger NEURO AI paper generation.
                </p>
              </div>

              <div className="text-xs font-mono text-slate-500">
                Course: <strong className="text-slate-800">{course.code} ({course.title})</strong>
              </div>
            </div>

            {/* Templates Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3.5 px-4">Template Name</th>
                    <th className="py-3.5 px-4">Course</th>
                    <th className="py-3.5 px-4">Assessment</th>
                    <th className="py-3.5 px-4">Version</th>
                    <th className="py-3.5 px-4">Slots & Marks</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {templates.map((tmpl) => (
                    <tr
                      key={tmpl.id}
                      className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                      onClick={() => setSelectedTemplate(tmpl)}
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {tmpl.templateName}
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                          {tmpl.applicableUnits}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                          {tmpl.courseCode}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-slate-800">
                          {tmpl.assessmentType}
                        </span>
                        <span className="text-[10px] text-slate-400 block font-mono">
                          {tmpl.durationMinutes} Mins
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="font-mono font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
                          {tmpl.version}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-mono font-bold text-slate-900">
                          {tmpl.totalMarks} Marks
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono">
                          {tmpl.slots.length} Defined Slots
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold font-mono border inline-flex items-center gap-1 ${
                          tmpl.status === 'Published'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}>
                          {tmpl.status === 'Published' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                          {tmpl.status}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            onClick={() => handleOpenAiGeneration(tmpl)}
                            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                            <span>Generate Paper</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Synthesized Question Papers Section */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
              <div>
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-600" />
                  Synthesized CIA Question Papers ({papers.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Review generated papers, edit questions, regenerate single items, or print/export official examination sets.
                </p>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {papers.map((paperItem) => (
                <div
                  key={paperItem.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border flex items-center gap-1 ${
                        paperItem.status === 'Approved' || paperItem.status === 'Finalized (Immutable)'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {paperItem.isImmutable ? <Lock className="w-3 h-3 text-emerald-600" /> : <Clock className="w-3 h-3 text-amber-600" />}
                        {paperItem.status}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-500">
                        {paperItem.version}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        Exam: {paperItem.examDate}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900">
                      {paperItem.paperTitle}
                    </h4>

                    <div className="text-xs text-slate-500 font-mono">
                      Template: {paperItem.templateName} • {paperItem.questions.length} Questions • {paperItem.totalMarks} Marks
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenPaperReview(paperItem)}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Review Paper Screen</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Create Template Modal */}
      {isCreateTemplateModalOpen && (
        <CreateTemplateModal
          isOpen={isCreateTemplateModalOpen}
          onClose={() => setIsCreateTemplateModalOpen(false)}
          course={course}
          onSaveTemplate={handleSaveNewTemplate}
          onGenerateImmediately={(t) => handleOpenAiGeneration(t)}
        />
      )}

      {/* AI CIA Generation Drawer */}
      {isAiDrawerOpen && selectedTemplate && (
        <AiCiaGenerationDrawer
          isOpen={isAiDrawerOpen}
          onClose={() => setIsAiDrawerOpen(false)}
          template={selectedTemplate}
          course={course}
          onGeneratePaper={handleExecuteAiGeneration}
        />
      )}
    </div>
  );
};

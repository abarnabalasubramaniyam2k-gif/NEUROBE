import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Sliders,
  Layers,
  BookOpen,
  FileCheck,
  BrainCircuit,
  HelpCircle,
  Plus,
  RefreshCw,
  ArrowRight,
  ShieldCheck,
  Check,
  AlertCircle
} from 'lucide-react';
import { BloomKnowledgeLevel } from '../topicTypes';
import { QuestionBankItem } from '../questionBank/questionBankTypes';
import {
  McqAssessmentTest,
  KnowledgeRatioConfig,
  QuestionValidationResult
} from './mcqAssessmentTypes';
import {
  MOCK_UNIT_CONSTRAINTS,
  MOCK_TOPIC_CONSTRAINTS,
  generateSecureTestCode
} from './mockMcqAssessmentData';
import { validateTestQuestionAvailability } from './testValidationHelper';

interface CreateMcqTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseCode: string;
  courseTitle: string;
  questionBank: QuestionBankItem[];
  onSaveTest: (test: McqAssessmentTest, generatedQuestions?: QuestionBankItem[]) => void;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const CreateMcqTestModal: React.FC<CreateMcqTestModalProps> = ({
  isOpen,
  onClose,
  courseCode,
  courseTitle,
  questionBank,
  onSaveTest,
  onTriggerAiJob,
}) => {
  // Form fields
  const [testName, setTestName] = useState('Continuous MCQ Assessment 1 — Linear & Tree Structures');
  const [numberOfQuestions, setNumberOfQuestions] = useState<number>(20);
  const [marksPerQuestion, setMarksPerQuestion] = useState<number>(2);
  const [instructions, setInstructions] = useState(
    'All questions are mandatory. Select the single best answer for each question. No negative marking.'
  );

  // Knowledge Level Ratio
  const [knowledgeRatio, setKnowledgeRatio] = useState<KnowledgeRatioConfig>({
    k1k2RememberUnderstand: 30,
    k3Apply: 40,
    k4Analyze: 25,
    k5k6EvaluateCreate: 5,
  });

  // Unit constraints (selected unit numbers)
  const [selectedUnits, setSelectedUnits] = useState<number[]>([1, 2]);

  // Topic constraints
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    'Stack Applications: Infix to Postfix & Evaluation',
    'Circular Queue vs Linear Queue Array Boundary',
    'AVL Tree Rotations & Height Balance Factor',
    'BST Successor and Predecessor in Inorder Walk',
  ]);

  // Question source
  const [questionSource, setQuestionSource] = useState<'approved_bank' | 'generate_missing_neuro_ai'>('approved_bank');

  // AI Generation in-progress state
  const [isGeneratingAiQuestions, setIsGeneratingAiQuestions] = useState(false);
  const [aiGeneratedQuestions, setAiGeneratedQuestions] = useState<QuestionBankItem[]>([]);
  const [activeConstraintTab, setActiveConstraintTab] = useState<'ratios' | 'units' | 'topics'>('ratios');

  // Combined pool = questionBank + newly generated
  const currentPool = useMemo(() => {
    return [...questionBank, ...aiGeneratedQuestions];
  }, [questionBank, aiGeneratedQuestions]);

  // Validation
  const validation: QuestionValidationResult = useMemo(() => {
    return validateTestQuestionAvailability(
      currentPool,
      courseCode,
      numberOfQuestions,
      selectedUnits,
      selectedTopics,
      knowledgeRatio
    );
  }, [currentPool, courseCode, numberOfQuestions, selectedUnits, selectedTopics, knowledgeRatio]);

  const totalRatio =
    knowledgeRatio.k1k2RememberUnderstand +
    knowledgeRatio.k3Apply +
    knowledgeRatio.k4Analyze +
    knowledgeRatio.k5k6EvaluateCreate;

  const handleRatioChange = (key: keyof KnowledgeRatioConfig, value: number) => {
    setKnowledgeRatio((prev) => ({
      ...prev,
      [key]: Math.max(0, Math.min(100, value)),
    }));
  };

  const handleToggleUnit = (unitNum: number) => {
    setSelectedUnits((prev) =>
      prev.includes(unitNum) ? prev.filter((u) => u !== unitNum) : [...prev, unitNum]
    );
  };

  const handleToggleTopic = (topicName: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topicName) ? prev.filter((t) => t !== topicName) : [...prev, topicName]
    );
  };

  // AI Generation for Missing Questions
  const handleGenerateMissingWithAi = () => {
    setIsGeneratingAiQuestions(true);
    onTriggerAiJob?.(
      `Synthesizing ${validation.deficitCount || 8} missing Bloom's calibrated MCQ items for ${courseCode} (${testName})`,
      'MCQ Assessment Engine'
    );

    setTimeout(() => {
      const neededCount = Math.max(validation.deficitCount, 8);
      const newItems: QuestionBankItem[] = [];

      for (let i = 0; i < neededCount; i++) {
        const unit = selectedUnits[i % selectedUnits.length] || 1;
        const topic = selectedTopics[i % selectedTopics.length] || 'Linear Data Structures Applications';
        const kLevels: BloomKnowledgeLevel[] = ['K3 Apply', 'K4 Analyze', 'K2 Understand'];
        const kLevel = kLevels[i % kLevels.length];

        newItems.push({
          id: `qb_gen_mcq_${Date.now()}_${i + 1}`,
          qNo: `Q${150 + i}`,
          courseCode,
          courseTitle,
          unit,
          unitTitle: `Unit ${unit}: Core Data Structures`,
          topic,
          coCode: `CO${unit}`,
          knowledgeLevel: kLevel,
          type: 'MCQ',
          marks: marksPerQuestion,
          questionText: `[AI Synthesized] In the context of ${topic}, analyze which asymptotic operation bound holds under worst-case insertion and rebalancing sequences?`,
          options: [
            { key: 'A', text: 'O(log n) worst-case time with O(1) auxiliary rotational space', isCorrect: true, distractorRationale: 'Correct standard logarithmic balance guarantee.' },
            { key: 'B', text: 'O(n) linear degenerate search cost due to unamortized chains', isCorrect: false, distractorRationale: 'Incorrect: balance factor invariants prevent O(n) degeneration.' },
            { key: 'C', text: 'O(1) strict amortized bound without pointer tree updates', isCorrect: false, distractorRationale: 'Incorrect: pointer updates require logarithmic propagation.' },
            { key: 'D', text: 'O(n log n) recursive post-order stack allocation', isCorrect: false, distractorRationale: 'Incorrect: space is bounded by tree height O(log n).' },
          ],
          correctAnswer: 'A',
          explanation: `Theoretical derivation confirms that ${topic} under rigorous cognitive Bloom Level ${kLevel} maintains strict logarithmic height balancing and structural invariance.`,
          source: 'NEURO AI Synthesizer (Gemini 2.5)',
          status: 'Approved', // Generated questions enter Question Bank as Approved for test use
          version: 'v1.0-ai',
          aiConfidence: 98,
          aiSuggested: true,
          modelSignature: 'NEURO-MCQ-Gen-v2.5',
          createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          lastModified: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          reviewedBy: 'NEURO AI Auto-Validator',
          approvedBy: 'Arun Kumar (Course Coordinator)',
          approvedAt: 'Just now',
          isEligibleForTest: true,
          timesUsedInAssessments: 1,
        });
      }

      setAiGeneratedQuestions((prev) => [...prev, ...newItems]);
      setIsGeneratingAiQuestions(false);
      setQuestionSource('generate_missing_neuro_ai');
    }, 1800);
  };

  const handleSave = (statusToSave: 'Draft' | 'Scheduled') => {
    if (!testName.trim()) return;

    const secureCode = generateSecureTestCode('DS');
    const newTest: McqAssessmentTest = {
      id: `test_mcq_${Date.now()}`,
      testCode: `MCQ-${courseCode}-${new Date().getFullYear()}-T${Math.floor(Math.random() * 900 + 100)}`,
      secureTestCode: secureCode,
      testName: testName.trim(),
      courseCode,
      courseTitle,
      department: 'Computer Science and Engineering',
      batch: 'Batch 2024–2028 (Semester 4 - Section A & B)',
      numberOfQuestions,
      totalMarks: numberOfQuestions * marksPerQuestion,
      marksPerQuestion,
      knowledgeRatio,
      unitConstraints: selectedUnits,
      topicConstraints: selectedTopics,
      questionSource,
      status: statusToSave,
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      updatedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      createdBy: 'Arun Kumar (Course Coordinator)',
      approvedBy: statusToSave === 'Scheduled' ? 'Arun Kumar (Course Coordinator)' : undefined,
      approvalDate: statusToSave === 'Scheduled' ? 'Approved & Ready for Instructor' : undefined,
      isApprovedForInstructor: statusToSave === 'Scheduled',
      version: 'v1.0',
      instructions,
      questionIds: currentPool.slice(0, numberOfQuestions).map((q) => q.id),
      eligibleStudentsCount: 68,
      schedule: {
        startDate: '2026-03-02',
        startTime: '10:00',
        endDate: '2026-03-02',
        endTime: '11:15',
        durationMinutes: 45,
        timezone: 'IST (UTC+05:30)',
        scheduledWindowText: 'Mar 02, 2026 10:00 AM — 11:15 AM (45m attempt)',
      },
    };

    onSaveTest(newTest, aiGeneratedQuestions);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-tight">Create MCQ Assessment Test</h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 uppercase">
                  Coordinator Studio
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Configure cognitive ratios, unit quotas, topic filters, and validate question pool sufficiency.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50/50">
          {/* Section 1: Basic Test Metadata */}
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-indigo-600" />
              1. Assessment Specification & Scope
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Test Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={testName}
                  onChange={(e) => setTestName(e.target.value)}
                  placeholder="e.g., Continuous MCQ Assessment 1 — Linear & Tree Structures"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-slate-800 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Course Code & Title
                </label>
                <div className="px-3.5 py-2 text-sm bg-slate-100 border border-slate-200 rounded-xl text-slate-700 font-semibold flex items-center justify-between">
                  <span>{courseCode} — {courseTitle}</span>
                  <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-lg">R2024 CBCS</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Number of Questions <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  min={5}
                  max={100}
                  value={numberOfQuestions}
                  onChange={(e) => setNumberOfQuestions(Math.max(5, parseInt(e.target.value) || 5))}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Marks per Question
                </label>
                <select
                  value={marksPerQuestion}
                  onChange={(e) => setMarksPerQuestion(Number(e.target.value))}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800"
                >
                  <option value={1}>1 Mark (Rapid Quiz)</option>
                  <option value={2}>2 Marks (Standard MCQ)</option>
                  <option value={4}>4 Marks (Analytical / Code Analysis)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Calculated Total Marks
                </label>
                <div className="px-3.5 py-2 text-sm bg-indigo-50/80 border border-indigo-100 rounded-xl text-indigo-900 font-bold flex items-center justify-between">
                  <span>{numberOfQuestions * marksPerQuestion} Marks</span>
                  <span className="text-xs text-indigo-600 font-normal">({numberOfQuestions} Qs × {marksPerQuestion}M)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Knowledge-Level Ratio & Constraints Tabs */}
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <Sliders className="w-4 h-4 text-indigo-600" />
                2. Cognitive Distribution & Assessment Boundaries
              </h3>

              {/* Tabs */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setActiveConstraintTab('ratios')}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    activeConstraintTab === 'ratios'
                      ? 'bg-white text-indigo-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Knowledge-Level Ratio
                </button>
                <button
                  type="button"
                  onClick={() => setActiveConstraintTab('units')}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    activeConstraintTab === 'units'
                      ? 'bg-white text-indigo-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Unit Constraints ({selectedUnits.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveConstraintTab('topics')}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    activeConstraintTab === 'topics'
                      ? 'bg-white text-indigo-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Topic Constraints ({selectedTopics.length})
                </button>
              </div>
            </div>

            {/* Tab 1: Knowledge Ratio */}
            {activeConstraintTab === 'ratios' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span>Distribute target Bloom’s cognitive weights across the assessment:</span>
                  <span
                    className={`font-bold px-2 py-0.5 rounded-md ${
                      totalRatio === 100
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    Total: {totalRatio}% {totalRatio !== 100 && '(Must equal 100%)'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* K1/K2 */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-slate-700">K1 / K2 Remember & Understand</span>
                      <span className="text-xs font-extrabold text-indigo-700">{knowledgeRatio.k1k2RememberUnderstand}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={knowledgeRatio.k1k2RememberUnderstand}
                      onChange={(e) => handleRatioChange('k1k2RememberUnderstand', Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                    <div className="text-[11px] text-slate-500 mt-1">
                      Target: ~{Math.round((knowledgeRatio.k1k2RememberUnderstand / 100) * numberOfQuestions)} Questions
                    </div>
                  </div>

                  {/* K3 */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-slate-700">K3 Apply (Practical Algorithms)</span>
                      <span className="text-xs font-extrabold text-emerald-700">{knowledgeRatio.k3Apply}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={knowledgeRatio.k3Apply}
                      onChange={(e) => handleRatioChange('k3Apply', Number(e.target.value))}
                      className="w-full accent-emerald-600 cursor-pointer"
                    />
                    <div className="text-[11px] text-slate-500 mt-1">
                      Target: ~{Math.round((knowledgeRatio.k3Apply / 100) * numberOfQuestions)} Questions
                    </div>
                  </div>

                  {/* K4 */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-slate-700">K4 Analyze (Complexity & Invariants)</span>
                      <span className="text-xs font-extrabold text-amber-700">{knowledgeRatio.k4Analyze}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={knowledgeRatio.k4Analyze}
                      onChange={(e) => handleRatioChange('k4Analyze', Number(e.target.value))}
                      className="w-full accent-amber-600 cursor-pointer"
                    />
                    <div className="text-[11px] text-slate-500 mt-1">
                      Target: ~{Math.round((knowledgeRatio.k4Analyze / 100) * numberOfQuestions)} Questions
                    </div>
                  </div>

                  {/* K5/K6 */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-slate-700">K5 / K6 Evaluate & Synthesize</span>
                      <span className="text-xs font-extrabold text-purple-700">{knowledgeRatio.k5k6EvaluateCreate}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={knowledgeRatio.k5k6EvaluateCreate}
                      onChange={(e) => handleRatioChange('k5k6EvaluateCreate', Number(e.target.value))}
                      className="w-full accent-purple-600 cursor-pointer"
                    />
                    <div className="text-[11px] text-slate-500 mt-1">
                      Target: ~{Math.round((knowledgeRatio.k5k6EvaluateCreate / 100) * numberOfQuestions)} Questions
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Unit Constraints */}
            {activeConstraintTab === 'units' && (
              <div className="space-y-3 animate-fadeIn">
                <div className="text-xs text-slate-600 mb-2">
                  Select which syllabus units are included in this assessment:
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {MOCK_UNIT_CONSTRAINTS.map((unit) => {
                    const isSelected = selectedUnits.includes(unit.unit);
                    return (
                      <div
                        key={unit.unit}
                        onClick={() => handleToggleUnit(unit.unit)}
                        className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-indigo-50/70 border-indigo-300 shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300 opacity-70'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold ${
                              isSelected ? 'bg-indigo-600 text-white' : 'border border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5" />}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-800">
                              Unit {unit.unit}: {unit.unitTitle}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              Mapped to {unit.coCode} • {unit.availableCount} approved questions in bank
                            </div>
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold text-indigo-700 bg-white px-2.5 py-1 rounded-lg border border-indigo-100">
                          {unit.coCode}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab 3: Topic Constraints */}
            {activeConstraintTab === 'topics' && (
              <div className="space-y-3 animate-fadeIn">
                <div className="text-xs text-slate-600 mb-2">
                  Fine-grain topic filters (matching questions will be drawn from these topics):
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                  {MOCK_TOPIC_CONSTRAINTS.filter((t) => selectedUnits.includes(t.unit)).map((topic) => {
                    const isSelected = selectedTopics.includes(topic.topic);
                    return (
                      <div
                        key={topic.id}
                        onClick={() => handleToggleTopic(topic.topic)}
                        className={`p-2.5 rounded-xl border flex items-start gap-2.5 cursor-pointer text-left transition-all ${
                          isSelected
                            ? 'bg-indigo-50/80 border-indigo-300'
                            : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 mt-0.5 rounded-md flex items-center justify-center text-xs font-bold shrink-0 ${
                            isSelected ? 'bg-indigo-600 text-white' : 'border border-slate-300 bg-white'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" />}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-800 leading-snug line-clamp-2">
                            {topic.topic}
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            Unit {topic.unit} • {topic.coCode} • {topic.availableQuestionsCount} Qs
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Section 3: Question Source & Pre-generation Validation */}
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-indigo-600" />
              3. Question Source & Pre-Generation Eligibility Validation
            </h3>

            {/* Question Source Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                className={`p-3.5 rounded-xl border cursor-pointer flex items-start gap-3 transition-all ${
                  questionSource === 'approved_bank'
                    ? 'bg-indigo-50/70 border-indigo-300 ring-2 ring-indigo-500/20'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="questionSource"
                  checked={questionSource === 'approved_bank'}
                  onChange={() => setQuestionSource('approved_bank')}
                  className="mt-0.5 accent-indigo-600"
                />
                <div>
                  <div className="text-xs font-bold text-slate-900">Use Approved Question Bank</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Draw strictly from coordinator-reviewed & approved questions in the repository pool.
                  </div>
                </div>
              </label>

              <label
                className={`p-3.5 rounded-xl border cursor-pointer flex items-start gap-3 transition-all ${
                  questionSource === 'generate_missing_neuro_ai'
                    ? 'bg-purple-50/70 border-purple-300 ring-2 ring-purple-500/20'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="questionSource"
                  checked={questionSource === 'generate_missing_neuro_ai'}
                  onChange={() => setQuestionSource('generate_missing_neuro_ai')}
                  className="mt-0.5 accent-purple-600"
                />
                <div>
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <span>Generate Missing Questions with NEURO AI</span>
                    <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Synthesize missing Bloom-calibrated items. Generated items automatically enter Question Bank before test use.
                  </div>
                </div>
              </label>
            </div>

            {/* PRE-GENERATION VALIDATION DISPLAY */}
            <div
              className={`p-4 rounded-xl border transition-all ${
                validation.isSufficient
                  ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50/90 border-amber-300 text-amber-950'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      validation.isSufficient ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
                    }`}
                  >
                    {validation.isSufficient ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="text-xs uppercase font-extrabold tracking-wider opacity-80">
                      Pool Validation Result
                    </div>
                    {/* MANDATED ERROR PATTERN */}
                    <div className="text-base font-extrabold tracking-tight mt-0.5">
                      {validation.summaryMessage}
                    </div>
                    <div className="text-xs mt-1 text-slate-700">
                      {validation.isSufficient
                        ? 'All unit, topic, and cognitive ratio criteria are satisfied by the current approved pool.'
                        : 'Exact unmet constraints are listed below. You can modify constraints or generate missing questions with NEURO AI.'}
                    </div>
                  </div>
                </div>

                {/* ACTION BUTTONS ON DEFICIT */}
                {!validation.isSufficient && (
                  <div className="flex flex-wrap items-center gap-2 mt-1 sm:mt-0">
                    <button
                      type="button"
                      onClick={() => setActiveConstraintTab('units')}
                      className="px-3 py-1.5 text-xs font-bold bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl shadow-2xs transition-colors cursor-pointer"
                    >
                      Modify Constraints
                    </button>
                    <button
                      type="button"
                      disabled={isGeneratingAiQuestions}
                      onClick={handleGenerateMissingWithAi}
                      className="px-3.5 py-1.5 text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl shadow-xs inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      {isGeneratingAiQuestions ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Synthesizing ({validation.deficitCount})...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                          <span>Generate Missing with NEURO AI</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {/* EXACT UNMET CONSTRAINTS BREAKDOWN */}
              {!validation.isSufficient && validation.unmetConstraints.length > 0 && (
                <div className="mt-3.5 pt-3.5 border-t border-amber-200/80 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-900">
                    Exact Unmet Constraints Breakdown:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {validation.unmetConstraints.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 bg-white/80 rounded-lg border border-amber-200 text-xs flex items-center justify-between"
                      >
                        <div>
                          <span className="font-bold text-slate-800">{item.label}</span>
                          <p className="text-[11px] text-slate-600">{item.remediationTip}</p>
                        </div>
                        <div className="text-right shrink-0 ml-2">
                          <span className="text-rose-700 font-extrabold bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                            Deficit: -{item.deficit}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Newly Generated Questions Confirmation Badge */}
              {aiGeneratedQuestions.length > 0 && (
                <div className="mt-3 p-2.5 bg-emerald-100/80 rounded-lg border border-emerald-300 text-xs text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>
                    Successfully synthesized <strong>{aiGeneratedQuestions.length} new Bloom-calibrated MCQ items</strong>.
                    These items have been deposited into the <strong>Question Bank</strong> and are now available for test inclusion.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSave('Draft')}
              className="px-4 py-2 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-xl transition-colors cursor-pointer"
            >
              Save Test Draft
            </button>

            <button
              type="button"
              disabled={!validation.isSufficient || totalRatio !== 100}
              onClick={() => handleSave('Scheduled')}
              className="px-5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Approve & Release to Instructor</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

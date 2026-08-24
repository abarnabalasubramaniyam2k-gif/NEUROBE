import React, { useState } from 'react';
import {
  X,
  PlusCircle,
  CheckCircle2,
  BookOpen,
  Award,
  Layers,
  HelpCircle,
  Save,
  Check
} from 'lucide-react';
import { QuestionBankItem, QuestionType, McqOption, QuestionLifecycleStatus } from './questionBankTypes';
import { BloomKnowledgeLevel, BLOOM_KNOWLEDGE_LEVELS } from '../topicTypes';

interface ManualQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (question: QuestionBankItem) => void;
  courseCode: string;
  courseTitle: string;
  editingQuestion?: QuestionBankItem | null;
}

export const ManualQuestionModal: React.FC<ManualQuestionModalProps> = ({
  isOpen,
  onClose,
  onSave,
  courseCode,
  courseTitle,
  editingQuestion,
}) => {
  const [qNo, setQNo] = useState(editingQuestion?.qNo || 'Q' + Math.floor(100 + Math.random() * 900));
  const [unit, setUnit] = useState<number>(editingQuestion?.unit || 2);
  const [topic, setTopic] = useState(editingQuestion?.topic || 'AVL Tree Rotations & Height Balance Factor');
  const [coCode, setCoCode] = useState(editingQuestion?.coCode || 'CO2');
  const [knowledgeLevel, setKnowledgeLevel] = useState<BloomKnowledgeLevel>(
    editingQuestion?.knowledgeLevel || 'K4 Analyze'
  );
  const [type, setType] = useState<QuestionType>(editingQuestion?.type || 'MCQ');
  const [marks, setMarks] = useState<number>(editingQuestion?.marks || 2);
  const [questionText, setQuestionText] = useState(editingQuestion?.questionText || '');
  const [codeSnippet, setCodeSnippet] = useState(editingQuestion?.codeSnippet || '');
  
  // MCQ Options
  const [options, setOptions] = useState<McqOption[]>(
    editingQuestion?.options || [
      { key: 'A', text: '', isCorrect: true, distractorRationale: '' },
      { key: 'B', text: '', isCorrect: false, distractorRationale: '' },
      { key: 'C', text: '', isCorrect: false, distractorRationale: '' },
      { key: 'D', text: '', isCorrect: false, distractorRationale: '' },
    ]
  );
  
  const [explanation, setExplanation] = useState(editingQuestion?.explanation || '');
  const [rubricHint, setRubricHint] = useState(editingQuestion?.rubricHint || '');
  const [status, setStatus] = useState<QuestionLifecycleStatus>(editingQuestion?.status || 'Draft');

  if (!isOpen) return null;

  const handleOptionTextChange = (key: 'A' | 'B' | 'C' | 'D', text: string) => {
    setOptions((prev) => prev.map((o) => (o.key === key ? { ...o, text } : o)));
  };

  const handleSetCorrectOption = (key: 'A' | 'B' | 'C' | 'D') => {
    setOptions((prev) => prev.map((o) => ({ ...o, isCorrect: o.key === key })));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;

    const correctOpt = options.find((o) => o.isCorrect)?.key || 'A';

    const newQuestion: QuestionBankItem = {
      id: editingQuestion?.id || 'qb_' + Date.now(),
      qNo,
      courseCode,
      courseTitle,
      unit,
      unitTitle: `Unit ${unit}`,
      topic,
      coCode,
      knowledgeLevel,
      type,
      marks,
      questionText,
      codeSnippet: codeSnippet.trim() ? codeSnippet : undefined,
      options: type === 'MCQ' ? options : undefined,
      correctAnswer: type === 'MCQ' ? correctOpt : undefined,
      explanation,
      rubricHint: rubricHint.trim() ? rubricHint : undefined,
      source: editingQuestion?.source || 'Manual Entry - Course Coordinator',
      status,
      version: editingQuestion ? 'v' + (parseFloat(editingQuestion.version.replace('v', '')) + 0.1).toFixed(1) : 'v1.0',
      createdAt: editingQuestion?.createdAt || new Date().toLocaleString(),
      lastModified: new Date().toLocaleString(),
      isEligibleForTest: status === 'Approved',
      timesUsedInAssessments: editingQuestion?.timesUsedInAssessments || 0,
    };

    onSave(newQuestion);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
          <div className="space-y-0.5">
            <h2 className="text-base font-black">
              {editingQuestion ? `Edit Question ${editingQuestion.qNo}` : `Author Manual Question — ${courseCode}`}
            </h2>
            <p className="text-xs text-slate-300">
              Configure curriculum outcome alignments, Bloom taxonomy levels, and step-wise marking rubrics.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
          {/* Row 1: Q-Code, Unit, CO, Bloom, Type, Marks */}
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Q-Code</label>
              <input
                type="text"
                value={qNo}
                onChange={(e) => setQNo(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Unit</label>
              <select
                value={unit}
                onChange={(e) => setUnit(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
              >
                {[1, 2, 3, 4, 5].map((u) => (
                  <option key={u} value={u}>
                    Unit {u}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">CO Code</label>
              <select
                value={coCode}
                onChange={(e) => setCoCode(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-indigo-700"
              >
                {['CO1', 'CO2', 'CO3', 'CO4', 'CO5', 'CO6'].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Knowledge Level</label>
              <select
                value={knowledgeLevel}
                onChange={(e) => setKnowledgeLevel(e.target.value as BloomKnowledgeLevel)}
                className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
              >
                {BLOOM_KNOWLEDGE_LEVELS.map((b) => (
                  <option key={b.level} value={b.level}>
                    {b.level}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as QuestionType)}
                className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-purple-700"
              >
                <option value="MCQ">MCQ</option>
                <option value="Short Answer">Short Answer</option>
                <option value="Descriptive">Descriptive</option>
                <option value="Code Analysis">Code Analysis</option>
                <option value="Numerical Problem">Numerical</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Marks</label>
              <input
                type="number"
                min={1}
                max={20}
                value={marks}
                onChange={(e) => setMarks(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold text-amber-800"
              />
            </div>
          </div>

          {/* Topic Title */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Topic Title</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Infix to Postfix, AVL Double Rotations, B-Tree Splitting"
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-medium"
            />
          </div>

          {/* Question Text */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Question Statement *</label>
            <textarea
              rows={3}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              required
              placeholder="Enter the complete question prompt with analytical context..."
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 leading-relaxed"
            />
          </div>

          {/* Code Snippet (Optional) */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700 flex items-center justify-between">
              <span>Code Snippet (Optional)</span>
              <span className="text-[11px] text-slate-400 font-mono">C++ / Java / Algorithm</span>
            </label>
            <textarea
              rows={3}
              value={codeSnippet}
              onChange={(e) => setCodeSnippet(e.target.value)}
              placeholder="Optional source code snippet for code analysis or debugging questions..."
              className="w-full p-3 bg-slate-900 text-slate-100 font-mono text-xs rounded-xl border border-slate-800 focus:outline-none"
            />
          </div>

          {/* If MCQ, Option Fields A, B, C, D */}
          {type === 'MCQ' && (
            <div className="space-y-2 p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
              <label className="font-bold text-slate-800 block text-xs">
                MCQ Options (Select the radio button for the Correct Answer):
              </label>
              <div className="space-y-2">
                {options.map((opt) => (
                  <div key={opt.key} className="flex items-center gap-2">
                    <label className="flex items-center gap-1.5 font-bold cursor-pointer shrink-0">
                      <input
                        type="radio"
                        name="correctOption"
                        checked={opt.isCorrect}
                        onChange={() => handleSetCorrectOption(opt.key)}
                        className="text-emerald-600 focus:ring-emerald-500 w-4 h-4 cursor-pointer"
                      />
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs ${
                          opt.isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {opt.key}
                      </span>
                    </label>
                    <input
                      type="text"
                      value={opt.text}
                      onChange={(e) => handleOptionTextChange(opt.key, e.target.value)}
                      placeholder={`Enter text for Option ${opt.key}...`}
                      className={`flex-1 px-3 py-1.5 bg-white border rounded-lg text-xs ${
                        opt.isCorrect ? 'border-emerald-300 ring-1 ring-emerald-500/20' : 'border-slate-200'
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Explanation / Rationale */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Detailed Rationale &amp; Proof Explanation</label>
            <textarea
              rows={2}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="Step-by-step mathematical or algorithmic derivation..."
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900"
            />
          </div>

          {/* Rubric / Scoring Hint for Descriptive */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Scoring Rubric Hint (Optional)</label>
            <input
              type="text"
              value={rubricHint}
              onChange={(e) => setRubricHint(e.target.value)}
              placeholder="e.g. 2 marks for state diagram, 4 marks for traceback table, 4 marks for complexity proof"
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
            />
          </div>

          {/* Lifecycle Status Selector */}
          <div className="space-y-1 pt-2 border-t border-slate-100">
            <label className="font-bold text-slate-700">Initial Lifecycle Status</label>
            <div className="flex flex-wrap gap-2">
              {(['Draft', 'Reviewed', 'Approved'] as QuestionLifecycleStatus[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatus(s)}
                  className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all cursor-pointer border ${
                    status === s
                      ? s === 'Approved'
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                        : 'bg-slate-900 text-white border-slate-800'
                      : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {s === 'Approved' ? '✓ Approved (Test-Ready)' : s}
                </button>
              ))}
            </div>
          </div>
        </form>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{editingQuestion ? 'Update Question' : 'Save to Question Bank'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

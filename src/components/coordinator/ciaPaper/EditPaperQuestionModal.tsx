import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Save,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Code2,
  Trash2,
  Plus
} from 'lucide-react';
import { GeneratedPaperQuestion } from './ciaPaperTypes';
import { BloomKnowledgeLevel } from '../topicTypes';
import { QuestionType } from '../questionBank/questionBankTypes';

interface EditPaperQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  question: GeneratedPaperQuestion;
  onSave: (updatedQuestion: GeneratedPaperQuestion) => void;
  onRegenerateSingle: (question: GeneratedPaperQuestion) => void;
}

const BLOOM_LEVELS: BloomKnowledgeLevel[] = [
  'K1 Remember',
  'K2 Understand',
  'K3 Apply',
  'K4 Analyze',
  'K5 Evaluate',
  'K6 Create'
];

const QUESTION_TYPES: QuestionType[] = [
  'MCQ',
  'Short Answer',
  'Descriptive',
  'Code Analysis',
  'Numerical Problem'
];

export const EditPaperQuestionModal: React.FC<EditPaperQuestionModalProps> = ({
  isOpen,
  onClose,
  question,
  onSave,
  onRegenerateSingle
}) => {
  const [questionText, setQuestionText] = useState(question.questionText);
  const [marks, setMarks] = useState(question.marks);
  const [coCode, setCoCode] = useState(question.coCode);
  const [topic, setTopic] = useState(question.topic);
  const [knowledgeLevel, setKnowledgeLevel] = useState(question.knowledgeLevel);
  const [questionType, setQuestionType] = useState(question.questionType);
  const [explanation, setExplanation] = useState(question.explanation || '');
  const [rubricHint, setRubricHint] = useState(question.rubricHint || '');
  const [codeSnippet, setCodeSnippet] = useState(question.codeSnippet || '');
  const [options, setOptions] = useState(question.options || []);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      ...question,
      questionText,
      marks,
      coCode,
      topic,
      knowledgeLevel,
      questionType,
      explanation,
      rubricHint,
      codeSnippet: codeSnippet.trim() ? codeSnippet : undefined,
      options: questionType === 'MCQ' ? options : undefined,
      version: `${question.version || 'v1.0'} (Edited)`,
      lastModified: new Date().toLocaleString()
    });
    onClose();
  };

  const handleOptionTextChange = (key: string, newText: string) => {
    setOptions((prev) =>
      prev.map((opt) => (opt.key === key ? { ...opt, text: newText } : opt))
    );
  };

  const handleSetCorrectOption = (key: string) => {
    setOptions((prev) =>
      prev.map((opt) => ({ ...opt, isCorrect: opt.key === key }))
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-2xl border border-slate-200 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 font-mono font-bold text-xs">
                Question {question.questionNumber}
              </span>
              <span className="text-xs text-slate-500 font-mono font-bold">
                {question.section}
              </span>
            </div>
            <h2 className="text-base font-black text-slate-900 mt-0.5">
              Edit Question Details & Assessment Metadata
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                CO Code
              </label>
              <input
                type="text"
                value={coCode}
                onChange={(e) => setCoCode(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs font-bold font-mono rounded-lg border border-slate-300 bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Marks
              </label>
              <input
                type="number"
                value={marks}
                onChange={(e) => setMarks(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 text-xs font-bold font-mono rounded-lg border border-slate-300 bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Bloom Level
              </label>
              <select
                value={knowledgeLevel}
                onChange={(e) => setKnowledgeLevel(e.target.value as any)}
                className="w-full px-2.5 py-1.5 text-xs font-mono font-medium rounded-lg border border-slate-300 bg-white text-purple-900"
              >
                {BLOOM_LEVELS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Question Type
              </label>
              <select
                value={questionType}
                onChange={(e) => setQuestionType(e.target.value as any)}
                className="w-full px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-800"
              >
                {QUESTION_TYPES.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">
              Topic
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">
              Question Text / Statement
            </label>
            <textarea
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              rows={4}
              className="w-full p-3 text-xs rounded-xl border border-slate-300 bg-white font-medium focus:ring-2 focus:ring-indigo-500 font-mono"
            />
          </div>

          {/* MCQ Options if applicable */}
          {questionType === 'MCQ' && (
            <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <label className="text-xs font-bold text-slate-700 block">
                MCQ Options (Select the correct answer)
              </label>
              <div className="space-y-2">
                {options.map((opt) => (
                  <div key={opt.key} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSetCorrectOption(opt.key)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold font-mono shrink-0 flex items-center justify-center transition-colors cursor-pointer ${
                        opt.isCorrect
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {opt.key}
                    </button>
                    <input
                      type="text"
                      value={opt.text}
                      onChange={(e) => handleOptionTextChange(opt.key, e.target.value)}
                      className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white font-medium"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Code Snippet */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-slate-500" />
              <span>Associated Code Snippet (Optional)</span>
            </label>
            <textarea
              value={codeSnippet}
              onChange={(e) => setCodeSnippet(e.target.value)}
              rows={3}
              className="w-full p-3 text-xs rounded-xl border border-slate-300 bg-slate-900 text-indigo-200 font-mono"
              placeholder="// Paste C++/Java/Python source code here..."
            />
          </div>

          {/* Step-wise Rubric Hint */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">
              Step-wise Evaluation Rubric / Marking Criteria
            </label>
            <textarea
              value={rubricHint}
              onChange={(e) => setRubricHint(e.target.value)}
              rows={2}
              className="w-full p-2.5 text-xs rounded-xl border border-slate-300 bg-white font-medium"
              placeholder="e.g. 2 marks for state diagram, 4 marks for mathematical trace..."
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              onRegenerateSingle(question);
              onClose();
            }}
            className="px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Regenerate Single Question</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Question Changes</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

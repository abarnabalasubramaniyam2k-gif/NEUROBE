import React, { useState } from 'react';
import {
  Sparkles,
  X,
  BrainCircuit,
  Sliders,
  CheckCircle2,
  BookOpen,
  Award,
  Layers,
  Code2,
  Cpu,
  ChevronRight,
  ShieldAlert,
  HelpCircle
} from 'lucide-react';
import { AiQuestionGenConfig, QuestionType } from './questionBankTypes';
import { BloomKnowledgeLevel, BLOOM_KNOWLEDGE_LEVELS } from '../topicTypes';

interface AiGenerationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: (config: AiQuestionGenConfig) => void;
  courseCode: string;
  courseTitle: string;
}

export const AiQuestionGenerationDrawer: React.FC<AiGenerationDrawerProps> = ({
  isOpen,
  onClose,
  onGenerate,
  courseCode,
  courseTitle,
}) => {
  const [unit, setUnit] = useState<number>(2);
  const [topic, setTopic] = useState<string>('AVL Tree Rotations & Height Balance Factor');
  const [coCode, setCoCode] = useState<string>('CO2');
  const [knowledgeLevel, setKnowledgeLevel] = useState<BloomKnowledgeLevel>('K4 Analyze');
  const [type, setType] = useState<QuestionType>('MCQ');
  const [numberOfQuestions, setNumberOfQuestions] = useState<number>(3);
  const [marksPerQuestion, setMarksPerQuestion] = useState<number>(2);
  const [constraints, setConstraints] = useState<string>(
    'Ensure plausible distractors that diagnose common pointer balance calculation misconceptions. Include step-by-step rationale for each option.'
  );
  const [difficulty, setDifficulty] = useState<'Easy' | 'Moderate' | 'Challenging' | 'Higher-Order (NBA Tier-1)'>(
    'Higher-Order (NBA Tier-1)'
  );
  const [includeCodeSnippet, setIncludeCodeSnippet] = useState<boolean>(false);
  const [pedagogicalFocus, setPedagogicalFocus] = useState<string>('Problem-Based Learning & Memory Invariants');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleUnitChange = (u: number) => {
    setUnit(u);
    switch (u) {
      case 1:
        setTopic('Infix to Postfix Conversion & Operator Precedence');
        setCoCode('CO1');
        break;
      case 2:
        setTopic('AVL Tree Rotations & Height Balance Factor');
        setCoCode('CO2');
        break;
      case 3:
        setTopic('Binary Min-Heap Sinking (Heapify) Operation');
        setCoCode('CO3');
        break;
      case 4:
        setTopic('Dijkstra Shortest Path vs Negative Edge Weights');
        setCoCode('CO4');
        break;
      case 5:
        setTopic('B-Tree Insertion & Node Splitting Mechanism');
        setCoCode('CO5');
        break;
    }
  };

  const handleTypeChange = (t: QuestionType) => {
    setType(t);
    if (t === 'MCQ') {
      setMarksPerQuestion(2);
      setIncludeCodeSnippet(false);
    } else if (t === 'Short Answer') {
      setMarksPerQuestion(4);
    } else if (t === 'Descriptive') {
      setMarksPerQuestion(10);
    } else if (t === 'Code Analysis') {
      setMarksPerQuestion(8);
      setIncludeCodeSnippet(true);
    } else if (t === 'Numerical Problem') {
      setMarksPerQuestion(12);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    const config: AiQuestionGenConfig = {
      unit,
      topic,
      coCode,
      knowledgeLevel,
      type,
      numberOfQuestions,
      marksPerQuestion,
      constraints,
      difficulty,
      includeCodeSnippet,
      pedagogicalFocus,
    };

    setTimeout(() => {
      setIsProcessing(false);
      onGenerate(config);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden border-l border-slate-200">
        {/* Drawer Header */}
        <div className="p-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 text-white flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-400/30">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-300">
                NEURO AI Cognitive Engine
              </span>
            </div>
            <h2 className="text-base font-black">Generate Questions for {courseCode}</h2>
            <p className="text-xs text-slate-300">
              Synthesize taxonomized questions calibrated with Blooms cognitive levels and rubrics.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1 text-xs">
          {/* 1. Unit Selector */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-800 flex items-center justify-between">
              <span>1. Curricular Unit</span>
              <span className="text-[11px] text-indigo-600 font-normal">Syllabus Aligned</span>
            </label>
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5].map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => handleUnitChange(u)}
                  className={`py-2 rounded-xl font-bold transition-all cursor-pointer text-center border ${
                    unit === u
                      ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  Unit {u}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Topic Input / Selection */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-800 flex items-center justify-between">
              <span>2. Specific Topic</span>
              <span className="text-[11px] text-slate-500">Unit {unit} Syllabus Scope</span>
            </label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            >
              {unit === 1 && (
                <>
                  <option value="Infix to Postfix Conversion & Operator Precedence">Infix to Postfix Conversion & Operator Precedence</option>
                  <option value="Circular Queue Wrap-Around Indexing Formulas">Circular Queue Wrap-Around Indexing Formulas</option>
                  <option value="Doubly Linked List Node Deletion Invariants">Doubly Linked List Node Deletion Invariants</option>
                </>
              )}
              {unit === 2 && (
                <>
                  <option value="AVL Tree Rotations & Height Balance Factor">AVL Tree Rotations & Height Balance Factor</option>
                  <option value="Binary Search Tree Deletion Algorithms">Binary Search Tree Deletion Algorithms</option>
                  <option value="Red-Black Tree Color Invariant Rules">Red-Black Tree Color Invariant Rules</option>
                </>
              )}
              {unit === 3 && (
                <>
                  <option value="Binary Min-Heap Sinking (Heapify) Operation">Binary Min-Heap Sinking (Heapify) Operation</option>
                  <option value="Disjoint Set Union by Rank with Path Compression">Disjoint Set Union by Rank with Path Compression</option>
                  <option value="Binomial Queues & Merge Operations">Binomial Queues & Merge Operations</option>
                </>
              )}
              {unit === 4 && (
                <>
                  <option value="Dijkstra Shortest Path vs Negative Edge Weights">Dijkstra Shortest Path vs Negative Edge Weights</option>
                  <option value="Kruskal vs Prim Algorithm Complexity Analysis">Kruskal vs Prim Algorithm Complexity Analysis</option>
                  <option value="Topological Sort & Cycle Detection in DAGs">Topological Sort & Cycle Detection in DAGs</option>
                </>
              )}
              {unit === 5 && (
                <>
                  <option value="B-Tree Insertion & Node Splitting Mechanism">B-Tree Insertion & Node Splitting Mechanism</option>
                  <option value="Separate Chaining vs Open Addressing Quadratic Probing">Separate Chaining vs Open Addressing Quadratic Probing</option>
                  <option value="Extendible Hashing & Directory Doubling">Extendible Hashing & Directory Doubling</option>
                </>
              )}
            </select>
          </div>

          {/* 3. Target CO & Knowledge Level (Blooms) */}
          <div className="grid grid-cols-2 gap-3">
            {/* Target CO */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-800">3. Target CO</label>
              <select
                value={coCode}
                onChange={(e) => setCoCode(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-indigo-700"
              >
                <option value="CO1">CO1 (Linear DS & Stacks)</option>
                <option value="CO2">CO2 (Trees & AVL)</option>
                <option value="CO3">CO3 (Priority Queues & Sets)</option>
                <option value="CO4">CO4 (Graph Algorithms & MST)</option>
                <option value="CO5">CO5 (B-Trees & Hashing)</option>
                <option value="CO6">CO6 (Advanced Heuristics)</option>
              </select>
            </div>

            {/* Knowledge Level */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-800">4. Knowledge Level (Bloom)</label>
              <select
                value={knowledgeLevel}
                onChange={(e) => setKnowledgeLevel(e.target.value as BloomKnowledgeLevel)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
              >
                {BLOOM_KNOWLEDGE_LEVELS.map((b) => (
                  <option key={b.level} value={b.level}>
                    {b.level}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 5. Question Type & Number of Questions */}
          <div className="grid grid-cols-2 gap-3">
            {/* Question Type */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-800">5. Question Type</label>
              <select
                value={type}
                onChange={(e) => handleTypeChange(e.target.value as QuestionType)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-purple-700"
              >
                <option value="MCQ">MCQ (4 Options + Keys)</option>
                <option value="Short Answer">Short Answer (2–4 Marks)</option>
                <option value="Descriptive">Descriptive (8–16 Marks)</option>
                <option value="Code Analysis">Code Analysis / Debugging</option>
                <option value="Numerical Problem">Numerical Problem</option>
              </select>
            </div>

            {/* Number of Questions */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-800">6. Number of Questions</label>
              <select
                value={numberOfQuestions}
                onChange={(e) => setNumberOfQuestions(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
              >
                <option value={1}>1 Question</option>
                <option value={3}>3 Questions (Standard Batch)</option>
                <option value={5}>5 Questions (Bank Expansion)</option>
                <option value={10}>10 Questions (Full Unit Pool)</option>
              </select>
            </div>
          </div>

          {/* 7. Marks per question & Difficulty */}
          <div className="grid grid-cols-2 gap-3">
            {/* Marks */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-800">7. Marks per Question</label>
              <input
                type="number"
                min={1}
                max={20}
                value={marksPerQuestion}
                onChange={(e) => setMarksPerQuestion(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-slate-900"
              />
            </div>

            {/* Difficulty Calibration */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-800">8. Cognitive Rigor</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
              >
                <option value="Higher-Order (NBA Tier-1)">Higher-Order (NBA Tier-1)</option>
                <option value="Challenging">Challenging / Analytical</option>
                <option value="Moderate">Moderate Application</option>
                <option value="Easy">Foundational Recall</option>
              </select>
            </div>
          </div>

          {/* 9. Optional Constraints */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-800 flex items-center justify-between">
              <span>9. Optional Pedagogical Constraints</span>
              <span className="text-[11px] text-slate-400">Custom Guidance</span>
            </label>
            <textarea
              rows={3}
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
              placeholder="e.g. Include real-world datacenter scenario, require proof of optimality, forbid trivial rote definitions..."
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 leading-relaxed"
            />
          </div>

          {/* Checkbox: Code snippet toggle */}
          <label className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer">
            <input
              type="checkbox"
              checked={includeCodeSnippet}
              onChange={(e) => setIncludeCodeSnippet(e.target.checked)}
              className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
            />
            <div className="space-y-0.5">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-indigo-600" />
                <span>Inject Memory/Syntax Code Snippets</span>
              </span>
              <p className="text-[11px] text-slate-500">
                Generates C++/Java source code segments with pointer invariants and edge-case execution bounds.
              </p>
            </div>
          </label>
        </form>

        {/* Drawer Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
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
            disabled={isProcessing}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-black text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Synthesizing Tensor Prompts...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Generate {numberOfQuestions} {type} Question{numberOfQuestions > 1 ? 's' : ''}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

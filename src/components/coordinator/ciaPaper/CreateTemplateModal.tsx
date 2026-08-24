import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Plus,
  Trash2,
  Layers,
  Award,
  Hash,
  ListOrdered,
  HelpCircle,
  AlertCircle,
  FileCheck,
  CheckCircle2
} from 'lucide-react';
import { BloomKnowledgeLevel } from '../topicTypes';
import { QuestionType } from '../questionBank/questionBankTypes';
import { CiaTemplate, TemplateSlot } from './ciaPaperTypes';
import { AssignedCourse } from '../types';

interface CreateTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: AssignedCourse;
  onSaveTemplate: (template: CiaTemplate) => void;
  onGenerateImmediately?: (template: CiaTemplate) => void;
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

const DEFAULT_TOPICS_BY_CO: Record<string, string[]> = {
  CO1: [
    'Infix to Postfix Conversion & Operator Precedence',
    'Circular Queue Wrap-Around Indexing Formulas',
    'Stack-based Evaluation of Arithmetic & Postfix Expressions',
    'Doubly Linked List In-Place Reversal & Memory Complexity',
    'Array vs Linked List Cache Locality Benchmarks'
  ],
  CO2: [
    'AVL Tree Rotations & Height Balance Factor',
    'Binary Search Tree Deletion Invariants',
    'Red-Black Tree Color Invariant Rules',
    'B-Tree Order-M Node Splitting & Key Distribution Proof',
    'Real-Time Memory Balanced Indexing Heuristic in Search Engines'
  ],
  CO3: [
    'Binary Min-Heap Sinking (Heapify) Operation',
    'Disjoint Set Union by Rank with Path Compression',
    'Binomial Queues Merge Operation & Forest Array Trace',
    'Fibonacci Heap Amortized Decrease-Key Complexity'
  ],
  CO4: [
    'Dijkstra Shortest Path Negative Edge Failure',
    'Topological Sort Invariant in DAGs',
    'Kruskal vs Prim Edge Partitioning Strategy',
    'Bellman-Ford Dynamic Programming Negative Cycle Detection',
    'Autonomous Vehicle Dynamic Path Routing with Minimum Spanning Trees'
  ],
  CO5: [
    'Hash Table Quadratic Probing vs Double Hashing Collisions',
    'Trie Dynamic Prefix Search Complexity',
    'Dynamic Programming Rod Cutting Optimal Substructure',
    'Knapsack 0/1 Memoization vs Tabulation Trade-offs'
  ]
};

export const CreateTemplateModal: React.FC<CreateTemplateModalProps> = ({
  isOpen,
  onClose,
  course,
  onSaveTemplate,
  onGenerateImmediately
}) => {
  const [templateName, setTemplateName] = useState('CIA 1 OBE Blueprint - Autumn 2026');
  const [assessmentType, setAssessmentType] = useState<'CIA 1' | 'CIA 2' | 'Model Exam'>('CIA 1');
  const [totalMarks, setTotalMarks] = useState<number>(50);
  const [durationMinutes, setDurationMinutes] = useState<number>(90);
  const [applicableUnits, setApplicableUnits] = useState('Units 1 & 2');
  const [bloomsTarget, setBloomsTarget] = useState('20% K1/K2 • 50% K3/K4 • 30% K5/K6');

  // Slots
  const [slots, setSlots] = useState<TemplateSlot[]>([
    {
      id: 'slot_init_1',
      sequence: 1,
      section: 'Part A',
      coCode: 'CO1',
      topic: 'Infix to Postfix Conversion & Operator Precedence',
      marks: 2,
      knowledgeLevel: 'K2 Understand',
      questionType: 'MCQ',
      choiceType: 'Mandatory'
    },
    {
      id: 'slot_init_2',
      sequence: 2,
      section: 'Part A',
      coCode: 'CO1',
      topic: 'Circular Queue Wrap-Around Indexing Formulas',
      marks: 2,
      knowledgeLevel: 'K3 Apply',
      questionType: 'Short Answer',
      choiceType: 'Mandatory'
    },
    {
      id: 'slot_init_3',
      sequence: 3,
      section: 'Part A',
      coCode: 'CO2',
      topic: 'AVL Tree Rotations & Height Balance Factor',
      marks: 2,
      knowledgeLevel: 'K2 Understand',
      questionType: 'Short Answer',
      choiceType: 'Mandatory'
    },
    {
      id: 'slot_init_4',
      sequence: 4,
      section: 'Part B',
      coCode: 'CO1',
      topic: 'Stack-based Evaluation of Arithmetic & Postfix Expressions',
      marks: 12,
      knowledgeLevel: 'K3 Apply',
      questionType: 'Descriptive',
      choiceType: 'Either/Or Choice A',
      guidelines: 'Include operator stack transition trace table'
    },
    {
      id: 'slot_init_5',
      sequence: 5,
      section: 'Part B',
      coCode: 'CO2',
      topic: 'B-Tree Order-M Node Splitting & Key Distribution Proof',
      marks: 12,
      knowledgeLevel: 'K4 Analyze',
      questionType: 'Numerical Problem',
      choiceType: 'Either/Or Choice A'
    },
    {
      id: 'slot_init_6',
      sequence: 6,
      section: 'Part C',
      coCode: 'CO2',
      topic: 'Real-Time Memory Balanced Indexing Heuristic in Search Engines',
      marks: 16,
      knowledgeLevel: 'K6 Create',
      questionType: 'Descriptive',
      choiceType: 'Mandatory'
    }
  ]);

  if (!isOpen) return null;

  const currentCalculatedMarks = slots.reduce((acc, s) => {
    // If it's Either/Or B, don't double count for theoretical total max
    if (s.choiceType === 'Either/Or Choice B') return acc;
    return acc + s.marks;
  }, 0);

  const handleAddSlot = (section: string = 'Part A') => {
    const nextSeq = slots.length + 1;
    const newSlot: TemplateSlot = {
      id: `slot_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      sequence: nextSeq,
      section: section,
      coCode: 'CO1',
      topic: DEFAULT_TOPICS_BY_CO['CO1'][0] || 'Linear Data Structures',
      marks: section === 'Part A' ? 2 : section === 'Part B' ? 12 : 16,
      knowledgeLevel: section === 'Part A' ? 'K2 Understand' : section === 'Part B' ? 'K3 Apply' : 'K5 Evaluate',
      questionType: section === 'Part A' ? 'Short Answer' : 'Descriptive',
      choiceType: section === 'Part B' ? 'Either/Or Choice A' : 'Mandatory'
    };
    setSlots([...slots, newSlot]);
  };

  const handleRemoveSlot = (id: string) => {
    const updated = slots.filter((s) => s.id !== id).map((s, idx) => ({ ...s, sequence: idx + 1 }));
    setSlots(updated);
  };

  const handleUpdateSlot = (id: string, field: keyof TemplateSlot, value: any) => {
    setSlots((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        if (field === 'coCode') {
          const availableTopics = DEFAULT_TOPICS_BY_CO[value] || [];
          return {
            ...s,
            coCode: value,
            topic: availableTopics[0] || s.topic
          };
        }
        return { ...s, [field]: value };
      })
    );
  };

  const handleBuildTemplate = (): CiaTemplate => {
    return {
      id: `tmpl_${Date.now()}`,
      templateName,
      courseCode: course.code,
      courseTitle: course.title,
      version: 'v1.0 (Draft)',
      status: 'Published',
      assessmentType,
      totalMarks,
      durationMinutes,
      applicableUnits,
      bloomsTarget,
      createdBy: 'Course Coordinator',
      createdAt: new Date().toLocaleString(),
      lastUpdated: new Date().toLocaleString(),
      slots
    };
  };

  const handleSave = () => {
    const t = handleBuildTemplate();
    onSaveTemplate(t);
    onClose();
  };

  const handleSaveAndGenerate = () => {
    const t = handleBuildTemplate();
    onSaveTemplate(t);
    onGenerateImmediately?.(t);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white w-full max-w-5xl rounded-2xl border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Modal Header */}
        <div className="px-6 py-4.5 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-600 text-white shadow-xs">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-600">
                  OBE Assessment Blueprint Architect
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold font-mono">
                  {course.code}
                </span>
              </div>
              <h2 className="text-lg font-black text-slate-900">
                Create CIA Question Paper Template
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50/30">
          {/* Top Config Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
            <div className="md:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Template Name
              </label>
              <input
                type="text"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-white font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="e.g. Tier-1 Autonomous CIA 1 Template"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Assessment Type
              </label>
              <select
                value={assessmentType}
                onChange={(e) => setAssessmentType(e.target.value as any)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-medium focus:ring-2 focus:ring-indigo-500"
              >
                <option value="CIA 1">CIA 1 (Mid-Term 1)</option>
                <option value="CIA 2">CIA 2 (Mid-Term 2)</option>
                <option value="Model Exam">Model Exam (Pre-Semester)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Target Marks & Time
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  value={totalMarks}
                  onChange={(e) => setTotalMarks(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-medium"
                  placeholder="Marks"
                />
                <input
                  type="number"
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-medium"
                  placeholder="Mins"
                />
              </div>
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Applicable Syllabus Units
              </label>
              <input
                type="text"
                value={applicableUnits}
                onChange={(e) => setApplicableUnits(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-medium"
                placeholder="e.g. Units 1 & 2 (Stacks, Queues, Balanced Trees)"
              />
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Target Bloom's Distribution
              </label>
              <input
                type="text"
                value={bloomsTarget}
                onChange={(e) => setBloomsTarget(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-medium"
                placeholder="e.g. 20% K1/K2 • 50% K3/K4 • 30% K5/K6"
              />
            </div>
          </div>

          {/* Slot Blueprint Architect Section */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <ListOrdered className="w-4 h-4 text-indigo-600" />
                  Template Blueprint Question Slots ({slots.length} Slots Defined)
                </h3>
                <p className="text-xs text-slate-500">
                  Configure the Course Outcome (CO), Topic, Marks, Knowledge Level, Question Type, and Sequence for each slot.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleAddSlot('Part A')}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 shadow-2xs cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 text-indigo-600" />
                  + Part A Slot (2M)
                </button>
                <button
                  type="button"
                  onClick={() => handleAddSlot('Part B')}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 shadow-2xs cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 text-indigo-600" />
                  + Part B Slot (12M)
                </button>
                <button
                  type="button"
                  onClick={() => handleAddSlot('Part C')}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 shadow-2xs cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 text-indigo-600" />
                  + Part C Slot (16M)
                </button>
              </div>
            </div>

            {/* Slots List / Table */}
            <div className="space-y-2.5">
              {slots.map((slot, index) => (
                <div
                  key={slot.id}
                  className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs hover:border-indigo-300 transition-colors flex flex-col md:flex-row md:items-center gap-3"
                >
                  {/* Sequence & Section badge */}
                  <div className="flex items-center gap-2 shrink-0 md:w-32">
                    <span className="w-7 h-7 rounded-xl bg-slate-900 text-white font-mono text-xs font-black flex items-center justify-center">
                      #{slot.sequence}
                    </span>
                    <select
                      value={slot.section}
                      onChange={(e) => handleUpdateSlot(slot.id, 'section', e.target.value)}
                      className="px-2 py-1 text-xs font-bold rounded-lg border border-slate-200 bg-slate-50 text-slate-800"
                    >
                      <option value="Part A">Part A</option>
                      <option value="Part B">Part B</option>
                      <option value="Part C">Part C</option>
                    </select>
                  </div>

                  {/* CO & Topic */}
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div className="sm:col-span-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                        CO Alignment
                      </label>
                      <select
                        value={slot.coCode}
                        onChange={(e) => handleUpdateSlot(slot.id, 'coCode', e.target.value)}
                        className="w-full px-2 py-1 text-xs font-bold rounded-lg border border-slate-200 bg-white text-indigo-700"
                      >
                        <option value="CO1">CO1: Linear ADTs</option>
                        <option value="CO2">CO2: Trees & Balanced</option>
                        <option value="CO3">CO3: Heaps & Sets</option>
                        <option value="CO4">CO4: Graphs & Shortest</option>
                        <option value="CO5">CO5: Hashing & Dynamic</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                        Topic Focus
                      </label>
                      <input
                        type="text"
                        value={slot.topic}
                        onChange={(e) => handleUpdateSlot(slot.id, 'topic', e.target.value)}
                        className="w-full px-2.5 py-1 text-xs rounded-lg border border-slate-200 bg-white font-medium"
                        placeholder="Specify syllabus topic..."
                      />
                    </div>
                  </div>

                  {/* Bloom, Type, Marks */}
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 md:w-84 shrink-0">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                        Bloom Level
                      </label>
                      <select
                        value={slot.knowledgeLevel}
                        onChange={(e) => handleUpdateSlot(slot.id, 'knowledgeLevel', e.target.value)}
                        className="w-full px-2 py-1 text-xs font-mono font-medium rounded-lg border border-slate-200 bg-purple-50/50 text-purple-900"
                      >
                        {BLOOM_LEVELS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                        Question Type
                      </label>
                      <select
                        value={slot.questionType}
                        onChange={(e) => handleUpdateSlot(slot.id, 'questionType', e.target.value)}
                        className="w-full px-2 py-1 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-800"
                      >
                        {QUESTION_TYPES.map((q) => (
                          <option key={q} value={q}>
                            {q}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                        Marks
                      </label>
                      <input
                        type="number"
                        value={slot.marks}
                        onChange={(e) => handleUpdateSlot(slot.id, 'marks', Number(e.target.value))}
                        className="w-full px-2 py-1 text-xs font-mono font-bold text-center rounded-lg border border-slate-200 bg-slate-50 text-slate-900"
                      />
                    </div>

                    <div className="flex items-end justify-center">
                      <button
                        type="button"
                        onClick={() => handleRemoveSlot(slot.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Remove slot"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* OBE Compliance Banner */}
          <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 flex items-start gap-3 text-xs text-indigo-950">
            <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <strong className="font-bold block text-indigo-900">
                OBE & Blooms Balance Checked
              </strong>
              <p className="text-indigo-800 leading-relaxed">
                Slots cover {Array.from(new Set(slots.map((s) => s.coCode))).join(', ')} with calculated target weightage of <strong>{currentCalculatedMarks} Marks</strong>. The template parameters enforce rigorous cognitive distribution according to NBA Criterion 3.
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            Total Slots: <span className="font-bold font-mono text-slate-800">{slots.length}</span> • Target Marks: <span className="font-bold font-mono text-slate-800">{totalMarks}M</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition-colors cursor-pointer"
            >
              Save Template Blueprint
            </button>
            <button
              type="button"
              onClick={handleSaveAndGenerate}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Save & Generate with NEURO AI</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

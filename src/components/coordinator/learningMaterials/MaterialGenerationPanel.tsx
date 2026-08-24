import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Layers,
  GraduationCap,
  FileText,
  Sliders,
  CheckCircle2,
  Code2,
  HelpCircle,
  Cpu,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  Info
} from 'lucide-react';
import {
  MaterialTemplateType,
  MATERIAL_TEMPLATES,
  MaterialGenerationConfig
} from './learningMaterialTypes';
import { INITIAL_UNITS_DATA, BLOOM_KNOWLEDGE_LEVELS } from '../topicTypes';
import { AssignedCourse } from '../types';

interface MaterialGenerationPanelProps {
  course: AssignedCourse;
  initialTopicId?: string;
  onGenerate: (config: MaterialGenerationConfig) => void;
  onCancel?: () => void;
  isGenerating?: boolean;
}

export const MaterialGenerationPanel: React.FC<MaterialGenerationPanelProps> = ({
  course,
  initialTopicId,
  onGenerate,
  onCancel,
  isGenerating = false,
}) => {
  // Flatten all topics across all units
  const allTopics = INITIAL_UNITS_DATA.flatMap((unitGroup) =>
    unitGroup.topics.map((t) => ({
      ...t,
      unitTitle: unitGroup.unitTitle,
    }))
  );

  const defaultTopic =
    allTopics.find((t) => t.id === initialTopicId) || allTopics[0] || {
      id: 'top-1-1',
      code: '1.1',
      title: 'Abstract Data Types (ADTs) & Array Storage Architecture',
      unit: 1,
      coCode: 'CO1',
      knowledgeLevel: 'K2 Understand',
      description: 'Memory models, row-major vs column-major addressing calculations, and spatial locality bounds.',
    };

  const [selectedTopicId, setSelectedTopicId] = useState<string>(defaultTopic.id);
  const [template, setTemplate] = useState<MaterialTemplateType>('comprehensive_lecture');
  const [narrativePrompt, setNarrativePrompt] = useState<string>(
    'Focus on architectural memory layout, row-major vs column-major index conversion derivations, cache spatial locality implications on modern CPUs, and complete runnable C++ code implementations with step-by-step memory trace walkthrough.'
  );
  const [includeExamples, setIncludeExamples] = useState<boolean>(true);
  const [includeExercises, setIncludeExercises] = useState<boolean>(true);
  const [codeLanguage, setCodeLanguage] = useState<'C++' | 'Python' | 'Java' | 'Pseudocode'>('C++');
  const [targetAudience, setTargetAudience] = useState<'Undergraduate Tier-1' | 'Diploma Fast-Track' | 'Advanced Honours'>('Undergraduate Tier-1');

  // Currently selected topic item
  const selectedTopic = allTopics.find((t) => t.id === selectedTopicId) || defaultTopic;

  // Selected template item
  const selectedTemplate = MATERIAL_TEMPLATES.find((tmpl) => tmpl.id === template) || MATERIAL_TEMPLATES[0];

  const handleTriggerGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({
      topicId: selectedTopicId,
      template,
      narrativePrompt,
      includeExamples,
      includeExercises,
      codeLanguage,
      targetAudience,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      {/* Top Banner */}
      <div className="p-6 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 text-xs font-bold font-mono flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
              NEURO AI Learning Materials Synthesis
            </span>
            <span className="text-xs text-indigo-200 font-mono">
              {course.code} • {course.title}
            </span>
          </div>
          <h2 className="text-xl font-black tracking-tight text-white">
            Generate Course Learning Material & Handouts
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Synthesize rich, syllabus-grounded lecture notes, concept deep-dives, code walk-throughs, and practice worksheets
            tailored to approved Course Outcomes and Bloom taxonomy cognitive levels.
          </p>
        </div>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-colors self-start md:self-auto cursor-pointer"
          >
            Cancel & Back to Studio
          </button>
        )}
      </div>

      <form onSubmit={handleTriggerGenerate} className="p-6 space-y-6 text-xs">
        {/* TOPIC SELECTOR & APPROVED CONTEXT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Column: Topic Selector & Parameters (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <label className="block font-bold text-slate-900 mb-1.5 text-xs">
                Select Course Topic <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={selectedTopicId}
                  onChange={(e) => setSelectedTopicId(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 focus:bg-white transition-colors appearance-none cursor-pointer pr-10 text-xs font-bold"
                >
                  {INITIAL_UNITS_DATA.map((unitGroup) => (
                    <optgroup key={unitGroup.unit} label={`Unit ${unitGroup.unit}: ${unitGroup.unitTitle}`}>
                      {unitGroup.topics.map((top) => (
                        <option key={top.id} value={top.id}>
                          Unit {top.unit} • {top.code || 'Topic'} — {top.title} ({top.knowledgeLevel})
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Template Selector */}
            <div>
              <label className="block font-bold text-slate-900 mb-1.5 text-xs">
                Learning Material Template / Format <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {MATERIAL_TEMPLATES.map((tmpl) => (
                  <div
                    key={tmpl.id}
                    onClick={() => setTemplate(tmpl.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer select-none text-left ${
                      template === tmpl.id
                        ? 'bg-indigo-50/70 border-indigo-600 ring-2 ring-indigo-500/20 text-indigo-950 font-bold shadow-2xs'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="font-black text-xs text-slate-900">{tmpl.title.split('&')[0]}</span>
                      <span className="px-1.5 py-0.2 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-600">
                        {tmpl.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                      {tmpl.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Narrative / Instruction Field */}
            <div>
              <label className="block font-bold text-slate-900 mb-1.5 text-xs">
                Narrative & Generation Instructions (Prompt Customization)
              </label>
              <textarea
                rows={3}
                value={narrativePrompt}
                onChange={(e) => setNarrativePrompt(e.target.value)}
                placeholder="Specific nuances, industrial examples, math proofs, or programming paradigms to emphasize..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:bg-white transition-colors leading-relaxed text-xs"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                Provide custom pedagogical directives, specific real-world case studies, or memory safety constraints to inject into the synthesized content.
              </p>
            </div>
          </div>

          {/* Right Column: Approved Course Context & Generation Controls (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Approved Course Context Card */}
            <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-indigo-100">
                <span className="font-black text-indigo-950 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  Approved Course Context
                </span>
                <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[10px] font-bold">
                  Syllabus Synchronized
                </span>
              </div>

              <div className="space-y-2 text-[11px]">
                <div>
                  <span className="text-slate-500 block font-medium">Selected Topic:</span>
                  <strong className="text-slate-900 text-xs">
                    Unit {selectedTopic.unit} • {selectedTopic.code || '1.1'}: {selectedTopic.title}
                  </strong>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="p-2 rounded-lg bg-white border border-indigo-100">
                    <span className="text-slate-400 block text-[10px] font-mono">Course Outcome</span>
                    <strong className="text-indigo-900 font-mono font-bold">
                      {selectedTopic.coCode || 'CO1'} (Linear ADTs)
                    </strong>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-indigo-100">
                    <span className="text-slate-400 block text-[10px] font-mono">Bloom Knowledge Level</span>
                    <strong className="text-indigo-900 font-mono font-bold">
                      {selectedTopic.knowledgeLevel || 'K3 Apply'}
                    </strong>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-white border border-indigo-100 space-y-1">
                  <span className="text-slate-400 block text-[10px] font-mono">Prescribed References</span>
                  <div className="text-slate-700 font-medium">
                    <div className="truncate">📖 <strong>T1:</strong> Weiss (4th Ed) Ch. 3 (Data Structures & Algorithm Analysis)</div>
                    <div className="truncate">📖 <strong>T2:</strong> CLRS (3rd Ed) Ch. 10 (Elementary Data Structures)</div>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-white border border-indigo-100">
                  <span className="text-slate-400 block text-[10px] font-mono">Pedagogical Framework</span>
                  <strong className="text-purple-800 font-medium block">
                    Problem-Based Learning (PBL) & Live Code Walkthrough
                  </strong>
                </div>
              </div>
            </div>

            {/* TOGGLES & PARAMETERS */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px] block">
                Synthesis Options & Toggles
              </span>

              {/* Include Examples Toggle */}
              <label className="flex items-start justify-between gap-3 cursor-pointer select-none">
                <div>
                  <strong className="text-slate-900 text-xs block font-bold">
                    Include Runnable Code Examples
                  </strong>
                  <span className="text-[11px] text-slate-500 leading-snug">
                    Generate syntactically correct, memory-safe code snippets with asymptotic time complexity commentary.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={includeExamples}
                  onChange={(e) => setIncludeExamples(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
              </label>

              <hr className="border-slate-200" />

              {/* Include Exercises Toggle */}
              <label className="flex items-start justify-between gap-3 cursor-pointer select-none">
                <div>
                  <strong className="text-slate-900 text-xs block font-bold">
                    Include Bloom Self-Assessment Exercises
                  </strong>
                  <span className="text-[11px] text-slate-500 leading-snug">
                    Provide numerical problem derivations, MCQ checkpoint traces, and K3/K4 analytical exercises with solutions.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={includeExercises}
                  onChange={(e) => setIncludeExercises(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
              </label>

              <hr className="border-slate-200" />

              {/* Code Language & Target Audience */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Code Language</label>
                  <select
                    value={codeLanguage}
                    onChange={(e) => setCodeLanguage(e.target.value as any)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-mono font-bold"
                  >
                    <option value="C++">C++ (Modern C++17)</option>
                    <option value="Python">Python 3.11+</option>
                    <option value="Java">Java 17 LTS</option>
                    <option value="Pseudocode">Academic Pseudocode</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Target Rigor</label>
                  <select
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value as any)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                  >
                    <option value="Undergraduate Tier-1">Undergraduate Tier-1</option>
                    <option value="Diploma Fast-Track">Diploma Fast-Track</option>
                    <option value="Advanced Honours">Advanced Honours</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PRIMARY CTA & FOOTER ACTION BAR */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-slate-500 font-mono text-[11px]">
            <Info className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>Generates draft learning material without overwriting approved published baselines.</span>
          </div>

          <button
            type="submit"
            disabled={isGenerating}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-black text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-indigo-200 animate-pulse" />
            <span>{isGenerating ? 'Synthesizing with NEURO AI...' : 'Generate Material with NEURO AI'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

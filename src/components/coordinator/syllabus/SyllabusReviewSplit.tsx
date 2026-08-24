import React, { useState, useRef } from 'react';
import {
  FileText,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Save,
  ShieldCheck,
  Edit3,
  Check,
  Plus,
  Trash2,
  Layers,
  BookOpen,
  HelpCircle,
  ArrowRight,
  Info,
  Clock,
  Award,
  ChevronDown,
  ChevronUp,
  RotateCcw
} from 'lucide-react';
import {
  SyllabusExtractionData,
  CourseOutcomeExtracted,
  UnitExtracted,
  LabExperimentExtracted,
  BookExtracted,
  INITIAL_EXTRACTED_SYLLABUS
} from '../syllabusTypes';
import { SyllabusPdfPreview } from './SyllabusPdfPreview';
import { AssignedCourse } from '../types';

interface SyllabusReviewSplitProps {
  course: AssignedCourse;
  onApprove: (data: SyllabusExtractionData) => void;
  onSaveDraft: (data: SyllabusExtractionData) => void;
  onReupload: () => void;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const SyllabusReviewSplit: React.FC<SyllabusReviewSplitProps> = ({
  course,
  onApprove,
  onSaveDraft,
  onReupload,
  onTriggerAiJob,
}) => {
  const [data, setData] = useState<SyllabusExtractionData>(INITIAL_EXTRACTED_SYLLABUS);
  const [activeHighlight, setActiveHighlight] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'identity' | 'outcomes' | 'units' | 'labs' | 'books'>('all');
  const [saveStatusMessage, setSaveStatusMessage] = useState<string | null>(null);
  const [editingCoId, setEditingCoId] = useState<string | null>(null);

  // References for smooth scrolling from PDF clicks
  const identityRef = useRef<HTMLDivElement>(null);
  const outcomesRef = useRef<HTMLDivElement>(null);
  const unitsRef = useRef<HTMLDivElement>(null);
  const labsRef = useRef<HTMLDivElement>(null);
  const booksRef = useRef<HTMLDivElement>(null);

  const handleSectionClickFromPdf = (section: string) => {
    setActiveHighlight(section);
    if (section === 'ltpc' && identityRef.current) {
      identityRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'outcomes' && outcomesRef.current) {
      outcomesRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'units' && unitsRef.current) {
      unitsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'labs' && labsRef.current) {
      labsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'books' && booksRef.current) {
      booksRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // State Mutators for Editable Fields
  const handleIdentityChange = (field: string, val: any) => {
    if (field === 'l' || field === 't' || field === 'p' || field === 'c') {
      const num = parseFloat(val) || 0;
      setData((prev) => ({
        ...prev,
        ltpc: { ...prev.ltpc, [field]: num },
        theoryHours: field === 'l' ? num * 15 : prev.theoryHours,
        labHours: field === 'p' ? num * 15 : prev.labHours,
        totalContactHours: (field === 'l' ? num * 15 : prev.theoryHours) + (field === 'p' ? num * 15 : prev.labHours),
      }));
    } else {
      setData((prev) => ({ ...prev, [field]: val }));
    }
  };

  const handleCoChange = (id: string, field: keyof CourseOutcomeExtracted, val: any) => {
    setData((prev) => ({
      ...prev,
      courseOutcomes: prev.courseOutcomes.map((co) =>
        co.id === id ? { ...co, [field]: val } : co
      ),
    }));
  };

  const handleAcceptCoInference = (id: string) => {
    setData((prev) => ({
      ...prev,
      courseOutcomes: prev.courseOutcomes.map((co) =>
        co.id === id ? { ...co, isAccepted: true } : co
      ),
    }));
    const target = data.courseOutcomes.find((c) => c.id === id);
    onTriggerAiJob?.(
      `Coordinator Arun Kumar accepted AI inferred Knowledge Level ${target?.bloomsLevel} for ${target?.code}`,
      'Cognitive Review'
    );
  };

  const handleAcceptAllInferences = () => {
    setData((prev) => ({
      ...prev,
      courseOutcomes: prev.courseOutcomes.map((co) => ({ ...co, isAccepted: true })),
    }));
    onTriggerAiJob?.('Coordinator accepted all AI inferred Bloom’s knowledge levels', 'Syllabus Approval');
  };

  const handleUnitChange = (unitNum: number, field: keyof UnitExtracted, val: any) => {
    setData((prev) => ({
      ...prev,
      units: prev.units.map((u) => (u.unitNum === unitNum ? { ...u, [field]: val } : u)),
    }));
  };

  const handleAddTopic = (unitNum: number) => {
    setData((prev) => ({
      ...prev,
      units: prev.units.map((u) =>
        u.unitNum === unitNum ? { ...u, topics: [...u.topics, 'New Lecture Micro-Topic'] } : u
      ),
    }));
  };

  const handleRemoveTopic = (unitNum: number, topicIndex: number) => {
    setData((prev) => ({
      ...prev,
      units: prev.units.map((u) =>
        u.unitNum === unitNum
          ? { ...u, topics: u.topics.filter((_, idx) => idx !== topicIndex) }
          : u
      ),
    }));
  };

  const handleTopicTextChange = (unitNum: number, topicIndex: number, text: string) => {
    setData((prev) => ({
      ...prev,
      units: prev.units.map((u) => {
        if (u.unitNum !== unitNum) return u;
        const newTopics = [...u.topics];
        newTopics[topicIndex] = text;
        return { ...u, topics: newTopics };
      }),
    }));
  };

  const handleLabChange = (expNo: number, field: keyof LabExperimentExtracted, val: any) => {
    setData((prev) => ({
      ...prev,
      labExperiments: prev.labExperiments.map((l) =>
        l.expNo === expNo ? { ...l, [field]: val } : l
      ),
    }));
  };

  const handleAddLabExperiment = () => {
    const nextNo = data.labExperiments.length + 1;
    setData((prev) => ({
      ...prev,
      labExperiments: [
        ...prev.labExperiments,
        { expNo: nextNo, title: 'New Laboratory Practical', mappedCo: 'CO1', hours: 3 },
      ],
    }));
  };

  const handleRemoveLabExperiment = (expNo: number) => {
    setData((prev) => ({
      ...prev,
      labExperiments: prev.labExperiments.filter((l) => l.expNo !== expNo),
    }));
  };

  const handleAddBook = (type: 'textbooks' | 'referenceBooks') => {
    const newBook: BookExtracted = {
      id: `${type}_${Date.now()}`,
      title: 'New Book Title',
      authors: 'Author Name',
      edition: '1st Edition',
      publisher: 'Publisher Name',
      year: '2024',
    };
    setData((prev) => ({
      ...prev,
      [type]: [...prev[type], newBook],
    }));
  };

  const handleBookChange = (type: 'textbooks' | 'referenceBooks', id: string, field: keyof BookExtracted, val: string) => {
    setData((prev) => ({
      ...prev,
      [type]: prev[type].map((b) => (b.id === id ? { ...b, [field]: val } : b)),
    }));
  };

  const handleRemoveBook = (type: 'textbooks' | 'referenceBooks', id: string) => {
    setData((prev) => ({
      ...prev,
      [type]: prev[type].filter((b) => b.id !== id),
    }));
  };

  const handleSaveDraftClick = () => {
    onSaveDraft(data);
    setSaveStatusMessage('Draft changes saved successfully at ' + new Date().toLocaleTimeString());
    setTimeout(() => setSaveStatusMessage(null), 4000);
    onTriggerAiJob?.(`Saved Syllabus Draft for ${course.code}`, 'Syllabus Ingestion');
  };

  const handleApproveClick = () => {
    onApprove(data);
    onTriggerAiJob?.(`Coordinator Arun Kumar ratified and approved syllabus for ${course.code}`, 'Syllabus Approval');
  };

  return (
    <div className="space-y-6">
      {/* 1. TOP MANDATED ORIENTATION & RATIFICATION NOTICE */}
      <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent p-4 rounded-2xl border border-amber-300/80 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold shrink-0 border border-amber-200">
            <ShieldCheck className="w-5 h-5 text-amber-700" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <strong className="text-xs font-black text-slate-900 uppercase tracking-wide">
                Nothing is final until coordinator approval.
              </strong>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                Review Mode
              </span>
            </div>
            <p className="text-[11px] text-slate-600">
              Verify all AI-extracted fields against the source PDF on the left. You can edit every title, topic, L-T-P-C value, and Bloom’s level.
            </p>
          </div>
        </div>

        {/* Top Actions: Save Draft & Approve Extracted Structure */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleSaveDraftClick}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 border border-slate-200 shadow-2xs transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5 text-slate-600" />
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            onClick={handleApproveClick}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Approve Extracted Structure</span>
          </button>
        </div>
      </div>

      {saveStatusMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-medium flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{saveStatusMessage}</span>
        </div>
      )}

      {/* 2. SPLIT-SCREEN REVIEW UI */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: SOURCE SYLLABUS PREVIEW (5 cols) */}
        <div className="lg:col-span-5 sticky top-4 h-[780px]">
          <SyllabusPdfPreview
            activeHighlightSection={activeHighlight}
            onSectionClick={handleSectionClickFromPdf}
          />
        </div>

        {/* RIGHT COLUMN: STRUCTURED EXTRACTED FIELDS (7 cols) */}
        <div className="lg:col-span-7 space-y-6 h-[780px] overflow-y-auto pr-1 custom-scrollbar">
          {/* Quick Nav Filters */}
          <div className="bg-white p-2 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-1 text-xs">
            <div className="flex flex-wrap items-center gap-1">
              {[
                { id: 'all', label: 'All Fields' },
                { id: 'identity', label: 'L-T-P-C & Info' },
                { id: 'outcomes', label: 'COs & Bloom’s' },
                { id: 'units', label: 'Units 1–5' },
                { id: 'labs', label: 'Lab Practicals' },
                { id: 'books', label: 'Textbooks' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(t.id as any);
                    if (t.id === 'identity') identityRef.current?.scrollIntoView({ behavior: 'smooth' });
                    if (t.id === 'outcomes') outcomesRef.current?.scrollIntoView({ behavior: 'smooth' });
                    if (t.id === 'units') unitsRef.current?.scrollIntoView({ behavior: 'smooth' });
                    if (t.id === 'labs') labsRef.current?.scrollIntoView({ behavior: 'smooth' });
                    if (t.id === 'books') booksRef.current?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                    activeTab === t.id
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAcceptAllInferences}
              className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer px-2 py-1"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Accept All Inferred Bloom’s</span>
            </button>
          </div>

          {/* SECTION A: COURSE CODE, TITLE, L-T-P-C & HOURS */}
          <div
            ref={identityRef}
            className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                  1
                </div>
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                  Course Identification & L-T-P-C Structure
                </h3>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">Editable extracted fields</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Course Code:</label>
                <input
                  type="text"
                  value={data.courseCode}
                  onChange={(e) => handleIdentityChange('courseCode', e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Course Title:</label>
                <input
                  type="text"
                  value={data.courseTitle}
                  onChange={(e) => handleIdentityChange('courseTitle', e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            {/* L-T-P-C Controls */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <label className="text-[11px] font-bold text-slate-600 block">Lecture (L):</label>
                <input
                  type="number"
                  min="0"
                  max="6"
                  value={data.ltpc.l}
                  onChange={(e) => handleIdentityChange('l', e.target.value)}
                  className="w-full p-1.5 bg-white border border-slate-300 rounded-lg font-mono font-black text-indigo-700 text-sm focus:outline-none"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <label className="text-[11px] font-bold text-slate-600 block">Tutorial (T):</label>
                <input
                  type="number"
                  min="0"
                  max="4"
                  value={data.ltpc.t}
                  onChange={(e) => handleIdentityChange('t', e.target.value)}
                  className="w-full p-1.5 bg-white border border-slate-300 rounded-lg font-mono font-black text-indigo-700 text-sm focus:outline-none"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <label className="text-[11px] font-bold text-slate-600 block">Practical (P):</label>
                <input
                  type="number"
                  min="0"
                  max="6"
                  value={data.ltpc.p}
                  onChange={(e) => handleIdentityChange('p', e.target.value)}
                  className="w-full p-1.5 bg-white border border-slate-300 rounded-lg font-mono font-black text-indigo-700 text-sm focus:outline-none"
                />
              </div>

              <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 space-y-1">
                <label className="text-[11px] font-bold text-indigo-900 block">Credits (C):</label>
                <input
                  type="number"
                  min="1"
                  max="6"
                  value={data.ltpc.c}
                  onChange={(e) => handleIdentityChange('c', e.target.value)}
                  className="w-full p-1.5 bg-white border border-indigo-300 rounded-lg font-mono font-black text-indigo-900 text-sm focus:outline-none"
                />
              </div>
            </div>

            {/* Calculated Theory & Lab Hours summary */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between text-xs font-mono">
              <span className="text-slate-600">
                Theory Hours: <strong>{data.theoryHours} hrs</strong> (45 periods)
              </span>
              <span className="text-slate-600">
                Lab Hours: <strong>{data.labHours} hrs</strong> (30 periods)
              </span>
              <span className="text-indigo-700 font-black">
                Total Contact: <strong>{data.totalContactHours} hrs</strong>
              </span>
            </div>
          </div>

          {/* SECTION B: COURSE OUTCOMES & AI INFERRED KNOWLEDGE LEVELS */}
          <div
            ref={outcomesRef}
            className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-xs">
                  2
                </div>
                <div>
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    Course Outcomes & Bloom’s Knowledge Levels
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Review AI-inferred cognitive tiers, confidence metrics, and linguistic justification reasons.
                  </p>
                </div>
              </div>

              <span className="text-xs font-mono text-purple-700 font-bold">
                {data.courseOutcomes.filter((c) => c.isAccepted).length} / {data.courseOutcomes.length} Accepted
              </span>
            </div>

            {/* List of COs */}
            <div className="space-y-4">
              {data.courseOutcomes.map((co) => (
                <div
                  key={co.id}
                  className={`p-4 rounded-xl border transition-all space-y-3 ${
                    co.isAccepted
                      ? 'bg-slate-50/70 border-slate-200'
                      : 'bg-purple-50/30 border-purple-200 ring-1 ring-purple-500/10'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-white font-mono font-black text-xs">
                        {co.code}
                      </span>

                      {/* Knowledge Level Selector */}
                      <select
                        value={co.bloomsLevel}
                        onChange={(e) => handleCoChange(co.id, 'bloomsLevel', e.target.value)}
                        className="px-2.5 py-1 bg-white border border-slate-300 rounded-lg text-xs font-bold text-purple-900 focus:outline-none focus:ring-1 focus:ring-purple-500"
                      >
                        <option value="K1 Remember">K1 Remember</option>
                        <option value="K2 Understand">K2 Understand</option>
                        <option value="K3 Apply">K3 Apply</option>
                        <option value="K4 Analyze">K4 Analyze</option>
                        <option value="K5 Evaluate">K5 Evaluate</option>
                        <option value="K6 Create">K6 Create</option>
                      </select>

                      {/* AI Inferred Badge with Confidence */}
                      {co.aiInferred && (
                        <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-bold border border-purple-200 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-purple-600" />
                          <span>AI Inferred • Confidence {co.confidence}%</span>
                        </span>
                      )}
                    </div>

                    {/* Actions: Accept / Edit */}
                    <div className="flex items-center gap-1.5 self-end sm:self-center">
                      {co.isAccepted ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Accepted</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAcceptCoInference(co.id)}
                          className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Accept</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setEditingCoId(editingCoId === co.id ? null : co.id)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                    </div>
                  </div>

                  {/* Outcome Statement Textarea */}
                  <textarea
                    rows={2}
                    value={co.statement}
                    onChange={(e) => handleCoChange(co.id, 'statement', e.target.value)}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 font-medium leading-relaxed focus:ring-2 focus:ring-purple-500 focus:outline-none"
                    placeholder="Enter Course Outcome statement..."
                  />

                  {/* AI Reason Card */}
                  {co.reason && (
                    <div className="p-2.5 rounded-lg bg-purple-50/70 border border-purple-100 text-[11px] text-purple-900 space-y-0.5">
                      <div className="flex items-center gap-1.5 font-bold text-purple-950">
                        <Sparkles className="w-3 h-3 text-purple-600" />
                        <span>Reason for Inferred Bloom’s Level:</span>
                      </div>
                      <p className="text-slate-700 leading-relaxed">{co.reason}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* SECTION C: UNIT-WISE TITLES, HOURS & TOPICS */}
          <div
            ref={unitsRef}
            className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs">
                  3
                </div>
                <div>
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    Unit Titles, Hours & Micro-Topics
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Decomposed 5 curriculum units with lecture topic sequences.
                  </p>
                </div>
              </div>

              <span className="text-xs font-mono text-emerald-700 font-bold">5 Units • 45 Total Hours</span>
            </div>

            {/* Units list */}
            <div className="space-y-4">
              {data.units.map((unit) => (
                <div
                  key={unit.unitNum}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <span className="px-2 py-0.5 rounded bg-emerald-700 text-white font-mono font-bold text-xs shrink-0">
                        Unit 0{unit.unitNum}
                      </span>
                      <input
                        type="text"
                        value={unit.title}
                        onChange={(e) => handleUnitChange(unit.unitNum, 'title', e.target.value)}
                        className="w-full sm:w-80 p-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center gap-1 text-xs">
                        <span className="text-slate-500 font-medium">Hours:</span>
                        <input
                          type="number"
                          min="1"
                          max="20"
                          value={unit.hours}
                          onChange={(e) =>
                            handleUnitChange(unit.unitNum, 'hours', parseInt(e.target.value) || 0)
                          }
                          className="w-14 p-1 bg-white border border-slate-300 rounded-lg text-xs font-mono font-black text-center text-slate-800"
                        />
                      </div>

                      <select
                        value={unit.coCode}
                        onChange={(e) => handleUnitChange(unit.unitNum, 'coCode', e.target.value)}
                        className="p-1 bg-white border border-slate-300 rounded-lg text-xs font-mono font-bold text-indigo-700"
                      >
                        <option value="CO1">CO1</option>
                        <option value="CO2">CO2</option>
                        <option value="CO3">CO3</option>
                        <option value="CO4">CO4</option>
                        <option value="CO5">CO5</option>
                        <option value="CO6">CO6</option>
                      </select>
                    </div>
                  </div>

                  {/* Topics List */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
                      <span>Lecture Micro-Topics ({unit.topics.length})</span>
                      <button
                        type="button"
                        onClick={() => handleAddTopic(unit.unitNum)}
                        className="text-emerald-700 hover:text-emerald-900 flex items-center gap-1 cursor-pointer font-bold"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add Topic</span>
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      {unit.topics.map((top, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded bg-white border border-slate-200 text-slate-500 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <input
                            type="text"
                            value={top}
                            onChange={(e) => handleTopicTextChange(unit.unitNum, idx, e.target.value)}
                            className="flex-1 p-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 font-medium focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveTopic(unit.unitNum, idx)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 transition-colors"
                            title="Remove topic"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION D: LABORATORY EXPERIMENTS */}
          <div
            ref={labsRef}
            className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-xs">
                  4
                </div>
                <div>
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    Laboratory Experiments & Practical Synchronizations
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Hands-on programming assignments mapped to course outcomes.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddLabExperiment}
                className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold flex items-center gap-1 border border-amber-200 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Experiment</span>
              </button>
            </div>

            <div className="space-y-2">
              {data.labExperiments.map((lab) => (
                <div
                  key={lab.expNo}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2 flex-1">
                    <span className="w-6 h-6 rounded-md bg-amber-100 text-amber-900 font-mono font-bold text-[10px] flex items-center justify-center shrink-0">
                      {lab.expNo}
                    </span>
                    <input
                      type="text"
                      value={lab.title}
                      onChange={(e) => handleLabChange(lab.expNo, 'title', e.target.value)}
                      className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <select
                      value={lab.mappedCo}
                      onChange={(e) => handleLabChange(lab.expNo, 'mappedCo', e.target.value)}
                      className="p-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono font-bold text-purple-700"
                    >
                      <option value="CO1">CO1</option>
                      <option value="CO2">CO2</option>
                      <option value="CO3">CO3</option>
                      <option value="CO4">CO4</option>
                      <option value="CO5">CO5</option>
                      <option value="CO6">CO6</option>
                    </select>

                    <span className="text-[11px] font-mono text-slate-500">{lab.hours} hrs</span>

                    <button
                      type="button"
                      onClick={() => handleRemoveLabExperiment(lab.expNo)}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50"
                      title="Remove experiment"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION E: TEXTBOOKS & REFERENCE BOOKS */}
          <div
            ref={booksRef}
            className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
                  5
                </div>
                <div>
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    Prescribed Textbooks & Reference Literature
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Standard BoS references with edition, author, and publisher citations.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleAddBook('textbooks')}
                className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold flex items-center gap-1 border border-blue-200 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Textbook</span>
              </button>
            </div>

            {/* Textbooks */}
            <div className="space-y-3">
              <strong className="text-[11px] font-bold text-blue-900 uppercase tracking-wider block">
                Primary Textbooks
              </strong>
              {data.textbooks.map((tb, idx) => (
                <div key={tb.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-bold">
                      Textbook 0{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveBook('textbooks', tb.id)}
                      className="text-slate-400 hover:text-rose-600"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Title"
                      value={tb.title}
                      onChange={(e) => handleBookChange('textbooks', tb.id, 'title', e.target.value)}
                      className="p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900"
                    />
                    <input
                      type="text"
                      placeholder="Authors"
                      value={tb.authors}
                      onChange={(e) => handleBookChange('textbooks', tb.id, 'authors', e.target.value)}
                      className="p-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700"
                    />
                    <input
                      type="text"
                      placeholder="Edition"
                      value={tb.edition}
                      onChange={(e) => handleBookChange('textbooks', tb.id, 'edition', e.target.value)}
                      className="p-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700"
                    />
                    <input
                      type="text"
                      placeholder="Publisher & Year"
                      value={`${tb.publisher}, ${tb.year}`}
                      onChange={(e) => handleBookChange('textbooks', tb.id, 'publisher', e.target.value)}
                      className="p-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Reference Books */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <strong className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                  Reference Books
                </strong>
                <button
                  type="button"
                  onClick={() => handleAddBook('referenceBooks')}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Reference</span>
                </button>
              </div>

              {data.referenceBooks.map((rb, idx) => (
                <div key={rb.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-700 text-[10px] font-bold">
                      Ref 0{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveBook('referenceBooks', rb.id)}
                      className="text-slate-400 hover:text-rose-600"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Title"
                      value={rb.title}
                      onChange={(e) => handleBookChange('referenceBooks', rb.id, 'title', e.target.value)}
                      className="p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900"
                    />
                    <input
                      type="text"
                      placeholder="Authors"
                      value={rb.authors}
                      onChange={(e) => handleBookChange('referenceBooks', rb.id, 'authors', e.target.value)}
                      className="p-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

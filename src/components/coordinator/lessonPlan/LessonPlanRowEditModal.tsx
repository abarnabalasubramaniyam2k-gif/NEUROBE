import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Save,
  BookOpen,
  Calendar,
  Layers,
  Clock,
  CheckCircle2,
  AlertTriangle,
  User,
  Wrench,
  FileSpreadsheet
} from 'lucide-react';
import {
  LessonPlanEntry,
  LessonPlanStatus,
  SessionType,
  TEXTBOOK_OPTIONS,
  REFERENCE_BOOK_OPTIONS,
  APPROVED_PEDAGOGY_OPTIONS
} from '../lessonPlanTypes';
import { BLOOM_KNOWLEDGE_LEVELS, BloomKnowledgeLevel } from '../topicTypes';

interface LessonPlanRowEditModalProps {
  entry: LessonPlanEntry;
  onSave: (updated: LessonPlanEntry) => void;
  onClose: () => void;
}

export const LessonPlanRowEditModal: React.FC<LessonPlanRowEditModalProps> = ({
  entry,
  onSave,
  onClose,
}) => {
  const [formData, setFormData] = useState<LessonPlanEntry>({ ...entry });

  const handleAiSuggestPedagogy = () => {
    // Pick tailored pedagogy and teaching aid
    const suggestions = [
      { pedagogy: 'Problem-Based Learning (PBL)', tool: 'VS Code Live Debugger & GDB', aid: 'Worksheet & Case Study Trace' },
      { pedagogy: 'Live Coding Demonstration', tool: 'C++ Interactive Compiler (Godbolt)', aid: 'Slides Deck & Live Share' },
      { pedagogy: 'Collaborative Exercise & TPS', tool: 'Miro Board & LaTeX Proof Canvas', aid: 'Peer Discussion Worksheet' },
      { pedagogy: 'Visual Animation & Tracing', tool: 'VisuAlgo Simulator', aid: 'Interactive Memory Trace Model' },
    ];
    const picked = suggestions[Math.floor(Math.random() * suggestions.length)];
    setFormData({
      ...formData,
      pedagogy: picked.pedagogy,
      ictTool: picked.tool,
      teachingAid: picked.aid,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-mono font-black text-xs flex items-center justify-center">
              #{formData.sequence}
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900">
                Edit Instructional Session #{formData.sequence}
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                Unit {formData.unit} • {formData.topicCode} • {formData.sessionType} Session
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto text-xs">
          {/* Top row: Unit, Code, SessionType, Hours, Status */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Unit Number</label>
              <select
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: parseInt(e.target.value, 10) || 1 })}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
              >
                <option value={1}>Unit 1</option>
                <option value={2}>Unit 2</option>
                <option value={3}>Unit 3</option>
                <option value={4}>Unit 4</option>
                <option value={5}>Unit 5</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Topic Code</label>
              <input
                type="text"
                value={formData.topicCode}
                onChange={(e) => setFormData({ ...formData, topicCode: e.target.value })}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                placeholder="1.2"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Session Type</label>
              <select
                value={formData.sessionType}
                onChange={(e) => setFormData({ ...formData, sessionType: e.target.value as SessionType })}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-medium"
              >
                <option value="Theory">Theory</option>
                <option value="Lab">Lab</option>
                <option value="Tutorial">Tutorial</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Hours</label>
              <input
                type="number"
                step="0.25"
                min="0.25"
                max="6"
                value={formData.hours}
                onChange={(e) => setFormData({ ...formData, hours: parseFloat(e.target.value) || 1.0 })}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-center"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as LessonPlanStatus })}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
              >
                <option value="Draft">Draft</option>
                <option value="Reviewed">Reviewed</option>
                <option value="Approved">Approved</option>
                <option value="Archived">Archived</option>
              </select>
            </div>
          </div>

          {/* Topic Title */}
          <div>
            <label className="block font-bold text-slate-700 mb-1">Topic Title</label>
            <input
              type="text"
              value={formData.topicTitle}
              onChange={(e) => setFormData({ ...formData, topicTitle: e.target.value })}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
              placeholder="Topic Title"
              required
            />
          </div>

          {/* Subtopic Detail */}
          <div>
            <label className="block font-bold text-slate-700 mb-1">Instructional Scope & Nuance</label>
            <textarea
              rows={2}
              value={formData.subtopicDetail || ''}
              onChange={(e) => setFormData({ ...formData, subtopicDetail: e.target.value })}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 leading-relaxed"
              placeholder="Specific syllabus subtopics, algorithms, or concepts taught in this lecture session..."
            />
          </div>

          {/* Knowledge Level & CO Code */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Bloom's Knowledge Level</label>
              <select
                value={formData.knowledgeLevel}
                onChange={(e) =>
                  setFormData({ ...formData, knowledgeLevel: e.target.value as BloomKnowledgeLevel })
                }
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
              >
                {BLOOM_KNOWLEDGE_LEVELS.map((k) => (
                  <option key={k.level} value={k.level}>
                    {k.shortCode} — {k.level}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Mapped Course Outcome</label>
              <select
                value={formData.coCode}
                onChange={(e) => setFormData({ ...formData, coCode: e.target.value })}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
              >
                <option value="CO1">CO1 (Linear Data Structures)</option>
                <option value="CO2">CO2 (Trees & Balanced Trees)</option>
                <option value="CO3">CO3 (Graph Network Algorithms)</option>
                <option value="CO4">CO4 (Hashing & Priority Queues)</option>
                <option value="CO5">CO5 (Algorithm Design Paradigms)</option>
                <option value="CO6">CO6 (Intractability & Software Synthesis)</option>
              </select>
            </div>
          </div>

          {/* Textbook & Reference Book */}
          <div className="space-y-3 p-3 bg-slate-50/80 rounded-xl border border-slate-200/80">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                Prescribed Reading References
              </span>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Textbook Citation</label>
              <input
                type="text"
                list="textbook-modal-list"
                value={formData.textbookRef}
                onChange={(e) => setFormData({ ...formData, textbookRef: e.target.value })}
                className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                placeholder="e.g. T1: Weiss Ch. 3 (Lists, Stacks, and Queues)"
              />
              <datalist id="textbook-modal-list">
                {TEXTBOOK_OPTIONS.map((t) => (
                  <option key={t} value={t} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Reference Book Citation</label>
              <input
                type="text"
                list="refbook-modal-list"
                value={formData.referenceBookRef}
                onChange={(e) => setFormData({ ...formData, referenceBookRef: e.target.value })}
                className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                placeholder="e.g. R1: Gilberg Ch. 4 (Stack Applications)"
              />
              <datalist id="refbook-modal-list">
                {REFERENCE_BOOK_OPTIONS.map((r) => (
                  <option key={r} value={r} />
                ))}
              </datalist>
            </div>
          </div>

          {/* Pedagogy, ICT Tool & Teaching Aid */}
          <div className="space-y-3 p-3 bg-purple-50/50 rounded-xl border border-purple-100">
            <div className="flex items-center justify-between">
              <span className="font-bold text-purple-900 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                Pedagogical Delivery & ICT Aids
              </span>
              <button
                type="button"
                onClick={handleAiSuggestPedagogy}
                className="px-2 py-0.5 rounded-md bg-purple-100 hover:bg-purple-200 text-purple-800 text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-purple-600" />
                AI Auto-Suggest Method
              </button>
            </div>

            <div>
              <label className="block font-semibold text-purple-950 mb-1">Pedagogical Method</label>
              <select
                value={formData.pedagogy}
                onChange={(e) => setFormData({ ...formData, pedagogy: e.target.value })}
                className="w-full p-2 bg-white border border-purple-200 rounded-lg text-xs font-medium"
              >
                {APPROVED_PEDAGOGY_OPTIONS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">ICT Tool / Software</label>
                <input
                  type="text"
                  value={formData.ictTool || ''}
                  onChange={(e) => setFormData({ ...formData, ictTool: e.target.value })}
                  placeholder="e.g. VS Code Live Share / VisuAlgo"
                  className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Teaching Aid / Material</label>
                <input
                  type="text"
                  value={formData.teachingAid || ''}
                  onChange={(e) => setFormData({ ...formData, teachingAid: e.target.value })}
                  placeholder="e.g. Slides Deck 04, Worksheet #2"
                  className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                />
              </div>
            </div>
          </div>

          {/* Footer Controls */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Session Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

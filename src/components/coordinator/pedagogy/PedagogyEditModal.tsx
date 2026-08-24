import React, { useState, useEffect } from 'react';
import {
  X,
  Check,
  Sparkles,
  BookOpen,
  Clock,
  Layers,
  ArrowRight,
  RotateCcw,
  Sliders,
  CheckCircle2,
  Tv,
  Users,
  Code2,
  Terminal,
  FileText
} from 'lucide-react';
import {
  PedagogyRecommendation,
  PEDAGOGY_LIBRARY,
  AlternativePedagogy
} from '../pedagogyTypes';

interface PedagogyEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  topicTitle: string;
  topicCode: string;
  recommendation: PedagogyRecommendation | null;
  mode: 'edit' | 'replace';
  onSaveEdit: (updated: Partial<PedagogyRecommendation>) => void;
  onSelectReplacement: (replacement: AlternativePedagogy) => void;
}

export const PedagogyEditModal: React.FC<PedagogyEditModalProps> = ({
  isOpen,
  onClose,
  topicTitle,
  topicCode,
  recommendation,
  mode,
  onSaveEdit,
  onSelectReplacement,
}) => {
  // Edit Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [shortReason, setShortReason] = useState('');
  const [topicContext, setTopicContext] = useState('');
  const [estimatedDuration, setEstimatedDuration] = useState('45 mins');
  const [ictTool, setIctTool] = useState('');

  // Selected Library item for replacement
  const [selectedLibraryItem, setSelectedLibraryItem] = useState<AlternativePedagogy | null>(null);

  useEffect(() => {
    if (recommendation) {
      setTitle(recommendation.title);
      setCategory(recommendation.category);
      setShortReason(recommendation.shortReason);
      setTopicContext(recommendation.topicContext);
      setEstimatedDuration(recommendation.estimatedDuration);
      setIctTool(recommendation.ictTool || '');
      setSelectedLibraryItem(null);
    }
  }, [recommendation, isOpen]);

  if (!isOpen || !recommendation) return null;

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveEdit({
      title: title.trim(),
      category: category.trim(),
      shortReason: shortReason.trim(),
      topicContext: topicContext.trim(),
      estimatedDuration: estimatedDuration.trim(),
      ictTool: ictTool.trim(),
      status: 'Accepted',
    });
    onClose();
  };

  const handleReplaceSubmit = () => {
    if (selectedLibraryItem) {
      onSelectReplacement(selectedLibraryItem);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl z-10 border border-slate-200 overflow-hidden animate-scaleUp">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              {mode === 'edit' ? (
                <Sliders className="w-5 h-5 text-indigo-300" />
              ) : (
                <RotateCcw className="w-5 h-5 text-amber-300" />
              )}
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 block">
                {topicCode} • {topicTitle}
              </span>
              <h3 className="text-sm font-bold text-white">
                {mode === 'edit'
                  ? `Edit Recommendation #${recommendation.rank}`
                  : `Replace Recommendation #${recommendation.rank}`}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
          {mode === 'edit' ? (
            /* EDIT FORM */
            <form onSubmit={handleEditSubmit} className="space-y-4">
              {/* Recommendation Title */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Pedagogy Model Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Problem-Based Learning"
                  className="w-full text-xs p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 bg-slate-50 text-slate-900 font-semibold"
                />
              </div>

              {/* Category & Estimated Duration */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="e.g. Authentic Engineering Scenarios"
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center justify-between">
                    <span>Estimated Duration</span>
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                  </label>
                  <select
                    value={estimatedDuration}
                    onChange={(e) => setEstimatedDuration(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 font-medium"
                  >
                    <option value="20 mins">20 mins (Micro-Activity)</option>
                    <option value="30 mins">30 mins (Standard Sprint)</option>
                    <option value="40 mins">40 mins (Deep Drill)</option>
                    <option value="45 mins">45 mins (Full Lecture)</option>
                    <option value="50 mins">50 mins (Extended Workshop)</option>
                    <option value="60 mins">60 mins (Lab Integration)</option>
                  </select>
                </div>
              </div>

              {/* Short Reason */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Short Pedagogical Reason <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={2}
                  required
                  value={shortReason}
                  onChange={(e) => setShortReason(e.target.value)}
                  placeholder="Explain why this pedagogy matches this specific topic..."
                  className="w-full text-xs p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 bg-slate-50 text-slate-900"
                />
              </div>

              {/* Topic Context */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Topic Context & Learning Outcome Link
                </label>
                <input
                  type="text"
                  value={topicContext}
                  onChange={(e) => setTopicContext(e.target.value)}
                  placeholder="e.g. Unit 1: Stacks (LIFO), Infix-Postfix Conversion"
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900"
                />
              </div>

              {/* ICT Tool */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Recommended ICT Tooling <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={ictTool}
                  onChange={(e) => setIctTool(e.target.value)}
                  placeholder="e.g. Visual Studio Code Live Share, VisuAlgo, Jupyter Notebook"
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
                >
                  <Check className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          ) : (
            /* REPLACE SELECTION CATALOG */
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800 block">Select an Alternative Active Pedagogy:</span>
                  <span>Choose from institutional OBE-compliant active learning methodologies below to substitute Recommendation #{recommendation.rank}.</span>
                </div>
              </div>

              <div className="space-y-2.5">
                {PEDAGOGY_LIBRARY.map((item) => {
                  const isSelected = selectedLibraryItem?.title === item.title;
                  return (
                    <div
                      key={item.title}
                      onClick={() => setSelectedLibraryItem(item)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-50/90 border-indigo-400 ring-2 ring-indigo-500 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-slate-900">{item.title}</span>
                            <span className="text-[10px] font-bold text-indigo-700 px-2 py-0.5 rounded bg-indigo-50 border border-indigo-100">
                              {item.category}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed font-medium">
                            {item.description}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-slate-500">
                            <span>Best for: <strong className="text-slate-700">{item.bestFor}</strong></span>
                            <span>•</span>
                            <span>Est: <strong className="text-indigo-600 font-mono">{item.defaultDuration}</strong></span>
                          </div>
                        </div>

                        <div className="shrink-0">
                          {isSelected ? (
                            <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                          ) : (
                            <div className="w-5 h-5 rounded-full border border-slate-300" />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!selectedLibraryItem}
                  onClick={handleReplaceSubmit}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:hover:bg-indigo-600 text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
                >
                  <Check className="w-4 h-4" />
                  <span>Apply Selected Replacement</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

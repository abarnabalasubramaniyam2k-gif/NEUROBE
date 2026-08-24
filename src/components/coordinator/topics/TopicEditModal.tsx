import React, { useState, useEffect } from 'react';
import { X, Check, BookOpen, Clock, Award, Layers, Sparkles } from 'lucide-react';
import {
  TopicItem,
  BloomKnowledgeLevel,
  TopicStatus,
  BLOOM_KNOWLEDGE_LEVELS,
} from '../topicTypes';

interface TopicEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (topicData: Partial<TopicItem>) => void;
  initialData?: Partial<TopicItem> | null;
  parentTopicTitle?: string;
  targetUnit?: number;
  isSubtopic?: boolean;
}

export const TopicEditModal: React.FC<TopicEditModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  parentTopicTitle,
  targetUnit = 1,
  isSubtopic = false,
}) => {
  const [title, setTitle] = useState('');
  const [unit, setUnit] = useState<number>(targetUnit);
  const [estimatedHours, setEstimatedHours] = useState<number>(1.5);
  const [knowledgeLevel, setKnowledgeLevel] = useState<BloomKnowledgeLevel>('K3 Apply');
  const [status, setStatus] = useState<TopicStatus>('Draft');
  const [description, setDescription] = useState('');
  const [coCode, setCoCode] = useState('CO1');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setUnit(initialData.unit || targetUnit);
      setEstimatedHours(initialData.estimatedHours ?? 1.5);
      setKnowledgeLevel(initialData.knowledgeLevel || 'K3 Apply');
      setStatus(initialData.status || 'Draft');
      setDescription(initialData.description || '');
      setCoCode(initialData.coCode || `CO${initialData.unit || targetUnit}`);
    } else {
      setTitle('');
      setUnit(targetUnit);
      setEstimatedHours(isSubtopic ? 1.0 : 2.0);
      setKnowledgeLevel('K3 Apply');
      setStatus('Draft');
      setDescription('');
      setCoCode(`CO${targetUnit}`);
    }
  }, [initialData, targetUnit, isSubtopic, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      ...(initialData?.id ? { id: initialData.id } : {}),
      title: title.trim(),
      unit,
      estimatedHours: Number(estimatedHours) || 1,
      knowledgeLevel,
      status,
      description: description.trim(),
      coCode,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl z-10 border border-slate-200 overflow-hidden animate-scaleUp">
        {/* Modal Header */}
        <div className="p-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              <BookOpen className="w-5 h-5 text-indigo-300" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 block">
                {isSubtopic ? 'Subtopic Architecture' : 'Topic Configuration'}
              </span>
              <h3 className="text-sm font-bold text-white">
                {initialData?.id
                  ? `Edit ${isSubtopic ? 'Subtopic' : 'Topic'}`
                  : `Add ${isSubtopic ? 'New Subtopic' : 'New Main Topic'}`}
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

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {parentTopicTitle && (
            <div className="p-3 bg-indigo-50/70 rounded-xl border border-indigo-100 text-xs text-indigo-950 flex items-start gap-2">
              <Layers className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-[11px] font-bold text-indigo-700 block">Parent Topic:</span>
                <span className="font-semibold">{parentTopicTitle}</span>
              </div>
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Topic Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Dynamic Array Doubling Strategy & Amortized Complexity"
              className="w-full text-xs p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50 text-slate-900"
            />
          </div>

          {/* Unit & Estimated Hours */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Unit Assignment</label>
              <select
                value={unit}
                onChange={(e) => {
                  const u = Number(e.target.value);
                  setUnit(u);
                  setCoCode(`CO${u}`);
                }}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 font-medium"
              >
                <option value={1}>Unit 1: Linear Data Structures</option>
                <option value={2}>Unit 2: Trees & Balanced Trees</option>
                <option value={3}>Unit 3: Graphs & Algorithms</option>
                <option value={4}>Unit 4: Hashing & Heaps</option>
                <option value={5}>Unit 5: DP & Intractability</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center justify-between">
                <span>Estimated Hours</span>
                <span className="text-[11px] text-indigo-600 font-mono font-bold">{estimatedHours} hrs</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.25"
                  min="0.25"
                  max="10"
                  value={estimatedHours}
                  onChange={(e) => setEstimatedHours(parseFloat(e.target.value) || 0.5)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 font-mono font-bold"
                />
              </div>
            </div>
          </div>

          {/* Knowledge Level (Bloom's Taxonomy) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Knowledge Level (Bloom’s Taxonomy)</span>
              <span className="text-[10px] text-slate-400 font-normal">Cognitive Depth</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {BLOOM_KNOWLEDGE_LEVELS.map((bl) => {
                const isSelected = knowledgeLevel === bl.level;
                return (
                  <button
                    key={bl.level}
                    type="button"
                    onClick={() => setKnowledgeLevel(bl.level)}
                    className={`p-2 rounded-xl text-left border transition-all cursor-pointer ${
                      isSelected
                        ? `${bl.bg} ${bl.border} ring-2 ring-indigo-500 font-bold`
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 opacity-80'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-[11px] font-black font-mono ${bl.color}`}>
                        {bl.shortCode}
                      </span>
                      {isSelected && <Check className="w-3 h-3 text-indigo-600" />}
                    </div>
                    <div className="text-[10px] text-slate-700 font-semibold truncate mt-0.5">
                      {bl.level.split(' ')[1]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Status & CO Mapping */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TopicStatus)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 font-medium"
              >
                <option value="Draft">Draft</option>
                <option value="AI Suggested">AI Suggested</option>
                <option value="In Review">In Review</option>
                <option value="Approved">Approved</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Course Outcome (CO)</label>
              <select
                value={coCode}
                onChange={(e) => setCoCode(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 font-medium"
              >
                <option value="CO1">CO1 (Unit 1)</option>
                <option value="CO2">CO2 (Unit 2)</option>
                <option value="CO3">CO3 (Unit 3)</option>
                <option value="CO4">CO4 (Unit 4)</option>
                <option value="CO5">CO5 (Unit 5)</option>
                <option value="CO6">CO6 (Capstone / System Design)</option>
              </select>
            </div>
          </div>

          {/* Description (Optional) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Description / Pedagogical Scope <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide instructional objectives, key theorems, laboratory prerequisites, or learning scope..."
              className="w-full text-xs p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 bg-slate-50 text-slate-900"
            />
          </div>

          {/* Action Footer */}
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
              <span>{initialData?.id ? 'Update Topic' : 'Save Topic Item'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

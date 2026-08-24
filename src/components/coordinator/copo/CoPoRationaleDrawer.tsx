import React, { useState, useEffect } from 'react';
import {
  X,
  Sparkles,
  CheckCircle2,
  Edit3,
  XCircle,
  RefreshCw,
  Award,
  BookOpen,
  Info,
  Sliders,
  Check,
  ChevronRight,
  ShieldCheck,
  MessageSquare
} from 'lucide-react';
import { CoPoMappingItem, ProgramOutcomeDef, CourseOutcomeDef } from '../copoTypes';

interface CoPoRationaleDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCell: CoPoMappingItem | null;
  courseOutcome: CourseOutcomeDef | undefined;
  programOutcome: ProgramOutcomeDef | undefined;
  onAccept: (coCode: string, poCode: string) => void;
  onEdit: (coCode: string, poCode: string, newLevel: number, newRationale: string, newJustification: string) => void;
  onReject: (coCode: string, poCode: string) => void;
  onRegenerate: (coCode: string, poCode: string) => void;
  isRegenerating?: boolean;
}

export const CoPoRationaleDrawer: React.FC<CoPoRationaleDrawerProps> = ({
  isOpen,
  onClose,
  selectedCell,
  courseOutcome,
  programOutcome,
  onAccept,
  onEdit,
  onReject,
  onRegenerate,
  isRegenerating = false,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editLevel, setEditLevel] = useState<number>(selectedCell?.level ?? 0);
  const [editRationale, setEditRationale] = useState<string>(selectedCell?.rationale ?? '');
  const [editJustification, setEditJustification] = useState<string>(selectedCell?.justification ?? '');

  useEffect(() => {
    if (selectedCell) {
      setEditLevel(selectedCell.level);
      setEditRationale(selectedCell.rationale);
      setEditJustification(selectedCell.justification || '');
      setIsEditing(false);
    }
  }, [selectedCell]);

  if (!isOpen || !selectedCell || !courseOutcome || !programOutcome) {
    return null;
  }

  const handleSaveEdit = () => {
    onEdit(selectedCell.coCode, selectedCell.poCode, editLevel, editRationale, editJustification);
    setIsEditing(false);
  };

  const getStrengthLabel = (lvl: number) => {
    switch (lvl) {
      case 3:
        return 'Substantial / High (Level 3)';
      case 2:
        return 'Moderate / Medium (Level 2)';
      case 1:
        return 'Slight / Low (Level 1)';
      default:
        return 'No Correlation (— / 0)';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-xl bg-white h-full shadow-2xl z-10 flex flex-col border-l border-slate-200 animate-slideLeft overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex items-center justify-between border-b border-slate-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-indigo-500/30 text-indigo-200 font-mono text-xs font-bold border border-indigo-400/30">
                {selectedCell.coCode} ↔ {selectedCell.poCode}
              </span>
              <span className="text-xs text-slate-300 font-medium">Correlation Rationale Inspector</span>
            </div>
            <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              <span>Mapping Analysis & Justification</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition-colors cursor-pointer"
            title="Close Drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Status & Confidence Banner */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Correlation Status
              </span>
              <div className="flex items-center gap-2">
                {selectedCell.status === 'AI Suggested' && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                    AI Suggested
                  </span>
                )}
                {selectedCell.status === 'Approved' && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Approved & Ratified
                  </span>
                )}
                {selectedCell.status === 'Edited' && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-bold border border-blue-200">
                    <Edit3 className="w-3.5 h-3.5 text-blue-600" />
                    Manually Edited
                  </span>
                )}
                {selectedCell.status === 'Rejected' && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold border border-rose-200">
                    <XCircle className="w-3.5 h-3.5 text-rose-600" />
                    Rejected
                  </span>
                )}
                {selectedCell.status === 'Draft' && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">
                    Draft
                  </span>
                )}
              </div>
            </div>

            <div className="text-right space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                AI Confidence
              </span>
              <div className="flex items-center gap-2 justify-end">
                <div className="w-20 bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      selectedCell.confidence >= 90
                        ? 'bg-emerald-500'
                        : selectedCell.confidence >= 80
                        ? 'bg-indigo-500'
                        : 'bg-amber-500'
                    }`}
                    style={{ width: `${selectedCell.confidence}%` }}
                  />
                </div>
                <span className="font-mono font-black text-sm text-slate-900">
                  {selectedCell.confidence}%
                </span>
              </div>
            </div>
          </div>

          {/* Section 1: Course Outcome Description */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 font-mono font-black text-xs">
                  {courseOutcome.code}
                </span>
                <span className="text-xs font-bold text-slate-700">Course Outcome Description</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-900 font-mono text-[11px] font-bold">
                {courseOutcome.bloomsLevel}
              </span>
            </div>
            <p className="text-xs font-medium text-slate-800 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
              {courseOutcome.statement}
            </p>
          </div>

          {/* Section 2: Program Outcome Description (PO 2025 v1) */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-900 text-white font-mono font-black text-xs">
                  {programOutcome.code}
                </span>
                <span className="text-xs font-bold text-slate-900">{programOutcome.name}</span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
                PO 2025 v1
              </span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
              {programOutcome.description}
            </p>
          </div>

          {/* Section 3: Mapping Strength & Academic Level */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Correlation Strength:
              </span>
              <span className="text-xs font-bold text-indigo-700">
                {getStrengthLabel(isEditing ? editLevel : selectedCell.level)}
              </span>
            </div>

            {isEditing ? (
              <div className="grid grid-cols-4 gap-2 pt-1">
                {[0, 1, 2, 3].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setEditLevel(lvl)}
                    className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex flex-col items-center gap-1 ${
                      editLevel === lvl
                        ? lvl === 3
                          ? 'bg-emerald-600 text-white ring-2 ring-emerald-600 shadow-xs'
                          : lvl === 2
                          ? 'bg-indigo-600 text-white ring-2 ring-indigo-600 shadow-xs'
                          : lvl === 1
                          ? 'bg-blue-500 text-white ring-2 ring-blue-500 shadow-xs'
                          : 'bg-slate-900 text-white ring-2 ring-slate-900 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-sm font-black font-mono">{lvl === 0 ? '—' : lvl}</span>
                    <span className="text-[10px] opacity-90">
                      {lvl === 3 ? 'Substantial' : lvl === 2 ? 'Moderate' : lvl === 1 ? 'Slight' : 'None'}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div
                  className={`w-10 h-10 rounded-xl font-mono font-black text-sm flex items-center justify-center ${
                    selectedCell.level === 3
                      ? 'bg-emerald-600 text-white'
                      : selectedCell.level === 2
                      ? 'bg-indigo-600 text-white'
                      : selectedCell.level === 1
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {selectedCell.level > 0 ? selectedCell.level : '—'}
                </div>
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-slate-800">
                    {getStrengthLabel(selectedCell.level)}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {selectedCell.level > 0
                      ? 'Academic articulation weight factored into direct program attainment calculations.'
                      : 'No direct correlation identified between cognitive outcomes and graduate attribute.'}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 4: AI Suggested Rationale & Academic Justification */}
          <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100/80 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span className="text-xs font-bold text-indigo-950 uppercase tracking-wider">
                  Curricular Rationale & Evidence
                </span>
              </div>
              {selectedCell.aiSuggestedLevel !== undefined && (
                <span className="text-[10px] text-indigo-700 font-medium">
                  AI Model Recommendation: Level {selectedCell.aiSuggestedLevel}
                </span>
              )}
            </div>

            {isEditing ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Academic Rationale:
                  </label>
                  <textarea
                    rows={4}
                    value={editRationale}
                    onChange={(e) => setEditRationale(e.target.value)}
                    placeholder="Enter evidence-based rationale linking course syllabus outcomes with this graduate attribute..."
                    className="w-full text-xs p-3 rounded-xl border border-indigo-200 bg-white text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Assessment Evidence / Justification (Optional):
                  </label>
                  <input
                    type="text"
                    value={editJustification}
                    onChange={(e) => setEditJustification(e.target.value)}
                    placeholder="e.g. Evaluated via CIA-1 Q3 and End-Sem Lab Project..."
                    className="w-full text-xs p-2.5 rounded-xl border border-indigo-200 bg-white text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveEdit}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Save Adjustments
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-indigo-950 font-medium leading-relaxed bg-white/90 p-3.5 rounded-xl border border-indigo-100/60 shadow-2xs">
                  {selectedCell.rationale || 'No rationale formulated yet.'}
                </p>

                {selectedCell.justification && (
                  <div className="text-[11px] text-slate-600 bg-white/60 p-2.5 rounded-lg border border-indigo-50 flex items-start gap-2">
                    <Info className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold text-slate-700">Assessment Anchor: </strong>
                      <span>{selectedCell.justification}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Drawer Actions Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
          {/* Left action: Regenerate with NEURO AI */}
          <button
            type="button"
            onClick={() => onRegenerate(selectedCell.coCode, selectedCell.poCode)}
            disabled={isRegenerating}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200 transition-colors cursor-pointer disabled:opacity-50"
            title="Re-analyze this outcome against PO definition with NEURO AI"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRegenerating ? 'animate-spin' : ''}`} />
            <span>{isRegenerating ? 'Regenerating...' : 'Regenerate Suggestion'}</span>
          </button>

          {/* Right actions: Reject, Edit, Accept */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onReject(selectedCell.coCode, selectedCell.poCode)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-rose-50 text-rose-700 text-xs font-bold border border-rose-200 transition-colors cursor-pointer shadow-2xs"
            >
              <XCircle className="w-3.5 h-3.5 text-rose-500" />
              <span>Reject</span>
            </button>

            {!isEditing && (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition-colors cursor-pointer shadow-2xs"
              >
                <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                <span>Edit</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onAccept(selectedCell.coCode, selectedCell.poCode)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Accept</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

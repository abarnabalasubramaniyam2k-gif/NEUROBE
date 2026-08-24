import React from 'react';
import { Sparkles, X, Check, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface RationaleModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  confidence: number;
  rationale: string;
  justification?: string;
  detailsList?: string[];
  onAccept?: () => void;
  onRegenerate?: () => void;
  onEdit?: () => void;
  onReject?: () => void;
  actionType?: 'mapping' | 'question' | 'remediation' | 'general';
}

export const RationaleModal: React.FC<RationaleModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  confidence,
  rationale,
  justification,
  detailsList,
  onAccept,
  onRegenerate,
  onEdit,
  onReject,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in duration-150">
      <div
        className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-purple-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white p-5 flex items-start justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-2xl pointer-events-none -mr-16 -mt-16" />
          <div className="flex items-start gap-3.5 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center shrink-0 shadow-inner">
              <Sparkles className="w-5 h-5 text-purple-300 animate-pulse" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-200 text-xs font-semibold uppercase tracking-wider mb-1 border border-purple-400/20">
                NEURO AI Assistive Rationale
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">{title}</h3>
              {subtitle && <p className="text-purple-200 text-xs mt-0.5">{subtitle}</p>}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          {/* Confidence Indicator */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-purple-50/70 border border-purple-100">
            <div>
              <span className="text-xs font-semibold text-purple-900 uppercase tracking-wide">
                NEURO AI Model Confidence
              </span>
              <p className="text-xs text-purple-700 mt-0.5">
                Calculated across NBA OBE Criteria 3 & Bloom’s Revised Taxonomy matrices
              </p>
            </div>
            <div className="flex items-baseline gap-1 bg-white px-3 py-1.5 rounded-lg border border-purple-200 shadow-2xs">
              <span className="text-lg font-extrabold text-purple-700">{confidence}%</span>
              <span className="text-xs font-semibold text-emerald-600">High Reliability</span>
            </div>
          </div>

          {/* Rationale Section */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600" />
              Algorithmic Formulation Rationale
            </h4>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-slate-800 leading-relaxed">
              {rationale}
            </div>
          </div>

          {/* Academic Justification */}
          {justification && (
            <div>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Curriculum Correlation Justification
              </h4>
              <p className="text-xs text-slate-600 bg-amber-50/60 p-3 rounded-lg border border-amber-200/70">
                {justification}
              </p>
            </div>
          )}

          {/* Bullet Breakdown if provided */}
          {detailsList && detailsList.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Evaluation Evidence Breakdown
              </h4>
              <ul className="space-y-1.5">
                {detailsList.map((item, idx) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Assistive Notice */}
          <div className="p-3 rounded-lg bg-slate-100/80 border border-slate-200 flex items-start gap-2.5 text-slate-600 text-xs">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>
              <strong>Assistive Principle:</strong> NEURO AI suggestions are non-autonomous drafts. 
              Academic faculty verification and final approval are strictly mandatory.
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-slate-50 border-t border-slate-200/80 px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {onRegenerate && (
              <button
                type="button"
                onClick={() => {
                  onRegenerate();
                  onClose();
                }}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 hover:border-slate-300 flex items-center gap-1.5 transition-colors shadow-2xs"
              >
                <RotateCcw className="w-3.5 h-3.5 text-purple-600" />
                Regenerate Draft
              </button>
            )}
            {onReject && (
              <button
                type="button"
                onClick={() => {
                  onReject();
                  onClose();
                }}
                className="px-3 py-2 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 transition-colors"
              >
                Reject Suggestion
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {onEdit && (
              <button
                type="button"
                onClick={() => {
                  onEdit();
                  onClose();
                }}
                className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
              >
                Edit Parameters
              </button>
            )}
            {onAccept && (
              <button
                type="button"
                onClick={() => {
                  onAccept();
                  onClose();
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-lg shadow-sm flex items-center gap-1.5 transition-all"
              >
                <Check className="w-4 h-4" />
                Accept & Adopt
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

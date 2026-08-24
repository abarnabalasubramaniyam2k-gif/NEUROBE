import React, { useState } from 'react';
import {
  Sparkles,
  X,
  CheckCircle2,
  Download,
  Copy,
  Check,
  ExternalLink,
  BookOpen,
  Layers,
  FileText,
  Target,
  Clock,
  User,
  Zap,
  ArrowRight
} from 'lucide-react';
import { AiJobItem } from '../../types';

interface AiJobResultModalProps {
  job: AiJobItem | null;
  isOpen: boolean;
  onClose: () => void;
  onNavigateToModule?: (moduleId: string) => void;
}

export const AiJobResultModal: React.FC<AiJobResultModalProps> = ({
  job,
  isOpen,
  onClose,
  onNavigateToModule,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !job || !job.resultData) return null;

  const { resultData } = job;

  const handleCopy = () => {
    const textToCopy = resultData.contentPreview || JSON.stringify(resultData, null, 2);
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getJobTypeColor = (type: string) => {
    switch (type) {
      case 'Syllabus Extraction':
        return 'from-blue-600 to-indigo-600';
      case 'CO–PO Mapping':
        return 'from-purple-600 to-indigo-600';
      case 'Topic Structuring':
        return 'from-emerald-600 to-teal-600';
      case 'Lesson Plan':
        return 'from-amber-600 to-orange-600';
      case 'Material Generation':
        return 'from-cyan-600 to-blue-600';
      case 'Question Generation':
        return 'from-violet-600 to-purple-600';
      case 'Marks Extraction':
        return 'from-rose-600 to-orange-600';
      default:
        return 'from-slate-700 to-slate-900';
    }
  };

  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-2xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className={`p-6 bg-gradient-to-r ${getJobTypeColor(
            job.jobType
          )} text-white flex items-start justify-between relative`}
        >
          <div className="space-y-1.5 pr-8">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/20 text-white backdrop-blur-xs">
                {job.jobType}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-black/20 text-white">
                {job.courseCode || job.course.split('-')[0].trim()}
              </span>
              {job.confidenceScore && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/30 text-emerald-100 border border-emerald-400/40 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-300" />
                  {job.confidenceScore}% Confidence
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">{job.title}</h2>
            <div className="flex items-center gap-4 text-xs text-purple-100 flex-wrap pt-1">
              <span className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                {job.course}
              </span>
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5" />
                {job.initiatedBy}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {job.timestamp}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-white/70 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50/50">
          {/* Executive Summary Card */}
          <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                Executive Synthesis Summary
              </h3>
              <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Verified & Ready
              </span>
            </div>
            <p className="text-sm font-medium text-slate-800 leading-relaxed">
              {resultData.summary}
            </p>
          </div>

          {/* Key Output Metrics Grid */}
          {resultData.keyOutputs && resultData.keyOutputs.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 px-1">
                Extracted Metric Indicators
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {resultData.keyOutputs.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs text-center space-y-0.5"
                  >
                    <p className="text-[11px] text-slate-500 font-medium">{metric.label}</p>
                    <p className="text-base font-black text-slate-900">{metric.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Structured Output Breakdown */}
          {resultData.structuredItems && resultData.structuredItems.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 px-1 flex items-center justify-between">
                <span>Structured Artifact Entities</span>
                <span className="text-[11px] font-semibold text-indigo-600 lowercase">
                  {resultData.structuredItems.length} items parsed
                </span>
              </h4>
              <div className="space-y-2">
                {resultData.structuredItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-white rounded-xl border border-slate-200 hover:border-indigo-200 shadow-2xs transition-all flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-slate-900">{item.title}</span>
                        {item.tag && (
                          <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      {item.subtitle && (
                        <p className="text-xs text-slate-600 leading-snug">{item.subtitle}</p>
                      )}
                    </div>
                    {item.score && (
                      <span className="text-[11px] font-black text-slate-700 bg-slate-100 px-2 py-1 rounded-lg shrink-0">
                        {item.score}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Raw Text / Code Content Preview */}
          {resultData.contentPreview && (
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Formatted Artifact Preview
                </h4>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5 px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Artifact</span>
                    </>
                  )}
                </button>
              </div>
              <div className="p-4 bg-slate-900 rounded-xl text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800 whitespace-pre-wrap">
                {resultData.contentPreview}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-slate-500 font-medium">
            Format: {resultData.downloadableFormat || 'JSON / Academic Dossier'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="px-3.5 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Data</span>
            </button>

            {resultData.appliedModule && onNavigateToModule && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToModule(resultData.appliedModule!);
                }}
                className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-2xs transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>Apply to Course Module</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 text-xs font-bold text-slate-700 bg-slate-200 hover:bg-slate-300 rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

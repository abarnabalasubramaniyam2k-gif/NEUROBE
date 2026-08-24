import React, { useState } from 'react';
import {
  X,
  FileText,
  CheckCircle2,
  Download,
  Copy,
  Check,
  Bookmark,
  Share2,
  ShieldCheck,
  Calendar,
  UserCheck,
  BookOpen,
  Layers,
  Sparkles,
  ExternalLink,
  Award
} from 'lucide-react';
import { StudentCourseMaterial } from './studentCoursesTypes';

interface StudentMaterialReaderModalProps {
  material: StudentCourseMaterial | null;
  courseCode: string;
  courseTitle: string;
  onClose: () => void;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const StudentMaterialReaderModal: React.FC<StudentMaterialReaderModalProps> = ({
  material,
  courseCode,
  courseTitle,
  onClose,
  onTriggerAiJob,
}) => {
  const [copied, setCopied] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');

  if (!material) return null;

  const handleCopyText = () => {
    const fullText = `${material.title}\n${material.summary}\n\n${material.contentBody.join('\n\n')}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-slate-900/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50/80 flex items-start justify-between gap-3 shrink-0">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-black text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-2.5 py-0.5 rounded-full">
                {courseCode}
              </span>
              <span className="text-[11px] font-bold text-slate-500">{material.topic}</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-100/80 border border-emerald-300 px-2 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                {material.version} • {material.approvedStatus}
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
              {material.title}
            </h2>
            <p className="text-xs text-slate-500 flex items-center gap-3">
              <span>Verified by: <strong>{material.verifiedBy}</strong></span>
              <span>•</span>
              <span>Approved: <strong>{material.approvedDate}</strong></span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-xl transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="px-4 py-2 bg-slate-100/70 border-b border-slate-200 flex items-center justify-between text-xs text-slate-600 shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">{material.fileType}</span>
            <span className="text-slate-300">•</span>
            <span>{material.pagesOrDuration}</span>
            <span className="text-slate-300">•</span>
            <span>{material.size}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFontSize(fontSize === 'normal' ? 'large' : 'normal')}
              className="px-2 py-1 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 font-mono text-[11px] font-bold cursor-pointer text-slate-700"
              title="Toggle Font Size"
            >
              {fontSize === 'normal' ? 'A+' : 'A-'}
            </button>
            <button
              type="button"
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`p-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                isBookmarked
                  ? 'bg-amber-50 border-amber-300 text-amber-700'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              title="Bookmark for Revision"
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-600' : ''}`} />
            </button>
            <button
              type="button"
              onClick={handleCopyText}
              className="p-1.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600 cursor-pointer"
              title="Copy Summary"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => onTriggerAiJob?.(`Downloaded verified learning material: ${material.title}`, 'Material Archive')}
              className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 grow">
          {/* Executive Summary Callout */}
          <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-950 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-indigo-900">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Curriculum Learning Summary ({material.coCode} Aligned)</span>
            </div>
            <p className="leading-relaxed text-indigo-900/90">{material.summary}</p>
          </div>

          {/* Sectional Content */}
          <div className={`space-y-4 ${fontSize === 'large' ? 'text-sm' : 'text-xs'}`}>
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-slate-600" />
              <span>Core Lecture Notes & Key Theorems</span>
            </h3>

            {material.contentBody.map((paragraph, idx) => (
              <div
                key={idx}
                className="p-3.5 bg-slate-50/90 rounded-xl border border-slate-200/80 leading-relaxed text-slate-800"
              >
                <div className="flex items-start gap-2">
                  <span className="font-mono text-[10px] font-bold bg-slate-200/80 text-slate-700 px-1.5 py-0.5 rounded-md shrink-0 mt-0.5">
                    §{idx + 1}
                  </span>
                  <span>{paragraph}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Key Formulas or Concept Invariants if present */}
          {material.keyFormulasOrConcepts && material.keyFormulasOrConcepts.length > 0 && (
            <div className="space-y-2.5 pt-2">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-600" />
                <span>Verified Formulas & Algorithmic Invariants</span>
              </h3>
              <div className="space-y-2">
                {material.keyFormulasOrConcepts.map((item, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-3 bg-purple-50/60 border border-purple-200 rounded-xl text-xs font-mono text-purple-950 flex items-start gap-2"
                  >
                    <span className="text-purple-600 font-bold">▶</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Practice Questions if present */}
          {material.sampleQuestions && material.sampleQuestions.length > 0 && (
            <div className="space-y-2.5 pt-2">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-600" />
                <span>University Exam Practice Drill</span>
              </h3>
              <div className="space-y-2">
                {material.sampleQuestions.map((q, qIdx) => (
                  <div
                    key={qIdx}
                    className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl text-xs text-emerald-950 flex items-start gap-2"
                  >
                    <span className="font-bold text-emerald-700 shrink-0">Q{qIdx + 1}:</span>
                    <span className="font-medium">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3.5 sm:p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-[11px] text-slate-500">
            Student OBE Portal • {courseTitle}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            Close Reader
          </button>
        </div>
      </div>
    </div>
  );
};

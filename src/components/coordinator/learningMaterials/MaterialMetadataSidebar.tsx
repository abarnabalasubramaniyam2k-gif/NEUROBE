import React from 'react';
import {
  Sparkles,
  Layers,
  History,
  Clock,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Globe,
  Lock,
  FileCheck,
  Send,
  RotateCcw,
  Save,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  GitCompare
} from 'lucide-react';
import { LearningMaterialDocument, MaterialStatus } from './learningMaterialTypes';

interface MaterialMetadataSidebarProps {
  material: LearningMaterialDocument;
  onOpenVersionHistory: () => void;
  onOpenRegenerateModal: () => void;
  onOpenApprovePublishModal: () => void;
  onSubmitForReview: () => void;
  onSaveDraft: () => void;
}

export const MaterialMetadataSidebar: React.FC<MaterialMetadataSidebarProps> = ({
  material,
  onOpenVersionHistory,
  onOpenRegenerateModal,
  onOpenApprovePublishModal,
  onSubmitForReview,
  onSaveDraft,
}) => {
  const isStudentVisible = material.status === 'Approved' || material.status === 'Published';

  const getStatusBadge = (status: MaterialStatus) => {
    switch (status) {
      case 'Published':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1.5 shadow-2xs">
            <Globe className="w-3.5 h-3.5 text-emerald-600" />
            Published (Live)
          </span>
        );
      case 'Approved':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-black bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5 shadow-2xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Approved
          </span>
        );
      case 'Under Review':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-black bg-amber-50 text-amber-800 border border-amber-300 flex items-center gap-1.5 shadow-2xs">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            Under Coordinator Review
          </span>
        );
      case 'Draft':
      default:
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-black bg-blue-50 text-blue-800 border border-blue-200 flex items-center gap-1.5">
            <FileCheck className="w-3.5 h-3.5 text-blue-600" />
            Draft Version
          </span>
        );
    }
  };

  return (
    <div className="w-full lg:w-80 bg-white border border-slate-200/80 rounded-2xl shadow-2xs p-4 flex flex-col gap-4 text-xs">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <span className="font-mono font-black text-slate-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-indigo-600" />
          Material Metadata
        </span>
        {getStatusBadge(material.status)}
      </div>

      {/* STUDENT VISIBILITY BADGE - STRICT REQUIREMENT */}
      <div className="space-y-1">
        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono block">
          LMS Student Visibility
        </label>
        {isStudentVisible ? (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 space-y-1">
            <div className="flex items-center gap-2 font-black text-xs">
              <Globe className="w-4 h-4 text-emerald-600 animate-pulse" />
              <span>Student-Visible (Live)</span>
            </div>
            <p className="text-[11px] text-emerald-800 leading-snug">
              Material is verified and accessible to enrolled students on LMS Course Portal & Mobile App.
            </p>
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 space-y-1">
            <div className="flex items-center gap-2 font-bold text-xs text-slate-800">
              <Lock className="w-4 h-4 text-slate-500" />
              <span>Faculty Only (Restricted)</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-snug">
              Material is draft/in-review. Restricted from student access until approved by Academic Authority.
            </p>
          </div>
        )}
      </div>

      {/* AI GENERATED BADGE & VERSION DETAILS */}
      <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white font-mono font-bold text-[10px] flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-indigo-200" />
            AI Generated
          </span>
          <span className="font-mono text-[10px] font-bold text-indigo-900">
            NEURO-v4.5-Edu
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div>
            <span className="text-slate-400 block text-[10px]">Current Version</span>
            <strong className="text-indigo-950 font-mono font-black text-xs">
              {material.currentVersion}
            </strong>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Generated Time</span>
            <strong className="text-slate-700 font-mono text-[10px] block truncate">
              {new Date(material.generatedAt).toLocaleDateString()}
            </strong>
          </div>
        </div>

        {/* Version History Quick Link */}
        <button
          type="button"
          onClick={onOpenVersionHistory}
          className="w-full py-1.5 px-2 bg-white hover:bg-indigo-100/50 border border-indigo-200 rounded-lg text-indigo-700 font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <History className="w-3.5 h-3.5" />
          <span>Version History & Diff ({material.versions.length})</span>
        </button>
      </div>

      {/* TOPIC & SOURCE CONTEXT */}
      <div className="space-y-2.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono block">
          Topic & Curricular Context
        </span>

        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-[11px]">
          <div>
            <span className="text-slate-400 text-[10px] block">Topic Title</span>
            <strong className="text-slate-900 block font-bold">
              Unit {material.unit} • {material.topicCode}: {material.topicTitle}
            </strong>
          </div>

          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-200">
            <div>
              <span className="text-slate-400 text-[10px] block">Outcome</span>
              <span className="font-mono font-bold text-indigo-700">{material.coCode}</span>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] block">Cognitive Level</span>
              <span className="font-mono font-bold text-slate-800">{material.knowledgeLevel}</span>
            </div>
          </div>

          <div className="pt-1 border-t border-slate-200">
            <span className="text-slate-400 text-[10px] block">Prescribed Text</span>
            <span className="text-slate-700 font-medium block truncate" title={material.textbookRef}>
              {material.textbookRef}
            </span>
          </div>

          <div className="pt-1 border-t border-slate-200">
            <span className="text-slate-400 text-[10px] block">Prescribed Pedagogy</span>
            <span className="text-purple-800 font-bold block truncate" title={material.pedagogy}>
              {material.pedagogy}
            </span>
          </div>
        </div>
      </div>

      {/* WORKFLOW ACTIONS */}
      <div className="pt-2 border-t border-slate-100 space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono block">
          Workflow Actions
        </span>

        {/* Primary Action Button based on Status */}
        {material.status === 'Draft' && (
          <button
            type="button"
            onClick={onSubmitForReview}
            className="w-full py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-2xs transition-colors cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Submit for Review</span>
          </button>
        )}

        {(material.status === 'Under Review' || material.status === 'Draft') && (
          <button
            type="button"
            onClick={onOpenApprovePublishModal}
            className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-2xs transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-100" />
            <span>Approve / Publish Material</span>
          </button>
        )}

        {material.status === 'Approved' && (
          <button
            type="button"
            onClick={onOpenApprovePublishModal}
            className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-2xs transition-colors cursor-pointer"
          >
            <Globe className="w-4 h-4 text-emerald-100" />
            <span>Publish to LMS Portal</span>
          </button>
        )}

        {/* Regenerate as New Version (never overwrites approved) */}
        <button
          type="button"
          onClick={onOpenRegenerateModal}
          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-indigo-600" />
          <span>Regenerate as New Version</span>
        </button>

        <button
          type="button"
          onClick={onSaveDraft}
          className="w-full py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Save className="w-3.5 h-3.5 text-slate-500" />
          <span>Save Changes to Draft</span>
        </button>
      </div>
    </div>
  );
};

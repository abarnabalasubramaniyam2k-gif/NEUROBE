import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  FileText,
  UploadCloud,
  Cpu,
  Layers,
  BookOpen,
  Download,
  ArrowRight,
  ShieldCheck,
  Edit3,
  RefreshCw,
  Eye,
  Check,
  GraduationCap
} from 'lucide-react';
import { AssignedCourse, AcademicStepInfo } from '../types';
import { SyllabusExtractionData, INITIAL_EXTRACTED_SYLLABUS } from '../syllabusTypes';
import { SyllabusUploadPanel } from '../syllabus/SyllabusUploadPanel';
import { SyllabusAiProcessing } from '../syllabus/SyllabusAiProcessing';
import { SyllabusReviewSplit } from '../syllabus/SyllabusReviewSplit';

interface SyllabusStepProps {
  course: AssignedCourse;
  stepInfo?: AcademicStepInfo;
  onTriggerAiJob?: (title: string, module: string) => void;
  onAdvanceToNextStep?: () => void;
}

export const SyllabusStep: React.FC<SyllabusStepProps> = ({
  course,
  onTriggerAiJob,
  onAdvanceToNextStep,
}) => {
  // Sub-stages: upload (STEP 1) -> processing (STEP 2) -> review (STEP 3) -> approved (RATIFIED)
  const [subStage, setSubStage] = useState<'upload' | 'processing' | 'review' | 'approved'>('upload');
  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    size: string;
    retainPermanently: boolean;
  }>({
    name: 'CS301_Data_Structures_AnnaUniv_R2024_Syllabus.pdf',
    size: '2.4 MB',
    retainPermanently: true,
  });

  const [extractedData, setExtractedData] = useState<SyllabusExtractionData>(INITIAL_EXTRACTED_SYLLABUS);
  const [activeUnitTab, setActiveUnitTab] = useState<number>(1);
  const [showApprovalSuccessToast, setShowApprovalSuccessToast] = useState(false);

  const handleStartExtraction = (file: { name: string; size: string; retainPermanently: boolean }) => {
    setUploadedFile(file);
    setSubStage('processing');
    onTriggerAiJob?.(
      `NEURO AI cognitive engine initiated multi-pass extraction on ${file.name}`,
      'Syllabus Ingestion'
    );
  };

  const handleProcessingComplete = () => {
    setSubStage('review');
    onTriggerAiJob?.(
      `Cognitive extraction complete for ${course.code}. Split-screen review ready.`,
      'Review Workspace'
    );
  };

  const handleSaveDraft = (data: SyllabusExtractionData) => {
    setExtractedData(data);
  };

  const handleApprove = (data: SyllabusExtractionData) => {
    setExtractedData(data);
    setSubStage('approved');
    setShowApprovalSuccessToast(true);
    setTimeout(() => setShowApprovalSuccessToast(false), 6000);
    onTriggerAiJob?.(
      `Course Coordinator Arun Kumar ratified and approved syllabus structure for ${course.code}. Unlocking Step 02 CO–PO Mapping.`,
      'Syllabus Master'
    );
  };

  return (
    <div className="space-y-6">
      {/* Step Sub-Stage Navigation Ribbon */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar py-1">
          {[
            { id: 'upload', label: '1. Upload Syllabus Source', icon: UploadCloud },
            { id: 'processing', label: '2. NEURO AI Extraction', icon: Cpu },
            { id: 'review', label: '3. Split-Screen Review', icon: Edit3 },
            { id: 'approved', label: 'Ratified Structure', icon: ShieldCheck },
          ].map((st) => {
            const Icon = st.icon;
            const isActive = subStage === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setSubStage(st.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{st.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 px-2 text-xs">
          <span className="font-mono text-[11px] text-slate-400">
            Course: <strong>{course.code}</strong> • Term: {course.term}
          </span>
        </div>
      </div>

      {/* Approval Success Banner */}
      {showApprovalSuccessToast && (
        <div className="p-4 rounded-2xl bg-emerald-600 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center font-bold shrink-0">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <strong className="text-sm font-black block">
                Syllabus Structure Ratified & Approved by Course Coordinator!
              </strong>
              <p className="text-xs text-emerald-100">
                All 6 Course Outcomes, 5 Units (45 contact hours), and 10 Lab Experiments are locked and ready for Step 02 CO–PO Mapping.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onAdvanceToNextStep}
            className="px-4 py-2 rounded-xl bg-white text-emerald-800 text-xs font-black flex items-center gap-1.5 shadow-sm hover:bg-emerald-50 transition-colors cursor-pointer shrink-0"
          >
            <span>Proceed to Step 02: CO–PO Mapping</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* RENDER ACTIVE STAGE */}
      {subStage === 'upload' && (
        <SyllabusUploadPanel
          course={course}
          onStartExtraction={handleStartExtraction}
          onTriggerAiJob={onTriggerAiJob}
        />
      )}

      {subStage === 'processing' && (
        <SyllabusAiProcessing
          fileName={uploadedFile.name}
          onComplete={handleProcessingComplete}
          onCancel={() => setSubStage('upload')}
        />
      )}

      {subStage === 'review' && (
        <SyllabusReviewSplit
          course={course}
          onApprove={handleApprove}
          onSaveDraft={handleSaveDraft}
          onReupload={() => setSubStage('upload')}
          onTriggerAiJob={onTriggerAiJob}
        />
      )}

      {subStage === 'approved' && (
        <div className="space-y-6">
          {/* Approved Header Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    BoS Ratified & Approved (R2024 CBCS)
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Anna University Tier-1 Compliant</span>
                </div>
                <h2 className="text-lg font-black text-slate-900">
                  {extractedData.courseCode} — {extractedData.courseTitle} Master Syllabus
                </h2>
                <p className="text-xs text-slate-500">
                  {extractedData.theoryHours} Contact Lecture Hours + {extractedData.labHours} Laboratory Hours • Total {extractedData.ltpc.c}.0 Credits • Autonomous Curriculum
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setSubStage('review')}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5 text-slate-600" />
                  <span>Modify in Review Split</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onTriggerAiJob?.(`Exporting Official Syllabus Dossier for ${extractedData.courseCode}`, 'Syllabus Master');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Syllabus Dossier (PDF)</span>
                </button>
              </div>
            </div>
          </div>

          {/* 5-Unit Tabs Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {extractedData.units.map((u) => (
              <button
                key={u.unitNum}
                type="button"
                onClick={() => setActiveUnitTab(u.unitNum)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  activeUnitTab === u.unitNum
                    ? 'bg-indigo-50/80 border-indigo-300 ring-2 ring-indigo-500/20 text-indigo-950 shadow-xs'
                    : 'bg-white border-slate-200/80 hover:border-slate-300 text-slate-600'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-black mb-1">
                  <span>Unit 0{u.unitNum}</span>
                  <span className="text-[10px] font-mono text-indigo-600 font-bold">{u.hours} hrs</span>
                </div>
                <p className="text-[11px] font-semibold text-slate-800 line-clamp-2">{u.title.split('—')[1] || u.title}</p>
              </button>
            ))}
          </div>

          {/* Selected Unit Details Card */}
          {(() => {
            const selected = extractedData.units.find((u) => u.unitNum === activeUnitTab) || extractedData.units[0];
            const mappedCoObj = extractedData.courseOutcomes.find((c) => c.code === selected.coCode);
            return (
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                      Unit 0{selected.unitNum} Detailed Specifications
                    </span>
                    <h3 className="text-base font-black text-slate-900">{selected.title}</h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 text-xs font-bold border border-purple-200">
                      Mapped to {selected.coCode}
                    </span>
                    {mappedCoObj && (
                      <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200 font-mono">
                        Bloom: {mappedCoObj.bloomsLevel}
                      </span>
                    )}
                  </div>
                </div>

                {/* Topics List */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                    Lecture Content & Micro-Topics ({selected.topics.length} items)
                  </h4>

                  <div className="grid grid-cols-1 gap-2">
                    {selected.topics.map((topic, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="w-5 h-5 rounded-md bg-white border border-slate-200 text-slate-600 font-bold text-[10px] flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span className="text-slate-800 font-medium">{topic}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono shrink-0">
                          {(selected.hours / selected.topics.length).toFixed(1)} contact hrs
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Prescribed Books Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Prescribed Textbooks & References ({extractedData.textbooks.length + extractedData.referenceBooks.length} titles)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {extractedData.textbooks.map((tb, idx) => (
                <div key={tb.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[10px] font-bold">
                    Textbook 0{idx + 1}
                  </span>
                  <strong className="text-slate-900 block">{tb.title}</strong>
                  <p className="text-slate-500 text-[11px]">
                    {tb.authors}, {tb.edition}, {tb.publisher} ({tb.year}).
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

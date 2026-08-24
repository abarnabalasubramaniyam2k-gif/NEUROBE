import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Info,
  Layers,
  GraduationCap,
  HardDrive,
  FileCode,
  X
} from 'lucide-react';
import { AssignedCourse } from '../types';

interface SyllabusUploadPanelProps {
  course: AssignedCourse;
  onStartExtraction: (file: { name: string; size: string; retainPermanently: boolean }) => void;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const SyllabusUploadPanel: React.FC<SyllabusUploadPanelProps> = ({
  course,
  onStartExtraction,
  onTriggerAiJob,
}) => {
  const [selectedFile, setSelectedFile] = useState<{
    name: string;
    size: string;
    type: string;
  } | null>({
    name: 'CS301_Data_Structures_AnnaUniv_R2024_Syllabus.pdf',
    size: '2.4 MB',
    type: 'application/pdf',
  });

  const [isDragging, setIsDragging] = useState(false);
  const [retainPermanently, setRetainPermanently] = useState<'yes' | 'no'>('yes');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
      setSelectedFile({
        name: file.name,
        size: `${sizeMb} MB`,
        type: file.type || 'application/pdf',
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
      setSelectedFile({
        name: file.name,
        size: `${sizeMb} MB`,
        type: file.type || 'application/pdf',
      });
    }
  };

  const handleLoadSample = () => {
    setSelectedFile({
      name: 'CS301_Data_Structures_AnnaUniv_R2024_Syllabus.pdf',
      size: '2.4 MB',
      type: 'application/pdf',
    });
    onTriggerAiJob?.('Loaded Anna University R2024 Official CS301 Curriculum Document', 'Syllabus Ingestion');
  };

  const handleExtract = () => {
    if (!selectedFile) return;
    onStartExtraction({
      name: selectedFile.name,
      size: selectedFile.size,
      retainPermanently: retainPermanently === 'yes',
    });
  };

  return (
    <div className="space-y-6">
      {/* Course Context Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5" />
              Selected Course: {course.code}
            </span>
            <span className="text-xs text-slate-400 font-mono">Autonomous CBCS Curriculum</span>
          </div>
          <h2 className="text-lg font-black text-slate-900">
            Step 1 — Ingest & Upload Official Course Syllabus
          </h2>
          <p className="text-xs text-slate-500">
            Upload Board of Studies (BoS) ratified syllabus PDF or DOCX to initiate automated cognitive taxonomy extraction.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleLoadSample}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <FileCode className="w-3.5 h-3.5 text-indigo-600" />
            <span>Load Preset Sample Document</span>
          </button>
        </div>
      </div>

      {/* Main Upload Box */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-2xs space-y-6">
        {/* Drag & Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-8 sm:p-10 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-3 relative ${
            isDragging
              ? 'border-indigo-500 bg-indigo-50/50 scale-[0.99]'
              : selectedFile
              ? 'border-indigo-200 bg-indigo-50/20 hover:border-indigo-400'
              : 'border-slate-300 bg-slate-50/50 hover:border-indigo-400 hover:bg-indigo-50/10'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".pdf,.docx,.doc"
            className="hidden"
          />

          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-xs border border-indigo-100">
            <UploadCloud className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">
              Drag & Drop your Syllabus document here, or <span className="text-indigo-600 underline">browse</span>
            </h3>
            <p className="text-xs text-slate-500 max-w-md">
              Supported Formats: <strong>PDF, DOCX, DOC</strong> • Maximum File Size: <strong>25 MB</strong> • Multi-page BoS documents & scanned PDFs supported via NEURO OCR.
            </p>
          </div>
        </div>

        {/* Selected File Card Preview */}
        {selectedFile && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600 shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <strong className="text-xs font-bold text-slate-900 block truncate max-w-sm sm:max-w-md">
                  {selectedFile.name}
                </strong>
                <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
                  <span>{selectedFile.size}</span>
                  <span>•</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Ready for Analysis
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedFile(null);
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 self-end sm:self-center transition-colors"
              title="Remove file"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Options Panel: Retain Source File Permanently */}
        <div className="p-4.5 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-slate-600" />
                <span className="text-xs font-bold text-slate-900">
                  Retain source file permanently in Accreditation Repository?
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Maintains immutable raw PDF/DOCX archive with cryptographic SHA-256 hash for NBA SAR Criterion 2 and NAAC validation.
              </p>
            </div>

            {/* Yes / No Toggle Option */}
            <div className="inline-flex rounded-xl bg-slate-200/70 p-1 shrink-0">
              <button
                type="button"
                onClick={() => setRetainPermanently('yes')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  retainPermanently === 'yes'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Yes (Retain)
              </button>
              <button
                type="button"
                onClick={() => setRetainPermanently('no')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  retainPermanently === 'no'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                No (Ephemeral)
              </button>
            </div>
          </div>
        </div>

        {/* Primary CTA Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>NEURO AI extracts L-T-P-C, 5 Units, Course Outcomes, and infers Bloom’s levels with reasoning.</span>
          </div>

          <button
            type="button"
            disabled={!selectedFile}
            onClick={handleExtract}
            className={`w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm ${
              selectedFile
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer hover:shadow-indigo-500/20 scale-[1.01]'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Extract with NEURO AI</span>
          </button>
        </div>
      </div>
    </div>
  );
};

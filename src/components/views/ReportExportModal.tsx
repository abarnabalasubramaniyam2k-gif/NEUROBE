import React, { useState } from 'react';
import {
  X,
  Download,
  FileCheck,
  FileSpreadsheet,
  CheckCircle2,
  Sparkles,
  School,
  Printer
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { INSTITUTION_INFO } from '../../mockData';

interface ReportExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReportExportModal: React.FC<ReportExportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [dossierType, setDossierType] = useState('nba_criteria_3');
  const [format, setFormat] = useState('pdf');
  const [isExporting, setIsExporting] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setDownloadSuccess(false);

    setTimeout(() => {
      setIsExporting(false);
      setDownloadSuccess(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#7C3AED', '#6366F1', '#10B981'],
      });
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in">
      <div
        className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-purple-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center">
              <Download className="w-5 h-5 text-purple-300" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white tracking-tight">
                Export NBA & OBE Accreditation Dossier
              </h3>
              <p className="text-xs text-purple-200">{INSTITUTION_INFO.name} • SAR Generator</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5 text-xs text-slate-800">
          {/* Institution Context Badge */}
          <div className="p-3 rounded-xl bg-purple-50/80 border border-purple-100 flex items-center justify-between">
            <div>
              <span className="font-bold text-purple-950 block">{INSTITUTION_INFO.name}</span>
              <span className="text-[11px] text-purple-700">{INSTITUTION_INFO.accreditation} • {INSTITUTION_INFO.regulations}</span>
            </div>
            <span className="px-2.5 py-1 rounded bg-white text-purple-800 font-bold border border-purple-200 text-[10px]">
              SAR v4.8
            </span>
          </div>

          {/* Dossier Type Selection */}
          <div>
            <label className="font-bold text-slate-700 block mb-2 uppercase tracking-wider text-[11px]">
              Select OBE Dossier Module
            </label>
            <div className="space-y-2">
              {[
                { id: 'nba_criteria_3', title: 'NBA Tier-1 Criteria 3 & 4: Course Outcomes & Program Articulations', sub: 'Includes full CO-PO/PSO Matrices, Bloom taxonomies, and Target attainment averages' },
                { id: 'course_attainment_sheet', title: 'CS3401 Direct & Indirect Attainment Master Sheet', sub: 'Question blueprints, student marks rosters, OCR verification logs & CQI remediation' },
                { id: 'student_portfolio', title: 'Comprehensive Student OBE Competency Transcript (All Vectors)', sub: '14 PO/PSO competency radars, bloom distributions, and grade predictions' },
              ].map((item) => (
                <label
                  key={item.id}
                  className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                    dossierType === item.id
                      ? 'bg-purple-50/70 border-purple-400 ring-2 ring-purple-400/20'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="dossierType"
                    checked={dossierType === item.id}
                    onChange={() => setDossierType(item.id)}
                    className="mt-0.5 text-purple-600 focus:ring-purple-500"
                  />
                  <div>
                    <strong className="text-slate-900 block">{item.title}</strong>
                    <span className="text-[11px] text-slate-500">{item.sub}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Output Format */}
          <div>
            <label className="font-bold text-slate-700 block mb-2 uppercase tracking-wider text-[11px]">
              Output Document Format
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'pdf', label: 'Official NBA PDF', icon: FileCheck },
                { id: 'excel', label: 'Accreditation XLSX', icon: FileSpreadsheet },
                { id: 'json', label: 'OBE Schema JSON', icon: Sparkles },
              ].map((f) => {
                const Icon = f.icon;
                const isSel = format === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFormat(f.id)}
                    className={`p-2.5 rounded-xl border flex items-center justify-center gap-1.5 font-bold transition-all ${
                      isSel
                        ? 'bg-purple-600 text-white border-purple-700 shadow-2xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {downloadSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                <strong>Dossier Generated Successfully!</strong> Your certified SAR document has been compiled and downloaded.
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-xl"
          >
            Close
          </button>

          <button
            type="button"
            onClick={handleExport}
            disabled={isExporting}
            className="px-5 py-2 text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-xl shadow-sm flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-75"
          >
            <Download className={`w-4 h-4 ${isExporting ? 'animate-spin' : ''}`} />
            {isExporting ? 'Compiling OBE Matrices...' : 'Generate & Download Dossier'}
          </button>
        </div>
      </div>
    </div>
  );
};

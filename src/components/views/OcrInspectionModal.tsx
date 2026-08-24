import React, { useState } from 'react';
import {
  X,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ZoomIn,
  Check,
  RotateCcw,
  Edit3,
  FileCheck
} from 'lucide-react';
import { StudentMarkRow } from '../../types';
import { StatusChip } from '../common/StatusChip';
import { AiBadge } from '../common/AiBadge';

interface OcrInspectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentMarkRow | null;
  onApproveMarks: (studentId: string, updatedMarks: Record<string, number>) => void;
}

export const OcrInspectionModal: React.FC<OcrInspectionModalProps> = ({
  isOpen,
  onClose,
  student,
  onApproveMarks,
}) => {
  if (!isOpen || !student) return null;

  const [marksState, setMarksState] = useState<Record<string, number>>({ ...student.qMarks });

  const handleMarkChange = (qKey: string, val: string) => {
    const num = parseFloat(val) || 0;
    setMarksState((prev) => ({
      ...prev,
      [qKey]: num,
    }));
  };

  const calculatedTotal = Object.values(marksState).reduce((acc: number, curr: number) => acc + curr, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in">
      <div
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-purple-200 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-white tracking-tight">
                  OCR Optical Script Verification: {student.name}
                </h3>
                <span className="font-mono text-xs text-purple-300">({student.regNo})</span>
              </div>
              <p className="text-xs text-purple-200">
                CIA-1 Continuous Assessment Booklet • Course: CS3401
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <AiBadge type="AI Inferred" confidence={student.ocrConfidence} size="sm" />
            <button
              type="button"
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 2-Column Workspace: Left Simulated Booklet Scan, Right Extracted Marks Table */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 bg-slate-50/50">
          {/* Left Column: Simulated Physical Answer Sheet with Bounding Boxes */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-purple-600" />
                Original Scanned Answer Booklet Page 1
              </span>
              <span className="text-[11px] text-slate-500 flex items-center gap-1">
                <ZoomIn className="w-3 h-3" /> 300 DPI Optical Scan
              </span>
            </div>

            <div className="relative bg-white border border-slate-300 rounded-xl shadow-inner p-4 font-mono text-[11px] text-slate-800 space-y-3 overflow-hidden select-none">
              {/* Paper Header */}
              <div className="border-b-2 border-slate-800 pb-2 text-center">
                <p className="font-bold text-xs uppercase tracking-wider">Vetri Institute of Technology</p>
                <p className="text-[10px] text-slate-500">Continuous Internal Assessment - I (Even Sem 2025-26)</p>
                <p className="text-[10px]">Course: CS3401 - Design & Analysis of Algorithms</p>
              </div>

              {/* Student Metadata Box */}
              <div className="grid grid-cols-2 gap-2 border border-slate-400 p-2 bg-slate-50/60 rounded text-[10px]">
                <div>Register No: <strong>{student.regNo}</strong></div>
                <div>Student Name: <strong>{student.name}</strong></div>
              </div>

              {/* Simulated handwriting section with AI bounding box overlays */}
              <div className="space-y-3 pt-2">
                <div className="relative p-2 rounded bg-amber-50/80 border border-amber-300 ring-2 ring-amber-400/40">
                  <span className="absolute top-1 right-2 px-1.5 py-0.2 bg-amber-600 text-white rounded text-[9px] font-bold">
                    OCR Conf: {student.ocrConfidence}%
                  </span>
                  <p className="font-sans text-[11px] text-slate-600 italic">
                    "Q1(a) Recurrence Relation: T(n) = 2T(n/2) + Theta(n). Using Master Theorem Case 2: a=2, b=2, d=1 =&gt; T(n) = O(n log n)..."
                  </p>
                  <div className="mt-1 flex items-center justify-between text-[10px] font-bold text-slate-700">
                    <span>Evaluator Score: 4 / 4</span>
                    <span className="text-emerald-700 font-sans">✓ Verified</span>
                  </div>
                </div>

                <div className="relative p-2 rounded bg-purple-50/80 border border-purple-300 ring-2 ring-purple-400/30">
                  <span className="absolute top-1 right-2 px-1.5 py-0.2 bg-purple-600 text-white rounded text-[9px] font-bold">
                    OCR Conf: 96%
                  </span>
                  <p className="font-sans text-[11px] text-slate-600 italic">
                    "Q2 Fractional Knapsack: Sorted ratios p_i/w_i. Item 3, 1, 4 selected. Total Profit = 120 + 60 + (2/3)*40 = 206.67..."
                  </p>
                  <div className="mt-1 flex items-center justify-between text-[10px] font-bold text-slate-700">
                    <span>Evaluator Score: {marksState['Q2'] || 9} / 10</span>
                    <span className="text-purple-700 font-sans">✓ High Confidence</span>
                  </div>
                </div>

                {student.needsReviewNotes && (
                  <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{student.needsReviewNotes}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Question-wise Mark Breakdown & Interactive Verification */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Extracted Marksheet Rubric
              </h4>
              <div className="text-xs font-bold text-slate-900">
                Calculated Total: <span className="text-purple-700 text-base">{calculatedTotal}</span> / 50
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-slate-100/80 text-slate-600 font-bold border-b border-slate-200">
                    <th className="py-2.5 px-3">Question</th>
                    <th className="py-2.5 px-3">Mapped CO</th>
                    <th className="py-2.5 px-3">Max Marks</th>
                    <th className="py-2.5 px-3">Extracted Mark</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {Object.entries(marksState).map(([qKey, markVal]) => {
                    const maxMark = qKey.startsWith('Q1') ? 4 : qKey === 'Q3' ? 12 : 10;
                    const co = qKey.startsWith('Q1') ? 'CO1' : qKey === 'Q2' ? 'CO2' : qKey === 'Q3' ? 'CO3' : qKey === 'Q4' ? 'CO4' : 'CO5';
                    return (
                      <tr key={qKey} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 font-bold text-slate-900 font-mono">{qKey}</td>
                        <td className="py-2.5 px-3">
                          <span className="px-1.5 py-0.5 rounded bg-purple-100 text-purple-700 font-mono text-[10px] font-bold">
                            {co}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-slate-500 font-medium">{maxMark}</td>
                        <td className="py-2.5 px-3">
                          <input
                            type="number"
                            min={0}
                            max={maxMark}
                            value={markVal}
                            onChange={(e) => handleMarkChange(qKey, e.target.value)}
                            className="w-16 px-2 py-1 rounded border border-slate-300 font-bold text-purple-700 focus:ring-2 focus:ring-purple-500 outline-none text-center bg-purple-50/40"
                          />
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="text-emerald-600 font-medium flex items-center gap-1 text-[11px]">
                            <CheckCircle2 className="w-3 h-3" /> Extracted
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* OBE Outcome Impact Calculation */}
            <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-100 space-y-2">
              <span className="text-xs font-bold text-purple-950 uppercase tracking-wide">
                Direct Course Outcome Attainment Impact
              </span>
              <div className="grid grid-cols-5 gap-2 text-center">
                {['CO1', 'CO2', 'CO3', 'CO4', 'CO5'].map((co) => (
                  <div key={co} className="bg-white p-2 rounded-lg border border-purple-200/80 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-500 block">{co}</span>
                    <span className="text-xs font-extrabold text-purple-700">
                      {Math.min(100, Math.round(((marksState['Q1(a)'] || 8) / 8) * 100))}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl border border-slate-300"
          >
            Close Viewer
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onApproveMarks(student.id, marksState);
                onClose();
              }}
              className="px-5 py-2 text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-xl shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Check className="w-4 h-4" />
              Verify & Approve Student Booklet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

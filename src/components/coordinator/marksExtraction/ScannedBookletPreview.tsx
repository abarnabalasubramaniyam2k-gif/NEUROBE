import React, { useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Maximize2,
  Minimize2,
  Layers
} from 'lucide-react';
import { ExtractedQuestionMark, StudentAnswerSheetGroup } from './marksExtractionTypes';

interface ScannedBookletPreviewProps {
  student: StudentAnswerSheetGroup;
  selectedQuestion?: ExtractedQuestionMark | null;
  onSelectQuestion?: (q: ExtractedQuestionMark) => void;
}

export const ScannedBookletPreview: React.FC<ScannedBookletPreviewProps> = ({
  student,
  selectedQuestion,
  onSelectQuestion,
}) => {
  const [currentPageOffset, setCurrentPageOffset] = useState<number>(0);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const activePageNum = student.startPage + currentPageOffset;
  const isCoverPage = currentPageOffset === 0;

  const handlePrevPage = () => {
    if (currentPageOffset > 0) setCurrentPageOffset((p) => p - 1);
  };

  const handleNextPage = () => {
    if (currentPageOffset < student.totalPages - 1) setCurrentPageOffset((p) => p + 1);
  };

  return (
    <div
      className={`bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 flex flex-col overflow-hidden shadow-lg transition-all ${
        isExpanded ? 'fixed inset-4 z-50 shadow-2xl' : 'h-[620px]'
      }`}
    >
      {/* Top Bar / Controls */}
      <div className="p-3 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-purple-900/60 border border-purple-700/50 flex items-center justify-center text-purple-300">
            <FileText className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-200">
                {isCoverPage ? 'Evaluated Cover Marks Table' : `Evaluated Script Sheet — Page ${activePageNum}`}
              </span>
              <span className="text-[10px] text-purple-400 font-mono bg-purple-950/80 px-1.5 py-0.5 rounded border border-purple-800/40">
                {student.regNo}
              </span>
            </div>
            <p className="text-[10px] text-slate-400">
              300 DPI Optical Document • Booklet Pages {student.startPage}–{student.endPage} ({student.totalPages} Pages Total)
            </p>
          </div>
        </div>

        {/* Page Nav & Zoom Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-800/80 rounded-xl p-0.5 border border-slate-700">
            <button
              type="button"
              onClick={handlePrevPage}
              disabled={currentPageOffset === 0}
              className="p-1 text-slate-300 hover:text-white disabled:opacity-30 disabled:hover:text-slate-300 hover:bg-slate-700 rounded-lg cursor-pointer transition-colors"
              title="Previous Page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 font-mono text-[11px] text-slate-300">
              Page {currentPageOffset + 1} / {student.totalPages}
            </span>
            <button
              type="button"
              onClick={handleNextPage}
              disabled={currentPageOffset === student.totalPages - 1}
              className="p-1 text-slate-300 hover:text-white disabled:opacity-30 disabled:hover:text-slate-300 hover:bg-slate-700 rounded-lg cursor-pointer transition-colors"
              title="Next Page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="hidden sm:flex items-center bg-slate-800/80 rounded-xl p-0.5 border border-slate-700">
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(75, z - 15))}
              className="p-1 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg cursor-pointer"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 font-mono text-[10px] text-slate-400">{zoomLevel}%</span>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(150, z + 15))}
              className="p-1 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg cursor-pointer"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((e) => !e)}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl border border-slate-700 cursor-pointer transition-colors"
            title={isExpanded ? 'Collapse' : 'Fullscreen'}
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Main Scanned Document Canvas */}
      <div className="flex-1 overflow-auto p-4 bg-[#0a0f1d] flex items-center justify-center relative">
        <div
          className="relative bg-[#FAFAF8] text-slate-800 rounded-xl shadow-2xl border border-slate-400/30 overflow-hidden font-mono select-none transition-transform origin-center"
          style={{
            width: `${Math.round(440 * (zoomLevel / 100))}px`,
            minHeight: `${Math.round(580 * (zoomLevel / 100))}px`,
          }}
        >
          {/* Paper Texture Overlay & Ruled Lines */}
          <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(#000_1px,transparent_1px)] bg-[size:100%_24px]" />

          {/* Paper Header / Institutional Branding */}
          <div className="p-4 border-b-2 border-slate-800 text-center space-y-1 bg-slate-50/70">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-purple-100 text-purple-900 text-[9px] font-bold rounded-md uppercase tracking-wider mb-1">
              <Layers className="w-2.5 h-2.5" /> Vetri Institute of Technology (Autonomous)
            </div>
            <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-tight">
              Continuous Internal Assessment - I (Even Sem 2025-26)
            </h4>
            <div className="text-[10px] text-slate-600 flex items-center justify-center gap-3">
              <span>Branch: <strong>B.E. CSE</strong></span>
              <span>•</span>
              <span>Course: <strong>CS3401 — DAA</strong></span>
            </div>
          </div>

          {/* Student Identification Box */}
          <div className="px-4 py-2 border-b border-slate-300 bg-slate-100/60 text-[10px] grid grid-cols-2 gap-2">
            <div>
              <span className="text-slate-500">Register Number: </span>
              <strong className="text-slate-900 font-mono text-xs">{student.regNo}</strong>
            </div>
            <div>
              <span className="text-slate-500">Student Name: </span>
              <strong className="text-slate-900">{student.studentName}</strong>
            </div>
            <div>
              <span className="text-slate-500">Date of Exam: </span>
              <strong className="text-slate-800">23-08-2026</strong>
            </div>
            <div>
              <span className="text-slate-500">Evaluator Code: </span>
              <strong className="text-slate-800">FAC-CS-04 (Priya S.)</strong>
            </div>
          </div>

          {/* Simulated Paper Content based on Page */}
          {isCoverPage ? (
            /* Cover Sheet Marks Grid Table */
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700">
                  Part-Wise Marks Allocation Grid
                </span>
                <span className="text-[9px] text-slate-500">Official Evaluator Record</span>
              </div>

              {/* Table with Simulated Red Ink Handwriting & AI Bounding Boxes */}
              <div className="border border-slate-400 rounded overflow-hidden text-[10px]">
                <table className="w-full text-center border-collapse">
                  <thead>
                    <tr className="bg-slate-200/90 text-slate-700 font-bold border-b border-slate-400 text-[9px]">
                      <th className="py-1 px-1 border-r border-slate-300">Section</th>
                      <th className="py-1 px-1 border-r border-slate-300">Q.No</th>
                      <th className="py-1 px-1 border-r border-slate-300">Max</th>
                      <th className="py-1 px-1 border-r border-slate-300">Marks Awarded</th>
                      <th className="py-1 px-1">AI Crop & Confidence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-300">
                    {student.questions.map((q) => {
                      const isSelected = selectedQuestion?.qNo === q.qNo;
                      return (
                        <tr
                          key={q.qNo}
                          onClick={() => onSelectQuestion && onSelectQuestion(q)}
                          className={`cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-purple-100/90 font-bold'
                              : q.isLowConfidence
                              ? 'bg-amber-50/70 hover:bg-amber-100/60'
                              : 'hover:bg-slate-100/70'
                          }`}
                        >
                          <td className="py-1 px-1 text-slate-500 border-r border-slate-300 text-[9px]">
                            {q.part}
                          </td>
                          <td className="py-1 px-1 font-bold border-r border-slate-300">{q.qNo}</td>
                          <td className="py-1 px-1 text-slate-500 border-r border-slate-300">{q.maxMarks}</td>
                          <td className="py-1 px-1 font-bold border-r border-slate-300 relative">
                            {/* Simulated Evaluator Red Ink Handwriting */}
                            <span
                              className={`text-red-700 font-serif italic text-sm ${
                                q.isLowConfidence ? 'underline decoration-wavy decoration-amber-500' : ''
                              }`}
                            >
                              {q.extractedMark}
                            </span>
                            {/* Optical Bounding Box Indicator */}
                            {isSelected && (
                              <span className="absolute inset-0.5 border-2 border-purple-600 rounded pointer-events-none animate-pulse" />
                            )}
                          </td>
                          <td className="py-1 px-1 text-center">
                            <span
                              className={`px-1.5 py-0.5 rounded text-[8px] font-bold inline-flex items-center gap-0.5 ${
                                q.confidence >= 90
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : q.confidence >= 80
                                  ? 'bg-purple-100 text-purple-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              <Sparkles className="w-2 h-2" />
                              {q.confidence}%
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Cover Total Row vs Evaluator Signature */}
              <div className="mt-3 p-2.5 bg-slate-100/80 border border-slate-300 rounded space-y-1.5 text-[10px]">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700">Cover Extracted Total:</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-red-700 font-serif italic font-bold text-base">
                      {student.extractedCoverTotal}
                    </span>
                    <span className="text-slate-400">/ 50 Marks</span>
                  </div>
                </div>

                {student.hasMismatch && (
                  <div className="p-2 bg-rose-50 border border-rose-200 rounded text-rose-800 text-[9px] flex items-center gap-1.5 font-sans">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    <span>
                      Discrepancy: Cover entry is <strong>{student.extractedCoverTotal}</strong>, but sum of questions is <strong>{student.calculatedSumTotal}</strong>.
                    </span>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-300 flex items-center justify-between text-[9px] text-slate-500">
                  <span>Evaluator Signature: <span className="font-serif italic text-red-800 font-bold text-xs">Priya.S</span></span>
                  <span>Date: 23/08/2026</span>
                </div>
              </div>
            </div>
          ) : (
            /* Script Page Inside with Evaluator Annotations */
            <div className="p-4 space-y-3 font-sans text-xs">
              <div className="flex items-center justify-between border-b border-slate-300 pb-1 text-[10px] text-slate-500 font-mono">
                <span>Page {activePageNum} (Answer Script Section)</span>
                <span>Question in Context</span>
              </div>

              <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-xs">
                    {selectedQuestion ? selectedQuestion.qNo : `Q${currentPageOffset}`} : Solution & Proof
                  </span>
                  <span className="text-red-700 font-serif italic font-bold text-sm bg-red-50 border border-red-200 px-2 py-0.5 rounded">
                    + {selectedQuestion ? selectedQuestion.extractedMark : '2.0'} Marks
                  </span>
                </div>

                {/* Simulated Handwritten Solution & Evaluation Checkmarks */}
                <div className="space-y-1.5 text-slate-700 font-serif italic text-[11px] leading-relaxed border-l-2 border-slate-300 pl-3">
                  <p>Let T(n) = 2T(n/2) + O(n). Applying Master Theorem Case 2:</p>
                  <p>a = 2, b = 2, f(n) = n. Since n^{`{log_2(2)}`} = n^1 = f(n),</p>
                  <p className="font-mono text-[10px] text-slate-900 font-bold">
                    =&gt; Complexity is Theta(n log n).
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100 text-[10px]">
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Step Verified
                  </span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-500">CO Attainment: <strong>CO1 (K3 Apply)</strong></span>
                </div>
              </div>

              {/* Evaluator Red Ink Annotation Note */}
              <div className="p-2.5 bg-red-50/70 border border-red-200 rounded text-red-900 text-[10px] font-serif italic">
                Evaluator Remark: "Base case correctly bounded. Marks awarded cleanly on step 3."
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Status Ribbon */}
      <div className="p-2.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>NEURO AI Optical Parser Active</span>
        </div>
        <span className="font-mono text-[10px] text-slate-500">
          Raw Scan Dimensions: 2480 x 3508 px @ 300 DPI
        </span>
      </div>
    </div>
  );
};

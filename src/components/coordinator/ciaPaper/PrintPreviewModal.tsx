import React, { useState } from 'react';
import {
  Printer,
  FileText,
  Download,
  CheckCircle2,
  X,
  Building2,
  BookOpen,
  Calendar,
  Clock,
  Layers,
  Award,
  Share2,
  Copy,
  ExternalLink
} from 'lucide-react';
import { GeneratedCiaPaper } from './ciaPaperTypes';

interface PrintPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  paper: GeneratedCiaPaper;
  institutionName?: string;
  departmentName?: string;
}

export const PrintPreviewModal: React.FC<PrintPreviewModalProps> = ({
  isOpen,
  onClose,
  paper,
  institutionName = 'NATIONAL INSTITUTE OF TECHNOLOGY & AUTONOMOUS SCIENCES',
  departmentName = 'DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING'
}) => {
  const [includeRubricsInPrint, setIncludeRubricsInPrint] = useState(false);
  const [includeAnswersInPrint, setIncludeAnswersInPrint] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportFeedback, setExportFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSimulateExport = (format: 'PDF' | 'Word' | 'Latex') => {
    setIsExporting(true);
    setExportFeedback(`Exporting ${paper.courseCode} ${paper.assessmentType} Question Paper as ${format}...`);
    setTimeout(() => {
      setIsExporting(false);
      setExportFeedback(`Successfully generated official ${format} bundle for ${paper.courseCode}. Ready for COE distribution.`);
      setTimeout(() => setExportFeedback(null), 4000);
    }, 1200);
  };

  const handlePrint = () => {
    window.print();
  };

  // Group questions by section
  const sections = Array.from(new Set(paper.questions.map((q) => q.section)));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-slate-100 w-full max-w-5xl rounded-2xl border border-slate-300 shadow-2xl flex flex-col max-h-[95vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Top Control Bar */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500 text-white shadow-xs">
              <Printer className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-300 font-bold">
                  Official Controller of Examinations (COE) Format
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/30">
                  {paper.status}
                </span>
              </div>
              <h2 className="text-sm font-black text-white">
                Preview Printable Paper — {paper.courseCode} ({paper.assessmentType})
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* View options */}
            <div className="hidden sm:flex items-center gap-3 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700 text-xs">
              <label className="flex items-center gap-1.5 text-slate-300 text-[11px] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeRubricsInPrint}
                  onChange={(e) => setIncludeRubricsInPrint(e.target.checked)}
                  className="rounded text-indigo-500 focus:ring-0 w-3.5 h-3.5"
                />
                <span>Rubrics / Hints</span>
              </label>
              <label className="flex items-center gap-1.5 text-slate-300 text-[11px] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeAnswersInPrint}
                  onChange={(e) => setIncludeAnswersInPrint(e.target.checked)}
                  className="rounded text-indigo-500 focus:ring-0 w-3.5 h-3.5"
                />
                <span>Answer Keys</span>
              </label>
            </div>

            {/* Export Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleSimulateExport('PDF')}
                disabled={isExporting}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-1.5 border border-slate-700 transition-colors cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5 text-indigo-400" />
                <span>PDF</span>
              </button>

              <button
                type="button"
                onClick={() => handleSimulateExport('Word')}
                disabled={isExporting}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-1.5 border border-slate-700 transition-colors cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5 text-blue-400" />
                <span>DOCX</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Paper</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer ml-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Feedback alert if any */}
        {exportFeedback && (
          <div className="px-6 py-2.5 bg-emerald-900/90 text-emerald-100 text-xs font-mono font-medium flex items-center gap-2 border-b border-emerald-800 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{exportFeedback}</span>
          </div>
        )}

        {/* Printable Paper Canvas */}
        <div className="p-8 overflow-y-auto flex-1 flex justify-center bg-slate-200/80">
          <div className="bg-white w-full max-w-3xl shadow-xl rounded-sm border border-slate-300 p-8 text-slate-900 space-y-6 font-serif">
            
            {/* Institution Letterhead */}
            <div className="text-center space-y-1 border-b-2 border-slate-900 pb-4">
              <h1 className="text-base font-black tracking-wide uppercase font-sans">
                {institutionName}
              </h1>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-sans">
                {departmentName}
              </h2>
              <div className="text-xs font-semibold uppercase text-slate-800 pt-1 font-sans">
                {paper.assessmentType} CONTINUOUS INTERNAL ASSESSMENT QUESTION PAPER
              </div>
              <div className="text-[11px] text-slate-600 font-sans">
                Academic Year: {paper.academicYear} • Regulation R2024 (OBE Autonomous)
              </div>
            </div>

            {/* Exam Metadata Grid */}
            <div className="grid grid-cols-2 text-xs border border-slate-800 font-sans">
              <div className="p-2 border-r border-b border-slate-800 space-y-1">
                <div><span className="font-bold">Course Code & Title:</span> {paper.courseCode} - {paper.courseTitle}</div>
                <div><span className="font-bold">Class / Semester:</span> {paper.semester}</div>
              </div>
              <div className="p-2 border-b border-slate-800 space-y-1">
                <div><span className="font-bold">Max Marks:</span> {paper.totalMarks} Marks</div>
                <div><span className="font-bold">Duration:</span> {paper.durationMinutes} Minutes</div>
              </div>
              <div className="p-2 border-r border-slate-800 space-y-1">
                <div><span className="font-bold">Exam Date & Time:</span> {paper.examDate}</div>
              </div>
              <div className="p-2 space-y-1">
                <div><span className="font-bold">Paper Security Key:</span> <span className="font-mono">{paper.version}</span></div>
              </div>
            </div>

            {/* General Instructions */}
            <div className="text-[11px] font-sans text-slate-700 bg-slate-50 p-2.5 border border-slate-200 rounded-sm">
              <strong className="font-bold text-slate-900 block mb-0.5">Instructions to Candidates:</strong>
              <ul className="list-disc pl-4 space-y-0.5">
                <li>Answer ALL questions in Part A (5 x 2 = 10 Marks).</li>
                <li>Answer ALL questions in Part B choosing either (a) OR (b) in each question (2 x 12 = 24 Marks).</li>
                <li>Answer the Compulsory Design/Analysis question in Part C (1 x 16 = 16 Marks).</li>
                <li>Assume suitable data wherever necessary and state them clearly.</li>
              </ul>
            </div>

            {/* Questions by Section */}
            <div className="space-y-6">
              {sections.map((sectionName) => {
                const sectionQuestions = paper.questions.filter((q) => q.section === sectionName);
                const sectionMarks = sectionQuestions.reduce((acc, q) => acc + q.marks, 0);

                return (
                  <div key={sectionName} className="space-y-3">
                    {/* Section Header */}
                    <div className="border-b border-slate-400 pb-1 flex items-center justify-between font-sans">
                      <strong className="text-xs font-black uppercase tracking-wider text-slate-900">
                        {sectionName}
                      </strong>
                      <span className="text-[11px] font-bold text-slate-600">
                        [ {sectionQuestions.length} Questions • {sectionMarks} Marks ]
                      </span>
                    </div>

                    {/* Questions Table / List */}
                    <div className="space-y-4">
                      {sectionQuestions.map((q) => (
                        <div key={q.id} className="text-xs space-y-2 border-b border-slate-100 pb-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-2 flex-1">
                              <span className="font-bold font-sans text-slate-900 shrink-0 w-8">
                                Q{q.questionNumber}.
                              </span>
                              <div className="space-y-2 flex-1">
                                <p className="leading-relaxed text-slate-900 font-serif whitespace-pre-line">
                                  {q.questionText}
                                </p>

                                {/* If MCQ options exist */}
                                {q.options && q.options.length > 0 && (
                                  <div className="grid grid-cols-2 gap-2 pt-1 pl-2 font-sans text-[11px]">
                                    {q.options.map((opt) => (
                                      <div
                                        key={opt.key}
                                        className={`p-1.5 rounded-sm border ${
                                          includeAnswersInPrint && opt.isCorrect
                                            ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold'
                                            : 'bg-white border-slate-200 text-slate-800'
                                        }`}
                                      >
                                        <span className="font-bold mr-1.5">{opt.key})</span>
                                        {opt.text}
                                      </div>
                                    ))}
                                  </div>
                                )}

                                {/* If Code snippet exists */}
                                {q.codeSnippet && (
                                  <pre className="p-2.5 bg-slate-100 border border-slate-300 rounded-sm font-mono text-[11px] text-slate-800 overflow-x-auto">
                                    <code>{q.codeSnippet}</code>
                                  </pre>
                                )}

                                {/* Rubric / Hint if toggled */}
                                {includeRubricsInPrint && q.rubricHint && (
                                  <div className="p-2 bg-indigo-50/70 border border-indigo-200 rounded text-[11px] font-sans text-indigo-900">
                                    <strong>Marking Rubric:</strong> {q.rubricHint}
                                  </div>
                                )}

                                {/* Explanation / Answer if toggled */}
                                {includeAnswersInPrint && q.explanation && (
                                  <div className="p-2 bg-emerald-50/70 border border-emerald-200 rounded text-[11px] font-sans text-emerald-900">
                                    <strong>Solution Key:</strong> {q.explanation}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Question Tags on the right */}
                            <div className="text-right shrink-0 space-y-0.5 font-sans text-[10px]">
                              <div className="font-bold text-slate-900">[{q.marks} Marks]</div>
                              <div className="text-indigo-700 font-mono font-bold">{q.coCode}</div>
                              <div className="text-purple-700 font-mono">{q.knowledgeLevel.split(' ')[0]}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Signature Block */}
            <div className="pt-8 border-t-2 border-slate-900 grid grid-cols-3 text-center text-[11px] font-sans font-bold text-slate-800">
              <div className="space-y-8">
                <div className="h-6" />
                <div>Course Coordinator</div>
              </div>
              <div className="space-y-8">
                <div className="h-6" />
                <div>Module Coordinator / Peer Reviewer</div>
              </div>
              <div className="space-y-8">
                <div className="h-6" />
                <div>Head of Department / COE</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-white border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div>
            Paper Version: <span className="font-mono font-bold text-slate-800">{paper.version}</span> • Verified for OBE Alignment
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors cursor-pointer"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};

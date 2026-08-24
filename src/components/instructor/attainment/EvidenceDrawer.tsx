import React, { useState } from 'react';
import {
  X,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Search,
  Filter,
  Eye,
  Layers,
  ChevronRight,
  Sparkles,
  Calendar,
  UserCheck,
  Award
} from 'lucide-react';
import { AssessmentEvidenceItem, CoAttainmentItem } from './attainmentTypes';
import { MOCK_ASSESSMENT_EVIDENCE } from './mockAttainmentData';

interface EvidenceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCo: CoAttainmentItem | null;
  allEvidence: AssessmentEvidenceItem[];
}

export const EvidenceDrawer: React.FC<EvidenceDrawerProps> = ({
  isOpen,
  onClose,
  selectedCo,
  allEvidence,
}) => {
  const [filterAssessment, setFilterAssessment] = useState<string>('All');
  const [selectedEvidenceItem, setSelectedEvidenceItem] = useState<AssessmentEvidenceItem | null>(null);

  if (!isOpen) return null;

  // Filter evidence by selected CO if any
  const filteredEvidence = allEvidence.filter((item) => {
    const matchesCo = selectedCo ? item.mappedCo === selectedCo.coCode : true;
    const matchesAssess = filterAssessment === 'All' || item.assessmentName.includes(filterAssessment);
    return matchesCo && matchesAssess;
  });

  const activeEvidence = selectedEvidenceItem || filteredEvidence[0] || allEvidence[0];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs animate-fadeIn flex justify-end">
      <div className="bg-white w-full max-w-3xl h-full shadow-2xl flex flex-col justify-between border-l border-slate-200 animate-slideLeft">
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-slate-900">
                  Assessment Evidence & Marks Ledger
                </h3>
                {selectedCo && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold font-mono bg-purple-100 text-purple-800 border border-purple-200">
                    {selectedCo.coCode}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">
                {selectedCo
                  ? `Evidence items supporting ${selectedCo.coCode} (${selectedCo.title})`
                  : 'All verified question items and student evaluation artifacts'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body: Split between List and Detail */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* CO Summary Banner if specific CO selected */}
          {selectedCo && (
            <div className="p-4 bg-purple-50/90 rounded-2xl border border-purple-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-950 uppercase tracking-wider">
                  Course Outcome Profile: {selectedCo.coCode} ({selectedCo.bloomsLevel})
                </span>
                <span
                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    selectedCo.status === 'Target Met' || selectedCo.status === 'Target Exceeded'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-100 text-rose-800 border border-rose-200'
                  }`}
                >
                  {selectedCo.status} • {selectedCo.attainedPercentage}% (Target: {selectedCo.targetPercentage}%)
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {selectedCo.statement}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-purple-200/80 text-[11px] text-purple-900">
                <span>
                  <strong>Evidence Count:</strong> {selectedCo.evidenceCount} Question Instances
                </span>
                <span>
                  <strong>Class Threshold:</strong> {selectedCo.studentsMeetingThreshold} of {selectedCo.studentsAttempted} Students ({(selectedCo.studentsMeetingThreshold/selectedCo.studentsAttempted*100).toFixed(1)}%)
                </span>
                <span>
                  <strong>Attainment Level:</strong> {selectedCo.attainmentLevel} / 3.0
                </span>
              </div>
            </div>
          )}

          {/* Filter Bar */}
          <div className="flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-600">Filter Assessment:</span>
              <select
                value={filterAssessment}
                onChange={(e) => setFilterAssessment(e.target.value)}
                className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
              >
                <option value="All">All Assessments</option>
                <option value="CIA 1">CIA 1 Written Exam</option>
                <option value="CIA 2">CIA 2 Written Exam</option>
                <option value="Quiz">Formative MCQ Quizzes</option>
                <option value="Lab">Lab Practical & Model</option>
              </select>
            </div>
            <span className="text-[11px] text-slate-500 font-mono">
              Showing {filteredEvidence.length} items
            </span>
          </div>

          {/* Evidence Grid / Table */}
          <div className="space-y-3">
            {filteredEvidence.map((ev) => {
              const isSelected = activeEvidence?.id === ev.id;
              return (
                <div
                  key={ev.id}
                  onClick={() => setSelectedEvidenceItem(ev)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                    isSelected
                      ? 'bg-purple-50/60 border-purple-500 shadow-xs ring-2 ring-purple-200'
                      : 'bg-white border-slate-200 hover:border-purple-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-black text-purple-700 bg-purple-100 px-2 py-0.5 rounded-md">
                          {ev.questionNo}
                        </span>
                        <span className="text-xs font-bold text-slate-900">
                          {ev.assessmentName}
                        </span>
                        <span className="text-[10px] text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {ev.assessmentDate}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 line-clamp-2 leading-relaxed">
                        {ev.questionText}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-mono text-sm font-extrabold text-slate-900">
                        {ev.cohortAverageMarks} / {ev.maxMarks} M
                      </span>
                      <div className="text-[11px] font-bold text-purple-700 font-mono">
                        {ev.cohortAveragePct}% Avg
                      </div>
                    </div>
                  </div>

                  {/* Meta Bar: Mapped CO, Approved Marks/Result, Verification status */}
                  <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-3 text-slate-600">
                      <span className="font-bold text-slate-800">
                        Mapped CO: <span className="text-purple-700 font-mono">{ev.mappedCo}</span> ({ev.bloomsLevel})
                      </span>
                      <span>•</span>
                      <span>
                        Students Above 60%: <strong className="text-slate-800">{ev.studentsScoringAbove60}/{ev.studentsAttempted}</strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Approved Marks & Result
                      </span>
                    </div>
                  </div>

                  {/* Expanded Detail view when selected */}
                  {isSelected && (
                    <div className="mt-3 p-3 bg-white rounded-xl border border-purple-200 text-xs space-y-2 animate-fadeIn">
                      <div className="font-bold text-slate-900 flex items-center gap-1.5 text-[11px] uppercase tracking-wide">
                        <Award className="w-3.5 h-3.5 text-purple-600" />
                        Institutional Rubric & Evaluation Evidence Detail
                      </div>
                      <p className="text-slate-600 leading-relaxed text-[11px]">
                        <strong>Grading Rubric:</strong> {ev.rubricCriteria}
                      </p>
                      <div className="flex items-center justify-between text-[11px] pt-1 text-slate-500 border-t border-slate-100">
                        <span>
                          Verified by: <strong>{ev.verifiedBy}</strong> on {ev.verifiedAt}
                        </span>
                        <span className="text-emerald-700 font-bold">
                          ✓ Evidence Sealed in Gradebook
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
          <span className="text-slate-500">
            Source: <strong>Course Examination Ledger (CS301)</strong>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-colors cursor-pointer"
          >
            Done Reviewing Evidence
          </button>
        </div>
      </div>
    </div>
  );
};

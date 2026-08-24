import React from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  BookOpen,
  Sparkles,
  Layers,
  Flag,
  ArrowRight,
  User,
  GraduationCap
} from 'lucide-react';
import { LessonPlanEntry, LessonPlanStatus } from '../lessonPlanTypes';
import { BLOOM_KNOWLEDGE_LEVELS } from '../topicTypes';

interface LessonPlanTimelineProps {
  entries: LessonPlanEntry[];
  onOpenDetailedEdit: (entry: LessonPlanEntry) => void;
}

export const LessonPlanTimeline: React.FC<LessonPlanTimelineProps> = ({
  entries,
  onOpenDetailedEdit,
}) => {
  // Group entries by unit
  const units = [1, 2, 3, 4, 5];

  const getBloomBadge = (levelStr: string) => {
    const level = BLOOM_KNOWLEDGE_LEVELS.find((l) => l.level === levelStr || l.shortCode === levelStr.slice(0, 2));
    if (!level) return null;
    return (
      <span className={`px-2 py-0.5 rounded-md ${level.bg} ${level.color} font-mono text-[10px] font-bold border ${level.border}`}>
        {level.shortCode}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {units.map((unitNum) => {
        const unitEntries = entries.filter((e) => e.unit === unitNum);
        if (unitEntries.length === 0) return null;

        const totalUnitHours = unitEntries.reduce((acc, curr) => acc + curr.hours, 0);

        return (
          <div key={unitNum} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
            {/* Unit Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-xl bg-indigo-600 text-white font-mono font-black text-xs">
                  UNIT {unitNum}
                </span>
                <div>
                  <h3 className="text-sm font-black text-slate-900">
                    {unitNum === 1 && 'Linear Data Structures (Arrays, Stacks, Queues & Lists)'}
                    {unitNum === 2 && 'Non-Linear Data Structures (Trees & Balanced Search Trees)'}
                    {unitNum === 3 && 'Graph Structures & Fundamental Network Algorithms'}
                    {unitNum === 4 && 'Hashing Techniques & Priority Queues'}
                    {unitNum === 5 && 'Algorithm Design Paradigms & Intractability'}
                  </h3>
                  <span className="text-[11px] text-slate-500 font-mono">
                    {unitEntries.length} Instructional Sessions • Planned: {totalUnitHours.toFixed(1)} Contact Hours
                  </span>
                </div>
              </div>

              {/* Milestone Indicator */}
              <div className="flex items-center gap-2">
                {unitNum === 2 && (
                  <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 text-xs font-bold border border-purple-200 flex items-center gap-1">
                    <Flag className="w-3.5 h-3.5 text-purple-600" />
                    CIA Test 1 Milestone
                  </span>
                )}
                {unitNum === 4 && (
                  <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 text-xs font-bold border border-purple-200 flex items-center gap-1">
                    <Flag className="w-3.5 h-3.5 text-purple-600" />
                    CIA Test 2 Milestone
                  </span>
                )}
                {unitNum === 5 && (
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1">
                    <Flag className="w-3.5 h-3.5 text-emerald-600" />
                    End-Semester University Exam
                  </span>
                )}
              </div>
            </div>

            {/* Timeline Stream */}
            <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {unitEntries.map((session) => (
                <div
                  key={session.id}
                  className="relative group cursor-pointer"
                  onClick={() => onOpenDetailedEdit(session)}
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute -left-6 top-3 w-4 h-4 rounded-full border-2 bg-white flex items-center justify-center transition-all group-hover:scale-125 ${
                      session.status === 'Approved'
                        ? 'border-emerald-500 bg-emerald-50'
                        : session.status === 'Reviewed'
                        ? 'border-amber-500 bg-amber-50'
                        : 'border-indigo-500 bg-indigo-50'
                    }`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        session.status === 'Approved'
                          ? 'bg-emerald-500'
                          : session.status === 'Reviewed'
                          ? 'bg-amber-500'
                          : 'bg-indigo-500'
                      }`}
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-3.5 rounded-xl bg-slate-50/70 hover:bg-slate-100/90 border border-slate-200/80 transition-all space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-black text-xs text-slate-800">
                          Period #{session.sequence}
                        </span>
                        <span className="text-slate-300">•</span>
                        <span className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 font-mono text-[10px] font-bold">
                          {session.topicCode}
                        </span>
                        {getBloomBadge(session.knowledgeLevel)}
                        <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-bold">
                          {session.pedagogy}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-bold text-slate-500">
                          {session.hours} hrs
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            session.status === 'Approved'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : session.status === 'Reviewed'
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-blue-50 text-blue-700 border-blue-200'
                          }`}
                        >
                          {session.status}
                        </span>
                      </div>
                    </div>

                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {session.topicTitle}
                    </h4>

                    {session.subtopicDetail && (
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        {session.subtopicDetail}
                      </p>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[10px] pt-1 border-t border-slate-200/60 font-mono text-slate-600">
                      <div>
                        <strong className="text-slate-700">Textbook:</strong> {session.textbookRef}
                      </div>
                      <div>
                        <strong className="text-slate-700">Reference:</strong> {session.referenceBookRef}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

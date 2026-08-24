import React, { useState } from 'react';
import {
  TrendingUp,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Target,
  BarChart2,
  Award,
  ShieldCheck,
  Zap,
  Activity,
  Layers
} from 'lucide-react';
import { AssignedCourse, AcademicStepInfo } from '../types';
import { ATTAINMENT_SUMMARY, REMEDIATION_ACTIONS } from '../../../mockData';

interface StepProps {
  course: AssignedCourse;
  stepInfo: AcademicStepInfo;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const AttainmentStep: React.FC<StepProps> = ({ course, stepInfo, onTriggerAiJob }) => {
  const [attainments, setAttainments] = useState(ATTAINMENT_SUMMARY);
  const [remediations, setRemediations] = useState(REMEDIATION_ACTIONS);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 flex items-center gap-1">
              <Activity className="w-3.5 h-3.5" />
              NBA OBE 4.0 Attainment Computation
            </span>
            <span className="text-xs text-slate-400 font-mono">Target Benchmark: 70% of Students ≥ 60%</span>
          </div>
          <h2 className="text-lg font-black text-slate-900">
            Course Outcome Attainment & Gap Remediation — {course.code}
          </h2>
          <p className="text-xs text-slate-500">
            Automated calculations blending 80% Direct Assessment (Internal + Semester Exam) and 20% Indirect Assessment.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onTriggerAiJob?.(`Calculating Neural Attainment Gap Remediation for ${course.code}`, 'Attainment Engine')}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate Remedial Action Plan</span>
          </button>
        </div>
      </div>

      {/* CO Attainment Table */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4 overflow-x-auto">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Course Outcome Attainment Matrix
          </span>
          <span className="text-xs text-slate-400 font-mono">Benchmark: Level 2.50 / 3.00</span>
        </div>

        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <th className="p-2.5 font-black uppercase text-[10px]">CO Code</th>
              <th className="p-2.5 font-bold uppercase text-[10px]">Outcome Statement</th>
              <th className="p-2.5 font-bold uppercase text-[10px]">Direct (80%)</th>
              <th className="p-2.5 font-bold uppercase text-[10px]">Indirect (20%)</th>
              <th className="p-2.5 font-bold uppercase text-[10px]">Attained Level</th>
              <th className="p-2.5 font-bold uppercase text-[10px]">Target Level</th>
              <th className="p-2.5 font-bold uppercase text-[10px]">Compliance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {attainments.map((att) => (
              <tr key={att.coCode} className="hover:bg-slate-50/60 transition-colors">
                <td className="p-2.5 font-mono font-black text-indigo-700">{att.coCode}</td>
                <td className="p-2.5 font-medium text-slate-900 max-w-xs">{att.coStatement}</td>
                <td className="p-2.5 font-mono font-bold text-slate-700">{att.directAttainmentPct}%</td>
                <td className="p-2.5 font-mono font-bold text-slate-700">{att.indirectAttainmentPct}%</td>
                <td className="p-2.5 font-mono font-black text-slate-900">
                  <span className="px-2 py-0.5 rounded bg-slate-100 font-bold">
                    {att.overallAttainmentLevel.toFixed(2)} / 3.00
                  </span>
                </td>
                <td className="p-2.5 font-mono text-slate-500 font-bold">{att.targetLevel.toFixed(2)}</td>
                <td className="p-2.5">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 w-fit ${
                      att.status === 'Met Target'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    {att.status === 'Met Target' ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <AlertTriangle className="w-3 h-3" />
                    )}
                    {att.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AI Remedial Actions Feed */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              OBE Action Plan & Continuous Quality Improvement (CQI)
            </span>
          </div>
          <span className="text-xs text-slate-400 font-mono">NBA Criteria 3.3 Requirement</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {remediations.map((rem) => (
            <div
              key={rem.id}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-mono text-xs font-bold">
                    {rem.coCode} Gap: {rem.gapPercent}%
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                    {rem.status}
                  </span>
                </div>

                <p className="text-xs font-bold text-slate-900 leading-relaxed">{rem.actionProposed}</p>

                <div className="p-2.5 rounded-lg bg-white border border-slate-200/80 text-[11px] text-slate-600 space-y-1">
                  <strong className="text-indigo-900 block font-bold">AI Diagnostic Rationale:</strong>
                  <p>{rem.aiRationale}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/70 text-[11px] flex items-center justify-between text-slate-500">
                <span>Faculty: <strong>{rem.facultyOwner}</strong></span>
                <span className="font-mono text-indigo-600 font-bold">{rem.timeline}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

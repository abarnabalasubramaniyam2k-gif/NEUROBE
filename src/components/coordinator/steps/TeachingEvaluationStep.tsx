import React, { useState } from 'react';
import {
  Users,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ScanLine,
  FileCheck2,
  Search,
  Filter,
  BarChart2,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { AssignedCourse, AcademicStepInfo } from '../types';

interface StepProps {
  course: AssignedCourse;
  stepInfo: AcademicStepInfo;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const TeachingEvaluationStep: React.FC<StepProps> = ({ course, stepInfo, onTriggerAiJob }) => {
  const [activeSubTab, setActiveSubTab] = useState<'roster' | 'delivery'>('roster');

  const studentRoster = [
    { regNo: '714025104001', name: 'Aakash V.', section: 'Sec A', attendancePct: 92, cia1Marks: 44, maxMarks: 50, status: 'Regular' },
    { regNo: '714025104002', name: 'Abinaya Sundaram', section: 'Sec A', attendancePct: 88, cia1Marks: 41, maxMarks: 50, status: 'Regular' },
    { regNo: '714025104003', name: 'Balamurugan K.', section: 'Sec A', attendancePct: 68, cia1Marks: 24, maxMarks: 50, status: 'Attendance Alert' },
    { regNo: '714025104004', name: 'Deepika Ramanathan', section: 'Sec A', attendancePct: 96, cia1Marks: 48, maxMarks: 50, status: 'High Performer' },
    { regNo: '714025104005', name: 'Hariharan S.', section: 'Sec A', attendancePct: 71, cia1Marks: 28, maxMarks: 50, status: 'Attendance Alert' },
    { regNo: '714025104006', name: 'Janani Parthiban', section: 'Sec A', attendancePct: 94, cia1Marks: 45, maxMarks: 50, status: 'Regular' },
    { regNo: '714025104007', name: 'Kavin Raj', section: 'Sec A', attendancePct: 98, cia1Marks: 49, maxMarks: 50, status: 'High Performer' },
    { regNo: '714025104008', name: 'Manoj Kumar P.', section: 'Sec A', attendancePct: 85, cia1Marks: 36, maxMarks: 50, status: 'Regular' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Delivery Progress: 18 / 45 Sessions Logged
            </span>
            <span className="text-xs text-slate-400 font-mono">40 Students Enrolled</span>
          </div>
          <h2 className="text-lg font-black text-slate-900">
            Teaching Delivery & Student Evaluation — {course.code}
          </h2>
          <p className="text-xs text-slate-500">
            Track real-time class attendance, lecture delivery logs, and optical booklet mark extractions.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onTriggerAiJob?.(`Triggering Optical Answer Booklet Mark Extraction for ${course.code}`, 'OCR Vision Engine')}
            className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            <ScanLine className="w-3.5 h-3.5" />
            <span>Launch OCR Booklet Scanner</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Average Attendance</span>
          <strong className="text-xl font-black text-slate-900">86.4%</strong>
          <span className="text-[10px] text-emerald-600 font-bold block">37/40 above 75%</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Syllabus Completion</span>
          <strong className="text-xl font-black text-indigo-600">40.0%</strong>
          <span className="text-[10px] text-slate-500 font-mono block">Units 1 & 2 Covered</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">CIA-1 Class Average</span>
          <strong className="text-xl font-black text-purple-600">39.2 / 50</strong>
          <span className="text-[10px] text-emerald-600 font-bold block">78.4% Mean Score</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Remedial Flagged</span>
          <strong className="text-xl font-black text-amber-600">3 Students</strong>
          <span className="text-[10px] text-amber-600 font-bold block">Targeted Tutorials Set</span>
        </div>
      </div>

      {/* Student Roster Table */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4 overflow-x-auto">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Active Student Roster & Evaluation Snapshot
          </span>
          <span className="text-xs text-slate-400 font-mono">B.Tech CSE Batch 2025–2029 (Sem 3)</span>
        </div>

        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <th className="p-2.5 font-black uppercase text-[10px]">Register No</th>
              <th className="p-2.5 font-bold uppercase text-[10px]">Student Name</th>
              <th className="p-2.5 font-bold uppercase text-[10px]">Section</th>
              <th className="p-2.5 font-bold uppercase text-[10px]">Attendance</th>
              <th className="p-2.5 font-bold uppercase text-[10px]">CIA-1 Score (50)</th>
              <th className="p-2.5 font-bold uppercase text-[10px]">Attainment Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {studentRoster.map((st) => (
              <tr key={st.regNo} className="hover:bg-slate-50/60 transition-colors">
                <td className="p-2.5 font-mono font-bold text-slate-800">{st.regNo}</td>
                <td className="p-2.5 font-bold text-slate-900">{st.name}</td>
                <td className="p-2.5 text-slate-600">{st.section}</td>
                <td className="p-2.5 font-mono font-bold">
                  <span className={st.attendancePct < 75 ? 'text-rose-600' : 'text-emerald-600'}>
                    {st.attendancePct}%
                  </span>
                </td>
                <td className="p-2.5 font-mono font-black text-slate-900">
                  {st.cia1Marks} / {st.maxMarks}
                </td>
                <td className="p-2.5">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 w-fit ${
                      st.status === 'High Performer'
                        ? 'bg-purple-50 text-purple-700 border-purple-200'
                        : st.status === 'Attendance Alert'
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {st.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

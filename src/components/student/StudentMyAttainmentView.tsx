import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  TrendingUp,
  AlertCircle,
  FileCheck,
  Sparkles,
  Layers,
  ChevronRight,
  ShieldCheck,
  Lock,
  Compass,
  ArrowUpRight,
  Lightbulb
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';

interface StudentMyAttainmentViewProps {
  studentName?: string;
  studentRegNo?: string;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const StudentMyAttainmentView: React.FC<StudentMyAttainmentViewProps> = ({
  studentName = 'Kavin Raj',
  studentRegNo = '24CS1042',
  onTriggerAiJob,
}) => {
  const [selectedCourse, setSelectedCourse] = useState<string>('CS301');

  // Student's personal CO Attainment for CS301 Data Structures
  const myCoAttainment = [
    {
      coCode: 'CO1',
      title: 'Asymptotic Analysis & Recurrences',
      blooms: 'K4 Analyze',
      myScore: 88.0,
      classTarget: 75.0,
      classAverage: 78.4,
      status: 'Target Exceeded',
      cia1Score: '14 / 15',
      cia2Score: '18 / 20',
      quizScore: '15 / 15',
      labScore: '24 / 25',
      mappedPos: ['PO1', 'PO2', 'PO3', 'PO4', 'PO12', 'PSO1'],
    },
    {
      coCode: 'CO2',
      title: 'Linear Data Structures (Stacks & Queues)',
      blooms: 'K3 Apply',
      myScore: 92.0,
      classTarget: 75.0,
      classAverage: 83.2,
      status: 'Target Exceeded',
      cia1Score: '15 / 15',
      cia2Score: '20 / 20',
      quizScore: '14 / 15',
      labScore: '25 / 25',
      mappedPos: ['PO1', 'PO2', 'PO3', 'PO5', 'PO12', 'PSO1'],
    },
    {
      coCode: 'CO3',
      title: 'Non-Linear Structures (AVL & Search Trees)',
      blooms: 'K5 Evaluate',
      myScore: 82.0,
      classTarget: 70.0,
      classAverage: 72.8,
      status: 'Target Met',
      cia1Score: '12 / 15',
      cia2Score: '16 / 20',
      quizScore: '13 / 15',
      labScore: '22 / 25',
      mappedPos: ['PO1', 'PO2', 'PO3', 'PO4', 'PO12', 'PSO1', 'PSO2'],
    },
    {
      coCode: 'CO4',
      title: 'Graph Algorithms & Hash Tables',
      blooms: 'K4 Analyze',
      myScore: 84.0,
      classTarget: 70.0,
      classAverage: 71.5,
      status: 'Target Met',
      cia1Score: '13 / 15',
      cia2Score: '17 / 20',
      quizScore: '14 / 15',
      labScore: '23 / 25',
      mappedPos: ['PO1', 'PO2', 'PO3', 'PO4', 'PO5', 'PO12', 'PSO1', 'PSO2'],
    },
    {
      coCode: 'CO5',
      title: 'Advanced Sorting & Computational Tractability',
      blooms: 'K5 Evaluate',
      myScore: 72.0,
      classTarget: 65.0,
      classAverage: 60.8,
      status: 'Target Met',
      cia1Score: '10 / 15',
      cia2Score: '14 / 20',
      quizScore: '11 / 15',
      labScore: '20 / 25',
      mappedPos: ['PO1', 'PO2', 'PO3', 'PO4', 'PO12', 'PSO1'],
    },
  ];

  // Student's personal PO Attainment Summary
  const myPoAttainment = [
    {
      poCode: 'PO1',
      poName: 'Engineering Knowledge',
      mappedCos: 'CO1, CO2, CO3, CO4, CO5',
      myScore: 87.2,
      target: 75.0,
      status: 'Proficient',
    },
    {
      poCode: 'PO2',
      poName: 'Problem Analysis',
      mappedCos: 'CO1, CO2, CO3, CO4, CO5',
      myScore: 83.5,
      target: 75.0,
      status: 'Proficient',
    },
    {
      poCode: 'PO3',
      poName: 'Design / Development of Solutions',
      mappedCos: 'CO1, CO2, CO3, CO4, CO5',
      myScore: 85.8,
      target: 70.0,
      status: 'Proficient',
    },
    {
      poCode: 'PO4',
      poName: 'Conduct Investigations of Complex Problems',
      mappedCos: 'CO1, CO3, CO4, CO5',
      myScore: 78.4,
      target: 70.0,
      status: 'Target Met',
    },
    {
      poCode: 'PO5',
      poName: 'Modern Tool Usage',
      mappedCos: 'CO2, CO4',
      myScore: 88.0,
      target: 70.0,
      status: 'Proficient',
    },
    {
      poCode: 'PO10',
      poName: 'Communication & Documentation',
      mappedCos: 'CO1, CO2, CO3, CO4',
      myScore: 82.0,
      target: 65.0,
      status: 'Proficient',
    },
    {
      poCode: 'PO12',
      poName: 'Life-long Learning',
      mappedCos: 'CO1, CO2, CO3, CO4, CO5',
      myScore: 81.6,
      target: 70.0,
      status: 'Proficient',
    },
    {
      poCode: 'PSO1',
      poName: 'Algorithmic Software Systems',
      mappedCos: 'CO1, CO2, CO3, CO4, CO5',
      myScore: 86.4,
      target: 75.0,
      status: 'Proficient',
    },
    {
      poCode: 'PSO2',
      poName: 'AI & Data-Driven Systems',
      mappedCos: 'CO1, CO2, CO3, CO4',
      myScore: 83.0,
      target: 70.0,
      status: 'Proficient',
    },
  ];

  // Chart Data
  const coComparisonChartData = myCoAttainment.map((co) => ({
    name: co.coCode,
    myScore: co.myScore,
    classAverage: co.classAverage,
    target: co.classTarget,
  }));

  const poRadarChartData = myPoAttainment.map((p) => ({
    subject: p.poCode,
    myScore: p.myScore,
    target: p.target,
    fullMark: 100,
  }));

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner: Student My Attainment */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  My Outcome Attainment
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-100 text-purple-800 border border-purple-200">
                  {studentName} ({studentRegNo})
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  Personal Student Portfolio
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Verified Outcome Mastery & Continuous Evaluation Attainment (Private Scope)
              </p>
            </div>
          </div>

          {/* Course Selector */}
          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold text-slate-600">Course:</span>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
            >
              <option value="CS301">CS301 Data Structures</option>
              <option value="CS302">CS302 Design & Analysis of Algorithms</option>
              <option value="CS303">CS303 Operating Systems</option>
            </select>
          </div>
        </div>

        {/* 3 Overview Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-3 border-t border-slate-100">
          <div className="p-3.5 bg-purple-50/80 rounded-2xl border border-purple-200/80 space-y-1">
            <span className="text-[11px] font-bold text-purple-900 uppercase tracking-wider">
              My Cumulative Direct Attainment
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-black text-slate-900">83.6%</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                +8.6% above target
              </span>
            </div>
            <p className="text-[11px] text-purple-800">5 of 5 Course Outcomes Achieved</p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Highest Mastered Competency
            </span>
            <div className="font-bold text-sm text-slate-900">
              CO2: Linear Data Structures (92%)
            </div>
            <p className="text-[11px] text-slate-500">Mastery demonstrated in CIA-1 & Lab Model</p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Focus & Practice Area
            </span>
            <div className="font-bold text-sm text-amber-900">
              CO5: Algorithmic Tractability (72%)
            </div>
            <p className="text-[11px] text-slate-500">Above minimum target (65%) but room to excel</p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. SIMPLE CO ATTAINMENT CARDS (CO1 to CO5)                                */}
      {/* ========================================================================= */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
            My Course Outcomes Attainment Cards (CS301 Data Structures)
          </h3>
          <span className="text-xs font-bold text-slate-500">
            Regulation: R2024 CBCS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {myCoAttainment.map((co) => {
            const isExceeded = co.status === 'Target Exceeded';
            return (
              <div
                key={co.coCode}
                className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs hover:border-purple-300 transition-all space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-black text-purple-900 bg-purple-50 px-2 py-0.5 rounded-lg border border-purple-200">
                      {co.coCode}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      {co.blooms}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
                    {co.title}
                  </h4>

                  {/* My Score vs Target */}
                  <div className="pt-2 border-t border-slate-100 space-y-1">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11px] text-slate-500 font-medium">My Score:</span>
                      <span className="font-mono text-lg font-black text-slate-900">
                        {co.myScore}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                      <span>Target: {co.classTarget}%</span>
                      <span>Class Avg: {co.classAverage}%</span>
                    </div>

                    {/* Score Bar */}
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-purple-600 h-full rounded-full"
                        style={{ width: `${co.myScore}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Breakdown Pill & Status */}
                <div className="pt-2 border-t border-slate-100 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isExceeded
                          ? 'bg-purple-100 text-purple-900'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      ✓ {co.status}
                    </span>
                  </div>

                  <div className="text-[10px] text-slate-500 grid grid-cols-2 gap-1 pt-1 font-mono">
                    <span>CIA1: {co.cia1Score}</span>
                    <span>CIA2: {co.cia2Score}</span>
                    <span>Quiz: {co.quizScore}</span>
                    <span>Lab: {co.labScore}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. CLEAR READABLE CHARTS (My Score vs Class Target vs Benchmark)           */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Bar Chart (7 cols) */}
        <div className="lg:col-span-7 bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                My CO Mastery vs Class Target & Average
              </h3>
              <p className="text-xs text-slate-500">Direct assessment marks across all internal evaluation instruments</p>
            </div>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={coComparisonChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fontWeight: 700 }} stroke="#64748b" />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip
                  formatter={(val: number) => [`${val}%`, '']}
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    color: '#fff',
                    borderRadius: '0.75rem',
                    fontSize: '11px',
                    border: 'none',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="myScore" name="My Score (%)" fill="#9333ea" radius={[6, 6, 0, 0]} barSize={20} />
                <Bar dataKey="classAverage" name="Class Average (%)" fill="#60a5fa" radius={[6, 6, 0, 0]} barSize={20} />
                <Bar dataKey="target" name="Target Benchmark (%)" fill="#cbd5e1" radius={[6, 6, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: PO Radar Chart (5 cols) */}
        <div className="lg:col-span-5 bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                My Program Outcome (PO) Radar
              </h3>
              <p className="text-xs text-slate-500">Graduate attributes mastery profile</p>
            </div>
            <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md">
              NBA R2024
            </span>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={poRadarChartData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fontWeight: 700, fill: '#475569' }} />
                <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9 }} />
                <Radar name="Benchmark Target" dataKey="target" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.2} />
                <Radar name="My Score" dataKey="myScore" stroke="#9333ea" fill="#9333ea" fillOpacity={0.5} />
                <Legend wrapperStyle={{ fontSize: '10px' }} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. PO ATTAINMENT SUMMARY TABLE                                            */}
      {/* ========================================================================= */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              PO & PSO Attainment Summary (Personal Contribution)
            </h3>
            <p className="text-xs text-slate-500">
              Direct mapping of your evaluated course marks into Washington Accord Program Outcomes
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold text-[11px]">
                <th className="py-3 px-3">PO Code</th>
                <th className="py-3 px-4">Program Outcome (PO) Name</th>
                <th className="py-3 px-3">Mapped COs</th>
                <th className="py-3 px-3 text-center">Benchmark Target</th>
                <th className="py-3 px-3 text-center">My Attainment</th>
                <th className="py-3 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myPoAttainment.map((po) => (
                <tr key={po.poCode} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-extrabold text-purple-900">
                    {po.poCode}
                  </td>
                  <td className="py-2.5 px-4 font-bold text-slate-900">
                    {po.poName}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-[11px] text-purple-700">
                    {po.mappedCos}
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono text-slate-600">
                    {po.target}%
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono font-extrabold text-slate-900">
                    {po.myScore}%
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      ✓ {po.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

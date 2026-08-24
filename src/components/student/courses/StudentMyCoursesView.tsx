import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Search,
  ChevronRight,
  TrendingUp,
  Award,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  PlayCircle,
  GraduationCap,
  Sparkles,
  User,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { STUDENT_ENROLLED_COURSES } from './studentCoursesMockData';
import { StudentCourseItem } from './studentCoursesTypes';
import { StudentCourseDetailView } from './StudentCourseDetailView';

interface StudentMyCoursesViewProps {
  studentName?: string;
  studentRegNo?: string;
  onTriggerAiJob?: (title: string, module: string) => void;
  onLaunchTest?: (testId: string) => void;
}

export const StudentMyCoursesView: React.FC<StudentMyCoursesViewProps> = ({
  studentName = 'Kavin Raj',
  studentRegNo = '24CS1042',
  onTriggerAiJob,
  onLaunchTest,
}) => {
  const [courses, setCourses] = useState<StudentCourseItem[]>(STUDENT_ENROLLED_COURSES);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTerm, setFilterTerm] = useState('All');

  // Find active course if any selected
  const activeCourse = courses.find((c) => c.id === selectedCourseId);

  // Filtered course cards
  const filteredCourses = courses.filter((crs) => {
    const matchesSearch =
      crs.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crs.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crs.faculty.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  // If a course is selected, show the rich StudentCourseDetailView
  if (activeCourse) {
    return (
      <StudentCourseDetailView
        course={activeCourse}
        studentName={studentName}
        studentRegNo={studentRegNo}
        onBack={() => setSelectedCourseId(null)}
        onLaunchTest={onLaunchTest}
        onTriggerAiJob={onTriggerAiJob}
      />
    );
  }

  // Summary counts
  const totalApprovedMaterials = courses.reduce((acc, c) => acc + c.learningMaterials.length, 0);
  const totalActiveTests = courses.reduce((acc, c) => acc + c.activeTestCount, 0);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header Banner */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
              Fall 2026 • Semester 5
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
              Student: {studentName} ({studentRegNo})
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            My Enrolled Courses & Learning Hub
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Access curriculum lesson plans, verified learning materials, assessments, and continuous outcome results
          </p>
        </div>

        {/* Aggregate Stats */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-center min-w-24">
            <div className="text-[10px] text-slate-500 font-bold uppercase">Enrolled</div>
            <div className="text-lg font-black text-slate-900 font-mono">{courses.length} Courses</div>
          </div>
          <div className="p-3 bg-indigo-50 rounded-2xl border border-indigo-100 text-center min-w-24">
            <div className="text-[10px] text-indigo-600 font-bold uppercase">Materials</div>
            <div className="text-lg font-black text-indigo-700 font-mono">{totalApprovedMaterials} Verified</div>
          </div>
          {totalActiveTests > 0 && (
            <div className="p-3 bg-rose-50 rounded-2xl border border-rose-100 text-center min-w-24">
              <div className="text-[10px] text-rose-600 font-bold uppercase">Active Tests</div>
              <div className="text-lg font-black text-rose-700 font-mono">{totalActiveTests} Live Now</div>
            </div>
          )}
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by course code, title, or faculty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium">Showing:</span>
          <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg">
            {filteredCourses.length} Courses
          </span>
        </div>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCourses.map((crs) => (
          <div
            key={crs.id}
            className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:border-indigo-400 hover:shadow-md transition-all p-6 flex flex-col justify-between space-y-5 group"
          >
            {/* Top header: Code, Title, Faculty, Academic Term */}
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-2.5 py-1 rounded-lg">
                      {crs.code}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                      {crs.term}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors mt-2">
                    {crs.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {crs.credits} Credits • {crs.department}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[10px] font-bold text-slate-500 block">Attendance</span>
                  <span className="text-xs font-black text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md inline-block mt-0.5">
                    {crs.attendancePct}%
                  </span>
                </div>
              </div>

              {/* Faculty Info */}
              <div className="flex items-center gap-3 p-3 bg-slate-50/80 rounded-2xl border border-slate-100">
                <div
                  className={`w-9 h-9 rounded-xl ${crs.faculty.avatarBg} text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs`}
                >
                  {crs.faculty.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div className="text-xs truncate">
                  <div className="font-bold text-slate-900 truncate">{crs.faculty.name}</div>
                  <div className="text-[11px] text-slate-500 truncate">{crs.faculty.designation}</div>
                </div>
              </div>

              {/* Course Card Key Metrics: Approved Material Count, Test Status, Recent Result */}
              <div className="grid grid-cols-3 gap-2 text-xs">
                {/* 1. Approved Material Count */}
                <div className="p-3 bg-indigo-50/60 rounded-xl border border-indigo-100/80 space-y-1">
                  <span className="text-[10px] font-bold text-indigo-900 block truncate">
                    Materials
                  </span>
                  <div className="font-black text-indigo-950 font-mono text-sm">
                    {crs.learningMaterials.length} Approved
                  </div>
                  <span className="text-[10px] text-indigo-700 font-medium block">
                    Verified PDFs & Notes
                  </span>
                </div>

                {/* 2. Test Status */}
                <div
                  className={`p-3 rounded-xl border space-y-1 ${
                    crs.activeTestCount > 0
                      ? 'bg-rose-50/70 border-rose-200 text-rose-950'
                      : 'bg-amber-50/70 border-amber-200 text-amber-950'
                  }`}
                >
                  <span className="text-[10px] font-bold block truncate">
                    Test Status
                  </span>
                  <div className="font-black font-mono text-xs">
                    {crs.activeTestCount > 0 ? '1 Live Test' : 'Upcoming Soon'}
                  </div>
                  <span className="text-[10px] font-medium block truncate">
                    {crs.testStatusSummary}
                  </span>
                </div>

                {/* 3. Recent Result */}
                <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-100/80 space-y-1">
                  <span className="text-[10px] font-bold text-emerald-900 block truncate">
                    Recent Result
                  </span>
                  <div className="font-black text-emerald-950 font-mono text-sm">
                    {crs.recentResult.scorePct}% ({crs.recentResult.grade})
                  </div>
                  <span className="text-[10px] text-emerald-700 font-medium block truncate">
                    {crs.recentResult.testName.split(' - ')[0]}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Actions: CTA Open Course */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <div className="text-xs text-slate-500">
                <span>Grade Standing: </span>
                <strong className="text-slate-900 font-bold">{crs.gradeEstimate} ({crs.overallScore}%)</strong>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCourseId(crs.id)}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 shadow-xs group-hover:shadow-md"
              >
                <span>Open Course</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

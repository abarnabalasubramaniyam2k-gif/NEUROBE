import React, { useState } from 'react';
import {
  BookOpen,
  Users,
  Calendar,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Search,
  Filter,
  GraduationCap,
  FileCheck2,
  ListTodo,
  FileText,
  Activity,
  PlusCircle,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  UserCheck
} from 'lucide-react';
import { AssignedCourse } from './types';
import { ASSIGNED_COURSES } from './mockCoordinatorData';

interface MyCoursesListProps {
  onSelectCourse: (course: AssignedCourse) => void;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const MyCoursesList: React.FC<MyCoursesListProps> = ({
  onSelectCourse,
  onTriggerAiJob,
}) => {
  const [courses, setCourses] = useState<AssignedCourse[]>(ASSIGNED_COURSES);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTerm, setSelectedTerm] = useState<string>('all');
  const [hoveredCourseId, setHoveredCourseId] = useState<string | null>(null);

  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.programme.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.batch.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTerm = selectedTerm === 'all' || c.term === selectedTerm;
    return matchesSearch && matchesTerm;
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* 1. TOP HERO BANNER: Welcome Arun Kumar */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-md border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200 text-xs font-bold border border-indigo-400/30">
                <GraduationCap className="w-3.5 h-3.5" />
                Course Coordinator Studio
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-bold border border-emerald-400/30">
                <UserCheck className="w-3.5 h-3.5" />
                Dual Access: Coordinator + Section Instructor
              </span>
            </div>

            <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
              My Assigned Courses — Arun Kumar
            </h1>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Track semester readiness, Bloom’s cognitive question banking, CO-PO articulation matrices, and active continuous internal assessments for your allocated subject deliveries.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md p-3.5 rounded-xl border border-white/10 shrink-0">
            <div className="text-center px-3 border-r border-white/10">
              <span className="text-[10px] uppercase font-bold text-indigo-300 block">Courses</span>
              <strong className="text-xl font-black text-white">{courses.length}</strong>
            </div>
            <div className="text-center px-3 border-r border-white/10">
              <span className="text-[10px] uppercase font-bold text-emerald-300 block">Avg Readiness</span>
              <strong className="text-xl font-black text-emerald-400">80.5%</strong>
            </div>
            <div className="text-center px-3">
              <span className="text-[10px] uppercase font-bold text-purple-300 block">Enrolled Students</span>
              <strong className="text-xl font-black text-white">204</strong>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SEARCH & FILTER CONTROLS */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by course code, title, programme, batch..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto w-full md:w-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-xs font-bold text-slate-600">Semester:</span>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs">
            {['all', 'Semester 3', 'Semester 4'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedTerm(t)}
                className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  selectedTerm === t
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {t === 'all' ? 'All Semesters' : t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. MODERN CARDS GRID FOR ASSIGNED SUBJECTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCourses.map((course) => {
          const isLead = course.code === 'CS301';

          return (
            <div
              key={course.id}
              onClick={() => onSelectCourse(course)}
              onMouseEnter={() => setHoveredCourseId(course.id)}
              onMouseLeave={() => setHoveredCourseId(null)}
              className={`bg-white rounded-2xl border transition-all duration-200 shadow-2xs hover:shadow-md cursor-pointer flex flex-col justify-between overflow-hidden relative group ${
                isLead
                  ? 'border-indigo-300 ring-2 ring-indigo-500/10'
                  : 'border-slate-200/80 hover:border-indigo-300'
              }`}
            >
              {/* Top Accent Strip */}
              <div
                className={`h-1.5 w-full ${
                  isLead
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600'
                    : 'bg-gradient-to-r from-slate-300 to-indigo-400'
                }`}
              />

              <div className="p-5 space-y-4">
                {/* Header: Course Code, Title & Badges */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-mono font-black text-xs border border-indigo-200">
                        {course.code}
                      </span>
                      <span className="text-xs font-bold text-slate-500">
                        {course.credits} Credits • L:{course.contactHours.l} T:{course.contactHours.t} P:{course.contactHours.p}
                      </span>
                      {course.hasInstructorAccess && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          Coordinator + Instructor
                        </span>
                      )}
                    </div>
                    <h2 className="text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {course.title}
                    </h2>
                  </div>

                  {/* Overall Readiness Radial / Pill */}
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1.5 justify-end">
                      <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />
                      <span className="text-xs font-black text-indigo-700">
                        {course.progress.overallReadinessPct}%
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium block">
                      Readiness
                    </span>
                  </div>
                </div>

                {/* Cohort & Term Metadata Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-xl bg-slate-50/80 border border-slate-100 text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Programme
                    </span>
                    <strong className="text-slate-800 font-bold block truncate">
                      {course.programme}
                    </strong>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Batch
                    </span>
                    <strong className="text-slate-800 font-bold block">
                      {course.batch}
                    </strong>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Term
                    </span>
                    <strong className="text-slate-800 font-bold block">
                      {course.term}
                    </strong>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Students
                    </span>
                    <strong className="text-indigo-600 font-black block flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {course.studentCount} Students
                    </strong>
                  </div>
                </div>

                {/* ACADEMIC PREPARATION PROGRESS BADGES (MANDATED IN SPEC) */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Layers className="w-3 h-3 text-indigo-600" />
                      Academic Preparation Progress
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {course.regulation}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {/* 1. Syllabus Approved */}
                    <div className="p-2 rounded-xl bg-emerald-50/60 border border-emerald-200/80 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-500 block font-medium">Syllabus</span>
                        <strong className="text-xs font-bold text-emerald-800">
                          {course.progress.syllabus}
                        </strong>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    </div>

                    {/* 2. CO-PO Mapping Review */}
                    <div
                      className={`p-2 rounded-xl border flex items-center justify-between ${
                        course.progress.copoMapping === 'Approved'
                          ? 'bg-emerald-50/60 border-emerald-200/80 text-emerald-800'
                          : 'bg-amber-50/60 border-amber-200/80 text-amber-800'
                      }`}
                    >
                      <div>
                        <span className="text-[10px] text-slate-500 block font-medium">CO–PO Mapping</span>
                        <strong className="text-xs font-bold">
                          {course.progress.copoMapping}
                        </strong>
                      </div>
                      {course.progress.copoMapping === 'Approved' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      )}
                    </div>

                    {/* 3. Topics Approved */}
                    <div className="p-2 rounded-xl bg-emerald-50/60 border border-emerald-200/80 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-500 block font-medium">Topics</span>
                        <strong className="text-xs font-bold text-emerald-800">
                          {course.progress.topics}
                        </strong>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    </div>

                    {/* 4. Lesson Plan Draft */}
                    <div
                      className={`p-2 rounded-xl border flex items-center justify-between ${
                        course.progress.lessonPlan === 'Approved'
                          ? 'bg-emerald-50/60 border-emerald-200/80 text-emerald-800'
                          : 'bg-blue-50/60 border-blue-200/80 text-blue-800'
                      }`}
                    >
                      <div>
                        <span className="text-[10px] text-slate-500 block font-medium">Lesson Plan</span>
                        <strong className="text-xs font-bold">
                          {course.progress.lessonPlan}
                        </strong>
                      </div>
                      {course.progress.lessonPlan === 'Approved' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                      )}
                    </div>

                    {/* 5. Question Bank 68 */}
                    <div className="p-2 rounded-xl bg-purple-50/60 border border-purple-200/80 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-500 block font-medium">Question Bank</span>
                        <strong className="text-xs font-bold text-purple-800">
                          {course.progress.questionBankCount} Questions
                        </strong>
                      </div>
                      <ListTodo className="w-4 h-4 text-purple-600 shrink-0" />
                    </div>

                    {/* 6. CIA Draft */}
                    <div
                      className={`p-2 rounded-xl border flex items-center justify-between ${
                        course.progress.cia === 'Approved'
                          ? 'bg-emerald-50/60 border-emerald-200/80 text-emerald-800'
                          : 'bg-amber-50/60 border-amber-200/80 text-amber-800'
                      }`}
                    >
                      <div>
                        <span className="text-[10px] text-slate-500 block font-medium">CIA</span>
                        <strong className="text-xs font-bold">
                          {course.progress.cia}
                        </strong>
                      </div>
                      {course.progress.cia === 'Approved' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <FileCheck2 className="w-4 h-4 text-amber-600 shrink-0" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Next Action Callout */}
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 truncate">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span className="text-slate-600 truncate text-[11px]">
                      <strong>Next Action:</strong> {course.nextActionHint}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom CTA Bar */}
              <div className="px-5 py-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between group-hover:bg-indigo-50/50 transition-colors">
                <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                  <span>Instructors: <strong>{course.instructors.join(', ')}</strong></span>
                </div>

                <div className="flex items-center gap-1 text-xs font-bold text-indigo-600 group-hover:translate-x-1 transition-transform">
                  <span>Enter Course Workspace</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

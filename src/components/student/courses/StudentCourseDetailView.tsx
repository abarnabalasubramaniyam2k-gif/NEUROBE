import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  HelpCircle,
  Layers,
  Sparkles,
  TrendingUp,
  User,
  ShieldCheck,
  ChevronRight,
  BarChart3,
  Award,
  AlertCircle,
  ExternalLink,
  Search,
  Eye,
  Check,
  PlayCircle,
  GraduationCap,
  Mail,
  MapPin,
  Bookmark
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
  Legend
} from 'recharts';
import {
  StudentCourseItem,
  StudentCourseMaterial,
  StudentLessonTopic,
  StudentCourseAssessmentItem,
  StudentCourseResultItem,
  StudentCourseCoAttainment
} from './studentCoursesTypes';
import { StudentMaterialReaderModal } from './StudentMaterialReaderModal';

interface StudentCourseDetailViewProps {
  course: StudentCourseItem;
  studentName?: string;
  studentRegNo?: string;
  onBack: () => void;
  onLaunchTest?: (testId: string) => void;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const StudentCourseDetailView: React.FC<StudentCourseDetailViewProps> = ({
  course,
  studentName = 'Kavin Raj',
  studentRegNo = '24CS1042',
  onBack,
  onLaunchTest,
  onTriggerAiJob,
}) => {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'lesson_plan' | 'materials' | 'tests' | 'results' | 'attainment'
  >('overview');

  const [selectedMaterial, setSelectedMaterial] = useState<StudentCourseMaterial | null>(null);
  const [materialSearchQuery, setMaterialSearchQuery] = useState('');
  const [selectedUnitFilter, setSelectedUnitFilter] = useState<string>('All');
  const [lessonPlanSearch, setLessonPlanSearch] = useState('');

  // Filtered materials
  const filteredMaterials = course.learningMaterials.filter((mat) => {
    const matchesSearch =
      mat.title.toLowerCase().includes(materialSearchQuery.toLowerCase()) ||
      mat.topic.toLowerCase().includes(materialSearchQuery.toLowerCase()) ||
      mat.summary.toLowerCase().includes(materialSearchQuery.toLowerCase());
    const matchesUnit = selectedUnitFilter === 'All' || mat.topic.includes(selectedUnitFilter);
    return matchesSearch && matchesUnit;
  });

  // Filtered lesson plan
  const filteredLessonPlan = course.lessonPlan.filter((topic) => {
    return (
      topic.topicTitle.toLowerCase().includes(lessonPlanSearch.toLowerCase()) ||
      topic.unit.toLowerCase().includes(lessonPlanSearch.toLowerCase()) ||
      topic.mappedCO.toLowerCase().includes(lessonPlanSearch.toLowerCase())
    );
  });

  // Completed hours vs total planned hours
  const totalPlannedHours = course.lessonPlan.reduce((acc, curr) => acc + curr.plannedHours, 0);
  const completedHours = course.lessonPlan
    .filter((t) => t.status === 'Completed')
    .reduce((acc, curr) => acc + (curr.actualHours || curr.plannedHours), 0);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Breadcrumbs & Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to My Courses</span>
          </button>
          <span className="text-slate-300">/</span>
          <span className="text-xs font-black text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md">
            {course.code}
          </span>
          <span className="text-xs font-bold text-slate-800 hidden sm:inline">{course.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium hidden md:inline">
            Student: <strong className="text-slate-900">{studentName} ({studentRegNo})</strong>
          </span>
          <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
            {course.attendancePct}% Attendance
          </span>
        </div>
      </div>

      {/* Course Hero Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-indigo-500/30 text-indigo-200 text-xs font-black rounded-lg border border-indigo-400/30">
                {course.code}
              </span>
              <span className="text-xs font-semibold text-slate-300 bg-white/10 px-2.5 py-1 rounded-lg">
                {course.term}
              </span>
              <span className="text-xs font-semibold text-slate-300 bg-white/10 px-2.5 py-1 rounded-lg">
                {course.credits} Credits
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              {course.title}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2">
              {course.description}
            </p>

            {/* Faculty Chip */}
            <div className="flex items-center gap-3 pt-2">
              <div
                className={`w-9 h-9 rounded-full ${course.faculty.avatarBg} text-white flex items-center justify-center font-black text-xs border-2 border-white/20 shadow-xs`}
              >
                {course.faculty.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div className="text-xs">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <span>{course.faculty.name}</span>
                  <span className="text-[10px] text-indigo-300">({course.faculty.designation})</span>
                </div>
                <div className="text-[11px] text-slate-400 flex items-center gap-3">
                  <span>{course.faculty.email}</span>
                  <span>•</span>
                  <span>{course.faculty.office}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 shrink-0">
            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 text-center">
              <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                Approved Materials
              </div>
              <div className="text-xl font-black text-white mt-1">
                {course.learningMaterials.length}
              </div>
              <div className="text-[10px] text-emerald-400 font-bold mt-0.5">100% Verified</div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 text-center">
              <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                Current Grade
              </div>
              <div className="text-xl font-black text-amber-400 mt-1">
                {course.gradeEstimate}
              </div>
              <div className="text-[10px] text-slate-300 font-medium mt-0.5">
                {course.overallScore}% score
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 text-center col-span-2">
              <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                Syllabus Progress
              </div>
              <div className="flex items-center justify-between text-xs font-bold text-white mt-1">
                <span>{completedHours} of {totalPlannedHours} Hours</span>
                <span className="text-indigo-300">{course.syllabusCoveragePct}%</span>
              </div>
              <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden mt-1.5">
                <div
                  className="bg-indigo-400 h-full rounded-full transition-all"
                  style={{ width: `${course.syllabusCoveragePct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 p-1.5 bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'overview'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Overview</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('lesson_plan')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'lesson_plan'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Lesson Plan</span>
          <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
            activeTab === 'lesson_plan' ? 'bg-indigo-700 text-white' : 'bg-slate-100 text-slate-700'
          }`}>
            {course.lessonPlan.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('materials')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'materials'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Learning Materials</span>
          <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
            activeTab === 'materials' ? 'bg-indigo-700 text-white' : 'bg-slate-100 text-slate-700'
          }`}>
            {course.learningMaterials.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('tests')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'tests'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Tests</span>
          {course.activeTestCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-rose-500 text-white animate-pulse">
              {course.activeTestCount} Active
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('results')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'results'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Results</span>
          <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
            activeTab === 'results' ? 'bg-indigo-700 text-white' : 'bg-slate-100 text-slate-700'
          }`}>
            {course.results.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('attainment')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'attainment'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>My Attainment</span>
          <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800">
            CO1–CO5
          </span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* 1. TAB: OVERVIEW                                                          */}
      {/* ========================================================================= */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Course Scope & Syllabus */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <BookOpen className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-base font-bold text-slate-900">Course Description & Outcomes Scope</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {course.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Department</span>
                    <p className="text-xs font-bold text-slate-900">{course.department}</p>
                  </div>
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Academic Term</span>
                    <p className="text-xs font-bold text-slate-900">{course.term}</p>
                  </div>
                </div>
              </div>

              {/* Textbooks & Reading References */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <GraduationCap className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-base font-bold text-slate-900">Prescribed Textbooks & Reference Readings</h3>
                </div>

                <div className="space-y-2.5">
                  {course.textbooks.map((tb, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-3"
                    >
                      <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-md shrink-0">
                        T{idx + 1}
                      </span>
                      <span className="text-xs font-medium text-slate-800 leading-relaxed">{tb}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <span className="text-xs font-bold text-slate-700 block mb-2">Curated Digital References:</span>
                  <div className="flex flex-wrap gap-2">
                    {course.referenceLinks.map((link, lIdx) => (
                      <a
                        key={lIdx}
                        href={link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-xl border border-indigo-200 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span className="truncate max-w-xs">{link}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Side Column: Faculty Info, Prerequisites & Evaluation Scheme */}
            <div className="space-y-6">
              {/* Faculty Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <User className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-base font-bold text-slate-900">Instructor Contact & Office</h3>
                </div>

                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl ${course.faculty.avatarBg} text-white flex items-center justify-center font-black text-sm shadow-xs`}
                  >
                    {course.faculty.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{course.faculty.name}</h4>
                    <p className="text-xs text-slate-500">{course.faculty.designation}</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-600 pt-2">
                  <div className="flex items-center gap-2.5 p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                    <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="font-mono text-[11px] text-slate-800">{course.faculty.email}</span>
                  </div>
                  <div className="flex items-center gap-2.5 p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{course.faculty.office}</span>
                  </div>
                </div>
              </div>

              {/* Prerequisites Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-base font-bold text-slate-900">Course Prerequisites</h3>
                </div>
                <div className="space-y-2">
                  {course.prerequisites.map((prereq, pIdx) => (
                    <div
                      key={pIdx}
                      className="p-2.5 bg-emerald-50/70 border border-emerald-200/80 rounded-xl text-xs font-semibold text-emerald-950 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{prereq} (Completed)</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Evaluation Scheme */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                  <h3 className="text-base font-bold text-slate-900">Evaluation Scheme Weightage</h3>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2 rounded-lg bg-slate-50 font-medium">
                    <span className="text-slate-700">Continuous Internal (CIE)</span>
                    <span className="font-bold text-slate-900 font-mono">50 Marks (40%)</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-lg bg-slate-50 font-medium">
                    <span className="text-slate-700">Formative Quizzes & Labs</span>
                    <span className="font-bold text-slate-900 font-mono">25 Marks (20%)</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-lg bg-slate-50 font-medium">
                    <span className="text-slate-700">Semester End Exam (SEE)</span>
                    <span className="font-bold text-slate-900 font-mono">100 Marks (40%)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. TAB: LESSON PLAN                                                       */}
      {/* ========================================================================= */}
      {activeTab === 'lesson_plan' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header Controls */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Student Course Lesson Plan & Timeline</h3>
              <p className="text-xs text-slate-500">
                Simple student-readable sequence of topics, planned hours, and delivery methods
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter topics or units..."
                  value={lessonPlanSearch}
                  onChange={(e) => setLessonPlanSearch(e.target.value)}
                  className="pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-48 sm:w-64"
                />
              </div>
            </div>
          </div>

          {/* Lesson Plan Cards / Timeline */}
          <div className="space-y-3.5">
            {filteredLessonPlan.map((topic) => (
              <div
                key={topic.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs hover:border-indigo-300 transition-all space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-black text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-lg">
                      Topic #{topic.topicNumber}
                    </span>
                    <span className="text-xs font-bold text-slate-500">{topic.unit}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                      {topic.mappedCO}
                    </span>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        topic.status === 'Completed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : topic.status === 'In Progress'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200 animate-pulse'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {topic.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-900 leading-snug">
                      {topic.topicTitle}
                    </h4>

                    {/* Key takeaways list */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                        Key Learning Takeaways:
                      </span>
                      <ul className="space-y-1">
                        {topic.keyTakeaways.map((point, kIdx) => (
                          <li key={kIdx} className="text-xs text-slate-600 flex items-start gap-2">
                            <span className="text-indigo-500 mt-0.5">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Planned Hours & Delivery Mode Badge */}
                  <div className="flex md:flex-col items-center md:items-end justify-between gap-2 shrink-0 pt-2 md:pt-0">
                    <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80 text-right">
                      <div className="text-[10px] text-slate-500 font-semibold uppercase">Planned Duration</div>
                      <div className="text-sm font-black text-slate-900 font-mono">
                        {topic.plannedHours} Lecture Hours
                      </div>
                      {topic.completionDate && (
                        <div className="text-[10px] text-emerald-700 font-bold mt-0.5">
                          Completed: {topic.completionDate}
                        </div>
                      )}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                      {topic.deliveryMode}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. TAB: LEARNING MATERIALS                                                */}
      {/* ========================================================================= */}
      {activeTab === 'materials' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Search & Filter Bar */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">Approved Student Learning Materials</h3>
              <p className="text-xs text-slate-500">
                Verified lecture guides, interactive decks, formula sheets, and lab manuals available to students
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search materials, formulas..."
                  value={materialSearchQuery}
                  onChange={(e) => setMaterialSearchQuery(e.target.value)}
                  className="pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-48 sm:w-60"
                />
              </div>

              <select
                value={selectedUnitFilter}
                onChange={(e) => setSelectedUnitFilter(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-semibold focus:outline-none cursor-pointer"
              >
                <option value="All">All Units</option>
                <option value="Unit 1">Unit 1</option>
                <option value="Unit 2">Unit 2</option>
                <option value="Unit 3">Unit 3</option>
                <option value="Unit 4">Unit 4</option>
                <option value="Unit 5">Unit 5</option>
              </select>
            </div>
          </div>

          {/* Materials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredMaterials.map((material) => (
              <div
                key={material.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs hover:border-indigo-300 hover:shadow-xs transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-slate-500 block">
                        {material.topic}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md inline-block">
                        {material.coCode} Aligned
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-100/90 border border-emerald-300 px-2 py-0.5 rounded-full shrink-0">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      {material.version}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 leading-snug">
                    {material.title}
                  </h4>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {material.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-1">
                    <span className="font-semibold text-slate-700">{material.fileType}</span>
                    <span>•</span>
                    <span>{material.pagesOrDuration}</span>
                    <span>•</span>
                    <span>{material.size}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500 truncate">
                    Verified: <strong>{material.approvedDate}</strong>
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedMaterial(material)}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 shrink-0 shadow-xs"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Material</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. TAB: TESTS                                                             */}
      {/* ========================================================================= */}
      {activeTab === 'tests' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Enrolled Course Assessments & Quizzes</h3>
              <p className="text-xs text-slate-500">
                Continuous internal assessments, formative quizzes, and practical benchmarks for {course.code}
              </p>
            </div>
            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-xl">
              {course.assessments.length} Tests Logged
            </span>
          </div>

          <div className="space-y-4">
            {course.assessments.map((test) => (
              <div
                key={test.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs hover:border-indigo-300 transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-black text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md">
                      {test.testCode}
                    </span>
                    <span className="text-xs font-bold text-slate-500">{test.type}</span>
                  </div>

                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      test.status === 'Active Now'
                        ? 'bg-rose-100 text-rose-700 border border-rose-200 animate-pulse'
                        : test.status === 'Upcoming'
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    }`}
                  >
                    {test.status}
                  </span>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-900">{test.title}</h4>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                      <span>Schedule: <strong>{test.scheduledDate}</strong></span>
                      <span>•</span>
                      <span>Duration: <strong>{test.durationMinutes} Mins</strong></span>
                      <span>•</span>
                      <span>Total Marks: <strong>{test.totalMarks}</strong></span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                      <span className="font-semibold text-slate-500">CO Scope:</span>
                      {test.coCoverage.map((co, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-2 py-0.2 rounded-md bg-purple-50 text-purple-700 font-bold border border-purple-200"
                        >
                          {co}
                        </span>
                      ))}
                      <span className="text-slate-400">|</span>
                      <span className="text-slate-500 font-medium">Blooms: {test.bloomsLevels}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="shrink-0 flex items-center gap-3 pt-2 md:pt-0">
                    {test.isAvailableToLaunch ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (onLaunchTest) {
                            onLaunchTest(test.id);
                          } else {
                            onTriggerAiJob?.(`Launched student assessment: ${test.title}`, 'Assessment Engine');
                          }
                        }}
                        className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 shadow-xs"
                      >
                        <PlayCircle className="w-4 h-4" />
                        <span>Start Test Now</span>
                      </button>
                    ) : test.status === 'Graded' ? (
                      <div className="text-right p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                        <div className="text-[10px] text-slate-500 font-semibold">Your Verified Score</div>
                        <div className="text-sm font-black text-indigo-700 font-mono">
                          {test.scoreObtained} / {test.totalMarks} ({test.grade})
                        </div>
                      </div>
                    ) : (
                      <div className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-2 rounded-xl">
                        Opens {test.scheduledDate}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. TAB: RESULTS                                                           */}
      {/* ========================================================================= */}
      {activeTab === 'results' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Graded Continuous Assessments & Rubric Breakdown</h3>
              <p className="text-xs text-slate-500">
                Official marks verified and published by course instructor
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl">
              Course Standing: {course.gradeEstimate} ({course.overallScore}%)
            </span>
          </div>

          <div className="space-y-5">
            {course.results.map((res) => (
              <div
                key={res.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{res.assessmentName}</h4>
                    <p className="text-xs text-slate-500">
                      Evaluated on {res.date} • {res.assessmentType}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <span className="text-xs text-slate-500 font-medium block">Marks Scored</span>
                      <span className="text-lg font-black text-indigo-700 font-mono">
                        {res.scoreObtained} / {res.maxScore}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs border border-emerald-300">
                      Grade {res.grade} ({res.percentage}%)
                    </span>
                  </div>
                </div>

                {/* Sectional Breakdown */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700 block">Question / Section Breakdown:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {res.breakdown.map((b, bIdx) => (
                      <div
                        key={bIdx}
                        className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between text-xs"
                      >
                        <span className="text-slate-700 font-medium">{b.section}</span>
                        <span className="font-mono font-bold text-slate-900">
                          {b.marksEarned} / {b.maxMarks}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Feedback Note */}
                <div className="p-3.5 bg-indigo-50/70 border border-indigo-100 rounded-xl text-xs space-y-1">
                  <span className="font-bold text-indigo-900 block">Faculty Evaluation Remarks:</span>
                  <p className="text-indigo-950/90 leading-relaxed">{res.facultyFeedback}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. TAB: MY ATTAINMENT                                                     */}
      {/* ========================================================================= */}
      {activeTab === 'attainment' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Personal Course Outcome (CO) Attainment
              </h3>
              <p className="text-xs text-slate-500">
                Mastery levels across CO1 through CO5 calculated from verified CIE, quizzes, and practicals
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-purple-800 bg-purple-50 border border-purple-200 px-3 py-1 rounded-xl">
                NBA Target: 70% – 75%
              </span>
            </div>
          </div>

          {/* Attainment Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {course.coAttainment.map((co) => (
              <div
                key={co.coCode}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-3 hover:border-indigo-300 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-black text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-lg">
                      {co.coCode}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        co.status === 'Target Exceeded'
                          ? 'bg-emerald-100 text-emerald-800'
                          : co.status === 'Target Met'
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {co.status}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
                    {co.title}
                  </h4>

                  <span className="text-[11px] text-slate-500 block font-medium">
                    Taxonomy Level: <strong>{co.bloomsLevel}</strong>
                  </span>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="text-slate-500 font-medium">Your Score:</span>
                    <span className="font-mono font-black text-base text-indigo-700">{co.myScore}%</span>
                  </div>

                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        co.myScore >= co.classTarget ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${Math.min(co.myScore, 100)}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-[10px] text-slate-500 font-medium">
                    <span>Target: {co.classTarget}%</span>
                    <span>Class Avg: {co.classAverage}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bar Chart Visualization */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
            <h4 className="text-sm font-bold text-slate-900">
              Comparative Analysis: My Score vs. Class Benchmark vs. Target
            </h4>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={course.coAttainment}
                  margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="coCode" stroke="#64748b" fontSize={11} />
                  <YAxis domain={[0, 100]} stroke="#64748b" fontSize={11} unit="%" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      color: '#fff',
                      borderRadius: '12px',
                      fontSize: '11px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                  <Bar dataKey="myScore" name="My Attained Score (%)" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="classAverage" name="Class Average (%)" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="classTarget" name="NBA Target (%)" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Reader Modal for Approved Materials */}
      {selectedMaterial && (
        <StudentMaterialReaderModal
          material={selectedMaterial}
          courseCode={course.code}
          courseTitle={course.title}
          onClose={() => setSelectedMaterial(null)}
          onTriggerAiJob={onTriggerAiJob}
        />
      )}
    </div>
  );
};

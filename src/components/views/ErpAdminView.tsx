import React, { useState } from 'react';
import {
  Layers,
  GraduationCap,
  FileText,
  Users,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  Building,
  Sparkles,
  Edit2,
  Archive,
  Download,
  BookOpen,
  Calendar,
  UserPlus,
  UploadCloud,
  FileSpreadsheet,
  ArrowUpRight,
  Clock,
  Check,
  X,
  RefreshCw,
  FolderPlus,
  UserCheck,
  TrendingUp,
  AlertTriangle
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
  PieChart,
  Pie,
  LineChart,
  Line,
  Legend
} from 'recharts';
import { ERP_MASTER_DATA, INSTITUTION_INFO, USER_PROFILES } from '../../mockData';
import { StatusChip } from '../common/StatusChip';
import { AiBadge } from '../common/AiBadge';
import { UserManagementView } from './UserManagementView';
import { RolesPermissionsView } from './RolesPermissionsView';
import { AcademicSetupView, AcademicSetupTab } from './AcademicSetupView';
import { CourseOfferingsView } from './CourseOfferingsView';
import { BulkOperationsView, BulkTab } from './BulkOperationsView';
import { AuditLogsView } from './AuditLogsView';

interface ErpAdminViewProps {
  activeModule?: string;
  onSelectModule?: (module: string) => void;
  onSelectRole?: (role: string) => void;
  onTriggerAiJob: (title: string, module: string) => void;
}

export const ErpAdminView: React.FC<ErpAdminViewProps> = ({ activeModule, onSelectModule, onSelectRole, onTriggerAiJob }) => {
  if (activeModule === 'audit_logs') {
    return <AuditLogsView onTriggerAiJob={onTriggerAiJob} />;
  }
  if (activeModule === 'bulk_operations' || activeModule === 'import_data') {
    return (
      <BulkOperationsView
        initialTab="users"
        onTriggerAiJob={onTriggerAiJob}
      />
    );
  }
  if (activeModule === 'course_offerings') {
    return (
      <CourseOfferingsView
        onSelectRole={onSelectRole}
        onSelectModule={onSelectModule}
        onTriggerAiJob={onTriggerAiJob}
      />
    );
  }
  if (activeModule === 'user_management' || activeModule === 'faculty_student') {
    return <UserManagementView onTriggerAiJob={onTriggerAiJob} />;
  }
  if (activeModule === 'roles_permissions') {
    return <RolesPermissionsView onTriggerAiJob={onTriggerAiJob} />;
  }
  if (
    activeModule === 'academic_setup' ||
    activeModule === 'courses' ||
    activeModule === 'programmes' ||
    activeModule === 'batches' ||
    activeModule === 'departments' ||
    activeModule === 'psos'
  ) {
    const initialTabMap: Record<string, AcademicSetupTab> = {
      academic_setup: 'departments',
      departments: 'departments',
      programmes: 'programmes',
      batches: 'batches',
      courses: 'courses',
      psos: 'psos',
    };
    return (
      <AcademicSetupView
        initialTab={initialTabMap[activeModule] || 'departments'}
        onTriggerAiJob={onTriggerAiJob}
      />
    );
  }
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'faculty' | 'departments' | 'regulations'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals for Quick Actions
  const [activeModal, setActiveModal] = useState<
    'add_user' | 'create_course' | 'create_offering' | 'assign_faculty' | 'import_data' | null
  >(null);

  // Form states
  const [coursesList, setCoursesList] = useState(ERP_MASTER_DATA.courses);
  const [newCourseCode, setNewCourseCode] = useState('');
  const [newCourseName, setNewCourseName] = useState('');
  const [newCourseCredits, setNewCourseCredits] = useState(4);
  const [newCourseDept, setNewCourseDept] = useState('CSE');
  const [newCourseSem, setNewCourseSem] = useState('Sem IV');

  const [newUserName, setNewUserName] = useState('');
  const [newUserRole, setNewUserRole] = useState('Student');
  const [newUserDept, setNewUserDept] = useState('CSE');
  const [newUserReg, setNewUserReg] = useState('');

  const [offeringCourse, setOfferingCourse] = useState('CS3401');
  const [offeringSection, setOfferingSection] = useState('Section C');
  const [offeringFaculty, setOfferingFaculty] = useState('Priya Selvam');

  const [importFile, setImportFile] = useState<File | null>(null);
  const [importType, setImportType] = useState('Student Roster');
  const [importSuccess, setImportSuccess] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseCode || !newCourseName) return;
    const newEntry = {
      code: newCourseCode.toUpperCase(),
      name: newCourseName,
      credits: Number(newCourseCredits),
      sem: newCourseSem,
      dept: newCourseDept,
      coordinator: 'Dr. Anitha Murugesan',
      instructor: 'Unassigned',
      status: 'Active',
    };
    setCoursesList([newEntry, ...coursesList]);
    setActionNotice(`Course ${newCourseCode.toUpperCase()} created and published to catalogue.`);
    onTriggerAiJob(`Registered Course Master: ${newCourseCode} (${newCourseName})`, 'ERP Catalog Master');
    setTimeout(() => {
      setActiveModal(null);
      setNewCourseCode('');
      setNewCourseName('');
      setActionNotice(null);
    }, 1200);
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName) return;
    setActionNotice(`Account for ${newUserName} (${newUserRole}) provisioned.`);
    onTriggerAiJob(`Provisioned user record for ${newUserName} [Dept: ${newUserDept}]`, 'ERP User Management');
    setTimeout(() => {
      setActiveModal(null);
      setNewUserName('');
      setNewUserReg('');
      setActionNotice(null);
    }, 1200);
  };

  const handleAssignFaculty = (e: React.FormEvent) => {
    e.preventDefault();
    setActionNotice(`Faculty ${offeringFaculty} assigned as Instructor for ${offeringCourse}.`);
    onTriggerAiJob(`Assigned ${offeringFaculty} to ${offeringCourse} (${offeringSection})`, 'Faculty Workload Allocator');
    setTimeout(() => {
      setActiveModal(null);
      setActionNotice(null);
    }, 1200);
  };

  const handleImportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setImportSuccess(true);
    onTriggerAiJob(`Bulk Data Ingestion for ${importType} initiated. Validating schema and student registrations...`, 'Batch Ingestion Engine');
    setTimeout(() => {
      setImportSuccess(false);
      setActiveModal(null);
    }, 1500);
  };

  const filteredCourses = coursesList.filter(
    (c) =>
      c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.dept.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.coordinator.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* ERP Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-md relative overflow-hidden border border-indigo-900/30">
        <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-10 -mt-10" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200 text-xs font-semibold border border-indigo-400/30">
                <Building className="w-3.5 h-3.5 text-indigo-400" />
                Meena Subramanian • ERP Admin
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/30">
                {INSTITUTION_INFO.name}
              </span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              Academic Master ERP & Institutional Catalog
            </h2>
            <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
              Supervising institutional datasets, academic regulations (R2024 CBCS), faculty workload assignments, and course offering registries for 14 degree programmes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveModal('import_data')}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-950/40 flex items-center gap-2 transition-all cursor-pointer"
            >
              <UploadCloud className="w-4 h-4" />
              Import Master CSV / XLSX
            </button>
            <button
              type="button"
              onClick={() => onTriggerAiJob('Re-index Academic Offerings Catalog & Validate Roster Locks', 'ERP Catalog Hub')}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Sync ERP Roster
            </button>
          </div>
        </div>
      </div>

      {/* 5 Required Top Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {/* Total Users */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Total Users
            </span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {ERP_MASTER_DATA.totalUsers.toLocaleString()}
          </div>
          <p className="text-slate-500 text-[11px] mt-1 font-medium">All active accounts</p>
        </div>

        {/* Faculty */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Faculty
            </span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {ERP_MASTER_DATA.faculty}
          </div>
          <p className="text-slate-500 text-[11px] mt-1 font-medium">210 teaching • 38 coord</p>
        </div>

        {/* Students */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Students
            </span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {ERP_MASTER_DATA.students.toLocaleString()}
          </div>
          <p className="text-slate-500 text-[11px] mt-1 font-medium">B.Tech & M.Tech cohorts</p>
        </div>

        {/* Programmes */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Programmes
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {ERP_MASTER_DATA.programmes}
          </div>
          <p className="text-slate-500 text-[11px] mt-1 font-medium">10 UG • 4 PG Degrees</p>
        </div>

        {/* Active Course Offerings */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Course Offerings
            </span>
            <div className="w-8 h-8 rounded-xl bg-pink-50 flex items-center justify-center text-pink-600">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {ERP_MASTER_DATA.activeCourseOfferings}
          </div>
          <p className="text-slate-500 text-[11px] mt-1 font-medium">Even Sem 2026</p>
        </div>
      </div>

      {/* 5 Quick Actions Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900">ERP Administrative Quick Actions</h3>
          </div>
          <span className="text-xs text-slate-500">Fast catalog operations</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <button
            type="button"
            onClick={() => {
              if (onSelectModule) {
                onSelectModule('user_management');
              } else {
                setActiveModal('add_user');
              }
            }}
            className="p-3 rounded-xl border border-purple-200 bg-purple-50/40 hover:bg-purple-100 text-purple-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-7 h-7 rounded-lg bg-purple-600 text-white flex items-center justify-center shadow-xs">
              <UserPlus className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Add User</span>
              <span className="text-[10px] text-purple-700 font-normal">Student / Faculty</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('create_course')}
            className="p-3 rounded-xl border border-indigo-200 bg-indigo-50/40 hover:bg-indigo-100 text-indigo-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <BookOpen className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Create Course</span>
              <span className="text-[10px] text-indigo-700 font-normal">Catalog master</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('create_offering')}
            className="p-3 rounded-xl border border-blue-200 bg-blue-50/40 hover:bg-blue-100 text-blue-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <Layers className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Course Offering</span>
              <span className="text-[10px] text-blue-700 font-normal">Semester batch</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('assign_faculty')}
            className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/40 hover:bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <UserCheck className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Assign Faculty</span>
              <span className="text-[10px] text-emerald-700 font-normal">Coord & Instructor</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('import_data')}
            className="p-3 rounded-xl border border-amber-200 bg-amber-50/40 hover:bg-amber-100 text-amber-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group col-span-2 sm:col-span-1"
          >
            <div className="w-7 h-7 rounded-lg bg-amber-600 text-white flex items-center justify-center shadow-xs">
              <FileSpreadsheet className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Import Data</span>
              <span className="text-[10px] text-amber-700 font-normal">CSV / Excel bulk</span>
            </div>
          </button>
        </div>
      </div>

      {/* Pending Setup Actions Box */}
      <div className="bg-rose-50/80 border border-rose-200/90 rounded-2xl p-4 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600" />
            <h3 className="text-sm font-bold text-rose-900">Pending Academic Setup Actions</h3>
          </div>
          <span className="text-xs text-rose-700 font-semibold">3 items require COE sign-off</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {ERP_MASTER_DATA.pendingSetupActions.map((action) => (
            <div
              key={action.id}
              className="bg-white p-3.5 rounded-xl border border-rose-200/80 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-900">{action.title}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      action.severity === 'high' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {action.category}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed mb-3">{action.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (action.actionLabel === 'Assign Coordinator') setActiveModal('assign_faculty');
                  else if (action.actionLabel === 'Verify Roster') setActiveModal('import_data');
                  else onTriggerAiJob(`COE Approval sealed for: ${action.title}`, 'ERP Office');
                }}
                className="text-xs font-bold text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 py-1.5 px-2.5 rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer w-full"
              >
                {action.actionLabel}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Analytics: Users by Role & Course Offering Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Course Offering Trend (2 columns) */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Course Offering & Enrollment Trend</h3>
              <p className="text-xs text-slate-500">Semester growth in active offerings and enrolled students</p>
            </div>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-xl">
              128 Courses (Current)
            </span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ERP_MASTER_DATA.courseOfferingTrend} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="semester" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                    fontSize: '12px',
                  }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="offerings" name="Course Offerings" fill="#6366F1" radius={[6, 6, 0, 0]} />
                <Bar dataKey="faculty" name="Active Faculty" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Users by Role Breakdown (1 column) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Users by Role</h3>
            <p className="text-xs text-slate-500">3,840 active institutional identities</p>
          </div>

          <div className="space-y-3 my-auto">
            {ERP_MASTER_DATA.usersByRole.map((item) => (
              <div key={item.role} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">{item.role}</span>
                  <span className="font-mono font-bold text-slate-900">{item.count.toLocaleString()}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(item.count / ERP_MASTER_DATA.totalUsers) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs text-slate-600 flex items-center justify-between">
            <span>Student-to-Faculty Ratio</span>
            <span className="font-bold text-slate-900 font-mono">14.4 : 1 (NBA Tier-1 Standard)</span>
          </div>
        </div>
      </div>

      {/* Faculty Assignment Overview Table & Recent Imports */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Faculty Assignment Overview (2 cols) */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Faculty Assignment & Workload Overview</h3>
              <p className="text-xs text-slate-500">Departmental teaching loads and syllabus coordinator coverage</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveModal('assign_faculty')}
              className="text-xs font-bold text-indigo-700 hover:text-indigo-900 bg-indigo-50 px-3 py-1.5 rounded-xl cursor-pointer"
            >
              + Quick Allocate
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] font-bold bg-slate-50/50">
                  <th className="py-2.5 px-3">Department</th>
                  <th className="py-2.5 px-3 text-center">Total Faculty</th>
                  <th className="py-2.5 px-3 text-center">Assigned / Unassigned</th>
                  <th className="py-2.5 px-3 text-center">Avg Load (Hrs/Wk)</th>
                  <th className="py-2.5 px-3 text-center">Coord Coverage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ERP_MASTER_DATA.facultyAssignmentOverview.map((dept, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-3 font-bold text-slate-900">{dept.dept}</td>
                    <td className="py-3 px-3 text-center font-mono font-medium">{dept.totalFaculty}</td>
                    <td className="py-3 px-3 text-center">
                      <span className="font-bold text-emerald-700">{dept.assigned}</span>
                      <span className="text-slate-400"> / </span>
                      <span className={dept.unassigned > 0 ? 'font-bold text-rose-600' : 'text-slate-400'}>
                        {dept.unassigned}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center font-mono font-medium">{dept.avgHours}h</td>
                    <td className="py-3 px-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          dept.coordinatorCoverage === 100
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {dept.coordinatorCoverage}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Imports Box (1 col) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Recent Master Imports</h3>
            <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
              4 Imports Logged
            </span>
          </div>

          <div className="space-y-2.5">
            {ERP_MASTER_DATA.recentImports.map((imp) => (
              <div key={imp.id} className="p-3 rounded-xl border border-slate-100 bg-slate-50/60 text-xs">
                <div className="flex items-center justify-between font-bold text-slate-900 mb-1">
                  <span className="truncate max-w-[160px]">{imp.fileName}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full ${
                      imp.status === 'Completed'
                        ? 'bg-emerald-100 text-emerald-800 font-bold'
                        : 'bg-amber-100 text-amber-800 font-bold'
                    }`}
                  >
                    {imp.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>{imp.type} • <strong>{imp.records}</strong> records</span>
                  <span className="font-mono">{imp.date}</span>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setActiveModal('import_data')}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <UploadCloud className="w-3.5 h-3.5" />
            Upload New File
          </button>
        </div>
      </div>

      {/* Master Course Catalog Browser */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">Institutional Master Course Catalog</h3>
            <p className="text-xs text-slate-500">Live registry of syllabus allocations and assigned teaching staff</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search course code, name or coordinator..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              type="button"
              onClick={() => setActiveModal('create_course')}
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Course
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] font-bold bg-slate-50/50">
                <th className="py-3 px-4">Course Code & Name</th>
                <th className="py-3 px-4">Dept</th>
                <th className="py-3 px-4 text-center">Semester</th>
                <th className="py-3 px-4 text-center">Credits</th>
                <th className="py-3 px-4">Syllabus Coordinator</th>
                <th className="py-3 px-4">Active Instructor</th>
                <th className="py-3 px-4 text-center">OBE Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCourses.map((c, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{c.code}</div>
                    <div className="text-slate-500 text-[11px]">{c.name}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold">
                      {c.dept}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center font-medium text-slate-700">{c.sem}</td>
                  <td className="py-3 px-4 text-center font-mono font-bold text-slate-800">{c.credits}</td>
                  <td className="py-3 px-4 font-medium text-indigo-950">{c.coordinator}</td>
                  <td className="py-3 px-4 font-medium text-purple-950">{c.instructor}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* QUICK ACTION MODALS                                                       */}
      {/* ========================================================================= */}

      {/* 1. Add User Modal */}
      {activeModal === 'add_user' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Add Institutional User</h3>
                  <p className="text-xs text-slate-500">Register new faculty, coordinator or student identity</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddUser} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. R. Balasubramanian"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">User Role</label>
                  <select
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Student">Student (B.Tech / M.Tech)</option>
                    <option value="Course Instructor">Course Instructor</option>
                    <option value="Course Coordinator">Course Coordinator</option>
                    <option value="ERP Admin">ERP Admin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Department</label>
                  <select
                    value={newUserDept}
                    onChange={(e) => setNewUserDept(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="CSE">Computer Science & Engg</option>
                    <option value="AI&DS">Artificial Intelligence & DS</option>
                    <option value="ECE">Electronics & Comm Engg</option>
                    <option value="IT">Information Technology</option>
                    <option value="MECH">Mechanical Engineering</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Register / Staff ID</label>
                <input
                  type="text"
                  placeholder="e.g. 714024104042 or STF-CSE-088"
                  value={newUserReg}
                  onChange={(e) => setNewUserReg(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {actionNotice && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {actionNotice}
                </div>
              )}

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                >
                  Save User Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Create Course Modal */}
      {activeModal === 'create_course' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Create Academic Course Master</h3>
                  <p className="text-xs text-slate-500">Define course code, credits and department under R2024 CBCS</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCourse} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Course Code</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CS3404"
                    value={newCourseCode}
                    onChange={(e) => setNewCourseCode(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 uppercase"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Credits (OBE)</label>
                  <input
                    type="number"
                    min="1"
                    max="6"
                    value={newCourseCredits}
                    onChange={(e) => setNewCourseCredits(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Course Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Distributed Computing and Microservices"
                  value={newCourseName}
                  onChange={(e) => setNewCourseName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Department</label>
                  <select
                    value={newCourseDept}
                    onChange={(e) => setNewCourseDept(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="CSE">CSE</option>
                    <option value="AI&DS">AI&DS</option>
                    <option value="ECE">ECE</option>
                    <option value="IT">IT</option>
                    <option value="MECH">MECH</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Semester</label>
                  <select
                    value={newCourseSem}
                    onChange={(e) => setNewCourseSem(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Sem I">Sem I</option>
                    <option value="Sem II">Sem II</option>
                    <option value="Sem III">Sem III</option>
                    <option value="Sem IV">Sem IV</option>
                    <option value="Sem V">Sem V</option>
                    <option value="Sem VI">Sem VI</option>
                    <option value="Sem VII">Sem VII</option>
                    <option value="Sem VIII">Sem VIII</option>
                  </select>
                </div>
              </div>

              {actionNotice && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {actionNotice}
                </div>
              )}

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                >
                  Publish Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Create Course Offering Modal */}
      {activeModal === 'create_offering' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Create Course Offering</h3>
                  <p className="text-xs text-slate-500">Open course offering for Even Semester 2026</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAssignFaculty} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Select Course</label>
                <select
                  value={offeringCourse}
                  onChange={(e) => setOfferingCourse(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {coursesList.map((c) => (
                    <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Target Section</label>
                  <input
                    type="text"
                    value={offeringSection}
                    onChange={(e) => setOfferingSection(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Target Enrolment</label>
                  <input
                    type="number"
                    defaultValue={62}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {actionNotice && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {actionNotice}
                </div>
              )}

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                >
                  Activate Offering
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. Assign Faculty Modal */}
      {activeModal === 'assign_faculty' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Assign Faculty & Coordinators</h3>
                  <p className="text-xs text-slate-500">Allocate teaching roles and syllabus responsibilities</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAssignFaculty} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Course Offering</label>
                <select
                  value={offeringCourse}
                  onChange={(e) => setOfferingCourse(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {coursesList.map((c) => (
                    <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Select Teaching Faculty</label>
                <select
                  value={offeringFaculty}
                  onChange={(e) => setOfferingFaculty(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Priya Selvam">Priya Selvam (Asst. Prof, CSE)</option>
                  <option value="Arun Kumar">Arun Kumar (Course Coordinator)</option>
                  <option value="Dr. Sivakumar Ramasamy">Dr. Sivakumar Ramasamy (Assoc. Prof, CSE)</option>
                  <option value="Dr. R. Balasubramanian">Dr. R. Balasubramanian (Prof, CSE)</option>
                  <option value="Prof. Anitha M.">Prof. Anitha M. (Asst. Prof, AI&DS)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Assignment Role</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                    <input type="radio" name="role_type" defaultChecked className="accent-indigo-600" />
                    <span>Section Instructor</span>
                  </label>
                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                    <input type="radio" name="role_type" className="accent-indigo-600" />
                    <span>Syllabus Coordinator</span>
                  </label>
                </div>
              </div>

              {actionNotice && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {actionNotice}
                </div>
              )}

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                >
                  Confirm Allocation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Import Data Modal */}
      {activeModal === 'import_data' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Import Master Data</h3>
                  <p className="text-xs text-slate-500">Bulk upload student rosters, faculty workload, or syllabus files</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleImportSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Import Category</label>
                <select
                  value={importType}
                  onChange={(e) => setImportType(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Student Roster">Student Enrolment Roster (.csv / .xlsx)</option>
                  <option value="Faculty Workload">Faculty Workload Allocation (.xlsx)</option>
                  <option value="Syllabus Master">R2024 CBCS Curriculum Master (.json / .xml)</option>
                  <option value="Exam Timetable">CIA Examination Timetable (.csv)</option>
                </select>
              </div>

              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center bg-slate-50 hover:bg-slate-100/80 transition-colors">
                <FileSpreadsheet className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-800">
                  {importFile ? importFile.name : 'Drag and drop your spreadsheet here'}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">Supports CSV, XLS, XLSX, JSON (Max 25MB)</p>
                <input
                  type="file"
                  id="erp-file-upload"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setImportFile(e.target.files[0]);
                    }
                  }}
                />
                <label
                  htmlFor="erp-file-upload"
                  className="inline-block mt-3 px-4 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer shadow-2xs"
                >
                  Browse Files
                </label>
              </div>

              {importSuccess && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  File uploaded successfully! Parsing records and syncing with ERP master database...
                </div>
              )}

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                >
                  Start Ingestion
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

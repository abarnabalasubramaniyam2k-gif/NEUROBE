import React, { useState } from 'react';
import {
  Building2,
  GraduationCap,
  Calendar,
  BookOpen,
  Target,
  Plus,
  Search,
  Filter,
  Edit3,
  Archive,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  X,
  Sparkles,
  Info,
  Clock,
  Layers,
  ChevronRight,
  MoreVertical,
  Check,
  AlertCircle,
  FileSpreadsheet,
  Trash2,
  ArrowUpDown
} from 'lucide-react';

export type AcademicSetupTab = 'departments' | 'programmes' | 'batches' | 'courses' | 'psos';

// ==========================================
// DATA MODELS
// ==========================================
export interface DepartmentItem {
  id: string;
  name: string;
  shortName: string;
  hodName: string;
  establishedYear: number;
  status: 'Active' | 'Inactive' | 'Archived';
  programmesCount: number;
  facultyCount: number;
}

export interface ProgrammeItem {
  id: string;
  name: string;
  shortName: string;
  associatedDeptId: string;
  degreeType: 'UG' | 'PG';
  durationYears: number;
  status: 'Active' | 'Inactive' | 'Archived';
  totalCredits: number;
}

export interface BatchItem {
  id: string;
  batchSpan: string; // e.g. 2024–2028
  startYear: number;
  endYear: number;
  regulation: string; // e.g. R2024 CBCS
  currentSemester: string; // e.g. Semester IV
  intakeCapacity: number;
  enrolledStudents: number;
  status: 'Active' | 'Graduated' | 'Upcoming' | 'Archived';
}

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  departmentId: string;
  programmeId: string;
  semester: string;
  lecture: number; // L
  tutorial: number; // T
  practical: number; // P
  credits: number; // C
  theoryHours: number; // e.g. 45
  labHours: number; // e.g. 30
  status: 'Active' | 'Draft' | 'Archived';
}

export interface PsoItem {
  id: string;
  programmeId: string;
  code: string; // e.g. PSO1
  description: string;
  version: string; // e.g. v2.1 (R2024)
  approvalDate: string;
  status: 'Active' | 'Draft' | 'Archived';
}

// ==========================================
// INITIAL MOCK DATA
// ==========================================
const INITIAL_DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'dept_cse',
    name: 'Computer Science and Engineering',
    shortName: 'CSE',
    hodName: 'Dr. S. Ramanathan',
    establishedYear: 2004,
    status: 'Active',
    programmesCount: 2,
    facultyCount: 38,
  },
  {
    id: 'dept_ece',
    name: 'Electronics and Communication Engineering',
    shortName: 'ECE',
    hodName: 'Dr. V. Jayasudha',
    establishedYear: 2004,
    status: 'Active',
    programmesCount: 1,
    facultyCount: 32,
  },
  {
    id: 'dept_aids',
    name: 'Artificial Intelligence and Data Science',
    shortName: 'AI&DS',
    hodName: 'Dr. K. Balamurugan',
    establishedYear: 2020,
    status: 'Active',
    programmesCount: 1,
    facultyCount: 24,
  },
  {
    id: 'dept_it',
    name: 'Information Technology',
    shortName: 'IT',
    hodName: 'Dr. M. Senthil Kumar',
    establishedYear: 2008,
    status: 'Active',
    programmesCount: 1,
    facultyCount: 22,
  },
  {
    id: 'dept_mech',
    name: 'Mechanical Engineering',
    shortName: 'MECH',
    hodName: 'Dr. P. Natarajan',
    establishedYear: 2006,
    status: 'Inactive',
    programmesCount: 1,
    facultyCount: 18,
  },
];

const INITIAL_PROGRAMMES: ProgrammeItem[] = [
  {
    id: 'prog_btech_cse',
    name: 'B.Tech Computer Science and Engineering',
    shortName: 'B.Tech CSE',
    associatedDeptId: 'dept_cse',
    degreeType: 'UG',
    durationYears: 4,
    status: 'Active',
    totalCredits: 165,
  },
  {
    id: 'prog_btech_ece',
    name: 'B.Tech Electronics and Communication Engineering',
    shortName: 'B.Tech ECE',
    associatedDeptId: 'dept_ece',
    degreeType: 'UG',
    durationYears: 4,
    status: 'Active',
    totalCredits: 165,
  },
  {
    id: 'prog_btech_aids',
    name: 'B.Tech Artificial Intelligence and Data Science',
    shortName: 'B.Tech AI&DS',
    associatedDeptId: 'dept_aids',
    degreeType: 'UG',
    durationYears: 4,
    status: 'Active',
    totalCredits: 165,
  },
  {
    id: 'prog_btech_it',
    name: 'B.Tech Information Technology',
    shortName: 'B.Tech IT',
    associatedDeptId: 'dept_it',
    degreeType: 'UG',
    durationYears: 4,
    status: 'Active',
    totalCredits: 165,
  },
  {
    id: 'prog_mtech_cse',
    name: 'M.Tech Computer Science and Engineering',
    shortName: 'M.Tech CSE',
    associatedDeptId: 'dept_cse',
    degreeType: 'PG',
    durationYears: 2,
    status: 'Active',
    totalCredits: 72,
  },
];

const INITIAL_BATCHES: BatchItem[] = [
  {
    id: 'batch_2024_2028',
    batchSpan: '2024–2028',
    startYear: 2024,
    endYear: 2028,
    regulation: 'R2024 CBCS Autonomous',
    currentSemester: 'Semester IV (Year II)',
    intakeCapacity: 360,
    enrolledStudents: 354,
    status: 'Active',
  },
  {
    id: 'batch_2023_2027',
    batchSpan: '2023–2027',
    startYear: 2023,
    endYear: 2027,
    regulation: 'R2021 Autonomous',
    currentSemester: 'Semester VI (Year III)',
    intakeCapacity: 340,
    enrolledStudents: 338,
    status: 'Active',
  },
  {
    id: 'batch_2025_2029',
    batchSpan: '2025–2029',
    startYear: 2025,
    endYear: 2029,
    regulation: 'R2024 CBCS Autonomous',
    currentSemester: 'Semester II (Year I)',
    intakeCapacity: 380,
    enrolledStudents: 376,
    status: 'Active',
  },
  {
    id: 'batch_2026_2030',
    batchSpan: '2026–2030',
    startYear: 2026,
    endYear: 2030,
    regulation: 'R2024 CBCS Autonomous',
    currentSemester: 'Upcoming Admissions (Admit Fall 2026)',
    intakeCapacity: 400,
    enrolledStudents: 0,
    status: 'Upcoming',
  },
];

const INITIAL_COURSES: CourseItem[] = [
  {
    id: 'course_cs301',
    code: 'CS301',
    title: 'Data Structures',
    departmentId: 'dept_cse',
    programmeId: 'prog_btech_cse',
    semester: 'Semester III',
    lecture: 3,
    tutorial: 0,
    practical: 2,
    credits: 4,
    theoryHours: 45,
    labHours: 30,
    status: 'Active',
  },
  {
    id: 'course_cs302',
    code: 'CS302',
    title: 'Database Management Systems',
    departmentId: 'dept_cse',
    programmeId: 'prog_btech_cse',
    semester: 'Semester IV',
    lecture: 3,
    tutorial: 0,
    practical: 2,
    credits: 4,
    theoryHours: 45,
    labHours: 30,
    status: 'Active',
  },
  {
    id: 'course_cs303',
    code: 'CS303',
    title: 'Operating Systems',
    departmentId: 'dept_cse',
    programmeId: 'prog_btech_cse',
    semester: 'Semester IV',
    lecture: 3,
    tutorial: 0,
    practical: 2,
    credits: 4,
    theoryHours: 45,
    labHours: 30,
    status: 'Active',
  },
  {
    id: 'course_cs304',
    code: 'CS304',
    title: 'Computer Networks',
    departmentId: 'dept_cse',
    programmeId: 'prog_btech_cse',
    semester: 'Semester V',
    lecture: 3,
    tutorial: 0,
    practical: 0,
    credits: 3,
    theoryHours: 45,
    labHours: 0,
    status: 'Active',
  },
  {
    id: 'course_ec201',
    code: 'EC201',
    title: 'Digital Signal Processing',
    departmentId: 'dept_ece',
    programmeId: 'prog_btech_ece',
    semester: 'Semester IV',
    lecture: 3,
    tutorial: 1,
    practical: 0,
    credits: 4,
    theoryHours: 45,
    labHours: 15,
    status: 'Active',
  },
  {
    id: 'course_ai101',
    code: 'AI101',
    title: 'Foundations of Machine Learning',
    departmentId: 'dept_aids',
    programmeId: 'prog_btech_aids',
    semester: 'Semester IV',
    lecture: 3,
    tutorial: 0,
    practical: 2,
    credits: 4,
    theoryHours: 45,
    labHours: 30,
    status: 'Active',
  },
];

const INITIAL_PSOS: PsoItem[] = [
  {
    id: 'pso_cse_1',
    programmeId: 'prog_btech_cse',
    code: 'PSO1',
    description: 'Professional Skills: The ability to understand, analyze, and develop computer software in the domains of algorithms, systems software, web architectures, and cloud networking.',
    version: 'v2.1 (R2024 Approved)',
    approvalDate: '2024-06-15',
    status: 'Active',
  },
  {
    id: 'pso_cse_2',
    programmeId: 'prog_btech_cse',
    code: 'PSO2',
    description: 'Problem-Solving & Innovation: The ability to apply modern software engineering paradigms and open-source stacks to design secure, scalable solutions for societal and industrial problems.',
    version: 'v2.1 (R2024 Approved)',
    approvalDate: '2024-06-15',
    status: 'Active',
  },
  {
    id: 'pso_aids_1',
    programmeId: 'prog_btech_aids',
    code: 'PSO1',
    description: 'Data Analytics & ML Pipelines: Build end-to-end intelligent pipelines spanning feature engineering, neural network architectures, and distributed data processing.',
    version: 'v1.2 (R2024 Approved)',
    approvalDate: '2024-06-20',
    status: 'Active',
  },
  {
    id: 'pso_aids_2',
    programmeId: 'prog_btech_aids',
    code: 'PSO2',
    description: 'Cognitive Computing & Generative AI: Apply NLP, vision models, and ethical AI safeguards to solve complex predictive and perceptual enterprise challenges.',
    version: 'v1.2 (R2024 Approved)',
    approvalDate: '2024-06-20',
    status: 'Active',
  },
  {
    id: 'pso_ece_1',
    programmeId: 'prog_btech_ece',
    code: 'PSO1',
    description: 'VLSI & Embedded Systems: Design, simulate, and verify electronic hardware and embedded IoT edge systems using industry-standard EDA tools.',
    version: 'v2.0 (R2024 Approved)',
    approvalDate: '2024-05-18',
    status: 'Active',
  },
  {
    id: 'pso_ece_2',
    programmeId: 'prog_btech_ece',
    code: 'PSO2',
    description: 'Communication & RF Engineering: Analyze and deploy modern wireless, optical, and microwave communication systems compliant with telecommunication standards.',
    version: 'v2.0 (R2024 Approved)',
    approvalDate: '2024-05-18',
    status: 'Active',
  },
];

interface AcademicSetupViewProps {
  initialTab?: AcademicSetupTab;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const AcademicSetupView: React.FC<AcademicSetupViewProps> = ({
  initialTab = 'departments',
  onTriggerAiJob,
}) => {
  const [currentTab, setCurrentTab] = useState<AcademicSetupTab>(initialTab);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProgrammeFilter, setSelectedProgrammeFilter] = useState<string>('all');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Master State
  const [departments, setDepartments] = useState<DepartmentItem[]>(INITIAL_DEPARTMENTS);
  const [programmes, setProgrammes] = useState<ProgrammeItem[]>(INITIAL_PROGRAMMES);
  const [batches, setBatches] = useState<BatchItem[]>(INITIAL_BATCHES);
  const [courses, setCourses] = useState<CourseItem[]>(INITIAL_COURSES);
  const [psos, setPsos] = useState<PsoItem[]>(INITIAL_PSOS);

  // Modal States
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [archiveTarget, setArchiveTarget] = useState<{
    type: AcademicSetupTab;
    id: string;
    name: string;
    isArchived: boolean;
  } | null>(null);

  // Form State for Active Edit / Create
  const [editingItem, setEditingItem] = useState<any>(null);

  // Helper dictionary lookup
  const deptMap = new Map(departments.map((d) => [d.id, d.name]));
  const progMap = new Map(programmes.map((p) => [p.id, p.name]));

  // Toast / notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // ==========================================
  // ARCHIVE / RESTORE HANDLER
  // ==========================================
  const handleConfirmArchive = () => {
    if (!archiveTarget) return;
    const { type, id, isArchived } = archiveTarget;
    const newStatus = isArchived ? 'Active' : 'Archived';

    if (type === 'departments') {
      setDepartments((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus as any } : item))
      );
    } else if (type === 'programmes') {
      setProgrammes((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus as any } : item))
      );
    } else if (type === 'batches') {
      setBatches((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus as any } : item))
      );
    } else if (type === 'courses') {
      setCourses((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus as any } : item))
      );
    } else if (type === 'psos') {
      setPsos((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus as any } : item))
      );
    }

    showToast(`${archiveTarget.name} has been ${isArchived ? 'restored to Active' : 'archived'}.`);
    setArchiveTarget(null);
  };

  // ==========================================
  // CREATE / EDIT SUBMISSIONS
  // ==========================================
  const handleSaveEntity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    if (currentTab === 'departments') {
      if (isEditOpen) {
        setDepartments((prev) => prev.map((d) => (d.id === editingItem.id ? editingItem : d)));
        showToast(`Department "${editingItem.name}" updated successfully.`);
      } else {
        const newDept: DepartmentItem = {
          ...editingItem,
          id: `dept_${Date.now()}`,
          programmesCount: 0,
          facultyCount: 0,
          status: 'Active',
        };
        setDepartments((prev) => [newDept, ...prev]);
        showToast(`Department "${newDept.name}" created successfully.`);
      }
    } else if (currentTab === 'programmes') {
      if (isEditOpen) {
        setProgrammes((prev) => prev.map((p) => (p.id === editingItem.id ? editingItem : p)));
        showToast(`Programme "${editingItem.name}" updated successfully.`);
      } else {
        const newProg: ProgrammeItem = {
          ...editingItem,
          id: `prog_${Date.now()}`,
          status: 'Active',
        };
        setProgrammes((prev) => [newProg, ...prev]);
        showToast(`Programme "${newProg.name}" created successfully.`);
      }
    } else if (currentTab === 'batches') {
      if (isEditOpen) {
        setBatches((prev) => prev.map((b) => (b.id === editingItem.id ? editingItem : b)));
        showToast(`Batch "${editingItem.batchSpan}" updated successfully.`);
      } else {
        const newBatch: BatchItem = {
          ...editingItem,
          id: `batch_${Date.now()}`,
          status: 'Active',
        };
        setBatches((prev) => [newBatch, ...prev]);
        showToast(`Batch "${newBatch.batchSpan}" created successfully.`);
      }
    } else if (currentTab === 'courses') {
      // Recalculate credits if not supplied
      const computedCredits =
        Number(editingItem.lecture || 0) +
        Math.round(Number(editingItem.tutorial || 0) * 0.5) +
        Math.round(Number(editingItem.practical || 0) * 0.5);

      const computedTheoryHours = Number(editingItem.theoryHours || (editingItem.lecture || 3) * 15);
      const computedLabHours = Number(editingItem.labHours || (editingItem.practical || 0) * 15);

      if (isEditOpen) {
        setCourses((prev) =>
          prev.map((c) =>
            c.id === editingItem.id
              ? {
                  ...editingItem,
                  credits: Number(editingItem.credits || computedCredits || 3),
                  theoryHours: computedTheoryHours,
                  labHours: computedLabHours,
                }
              : c
          )
        );
        showToast(`Course "${editingItem.code} ${editingItem.title}" updated successfully.`);
      } else {
        const newCourse: CourseItem = {
          ...editingItem,
          id: `course_${Date.now()}`,
          credits: Number(editingItem.credits || computedCredits || 3),
          theoryHours: computedTheoryHours,
          labHours: computedLabHours,
          status: 'Active',
        };
        setCourses((prev) => [newCourse, ...prev]);
        showToast(`Course "${newCourse.code} ${newCourse.title}" created successfully.`);
      }
    } else if (currentTab === 'psos') {
      if (isEditOpen) {
        setPsos((prev) => prev.map((p) => (p.id === editingItem.id ? editingItem : p)));
        showToast(`PSO "${editingItem.code}" updated successfully.`);
      } else {
        const newPso: PsoItem = {
          ...editingItem,
          id: `pso_${Date.now()}`,
          version: editingItem.version || 'v1.0 (R2024 Approved)',
          approvalDate: new Date().toISOString().split('T')[0],
          status: 'Active',
        };
        setPsos((prev) => [newPso, ...prev]);
        showToast(`PSO "${newPso.code}" created successfully.`);
      }
    }

    setIsCreateOpen(false);
    setIsEditOpen(false);
    setEditingItem(null);
  };

  const openCreateModal = () => {
    if (currentTab === 'departments') {
      setEditingItem({
        name: '',
        shortName: '',
        hodName: '',
        establishedYear: new Date().getFullYear(),
        status: 'Active',
      });
    } else if (currentTab === 'programmes') {
      setEditingItem({
        name: '',
        shortName: '',
        associatedDeptId: departments[0]?.id || 'dept_cse',
        degreeType: 'UG',
        durationYears: 4,
        totalCredits: 165,
        status: 'Active',
      });
    } else if (currentTab === 'batches') {
      setEditingItem({
        batchSpan: '2026–2030',
        startYear: 2026,
        endYear: 2030,
        regulation: 'R2024 CBCS Autonomous',
        currentSemester: 'Semester I',
        intakeCapacity: 360,
        enrolledStudents: 0,
        status: 'Upcoming',
      });
    } else if (currentTab === 'courses') {
      setEditingItem({
        code: '',
        title: '',
        departmentId: departments[0]?.id || 'dept_cse',
        programmeId: programmes[0]?.id || 'prog_btech_cse',
        semester: 'Semester III',
        lecture: 3,
        tutorial: 0,
        practical: 2,
        credits: 4,
        theoryHours: 45,
        labHours: 30,
        status: 'Active',
      });
    } else if (currentTab === 'psos') {
      setEditingItem({
        programmeId: programmes[0]?.id || 'prog_btech_cse',
        code: 'PSO3',
        description: '',
        version: 'v2.1 (R2024 Approved)',
        status: 'Active',
      });
    }
    setIsCreateOpen(true);
  };

  const openEditModal = (item: any) => {
    setEditingItem({ ...item });
    setIsEditOpen(true);
  };

  const getTabCount = (tab: AcademicSetupTab) => {
    switch (tab) {
      case 'departments':
        return departments.length;
      case 'programmes':
        return programmes.length;
      case 'batches':
        return batches.length;
      case 'courses':
        return courses.length;
      case 'psos':
        return psos.length;
    }
  };

  // Status Badge Renderer
  const renderStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Active
          </span>
        );
      case 'Inactive':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Inactive
          </span>
        );
      case 'Upcoming':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
            Upcoming
          </span>
        );
      case 'Archived':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
            <Archive className="w-3 h-3" />
            Archived
          </span>
        );
      case 'Draft':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            Draft
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-600">
            {status}
          </span>
        );
    }
  };

  return (
    <div id="academic-setup-root" className="space-y-6 animate-fadeIn pb-16">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 border border-slate-800 text-xs font-semibold animate-slideUp">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ========================================================== */}
      {/* 1. HEADER                                                  */}
      {/* ========================================================== */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center">
                <Layers className="w-4 h-4" />
              </div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">
                Academic Setup Master
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">
                R2024 CBCS Autonomous
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Manage core institutional entities: Departments, Academic Programmes, Batches, Course Catalogs, and Program Specific Outcomes (PSOs).
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openCreateModal}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>
                Add {currentTab === 'psos' ? 'PSO' : currentTab.slice(0, -1).replace(/^./, (c) => c.toUpperCase())}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================== */}
      {/* 2. TABS & QUICK METRICS CARDS                              */}
      {/* ========================================================== */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { id: 'departments', label: 'Departments', icon: Building2, color: 'indigo', desc: 'Academic Divisions' },
          { id: 'programmes', label: 'Programmes', icon: GraduationCap, color: 'blue', desc: 'Degrees & Majors' },
          { id: 'batches', label: 'Batches', icon: Calendar, color: 'emerald', desc: 'Cohorts 2023–2030' },
          { id: 'courses', label: 'Courses', icon: BookOpen, color: 'purple', desc: 'L-T-P-C Catalog' },
          { id: 'psos', label: 'PSOs', icon: Target, color: 'amber', desc: 'Program Specific Outcomes' },
        ].map((tab) => {
          const isSelected = currentTab === tab.id;
          const Icon = tab.icon;
          const count = getTabCount(tab.id as AcademicSetupTab);

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setCurrentTab(tab.id as AcademicSetupTab);
                setSearchTerm('');
                setStatusFilter('all');
              }}
              className={`p-4 rounded-2xl text-left border transition-all cursor-pointer relative flex flex-col justify-between ${
                isSelected
                  ? 'bg-indigo-900 text-white border-indigo-900 shadow-md ring-2 ring-indigo-600/30'
                  : 'bg-white hover:bg-slate-50 border-slate-200/80 text-slate-800 shadow-2xs'
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span
                  className={`text-xs font-black px-2 py-0.5 rounded-md ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {count}
                </span>
              </div>

              <div className="mt-3">
                <h3 className="font-bold text-sm leading-snug">{tab.label}</h3>
                <p
                  className={`text-[11px] mt-0.5 ${
                    isSelected ? 'text-indigo-200' : 'text-slate-500'
                  }`}
                >
                  {tab.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* ========================================================== */}
      {/* 3. FILTER BAR                                              */}
      {/* ========================================================== */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={`Search ${currentTab}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by Status"
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          >
            <option value="all">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Archived">Archived</option>
          </select>

          {/* Department / Programme Specific Filter for Courses / PSOs */}
          {(currentTab === 'courses' || currentTab === 'programmes' || currentTab === 'psos') && (
            <select
              value={selectedDeptFilter}
              onChange={(e) => setSelectedDeptFilter(e.target.value)}
              aria-label="Filter by Department"
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
            >
              <option value="all">All Departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.shortName} - {d.name}
                </option>
              ))}
            </select>
          )}

          {currentTab === 'psos' && (
            <select
              value={selectedProgrammeFilter}
              onChange={(e) => setSelectedProgrammeFilter(e.target.value)}
              aria-label="Filter by Programme"
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
            >
              <option value="all">All Programmes</option>
              {programmes.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.shortName}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* ========================================================== */}
      {/* 4. TAB CONTENTS                                            */}
      {/* ========================================================== */}

      {/* --- TAB 1: DEPARTMENTS --- */}
      {currentTab === 'departments' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/90 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-3.5 px-4 min-w-[220px]">Department Name</th>
                  <th className="py-3.5 px-3 min-w-[100px]">Short Name</th>
                  <th className="py-3.5 px-3 min-w-[160px]">Head of Department</th>
                  <th className="py-3.5 px-3 text-center w-24">Programmes</th>
                  <th className="py-3.5 px-3 text-center w-20">Faculty</th>
                  <th className="py-3.5 px-3 text-center w-28">Status</th>
                  <th className="py-3.5 px-4 text-right w-28">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {departments
                  .filter((d) => {
                    const matchesSearch =
                      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      d.shortName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      d.hodName.toLowerCase().includes(searchTerm.toLowerCase());
                    const matchesStatus = statusFilter === 'all' || d.status === statusFilter;
                    return matchesSearch && matchesStatus;
                  })
                  .map((dept) => (
                    <tr key={dept.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs shrink-0">
                            {dept.shortName.slice(0, 2)}
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block">{dept.name}</span>
                            <span className="text-[10px] text-slate-400">Est. {dept.establishedYear}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-[11px] border border-slate-200">
                          {dept.shortName}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-slate-700 font-medium">{dept.hodName}</td>
                      <td className="py-3.5 px-3 text-center font-semibold text-slate-700">
                        {dept.programmesCount}
                      </td>
                      <td className="py-3.5 px-3 text-center font-semibold text-slate-700">
                        {dept.facultyCount}
                      </td>
                      <td className="py-3.5 px-3 text-center">{renderStatusBadge(dept.status)}</td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(dept)}
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-indigo-600 transition-colors"
                            title="Edit Department"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setArchiveTarget({
                                type: 'departments',
                                id: dept.id,
                                name: dept.name,
                                isArchived: dept.status === 'Archived',
                              })
                            }
                            className={`p-1.5 rounded-lg transition-colors ${
                              dept.status === 'Archived'
                                ? 'hover:bg-emerald-50 text-emerald-600'
                                : 'hover:bg-rose-50 text-slate-400 hover:text-rose-600'
                            }`}
                            title={dept.status === 'Archived' ? 'Restore Department' : 'Archive Department'}
                          >
                            {dept.status === 'Archived' ? (
                              <RotateCcw className="w-3.5 h-3.5" />
                            ) : (
                              <Archive className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- TAB 2: PROGRAMMES --- */}
      {currentTab === 'programmes' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/90 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-3.5 px-4 min-w-[260px]">Programme Name</th>
                  <th className="py-3.5 px-3 min-w-[110px]">Short Name</th>
                  <th className="py-3.5 px-3 min-w-[200px]">Associated Department</th>
                  <th className="py-3.5 px-3 text-center w-20">Type</th>
                  <th className="py-3.5 px-3 text-center w-24">Credits</th>
                  <th className="py-3.5 px-3 text-center w-28">Status</th>
                  <th className="py-3.5 px-4 text-right w-28">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {programmes
                  .filter((p) => {
                    const matchesSearch =
                      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      p.shortName.toLowerCase().includes(searchTerm.toLowerCase());
                    const matchesDept = selectedDeptFilter === 'all' || p.associatedDeptId === selectedDeptFilter;
                    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
                    return matchesSearch && matchesDept && matchesStatus;
                  })
                  .map((prog) => (
                    <tr key={prog.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                            <GraduationCap className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block">{prog.name}</span>
                            <span className="text-[10px] text-slate-400">
                              {prog.durationYears} Years Duration ({prog.degreeType})
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-[11px] border border-slate-200">
                          {prog.shortName}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-slate-700 font-medium">
                        {deptMap.get(prog.associatedDeptId) || 'General Engineering'}
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                          {prog.degreeType}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center font-semibold text-slate-700">
                        {prog.totalCredits}
                      </td>
                      <td className="py-3.5 px-3 text-center">{renderStatusBadge(prog.status)}</td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(prog)}
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-indigo-600 transition-colors"
                            title="Edit Programme"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setArchiveTarget({
                                type: 'programmes',
                                id: prog.id,
                                name: prog.name,
                                isArchived: prog.status === 'Archived',
                              })
                            }
                            className={`p-1.5 rounded-lg transition-colors ${
                              prog.status === 'Archived'
                                ? 'hover:bg-emerald-50 text-emerald-600'
                                : 'hover:bg-rose-50 text-slate-400 hover:text-rose-600'
                            }`}
                            title={prog.status === 'Archived' ? 'Restore Programme' : 'Archive Programme'}
                          >
                            {prog.status === 'Archived' ? (
                              <RotateCcw className="w-3.5 h-3.5" />
                            ) : (
                              <Archive className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- TAB 3: BATCHES --- */}
      {currentTab === 'batches' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {batches
              .filter((b) => {
                const matchesSearch =
                  b.batchSpan.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  b.regulation.toLowerCase().includes(searchTerm.toLowerCase());
                const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
                return matchesSearch && matchesStatus;
              })
              .map((batch) => (
                <div
                  key={batch.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-4 relative flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-base font-black text-slate-900 tracking-tight">
                        {batch.batchSpan}
                      </span>
                      {renderStatusBadge(batch.status)}
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-center justify-between text-slate-500">
                        <span>Regulation:</span>
                        <strong className="text-slate-800">{batch.regulation}</strong>
                      </div>
                      <div className="flex items-center justify-between text-slate-500">
                        <span>Current Stage:</span>
                        <strong className="text-indigo-700">{batch.currentSemester}</strong>
                      </div>
                      <div className="flex items-center justify-between text-slate-500">
                        <span>Enrollment:</span>
                        <strong className="text-slate-800">
                          {batch.enrolledStudents} / {batch.intakeCapacity} Students
                        </strong>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-600 rounded-full"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round((batch.enrolledStudents / (batch.intakeCapacity || 1)) * 100)
                            )}%`,
                          }}
                        />
                      </div>
                      <div className="text-[10px] text-slate-400 text-right font-medium">
                        {Math.round((batch.enrolledStudents / (batch.intakeCapacity || 1)) * 100)}% Intake Filled
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => openEditModal(batch)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit Cohort
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setArchiveTarget({
                          type: 'batches',
                          id: batch.id,
                          name: `Batch ${batch.batchSpan}`,
                          isArchived: batch.status === 'Archived',
                        })
                      }
                      className="p-1 rounded text-slate-400 hover:text-rose-600 transition-colors"
                      title="Archive Batch"
                    >
                      <Archive className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* --- TAB 4: COURSES --- */}
      {currentTab === 'courses' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/90 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-3.5 px-4 min-w-[100px]">Course Code</th>
                  <th className="py-3.5 px-4 min-w-[220px]">Course Title</th>
                  <th className="py-3.5 px-2 text-center w-12" title="Lecture hours/week">L</th>
                  <th className="py-3.5 px-2 text-center w-12" title="Tutorial hours/week">T</th>
                  <th className="py-3.5 px-2 text-center w-12" title="Practical hours/week">P</th>
                  <th className="py-3.5 px-2 text-center w-14 font-black" title="Total Course Credits">C</th>
                  <th className="py-3.5 px-3 text-center w-28">Theory Hours</th>
                  <th className="py-3.5 px-3 text-center w-28">Lab Hours</th>
                  <th className="py-3.5 px-3 text-center w-24">Status</th>
                  <th className="py-3.5 px-4 text-right w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {courses
                  .filter((c) => {
                    const matchesSearch =
                      c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      c.title.toLowerCase().includes(searchTerm.toLowerCase());
                    const matchesDept = selectedDeptFilter === 'all' || c.departmentId === selectedDeptFilter;
                    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
                    return matchesSearch && matchesDept && matchesStatus;
                  })
                  .map((course) => (
                    <tr key={course.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-black text-indigo-700">
                        {course.code}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-slate-900 block">{course.title}</span>
                        <span className="text-[10px] text-slate-400">
                          {deptMap.get(course.departmentId)} • {course.semester}
                        </span>
                      </td>
                      <td className="py-3.5 px-2 text-center font-bold text-slate-700">{course.lecture}</td>
                      <td className="py-3.5 px-2 text-center font-bold text-slate-700">{course.tutorial}</td>
                      <td className="py-3.5 px-2 text-center font-bold text-slate-700">{course.practical}</td>
                      <td className="py-3.5 px-2 text-center">
                        <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-black text-xs border border-indigo-100">
                          {course.credits}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center font-semibold text-slate-600">
                        {course.theoryHours} hrs
                      </td>
                      <td className="py-3.5 px-3 text-center font-semibold text-slate-600">
                        {course.labHours > 0 ? `${course.labHours} hrs` : '—'}
                      </td>
                      <td className="py-3.5 px-3 text-center">{renderStatusBadge(course.status)}</td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(course)}
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-indigo-600 transition-colors"
                            title="Edit Course"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setArchiveTarget({
                                type: 'courses',
                                id: course.id,
                                name: `${course.code} ${course.title}`,
                                isArchived: course.status === 'Archived',
                              })
                            }
                            className={`p-1.5 rounded-lg transition-colors ${
                              course.status === 'Archived'
                                ? 'hover:bg-emerald-50 text-emerald-600'
                                : 'hover:bg-rose-50 text-slate-400 hover:text-rose-600'
                            }`}
                            title={course.status === 'Archived' ? 'Restore Course' : 'Archive Course'}
                          >
                            {course.status === 'Archived' ? (
                              <RotateCcw className="w-3.5 h-3.5" />
                            ) : (
                              <Archive className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- TAB 5: PSOs --- */}
      {currentTab === 'psos' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50/90 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                    <th className="py-3.5 px-4 w-28">Code</th>
                    <th className="py-3.5 px-4 min-w-[180px]">Programme</th>
                    <th className="py-3.5 px-4 min-w-[340px]">PSO Statement Description</th>
                    <th className="py-3.5 px-3 text-center w-36">Version</th>
                    <th className="py-3.5 px-3 text-center w-24">Status</th>
                    <th className="py-3.5 px-4 text-right w-24">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {psos
                    .filter((pso) => {
                      const matchesSearch =
                        pso.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        pso.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        pso.version.toLowerCase().includes(searchTerm.toLowerCase());
                      const matchesProg = selectedProgrammeFilter === 'all' || pso.programmeId === selectedProgrammeFilter;
                      const matchesStatus = statusFilter === 'all' || pso.status === statusFilter;
                      return matchesSearch && matchesProg && matchesStatus;
                    })
                    .map((pso) => (
                      <tr key={pso.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-4 px-4 font-mono font-black text-amber-800 text-sm">
                          {pso.code}
                        </td>
                        <td className="py-4 px-4">
                          <span className="font-bold text-slate-900 block">
                            {progMap.get(pso.programmeId) || 'Engineering Programme'}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <p className="text-slate-700 leading-relaxed text-xs">{pso.description}</p>
                        </td>
                        <td className="py-4 px-3 text-center">
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium text-[11px]">
                            {pso.version}
                          </span>
                        </td>
                        <td className="py-4 px-3 text-center">{renderStatusBadge(pso.status)}</td>
                        <td className="py-4 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditModal(pso)}
                              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-indigo-600 transition-colors"
                              title="Edit PSO"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setArchiveTarget({
                                  type: 'psos',
                                  id: pso.id,
                                  name: `${pso.code} (${progMap.get(pso.programmeId)})`,
                                  isArchived: pso.status === 'Archived',
                                })
                              }
                              className={`p-1.5 rounded-lg transition-colors ${
                                pso.status === 'Archived'
                                  ? 'hover:bg-emerald-50 text-emerald-600'
                                  : 'hover:bg-rose-50 text-slate-400 hover:text-rose-600'
                              }`}
                              title={pso.status === 'Archived' ? 'Restore PSO' : 'Archive PSO'}
                            >
                              {pso.status === 'Archived' ? (
                                <RotateCcw className="w-3.5 h-3.5" />
                              ) : (
                                <Archive className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* 5. CREATE / EDIT MODAL                                     */}
      {/* ========================================================== */}
      {(isCreateOpen || isEditOpen) && editingItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 space-y-5 animate-scaleIn max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
                  {isEditOpen ? <Edit3 className="w-4 h-4" /> : <Plus className="w-4 h-4 stroke-[2.5]" />}
                </div>
                <h3 className="font-black text-slate-900 text-base">
                  {isEditOpen ? 'Edit' : 'Create New'}{' '}
                  {currentTab === 'psos'
                    ? 'PSO'
                    : currentTab.slice(0, -1).replace(/^./, (c) => c.toUpperCase())}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsCreateOpen(false);
                  setIsEditOpen(false);
                }}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEntity} className="space-y-4">
              {/* DEPARTMENTS FORM */}
              {currentTab === 'departments' && (
                <>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Department Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Computer Science and Engineering"
                      value={editingItem.name || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Short Name / Code *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. CSE"
                        value={editingItem.shortName || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, shortName: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Established Year</label>
                      <input
                        type="number"
                        placeholder="e.g. 2004"
                        value={editingItem.establishedYear || 2004}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, establishedYear: Number(e.target.value) })
                        }
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Head of Department (HOD)</label>
                    <input
                      type="text"
                      placeholder="e.g. Dr. S. Ramanathan"
                      value={editingItem.hodName || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, hodName: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </>
              )}

              {/* PROGRAMMES FORM */}
              {currentTab === 'programmes' && (
                <>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Programme Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. B.Tech Computer Science and Engineering"
                      value={editingItem.name || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Short Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. B.Tech CSE"
                        value={editingItem.shortName || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, shortName: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Associated Department *</label>
                      <select
                        value={editingItem.associatedDeptId || departments[0]?.id}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, associatedDeptId: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {departments.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.shortName} - {d.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Degree Level</label>
                      <select
                        value={editingItem.degreeType || 'UG'}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, degreeType: e.target.value as any })
                        }
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="UG">UG (Undergraduate)</option>
                        <option value="PG">PG (Postgraduate)</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Duration (Years)</label>
                      <input
                        type="number"
                        value={editingItem.durationYears || 4}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, durationYears: Number(e.target.value) })
                        }
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Total Credits</label>
                      <input
                        type="number"
                        value={editingItem.totalCredits || 165}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, totalCredits: Number(e.target.value) })
                        }
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* BATCHES FORM */}
              {currentTab === 'batches' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Batch Cohort Span *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 2026–2030"
                        value={editingItem.batchSpan || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, batchSpan: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Academic Regulation *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. R2024 CBCS Autonomous"
                        value={editingItem.regulation || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, regulation: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Intake Capacity</label>
                      <input
                        type="number"
                        placeholder="e.g. 360"
                        value={editingItem.intakeCapacity || 360}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, intakeCapacity: Number(e.target.value) })
                        }
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Current Semester</label>
                      <input
                        type="text"
                        placeholder="e.g. Semester IV"
                        value={editingItem.currentSemester || ''}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, currentSemester: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* COURSES FORM */}
              {currentTab === 'courses' && (
                <>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Course Code *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. CS301"
                        value={editingItem.code || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, code: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono font-bold"
                      />
                    </div>
                    <div className="col-span-2 space-y-1">
                      <label className="text-xs font-bold text-slate-700">Course Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Data Structures"
                        value={editingItem.title || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Department *</label>
                      <select
                        value={editingItem.departmentId || departments[0]?.id}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, departmentId: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {departments.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.shortName} - {d.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Semester Offering</label>
                      <select
                        value={editingItem.semester || 'Semester III'}
                        onChange={(e) => setEditingItem({ ...editingItem, semester: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="Semester I">Semester I</option>
                        <option value="Semester II">Semester II</option>
                        <option value="Semester III">Semester III</option>
                        <option value="Semester IV">Semester IV</option>
                        <option value="Semester V">Semester V</option>
                        <option value="Semester VI">Semester VI</option>
                        <option value="Semester VII">Semester VII</option>
                        <option value="Semester VIII">Semester VIII</option>
                      </select>
                    </div>
                  </div>

                  {/* L - T - P - C Grid */}
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <div className="text-[11px] font-bold text-slate-700 flex items-center justify-between">
                      <span>L-T-P-C Breakdown (Weekly Hours & Credits)</span>
                      <span className="text-indigo-600 font-bold">
                        Calculated Credits:{' '}
                        {Number(editingItem.lecture || 0) +
                          Math.round(Number(editingItem.tutorial || 0) * 0.5) +
                          Math.round(Number(editingItem.practical || 0) * 0.5)}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      <div>
                        <label className="text-[10px] font-bold text-slate-500">Lecture (L)</label>
                        <input
                          type="number"
                          min="0"
                          max="6"
                          value={editingItem.lecture ?? 3}
                          onChange={(e) =>
                            setEditingItem({ ...editingItem, lecture: Number(e.target.value) })
                          }
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-center font-bold text-slate-800"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500">Tutorial (T)</label>
                        <input
                          type="number"
                          min="0"
                          max="4"
                          value={editingItem.tutorial ?? 0}
                          onChange={(e) =>
                            setEditingItem({ ...editingItem, tutorial: Number(e.target.value) })
                          }
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-center font-bold text-slate-800"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500">Practical (P)</label>
                        <input
                          type="number"
                          min="0"
                          max="6"
                          value={editingItem.practical ?? 2}
                          onChange={(e) =>
                            setEditingItem({ ...editingItem, practical: Number(e.target.value) })
                          }
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-center font-bold text-slate-800"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-indigo-600">Credits (C)</label>
                        <input
                          type="number"
                          min="1"
                          max="12"
                          value={editingItem.credits ?? 4}
                          onChange={(e) =>
                            setEditingItem({ ...editingItem, credits: Number(e.target.value) })
                          }
                          className="w-full px-2.5 py-1.5 bg-indigo-50 border border-indigo-200 rounded-lg text-xs text-center font-black text-indigo-700"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Total Theory Hours</label>
                      <input
                        type="number"
                        placeholder="e.g. 45"
                        value={editingItem.theoryHours ?? 45}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, theoryHours: Number(e.target.value) })
                        }
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Total Lab Hours</label>
                      <input
                        type="number"
                        placeholder="e.g. 30"
                        value={editingItem.labHours ?? 30}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, labHours: Number(e.target.value) })
                        }
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* PSOs FORM */}
              {currentTab === 'psos' && (
                <>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">PSO Code *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. PSO1"
                        value={editingItem.code || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, code: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono font-bold"
                      />
                    </div>
                    <div className="col-span-2 space-y-1">
                      <label className="text-xs font-bold text-slate-700">Programme *</label>
                      <select
                        value={editingItem.programmeId || programmes[0]?.id}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, programmeId: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {programmes.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.shortName} ({p.name})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">PSO Statement Description *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="e.g. Professional Skills: The ability to understand, analyze and develop computer programs..."
                      value={editingItem.description || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Version Baseline</label>
                    <input
                      type="text"
                      placeholder="e.g. v2.1 (R2024 Approved)"
                      value={editingItem.version || 'v2.1 (R2024 Approved)'}
                      onChange={(e) => setEditingItem({ ...editingItem, version: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </>
              )}

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreateOpen(false);
                    setIsEditOpen(false);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
                >
                  {isEditOpen ? 'Save Changes' : 'Create Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* 6. ARCHIVE CONFIRMATION MODAL                              */}
      {/* ========================================================== */}
      {archiveTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4 animate-scaleIn">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  archiveTarget.isArchived ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                }`}
              >
                {archiveTarget.isArchived ? (
                  <RotateCcw className="w-5 h-5" />
                ) : (
                  <AlertTriangle className="w-5 h-5" />
                )}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">
                  {archiveTarget.isArchived ? 'Restore' : 'Archive'} {archiveTarget.name}?
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {archiveTarget.isArchived
                    ? 'This entity will be restored to active institutional catalogues.'
                    : 'Archiving hides this entity from new academic offerings and syllabus allocations without deleting historical student records.'}
                </p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setArchiveTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmArchive}
                className={`px-4 py-2 rounded-xl text-white text-xs font-bold transition-colors cursor-pointer shadow-xs ${
                  archiveTarget.isArchived
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                {archiveTarget.isArchived ? 'Confirm Restore' : 'Confirm Archive'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

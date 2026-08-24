import React, { useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Calendar,
  Users,
  UserCheck,
  User,
  Plus,
  Search,
  Filter,
  ArrowRight,
  ExternalLink,
  Edit3,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  FileSpreadsheet,
  FileCheck2,
  Clock,
  Layers,
  Sparkles,
  ChevronRight,
  School,
  X,
  Target,
  FileText,
  Building,
  Check,
  Award,
  MoreVertical,
  BookMarked
} from 'lucide-react';

export interface CourseOfferingFaculty {
  id: string;
  name: string;
  email: string;
  employeeCode: string;
  isCoordinator: boolean;
  sectionsHandled?: string[]; // e.g. ["Section A", "Section B"]
}

export interface CourseOfferingStudent {
  id: string;
  registerNo: string;
  name: string;
  section: string;
  attendancePct: number;
  currentCiaScorePct: number;
  status: 'Enrolled' | 'Detained' | 'Audit';
}

export interface AcademicArtifactsSummary {
  coCount: number;
  coStatus: 'Approved' | 'Draft' | 'Pending Review';
  copoMatrixStatus: 'Ratified' | 'Draft' | 'Needs Attention';
  blueprintsCreated: number;
  blueprintsTarget: number;
  ocrMarksheetsUploaded: number;
  attainmentStatus: 'Calculated' | 'In Progress' | 'Not Started';
  attainmentPct: number;
}

export interface CourseOffering {
  id: string;
  courseCode: string;
  courseTitle: string;
  programme: string; // e.g. "B.Tech CSE"
  programmeFullName: string;
  batchSpan: string; // e.g. "2025–2029"
  academicYear: string; // e.g. "2026–27"
  term: string; // e.g. "Semester 3"
  credits: number;
  coordinator: CourseOfferingFaculty;
  instructors: CourseOfferingFaculty[];
  studentCount: number;
  status: 'Active' | 'Upcoming' | 'Completed' | 'Draft';
  studentsList: CourseOfferingStudent[];
  artifacts: AcademicArtifactsSummary;
}

// Initial Sample Offerings
const INITIAL_OFFERINGS: CourseOffering[] = [
  {
    id: 'offering_cs301_2026_odd',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    programme: 'B.Tech CSE',
    programmeFullName: 'B.Tech Computer Science and Engineering',
    batchSpan: '2025–2029',
    academicYear: '2026–27',
    term: 'Semester 3',
    credits: 4,
    coordinator: {
      id: 'fac_arun',
      name: 'Arun Kumar',
      email: 'arun.kumar@vetri.edu.in',
      employeeCode: 'FAC-CSE-018',
      isCoordinator: true,
      sectionsHandled: ['Section A'],
    },
    instructors: [
      {
        id: 'fac_arun',
        name: 'Arun Kumar',
        email: 'arun.kumar@vetri.edu.in',
        employeeCode: 'FAC-CSE-018',
        isCoordinator: true,
        sectionsHandled: ['Section A'],
      },
      {
        id: 'fac_priya',
        name: 'Priya Selvam',
        email: 'priya.selvam@vetri.edu.in',
        employeeCode: 'FAC-CSE-042',
        isCoordinator: false,
        sectionsHandled: ['Section B'],
      },
    ],
    studentCount: 40,
    status: 'Active',
    artifacts: {
      coCount: 6,
      coStatus: 'Approved',
      copoMatrixStatus: 'Ratified',
      blueprintsCreated: 2,
      blueprintsTarget: 2,
      ocrMarksheetsUploaded: 40,
      attainmentStatus: 'Calculated',
      attainmentPct: 84.5,
    },
    studentsList: [
      { id: 'st_1', registerNo: '25CS1001', name: 'Kavin Raj', section: 'Section A', attendancePct: 94, currentCiaScorePct: 82, status: 'Enrolled' },
      { id: 'st_2', registerNo: '25CS1002', name: 'Nivetha Krishnan', section: 'Section A', attendancePct: 98, currentCiaScorePct: 91, status: 'Enrolled' },
      { id: 'st_3', registerNo: '25CS1003', name: 'Abishek Chandran', section: 'Section A', attendancePct: 88, currentCiaScorePct: 74, status: 'Enrolled' },
      { id: 'st_4', registerNo: '25CS1004', name: 'Bhavani Shankar', section: 'Section A', attendancePct: 92, currentCiaScorePct: 85, status: 'Enrolled' },
      { id: 'st_5', registerNo: '25CS1005', name: 'Deepak Varma', section: 'Section B', attendancePct: 86, currentCiaScorePct: 69, status: 'Enrolled' },
      { id: 'st_6', registerNo: '25CS1006', name: 'Gowtham Prabhu', section: 'Section B', attendancePct: 95, currentCiaScorePct: 88, status: 'Enrolled' },
      { id: 'st_7', registerNo: '25CS1007', name: 'Hemalatha Sundaram', section: 'Section B', attendancePct: 91, currentCiaScorePct: 78, status: 'Enrolled' },
      { id: 'st_8', registerNo: '25CS1008', name: 'Janani Ramesh', section: 'Section B', attendancePct: 96, currentCiaScorePct: 94, status: 'Enrolled' },
    ],
  },
  {
    id: 'offering_cs302_2026_even',
    courseCode: 'CS302',
    courseTitle: 'Database Management Systems',
    programme: 'B.Tech CSE',
    programmeFullName: 'B.Tech Computer Science and Engineering',
    batchSpan: '2024–2028',
    academicYear: '2026–27',
    term: 'Semester 4',
    credits: 4,
    coordinator: {
      id: 'fac_priya',
      name: 'Priya Selvam',
      email: 'priya.selvam@vetri.edu.in',
      employeeCode: 'FAC-CSE-042',
      isCoordinator: true,
      sectionsHandled: ['Section A', 'Section B'],
    },
    instructors: [
      {
        id: 'fac_priya',
        name: 'Priya Selvam',
        email: 'priya.selvam@vetri.edu.in',
        employeeCode: 'FAC-CSE-042',
        isCoordinator: true,
        sectionsHandled: ['Section A', 'Section B'],
      },
      {
        id: 'fac_sanjay',
        name: 'Sanjay Murugan',
        email: 'sanjay.murugan@vetri.edu.in',
        employeeCode: 'FAC-AIDS-012',
        isCoordinator: false,
        sectionsHandled: ['Section C'],
      },
    ],
    studentCount: 65,
    status: 'Active',
    artifacts: {
      coCount: 6,
      coStatus: 'Approved',
      copoMatrixStatus: 'Ratified',
      blueprintsCreated: 1,
      blueprintsTarget: 2,
      ocrMarksheetsUploaded: 0,
      attainmentStatus: 'In Progress',
      attainmentPct: 72.0,
    },
    studentsList: [
      { id: 'st_11', registerNo: '24CS1011', name: 'Karthik Subramanian', section: 'Section A', attendancePct: 90, currentCiaScorePct: 78, status: 'Enrolled' },
      { id: 'st_12', registerNo: '24CS1012', name: 'Lakshmi Priya', section: 'Section A', attendancePct: 95, currentCiaScorePct: 88, status: 'Enrolled' },
      { id: 'st_13', registerNo: '24CS1013', name: 'Madhavan Natarajan', section: 'Section B', attendancePct: 84, currentCiaScorePct: 72, status: 'Enrolled' },
    ],
  },
  {
    id: 'offering_cs303_2026_even',
    courseCode: 'CS303',
    courseTitle: 'Operating Systems',
    programme: 'B.Tech CSE',
    programmeFullName: 'B.Tech Computer Science and Engineering',
    batchSpan: '2024–2028',
    academicYear: '2026–27',
    term: 'Semester 4',
    credits: 4,
    coordinator: {
      id: 'fac_vignesh',
      name: 'Vignesh Kumar',
      email: 'vignesh.kumar@vetri.edu.in',
      employeeCode: 'FAC-ECE-031',
      isCoordinator: true,
      sectionsHandled: ['Section A'],
    },
    instructors: [
      {
        id: 'fac_vignesh',
        name: 'Vignesh Kumar',
        email: 'vignesh.kumar@vetri.edu.in',
        employeeCode: 'FAC-ECE-031',
        isCoordinator: true,
        sectionsHandled: ['Section A'],
      },
    ],
    studentCount: 38,
    status: 'Active',
    artifacts: {
      coCount: 5,
      coStatus: 'Draft',
      copoMatrixStatus: 'Draft',
      blueprintsCreated: 0,
      blueprintsTarget: 2,
      ocrMarksheetsUploaded: 0,
      attainmentStatus: 'Not Started',
      attainmentPct: 0,
    },
    studentsList: [
      { id: 'st_21', registerNo: '24CS1041', name: 'Naveen Prakash', section: 'Section A', attendancePct: 92, currentCiaScorePct: 80, status: 'Enrolled' },
      { id: 'st_22', registerNo: '24CS1042', name: 'Poornima Devi', section: 'Section A', attendancePct: 96, currentCiaScorePct: 85, status: 'Enrolled' },
    ],
  },
  {
    id: 'offering_ec201_2026_odd',
    courseCode: 'EC201',
    courseTitle: 'Digital Signal Processing',
    programme: 'B.Tech ECE',
    programmeFullName: 'B.Tech Electronics and Communication Engineering',
    batchSpan: '2025–2029',
    academicYear: '2026–27',
    term: 'Semester 3',
    credits: 4,
    coordinator: {
      id: 'fac_vignesh',
      name: 'Vignesh Kumar',
      email: 'vignesh.kumar@vetri.edu.in',
      employeeCode: 'FAC-ECE-031',
      isCoordinator: true,
      sectionsHandled: ['Section A'],
    },
    instructors: [
      {
        id: 'fac_vignesh',
        name: 'Vignesh Kumar',
        email: 'vignesh.kumar@vetri.edu.in',
        employeeCode: 'FAC-ECE-031',
        isCoordinator: true,
        sectionsHandled: ['Section A'],
      },
    ],
    studentCount: 42,
    status: 'Active',
    artifacts: {
      coCount: 6,
      coStatus: 'Approved',
      copoMatrixStatus: 'Ratified',
      blueprintsCreated: 2,
      blueprintsTarget: 2,
      ocrMarksheetsUploaded: 42,
      attainmentStatus: 'Calculated',
      attainmentPct: 81.2,
    },
    studentsList: [],
  },
];

// Available Faculty Pool for Assignment
const FACULTY_POOL: CourseOfferingFaculty[] = [
  { id: 'fac_arun', name: 'Arun Kumar', email: 'arun.kumar@vetri.edu.in', employeeCode: 'FAC-CSE-018', isCoordinator: false },
  { id: 'fac_priya', name: 'Priya Selvam', email: 'priya.selvam@vetri.edu.in', employeeCode: 'FAC-CSE-042', isCoordinator: false },
  { id: 'fac_sanjay', name: 'Sanjay Murugan', email: 'sanjay.murugan@vetri.edu.in', employeeCode: 'FAC-AIDS-012', isCoordinator: false },
  { id: 'fac_vignesh', name: 'Vignesh Kumar', email: 'vignesh.kumar@vetri.edu.in', employeeCode: 'FAC-ECE-031', isCoordinator: false },
  { id: 'fac_deepa', name: 'Deepa Nair', email: 'deepa.nair@vetri.edu.in', employeeCode: 'FAC-CSE-055', isCoordinator: false },
  { id: 'fac_senthil', name: 'Dr. Senthil Nathan', email: 'senthil.nathan@vetri.edu.in', employeeCode: 'FAC-EEE-009', isCoordinator: false },
];

const AVAILABLE_COURSES = [
  { code: 'CS301', title: 'Data Structures', programme: 'B.Tech CSE', credits: 4 },
  { code: 'CS302', title: 'Database Management Systems', programme: 'B.Tech CSE', credits: 4 },
  { code: 'CS303', title: 'Operating Systems', programme: 'B.Tech CSE', credits: 4 },
  { code: 'CS304', title: 'Computer Networks', programme: 'B.Tech CSE', credits: 3 },
  { code: 'EC201', title: 'Digital Signal Processing', programme: 'B.Tech ECE', credits: 4 },
  { code: 'AI101', title: 'Foundations of Machine Learning', programme: 'B.Tech AI&DS', credits: 4 },
];

const AVAILABLE_BATCHES = ['2023–2027', '2024–2028', '2025–2029', '2026–2030'];
const AVAILABLE_TERMS = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8'];

interface CourseOfferingsViewProps {
  onSelectRole?: (role: string) => void;
  onSelectModule?: (module: string) => void;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const CourseOfferingsView: React.FC<CourseOfferingsViewProps> = ({
  onSelectRole,
  onSelectModule,
  onTriggerAiJob,
}) => {
  const [offerings, setOfferings] = useState<CourseOffering[]>(INITIAL_OFFERINGS);
  const [selectedOffering, setSelectedOffering] = useState<CourseOffering | null>(null);
  const [activeDetailTab, setActiveDetailTab] = useState<'overview' | 'faculty' | 'students' | 'artifacts'>('overview');

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProgramme, setSelectedProgramme] = useState('all');
  const [selectedBatch, setSelectedBatch] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Modal States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isAssignFacultyModalOpen, setIsAssignFacultyModalOpen] = useState(false);
  const [isManageStudentsModalOpen, setIsManageStudentsModalOpen] = useState(false);

  // Form State for Creating Offering
  const [newOfferingData, setNewOfferingData] = useState({
    programme: 'B.Tech CSE',
    batchSpan: '2025–2029',
    academicYear: '2026–27',
    term: 'Semester 3',
    courseCode: 'CS301',
    coordinatorId: 'fac_arun',
    instructorIds: ['fac_arun', 'fac_priya'],
    studentCount: 40,
  });

  // Active faculty assignment edit state
  const [assignedCoordinatorId, setAssignedCoordinatorId] = useState<string>('');
  const [assignedInstructorIds, setAssignedInstructorIds] = useState<string[]>([]);

  // Student Quick Add form state
  const [newStudentReg, setNewStudentReg] = useState('');
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentSection, setNewStudentSection] = useState('Section A');

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // ==========================================
  // HANDLERS
  // ==========================================
  const handleOpenDetail = (offering: CourseOffering, defaultTab: 'overview' | 'faculty' | 'students' | 'artifacts' = 'overview') => {
    setSelectedOffering(offering);
    setActiveDetailTab(defaultTab);
  };

  const handleOpenAssignFaculty = (offering: CourseOffering) => {
    setSelectedOffering(offering);
    setAssignedCoordinatorId(offering.coordinator.id);
    setAssignedInstructorIds(offering.instructors.map((i) => i.id));
    setIsAssignFacultyModalOpen(true);
  };

  const handleOpenManageStudents = (offering: CourseOffering) => {
    setSelectedOffering(offering);
    setIsManageStudentsModalOpen(true);
  };

  const handleSaveFacultyAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOffering) return;

    const coordObj = FACULTY_POOL.find((f) => f.id === assignedCoordinatorId);
    if (!coordObj) return;

    // Ensure Coordinator is ALWAYS an instructor as per business rule!
    const effectiveInstructorIds = Array.from(new Set([assignedCoordinatorId, ...assignedInstructorIds]));
    const instructorsList: CourseOfferingFaculty[] = effectiveInstructorIds.map((id) => {
      const f = FACULTY_POOL.find((item) => item.id === id)!;
      return {
        ...f,
        isCoordinator: id === assignedCoordinatorId,
        sectionsHandled: id === assignedCoordinatorId ? ['Section A'] : ['Section B'],
      };
    });

    const updatedCoordinator: CourseOfferingFaculty = {
      ...coordObj,
      isCoordinator: true,
      sectionsHandled: ['Section A'],
    };

    const updatedOffering: CourseOffering = {
      ...selectedOffering,
      coordinator: updatedCoordinator,
      instructors: instructorsList,
    };

    setOfferings((prev) => prev.map((o) => (o.id === selectedOffering.id ? updatedOffering : o)));
    setSelectedOffering(updatedOffering);
    setIsAssignFacultyModalOpen(false);
    showToast(`Faculty mapped for ${selectedOffering.courseCode}. Coordinator automatically granted Instructor access.`);
  };

  const handleCreateOffering = (e: React.FormEvent) => {
    e.preventDefault();
    const courseObj = AVAILABLE_COURSES.find((c) => c.code === newOfferingData.courseCode) || AVAILABLE_COURSES[0];
    const coordObj = FACULTY_POOL.find((f) => f.id === newOfferingData.coordinatorId) || FACULTY_POOL[0];

    // Ensure coordinator is included in instructors
    const effectiveInstructorIds = Array.from(
      new Set([newOfferingData.coordinatorId, ...newOfferingData.instructorIds])
    );
    const instructorsList: CourseOfferingFaculty[] = effectiveInstructorIds.map((id) => {
      const f = FACULTY_POOL.find((item) => item.id === id) || FACULTY_POOL[0];
      return {
        ...f,
        isCoordinator: id === newOfferingData.coordinatorId,
        sectionsHandled: id === newOfferingData.coordinatorId ? ['Section A'] : ['Section B'],
      };
    });

    const newOffering: CourseOffering = {
      id: `offering_${courseObj.code.toLowerCase()}_${Date.now()}`,
      courseCode: courseObj.code,
      courseTitle: courseObj.title,
      programme: newOfferingData.programme,
      programmeFullName: `${newOfferingData.programme} Engineering`,
      batchSpan: newOfferingData.batchSpan,
      academicYear: newOfferingData.academicYear,
      term: newOfferingData.term,
      credits: courseObj.credits,
      coordinator: {
        ...coordObj,
        isCoordinator: true,
        sectionsHandled: ['Section A'],
      },
      instructors: instructorsList,
      studentCount: Number(newOfferingData.studentCount || 40),
      status: 'Active',
      studentsList: [
        { id: `st_${Date.now()}_1`, registerNo: '25CS1081', name: 'Ananya Sharma', section: 'Section A', attendancePct: 95, currentCiaScorePct: 84, status: 'Enrolled' },
        { id: `st_${Date.now()}_2`, registerNo: '25CS1082', name: 'Balaji Venkatesh', section: 'Section A', attendancePct: 92, currentCiaScorePct: 78, status: 'Enrolled' },
      ],
      artifacts: {
        coCount: 6,
        coStatus: 'Approved',
        copoMatrixStatus: 'Ratified',
        blueprintsCreated: 0,
        blueprintsTarget: 2,
        ocrMarksheetsUploaded: 0,
        attainmentStatus: 'In Progress',
        attainmentPct: 0,
      },
    };

    setOfferings((prev) => [newOffering, ...prev]);
    setIsCreateModalOpen(false);
    showToast(`Course Offering ${newOffering.courseCode} created successfully.`);
  };

  const handleAddStudentToOffering = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOffering || !newStudentReg.trim() || !newStudentName.trim()) return;

    const newStd: CourseOfferingStudent = {
      id: `std_${Date.now()}`,
      registerNo: newStudentReg.trim().toUpperCase(),
      name: newStudentName.trim(),
      section: newStudentSection,
      attendancePct: 100,
      currentCiaScorePct: 0,
      status: 'Enrolled',
    };

    const updatedOffering: CourseOffering = {
      ...selectedOffering,
      studentCount: selectedOffering.studentCount + 1,
      studentsList: [newStd, ...selectedOffering.studentsList],
    };

    setOfferings((prev) => prev.map((o) => (o.id === selectedOffering.id ? updatedOffering : o)));
    setSelectedOffering(updatedOffering);
    setNewStudentReg('');
    setNewStudentName('');
    showToast(`Student ${newStd.name} enrolled in ${selectedOffering.courseCode}.`);
  };

  // Filtered List
  const filteredOfferings = offerings.filter((o) => {
    const matchesSearch =
      o.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.courseTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.coordinator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.instructors.some((i) => i.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesProg = selectedProgramme === 'all' || o.programme === selectedProgramme;
    const matchesBatch = selectedBatch === 'all' || o.batchSpan === selectedBatch;
    const matchesStatus = selectedStatus === 'all' || o.status === selectedStatus;
    return matchesSearch && matchesProg && matchesBatch && matchesStatus;
  });

  return (
    <div id="course-offerings-root" className="space-y-6 animate-fadeIn pb-16">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 border border-slate-800 text-xs font-semibold animate-slideUp">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* ========================================================== */}
      {/* 1. HEADER                                                  */}
      {/* ========================================================== */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <BookMarked className="w-4 h-4" />
              </div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">
                Course Offerings & Faculty Assignment
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">
                Live Delivery Instances
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Manage actual delivery of courses across academic programmes, batches, and terms with automated Coordinator-to-Instructor access inheritance.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Create Course Offering</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================== */}
      {/* 2. BUSINESS RULE HIGHLIGHT BANNER                          */}
      {/* ========================================================== */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-50 via-indigo-50/60 to-white border border-purple-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xs font-black text-purple-950 flex items-center gap-1.5">
              <span>Automatic Faculty Role Binding</span>
              <span className="text-[10px] bg-purple-200 text-purple-900 px-2 py-0.2 rounded font-bold">Rule Active</span>
            </h3>
            <p className="text-[11px] text-purple-900/80 mt-0.5">
              When a faculty member (e.g. <strong>Arun Kumar</strong>) is assigned as <strong>Course Coordinator</strong>, they automatically possess full <strong>Course Instructor access</strong> for the same course delivery.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-purple-900 font-semibold bg-white/80 px-3 py-1.5 rounded-xl border border-purple-100 shrink-0">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Coordinator ➔ Auto-Instructor</span>
        </div>
      </div>

      {/* ========================================================== */}
      {/* 3. FILTER BAR                                              */}
      {/* ========================================================== */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by code, title, faculty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Programme Filter */}
          <select
            value={selectedProgramme}
            onChange={(e) => setSelectedProgramme(e.target.value)}
            aria-label="Filter by Programme"
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          >
            <option value="all">All Programmes</option>
            <option value="B.Tech CSE">B.Tech CSE</option>
            <option value="B.Tech ECE">B.Tech ECE</option>
            <option value="B.Tech AI&DS">B.Tech AI&DS</option>
          </select>

          {/* Batch Filter */}
          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            aria-label="Filter by Batch"
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          >
            <option value="all">All Batches</option>
            {AVAILABLE_BATCHES.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            aria-label="Filter by Status"
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          >
            <option value="all">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* ========================================================== */}
      {/* 4. COURSE OFFERINGS TABLE                                  */}
      {/* ========================================================== */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/90 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 min-w-[200px]">Course</th>
                <th className="py-3.5 px-3 min-w-[110px]">Programme</th>
                <th className="py-3.5 px-3 min-w-[100px]">Batch</th>
                <th className="py-3.5 px-3 min-w-[140px]">Academic Year / Term</th>
                <th className="py-3.5 px-4 min-w-[170px]">Coordinator</th>
                <th className="py-3.5 px-4 min-w-[220px]">Instructor(s)</th>
                <th className="py-3.5 px-3 text-center w-24">Students</th>
                <th className="py-3.5 px-3 text-center w-24">Status</th>
                <th className="py-3.5 px-4 text-right w-44">Direct Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOfferings.map((offering) => (
                <tr
                  key={offering.id}
                  className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                  onClick={() => handleOpenDetail(offering, 'overview')}
                >
                  {/* Course */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs shrink-0">
                        {offering.courseCode.slice(0, 2)}
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 block group-hover:text-indigo-600 transition-colors">
                          {offering.courseCode} {offering.courseTitle}
                        </span>
                        <span className="text-[10px] text-slate-400">{offering.credits} Credits • CBCS R2024</span>
                      </div>
                    </div>
                  </td>

                  {/* Programme */}
                  <td className="py-3.5 px-3">
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-bold text-[11px] border border-blue-100">
                      {offering.programme}
                    </span>
                  </td>

                  {/* Batch */}
                  <td className="py-3.5 px-3 font-semibold text-slate-700">
                    {offering.batchSpan}
                  </td>

                  {/* Academic Year / Term */}
                  <td className="py-3.5 px-3">
                    <span className="font-bold text-slate-800 block">{offering.term}</span>
                    <span className="text-[10px] text-slate-400">AY {offering.academicYear}</span>
                  </td>

                  {/* Coordinator */}
                  <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-[10px] font-bold shrink-0">
                        {offering.coordinator.name.charAt(0)}
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 block leading-tight">
                          {offering.coordinator.name}
                        </span>
                        <span className="text-[10px] text-purple-700 font-semibold flex items-center gap-0.5">
                          <CheckCircle2 className="w-2.5 h-2.5" /> Coordinator + Instructor
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Instructors */}
                  <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {offering.instructors.map((inst) => (
                        <span
                          key={inst.id}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                            inst.id === offering.coordinator.id
                              ? 'bg-purple-50 text-purple-800 border-purple-200'
                              : 'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                          title={inst.id === offering.coordinator.id ? 'Coordinator with Auto-Instructor Access' : 'Course Instructor'}
                        >
                          <User className="w-2.5 h-2.5" />
                          {inst.name}
                          {inst.id === offering.coordinator.id && (
                            <span className="text-[9px] font-bold text-purple-700 ml-0.5">★ Lead</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </td>

                  {/* Students */}
                  <td className="py-3.5 px-3 text-center">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 font-bold text-xs">
                      {offering.studentCount}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-3 text-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {offering.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleOpenAssignFaculty(offering)}
                        className="px-2 py-1 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 text-[11px] font-bold transition-colors cursor-pointer border border-purple-200"
                        title="Assign Faculty"
                      >
                        Faculty
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenManageStudents(offering)}
                        className="px-2 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-bold transition-colors cursor-pointer border border-blue-200"
                        title="Manage Students"
                      >
                        Students
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenDetail(offering, 'overview')}
                        className="px-2 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1 shadow-xs"
                        title="Open Course Offering"
                      >
                        <span>Open</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ========================================================== */}
      {/* 5. COURSE OFFERING DETAIL SCREEN MODAL / DRAWER            */}
      {/* ========================================================== */}
      {selectedOffering && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end animate-fadeIn">
          <div className="bg-white w-full max-w-3xl h-full shadow-2xl flex flex-col overflow-hidden animate-slideLeft">
            {/* Drawer Header */}
            <div className="p-6 bg-slate-900 text-white flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-xs font-mono font-bold">
                    {selectedOffering.courseCode}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold">
                    {selectedOffering.status}
                  </span>
                </div>
                <h2 className="text-lg font-black text-white">
                  {selectedOffering.courseTitle}
                </h2>
                <p className="text-xs text-slate-400">
                  {selectedOffering.programmeFullName} • {selectedOffering.batchSpan} • {selectedOffering.term} ({selectedOffering.academicYear})
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOffering(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Detail Tabs */}
            <div className="flex items-center border-b border-slate-200 px-6 bg-slate-50 gap-6 text-xs font-bold">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'faculty', label: `Faculty (${selectedOffering.instructors.length})` },
                { id: 'students', label: `Students (${selectedOffering.studentCount})` },
                { id: 'artifacts', label: 'Academic Artifacts' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveDetailTab(t.id as any)}
                  className={`py-3.5 border-b-2 transition-all cursor-pointer ${
                    activeDetailTab === t.id
                      ? 'border-indigo-600 text-indigo-600'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Detail Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* --- TAB 1: OVERVIEW --- */}
              {activeDetailTab === 'overview' && (
                <div className="space-y-6">
                  {/* Quick Card Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-100 text-left">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block">
                        Course Credits
                      </span>
                      <strong className="text-xl font-black text-indigo-900 mt-1 block">
                        {selectedOffering.credits} Credits
                      </strong>
                      <span className="text-[10px] text-slate-500">L-T-P-C CBCS</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-100 text-left">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 block">
                        Coordinator
                      </span>
                      <strong className="text-sm font-black text-purple-950 mt-1 block truncate">
                        {selectedOffering.coordinator.name}
                      </strong>
                      <span className="text-[10px] text-purple-700 font-semibold">+ Instructor Access</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 text-left">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 block">
                        Enrollment
                      </span>
                      <strong className="text-xl font-black text-blue-900 mt-1 block">
                        {selectedOffering.studentCount} Students
                      </strong>
                      <span className="text-[10px] text-slate-500">Active Roster</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100 text-left">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 block">
                        CO Attainment
                      </span>
                      <strong className="text-xl font-black text-emerald-900 mt-1 block">
                        {selectedOffering.artifacts.attainmentPct}%
                      </strong>
                      <span className="text-[10px] text-emerald-700 font-semibold">{selectedOffering.artifacts.attainmentStatus}</span>
                    </div>
                  </div>

                  {/* Business Rule Visual Card */}
                  <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200 text-xs space-y-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-purple-700 shrink-0" />
                      <h4 className="font-bold text-purple-950">
                        Course Coordinator Dual Access Model
                      </h4>
                    </div>
                    <p className="text-purple-900/90 leading-relaxed">
                      <strong>{selectedOffering.coordinator.name}</strong> is assigned as Coordinator and has automatically received Course Instructor privileges for <strong>{selectedOffering.courseCode} ({selectedOffering.term})</strong>. No secondary instructor profile is required.
                    </p>
                  </div>

                  {/* Delivery Parameters */}
                  <div className="border border-slate-200 rounded-xl p-4 space-y-3">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Academic Offering Metadata
                    </h4>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-slate-400 block text-[11px]">Academic Programme</span>
                        <strong className="text-slate-800">{selectedOffering.programmeFullName}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[11px]">Enrolled Batch</span>
                        <strong className="text-slate-800">{selectedOffering.batchSpan}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[11px]">Term & Semester</span>
                        <strong className="text-slate-800">{selectedOffering.term}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[11px]">Academic Session</span>
                        <strong className="text-slate-800">{selectedOffering.academicYear}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Quick CTAs */}
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => handleOpenAssignFaculty(selectedOffering)}
                      className="p-3 rounded-xl border border-purple-200 bg-purple-50/60 hover:bg-purple-100 text-purple-900 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>Assign Faculty</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenManageStudents(selectedOffering)}
                      className="p-3 rounded-xl border border-blue-200 bg-blue-50/60 hover:bg-blue-100 text-blue-900 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <Users className="w-4 h-4" />
                      <span>Manage Students</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedOffering(null);
                        onSelectRole?.('course_coordinator');
                      }}
                      className="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Course</span>
                    </button>
                  </div>
                </div>
              )}

              {/* --- TAB 2: FACULTY --- */}
              {activeDetailTab === 'faculty' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-900">
                      Assigned Faculty & Section Handlers
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleOpenAssignFaculty(selectedOffering)}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Faculty Allocation</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {/* Coordinator Card */}
                    <div className="p-4 rounded-xl border-2 border-purple-200 bg-purple-50/40 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                            {selectedOffering.coordinator.name.charAt(0)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-slate-900">
                                {selectedOffering.coordinator.name}
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-black border border-purple-200">
                                Course Coordinator
                              </span>
                            </div>
                            <span className="text-xs text-slate-500">
                              {selectedOffering.coordinator.email} • {selectedOffering.coordinator.employeeCode}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-purple-200/80 flex items-center justify-between text-xs text-purple-900">
                        <span className="font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Includes Instructor access for same course
                        </span>
                        <span className="font-medium bg-white px-2 py-0.5 rounded border border-purple-100">
                          Handling: Section A
                        </span>
                      </div>
                    </div>

                    {/* Additional Instructors */}
                    {selectedOffering.instructors
                      .filter((i) => i.id !== selectedOffering.coordinator.id)
                      .map((instructor) => (
                        <div
                          key={instructor.id}
                          className="p-4 rounded-xl border border-slate-200 bg-white space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                                {instructor.name.charAt(0)}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-sm text-slate-900">
                                    {instructor.name}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-200">
                                    Course Instructor
                                  </span>
                                </div>
                                <span className="text-xs text-slate-500">
                                  {instructor.email} • {instructor.employeeCode}
                                </span>
                              </div>
                            </div>

                            <span className="text-xs font-medium text-slate-600 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                              Handling: Section B
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* --- TAB 3: STUDENTS --- */}
              {activeDetailTab === 'students' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xs font-bold text-slate-900">
                        Enrolled Cohort Roster ({selectedOffering.studentCount} Total)
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Students eligible for Continuous Internal Assessments (CIA) & OCR marksheets.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenManageStudents(selectedOffering)}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Enroll Student</span>
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                          <th className="py-2.5 px-3">Register No</th>
                          <th className="py-2.5 px-3">Student Name</th>
                          <th className="py-2.5 px-2 text-center">Section</th>
                          <th className="py-2.5 px-2 text-center">Attendance</th>
                          <th className="py-2.5 px-2 text-center">CIA Progress</th>
                          <th className="py-2.5 px-3 text-center">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {selectedOffering.studentsList.map((std) => (
                          <tr key={std.id} className="hover:bg-slate-50/70">
                            <td className="py-2.5 px-3 font-mono font-bold text-indigo-700">
                              {std.registerNo}
                            </td>
                            <td className="py-2.5 px-3 font-bold text-slate-900">{std.name}</td>
                            <td className="py-2.5 px-2 text-center">
                              <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold text-[10px]">
                                {std.section}
                              </span>
                            </td>
                            <td className="py-2.5 px-2 text-center font-bold text-slate-700">
                              {std.attendancePct}%
                            </td>
                            <td className="py-2.5 px-2 text-center">
                              <span className="font-bold text-emerald-700">{std.currentCiaScorePct}%</span>
                            </td>
                            <td className="py-2.5 px-3 text-center">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                {std.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* --- TAB 4: ACADEMIC ARTIFACTS SUMMARY --- */}
              {activeDetailTab === 'artifacts' && (
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-900">
                    OBE Course Delivery Artifacts Summary
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700">Course Outcomes (CO)</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {selectedOffering.artifacts.coStatus}
                        </span>
                      </div>
                      <strong className="text-base font-black text-slate-900">
                        {selectedOffering.artifacts.coCount} Course Outcomes Defined
                      </strong>
                      <p className="text-[11px] text-slate-500">
                        Mapped to Bloom’s Cognitive Levels K1 to K6 with syllabus alignment.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700">CO-PO Articulation Matrix</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {selectedOffering.artifacts.copoMatrixStatus}
                        </span>
                      </div>
                      <strong className="text-base font-black text-slate-900">
                        PO1–PO12 + PSO1–PSO2 Mapped
                      </strong>
                      <p className="text-[11px] text-slate-500">
                        Correlation weights and AI pedagogical rationales validated.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700">Bloom’s Question Blueprints</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
                          {selectedOffering.artifacts.blueprintsCreated} of {selectedOffering.artifacts.blueprintsTarget} Completed
                        </span>
                      </div>
                      <strong className="text-base font-black text-slate-900">
                        CIA 1 & CIA 2 Question Papers
                      </strong>
                      <p className="text-[11px] text-slate-500">
                        Standardized question tags aligned to course syllabus.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700">OCR Marksheet Processing</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                          {selectedOffering.artifacts.ocrMarksheetsUploaded} Sheets
                        </span>
                      </div>
                      <strong className="text-base font-black text-slate-900">
                        Continuous Internal Evaluation
                      </strong>
                      <p className="text-[11px] text-slate-500">
                        High-confidence AI mark extraction feeding attainment calculation.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Offering ID: <code className="font-mono text-slate-700">{selectedOffering.id}</code>
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedOffering(null)}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedOffering(null);
                    onSelectRole?.('course_coordinator');
                  }}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <span>Open in Course Coordinator Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* 6. MODAL: CREATE COURSE OFFERING FLOW                      */}
      {/* ========================================================== */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full p-6 shadow-2xl space-y-5 animate-scaleUp">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-900">
                  Create Course Offering
                </h3>
                <p className="text-xs text-slate-500">
                  Configure delivery instance for an academic course offering with faculty bindings.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateOffering} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {/* Programme */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Academic Programme *
                  </label>
                  <select
                    value={newOfferingData.programme}
                    onChange={(e) => setNewOfferingData({ ...newOfferingData, programme: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="B.Tech CSE">B.Tech Computer Science & Engg</option>
                    <option value="B.Tech ECE">B.Tech Electronics & Comm Engg</option>
                    <option value="B.Tech AI&DS">B.Tech Artificial Intelligence & Data Science</option>
                  </select>
                </div>

                {/* Batch */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Academic Batch *
                  </label>
                  <select
                    value={newOfferingData.batchSpan}
                    onChange={(e) => setNewOfferingData({ ...newOfferingData, batchSpan: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500"
                  >
                    {AVAILABLE_BATCHES.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Academic Year */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Academic Year *
                  </label>
                  <input
                    type="text"
                    value={newOfferingData.academicYear}
                    onChange={(e) => setNewOfferingData({ ...newOfferingData, academicYear: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500"
                    placeholder="2026–27"
                  />
                </div>

                {/* Term */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Academic Term / Semester *
                  </label>
                  <select
                    value={newOfferingData.term}
                    onChange={(e) => setNewOfferingData({ ...newOfferingData, term: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500"
                  >
                    {AVAILABLE_TERMS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Course Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Target Course Catalog Item *
                </label>
                <select
                  value={newOfferingData.courseCode}
                  onChange={(e) => setNewOfferingData({ ...newOfferingData, courseCode: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500 font-semibold"
                >
                  {AVAILABLE_COURSES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} - {c.title} ({c.credits} Credits)
                    </option>
                  ))}
                </select>
              </div>

              {/* Coordinator Assignment */}
              <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-200 space-y-2">
                <label className="block text-xs font-black text-purple-950">
                  Assigned Course Coordinator *
                </label>
                <select
                  value={newOfferingData.coordinatorId}
                  onChange={(e) => setNewOfferingData({ ...newOfferingData, coordinatorId: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-purple-300 rounded-xl text-xs text-purple-950 font-bold focus:ring-2 focus:ring-purple-500"
                >
                  {FACULTY_POOL.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.employeeCode})
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-purple-900 flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>
                    <strong>{FACULTY_POOL.find((f) => f.id === newOfferingData.coordinatorId)?.name}</strong> will automatically receive Instructor access for this course.
                  </span>
                </p>
              </div>

              {/* Instructors Multi-select */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Additional Course Instructor(s)
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto p-2 bg-slate-50 border border-slate-200 rounded-xl">
                  {FACULTY_POOL.map((f) => {
                    const isCoord = f.id === newOfferingData.coordinatorId;
                    const isChecked = isCoord || newOfferingData.instructorIds.includes(f.id);

                    return (
                      <label
                        key={f.id}
                        className={`flex items-center gap-2 p-1.5 rounded-lg text-xs cursor-pointer ${
                          isCoord ? 'bg-purple-100/70 text-purple-900 font-bold' : 'hover:bg-slate-200/60 text-slate-800'
                        }`}
                      >
                        <input
                          type="checkbox"
                          disabled={isCoord}
                          checked={isChecked}
                          onChange={(e) => {
                            if (isCoord) return;
                            if (e.target.checked) {
                              setNewOfferingData({
                                ...newOfferingData,
                                instructorIds: [...newOfferingData.instructorIds, f.id],
                              });
                            } else {
                              setNewOfferingData({
                                ...newOfferingData,
                                instructorIds: newOfferingData.instructorIds.filter((id) => id !== f.id),
                              });
                            }
                          }}
                          className="rounded text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="truncate">
                          {f.name} {isCoord && '★'}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Initial Student Intake */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Enrolled Students Count
                </label>
                <input
                  type="number"
                  min="1"
                  max="200"
                  value={newOfferingData.studentCount}
                  onChange={(e) => setNewOfferingData({ ...newOfferingData, studentCount: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors"
                >
                  Create Offering
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* 7. MODAL: ASSIGN FACULTY MODAL                             */}
      {/* ========================================================== */}
      {isAssignFacultyModalOpen && selectedOffering && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 shadow-2xl space-y-5 animate-scaleUp">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-900">
                  Assign Faculty — {selectedOffering.courseCode}
                </h3>
                <p className="text-xs text-slate-500">
                  {selectedOffering.courseTitle} ({selectedOffering.term} • {selectedOffering.batchSpan})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAssignFacultyModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveFacultyAssignment} className="space-y-4">
              {/* Coordinator */}
              <div className="p-3.5 rounded-xl bg-purple-50/80 border border-purple-200 space-y-2">
                <label className="block text-xs font-black text-purple-950">
                  Course Coordinator *
                </label>
                <select
                  value={assignedCoordinatorId}
                  onChange={(e) => setAssignedCoordinatorId(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-purple-300 rounded-xl text-xs text-purple-950 font-bold focus:ring-2 focus:ring-purple-500"
                >
                  {FACULTY_POOL.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.employeeCode})
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-purple-900 flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>
                    Coordinator automatically retains Instructor privileges for continuous assessments.
                  </span>
                </p>
              </div>

              {/* Instructors */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Section Instructors
                </label>
                <div className="space-y-2 max-h-48 overflow-y-auto p-2 bg-slate-50 border border-slate-200 rounded-xl">
                  {FACULTY_POOL.map((f) => {
                    const isCoord = f.id === assignedCoordinatorId;
                    const isChecked = isCoord || assignedInstructorIds.includes(f.id);

                    return (
                      <label
                        key={f.id}
                        className={`flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer ${
                          isCoord ? 'bg-purple-100 text-purple-950 font-bold' : 'hover:bg-slate-200/60 text-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            disabled={isCoord}
                            checked={isChecked}
                            onChange={(e) => {
                              if (isCoord) return;
                              if (e.target.checked) {
                                setAssignedInstructorIds([...assignedInstructorIds, f.id]);
                              } else {
                                setAssignedInstructorIds(assignedInstructorIds.filter((id) => id !== f.id));
                              }
                            }}
                            className="rounded text-indigo-600 focus:ring-indigo-500"
                          />
                          <span>{f.name}</span>
                        </div>
                        <span className="text-[10px] text-slate-500">
                          {isCoord ? 'Coordinator (Auto)' : f.employeeCode}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAssignFacultyModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-xs transition-colors"
                >
                  Save Assignments
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* 8. MODAL: MANAGE STUDENTS                                  */}
      {/* ========================================================== */}
      {isManageStudentsModalOpen && selectedOffering && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full p-6 shadow-2xl space-y-5 animate-scaleUp">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-900">
                  Manage Students — {selectedOffering.courseCode}
                </h3>
                <p className="text-xs text-slate-500">
                  Enroll or update student roster for {selectedOffering.courseTitle} ({selectedOffering.term})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsManageStudentsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Add Form */}
            <form onSubmit={handleAddStudentToOffering} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <h4 className="text-xs font-bold text-slate-800">Quick Enroll Student</h4>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="Register No (e.g. 25CS1050)"
                  value={newStudentReg}
                  onChange={(e) => setNewStudentReg(e.target.value)}
                  className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                  required
                />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                  required
                />
                <select
                  value={newStudentSection}
                  onChange={(e) => setNewStudentSection(e.target.value)}
                  className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                >
                  <option value="Section A">Section A</option>
                  <option value="Section B">Section B</option>
                  <option value="Section C">Section C</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                + Add Student to Offering
              </button>
            </form>

            {/* Current Enrolled List */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                <span>Enrolled Students ({selectedOffering.studentsList.length})</span>
              </div>
              <div className="max-h-48 overflow-y-auto border border-slate-200 rounded-xl divide-y divide-slate-100">
                {selectedOffering.studentsList.map((st) => (
                  <div key={st.id} className="p-2.5 flex items-center justify-between text-xs bg-white">
                    <div>
                      <span className="font-mono font-bold text-indigo-700 mr-2">{st.registerNo}</span>
                      <span className="font-bold text-slate-800">{st.name}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-semibold">
                      {st.section}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setIsManageStudentsModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

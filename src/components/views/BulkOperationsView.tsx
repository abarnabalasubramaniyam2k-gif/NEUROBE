import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  FileSpreadsheet,
  Download,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RefreshCw,
  ArrowRight,
  FileText,
  Users,
  BookOpen,
  Filter,
  Search,
  Check,
  X,
  Clock,
  Sparkles,
  ShieldAlert,
  Layers,
  ChevronRight,
  HelpCircle,
  Eye,
  FileCheck2,
  Trash2,
  RotateCcw,
  Info
} from 'lucide-react';
import {
  BulkRowValidationError,
  DuplicateUserError,
  InvalidFileUploadState,
} from '../common/systemStates';

export type BulkTab = 'users' | 'courses';

export type ProgressState =
  | 'idle'
  | 'uploading'
  | 'validating'
  | 'ready_to_import'
  | 'importing'
  | 'completed'
  | 'failed';

export type ValidationStatus = 'Valid' | 'Warning' | 'Error';

export interface UserImportRow {
  rowNum: number;
  email: string;
  registerNumber: string;
  firstName: string;
  lastName?: string;
  programme: string;
  department: string;
  batch: string;
  status: ValidationStatus;
  field?: string;
  invalidValue?: string;
  issue?: string;
  suggestedCorrection?: string;
}

export interface CourseImportRow {
  rowNum: number;
  courseCode: string;
  courseTitle: string;
  l: number;
  t: number;
  p: number;
  credits: number;
  department: string;
  semester: string;
  regulation: string;
  isDuplicate: boolean;
  status: ValidationStatus;
  field?: string;
  invalidValue?: string;
  issue?: string;
  suggestedCorrection?: string;
}

// Sample initial data for User Import Simulation
const SAMPLE_USER_ROWS: UserImportRow[] = [
  {
    rowNum: 1,
    email: 'kavitha.m@vetri.edu.in',
    registerNumber: '25CS1051',
    firstName: 'Kavitha',
    lastName: 'Murugan',
    programme: 'B.Tech CSE',
    department: 'CSE',
    batch: '2025–2029',
    status: 'Valid',
  },
  {
    rowNum: 2,
    email: 'raghav.ramesh_invalid',
    registerNumber: '25CS1052',
    firstName: 'Raghav',
    lastName: 'Ramesh',
    programme: 'B.Tech CSE',
    department: 'CSE',
    batch: '2025–2029',
    status: 'Error',
    field: 'Email',
    invalidValue: 'raghav.ramesh_invalid',
    issue: 'Invalid email domain formatting; missing "@" and institution domain',
    suggestedCorrection: 'Change to raghav.ramesh@vetri.edu.in',
  },
  {
    rowNum: 3,
    email: 'surya.v@vetri.edu.in',
    registerNumber: '25CS1051', // Duplicate Register Number
    firstName: 'Surya',
    lastName: 'Varman',
    programme: 'B.Tech CSE',
    department: 'CSE',
    batch: '2025–2029',
    status: 'Error',
    field: 'Register Number',
    invalidValue: '25CS1051',
    issue: 'Duplicate register number. Already allocated in Row 1',
    suggestedCorrection: 'Assign unique register number, e.g., 25CS1053',
  },
  {
    rowNum: 4,
    email: 'anitha.s@vetri.edu.in',
    registerNumber: '25EC1021',
    firstName: 'Anitha',
    lastName: '',
    programme: 'B.Tech ECE',
    department: 'ECE',
    batch: '2025–2029',
    status: 'Valid', // Last name optional
  },
  {
    rowNum: 5,
    email: 'arvind.kumar@vetri.edu.in',
    registerNumber: '25AD1011',
    firstName: '', // Missing required First Name
    lastName: 'Kumar',
    programme: 'B.Tech AI&DS',
    department: 'AI&DS',
    batch: '2025–2029',
    status: 'Error',
    field: 'First Name',
    invalidValue: '(empty)',
    issue: 'First Name is a strictly required field',
    suggestedCorrection: 'Provide student first name (e.g. Arvind)',
  },
  {
    rowNum: 6,
    email: 'meera.n@vetri.edu.in',
    registerNumber: '24CS1090',
    firstName: 'Meera',
    lastName: 'Natarajan',
    programme: 'B.Tech Mechanical', // Mismatch dept
    department: 'CSE',
    batch: '2024–2028',
    status: 'Warning',
    field: 'Programme',
    invalidValue: 'B.Tech Mechanical',
    issue: 'Programme does not belong to selected CSE department',
    suggestedCorrection: 'Update programme to B.Tech CSE or department to MECH',
  },
  {
    rowNum: 7,
    email: 'harish.k@vetri.edu.in',
    registerNumber: '25CS1055',
    firstName: 'Harish',
    lastName: 'Kalyan',
    programme: 'B.Tech CSE',
    department: 'CSE',
    batch: '2025–2029',
    status: 'Valid',
  },
  {
    rowNum: 8,
    email: 'divya.p@vetri.edu.in',
    registerNumber: '25CS1056',
    firstName: 'Divya',
    lastName: 'Prakash',
    programme: 'B.Tech CSE',
    department: 'CSE',
    batch: '2025-29', // Non standard batch syntax
    status: 'Warning',
    field: 'Batch',
    invalidValue: '2025-29',
    issue: 'Batch format uses short dash. Standard is "2025–2029"',
    suggestedCorrection: 'Auto-normalizing to "2025–2029"',
  },
];

// Sample initial data for Course Import Simulation
const SAMPLE_COURSE_ROWS: CourseImportRow[] = [
  {
    rowNum: 1,
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    l: 3,
    t: 0,
    p: 2,
    credits: 4,
    department: 'CSE',
    semester: 'Semester 3',
    regulation: 'R2024 CBCS',
    isDuplicate: true,
    status: 'Error',
    field: 'Course Code',
    invalidValue: 'CS301',
    issue: 'Duplicate course code: CS301 already exists in institutional Master Catalog',
    suggestedCorrection: 'Use unique course code or edit existing catalog item',
  },
  {
    rowNum: 2,
    courseCode: 'CS305',
    courseTitle: 'Design and Analysis of Algorithms',
    l: 3,
    t: 1,
    p: 0,
    credits: 4,
    department: 'CSE',
    semester: 'Semester 4',
    regulation: 'R2024 CBCS',
    isDuplicate: false,
    status: 'Valid',
  },
  {
    rowNum: 3,
    courseCode: 'CS306',
    courseTitle: 'Theory of Computation',
    l: 3,
    t: 0,
    p: 0,
    credits: 3,
    department: 'CSE',
    semester: 'Semester 4',
    regulation: 'R2024 CBCS',
    isDuplicate: false,
    status: 'Valid',
  },
  {
    rowNum: 4,
    courseCode: 'CS307',
    courseTitle: 'Object Oriented Software Engineering',
    l: 3,
    t: 0,
    p: 2,
    credits: 3, // Math mismatch (3+0+2/2 = 4 != 3)
    department: 'CSE',
    semester: 'Semester 4',
    regulation: 'R2024 CBCS',
    isDuplicate: false,
    status: 'Warning',
    field: 'Credits',
    invalidValue: '3',
    issue: 'Calculated credits from L(3)-T(0)-P(2) is 4.0, but row specifies 3.0',
    suggestedCorrection: 'Update credits to 4.0 or adjust Practical contact hours to 0',
  },
  {
    rowNum: 5,
    courseCode: 'EC205',
    courseTitle: 'Microprocessors and Microcontrollers',
    l: 3,
    t: 0,
    p: 2,
    credits: 4,
    department: 'ECE',
    semester: 'Semester 4',
    regulation: 'R2024 CBCS',
    isDuplicate: false,
    status: 'Valid',
  },
  {
    rowNum: 6,
    courseCode: 'AI201',
    courseTitle: 'Deep Learning and Neural Networks',
    l: 3,
    t: 0,
    p: 2,
    credits: 4,
    department: 'AI&DS',
    semester: 'Semester 5',
    regulation: 'R2024 CBCS',
    isDuplicate: false,
    status: 'Valid',
  },
  {
    rowNum: 7,
    courseCode: 'CS305', // Duplicate in file with Row 2
    courseTitle: 'Advanced Algorithms Lab',
    l: 0,
    t: 0,
    p: 4,
    credits: 2,
    department: 'CSE',
    semester: 'Semester 4',
    regulation: 'R2024 CBCS',
    isDuplicate: true,
    status: 'Error',
    field: 'Course Code',
    invalidValue: 'CS305',
    issue: 'Duplicate Course Code inside the same upload file (Conflicts with Row 2)',
    suggestedCorrection: 'Assign unique code like CS305P or CS308',
  },
];

interface BulkOperationsViewProps {
  initialTab?: BulkTab;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const BulkOperationsView: React.FC<BulkOperationsViewProps> = ({
  initialTab = 'users',
  onTriggerAiJob,
}) => {
  const [activeTab, setActiveTab] = useState<BulkTab>(initialTab);

  // USER IMPORT STATES
  const [userProgressState, setUserProgressState] = useState<ProgressState>('idle');
  const [userUploadPercent, setUserUploadPercent] = useState<number>(0);
  const [userFileName, setUserFileName] = useState<string | null>(null);
  const [userFileSize, setUserFileSize] = useState<string | null>(null);
  const [userRows, setUserRows] = useState<UserImportRow[]>([]);
  const [userStatusFilter, setUserStatusFilter] = useState<'all' | 'Valid' | 'Warning' | 'Error'>('all');
  const [userSearchTerm, setUserSearchTerm] = useState('');
  const [userSkipErrors, setUserSkipErrors] = useState(true);

  // COURSE IMPORT STATES
  const [courseProgressState, setCourseProgressState] = useState<ProgressState>('idle');
  const [courseUploadPercent, setCourseUploadPercent] = useState<number>(0);
  const [courseFileName, setCourseFileName] = useState<string | null>(null);
  const [courseFileSize, setCourseFileSize] = useState<string | null>(null);
  const [courseRows, setCourseRows] = useState<CourseImportRow[]>([]);
  const [courseStatusFilter, setCourseStatusFilter] = useState<'all' | 'Valid' | 'Warning' | 'Error'>('all');
  const [courseSearchTerm, setCourseSearchTerm] = useState('');
  const [courseSkipDuplicates, setCourseSkipDuplicates] = useState(true);

  // Diagnostic Detail States
  const [selectedUserErrorRow, setSelectedUserErrorRow] = useState<UserImportRow | null>(null);
  const [selectedCourseErrorRow, setSelectedCourseErrorRow] = useState<CourseImportRow | null>(null);
  const [fileRejection, setFileRejection] = useState<{
    fileName: string;
    sizeFormatted: string;
    reason: 'unsupported_extension' | 'size_exceeded';
  } | null>(null);

  // General Toast Feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const userFileInputRef = useRef<HTMLInputElement>(null);
  const courseFileInputRef = useRef<HTMLInputElement>(null);

  // =========================================================================
  // DOWNLOAD TEMPLATES (REAL CSV GENERATION)
  // =========================================================================
  const handleDownloadUserTemplate = () => {
    const headers = ['Email', 'Register Number', 'First Name', 'Last Name', 'Programme', 'Department', 'Batch'];
    const sampleRows = [
      ['kavitha.m@vetri.edu.in', '25CS1051', 'Kavitha', 'Murugan', 'B.Tech CSE', 'CSE', '2025–2029'],
      ['surya.v@vetri.edu.in', '25CS1052', 'Surya', 'Varman', 'B.Tech CSE', 'CSE', '2025–2029'],
      ['anitha.s@vetri.edu.in', '25EC1021', 'Anitha', '', 'B.Tech ECE', 'ECE', '2025–2029'],
    ];

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...sampleRows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'Vetri_ERP_User_Import_Template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloaded User Import Template (CSV). Fill and upload.');
  };

  const handleDownloadCourseTemplate = () => {
    const headers = ['Course Code', 'Course Title', 'L', 'T', 'P', 'Credits', 'Department', 'Semester', 'Regulation'];
    const sampleRows = [
      ['CS305', 'Design and Analysis of Algorithms', '3', '1', '0', '4', 'CSE', 'Semester 4', 'R2024 CBCS'],
      ['CS306', 'Theory of Computation', '3', '0', '0', '3', 'CSE', 'Semester 4', 'R2024 CBCS'],
      ['CS307', 'Object Oriented Software Engineering', '3', '0', '2', '4', 'CSE', 'Semester 4', 'R2024 CBCS'],
      ['EC205', 'Microprocessors and Microcontrollers', '3', '0', '2', '4', 'ECE', 'Semester 4', 'R2024 CBCS'],
    ];

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...sampleRows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'Vetri_ERP_Course_Catalog_Template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloaded Course Catalog Template (CSV). Fill and upload.');
  };

  // =========================================================================
  // DOWNLOAD ERROR REPORTS
  // =========================================================================
  const handleDownloadUserErrorReport = () => {
    const errorRows = userRows.filter((r) => r.status === 'Error' || r.status === 'Warning');
    if (errorRows.length === 0) {
      showToast('No errors or warnings to export in current dataset.');
      return;
    }

    const headers = ['Row Number', 'Status', 'Field', 'Invalid Value', 'Issue Identified', 'Suggested Correction', 'Original Email', 'Register Number'];
    const csvRows = errorRows.map((r) => [
      `Row ${r.rowNum}`,
      r.status,
      `"${r.field || ''}"`,
      `"${r.invalidValue || ''}"`,
      `"${r.issue || ''}"`,
      `"${r.suggestedCorrection || ''}"`,
      `"${r.email}"`,
      `"${r.registerNumber}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...csvRows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'User_Import_Validation_Error_Report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Exported User Validation Error Report.');
  };

  const handleDownloadCourseErrorReport = () => {
    const errorRows = courseRows.filter((r) => r.status === 'Error' || r.status === 'Warning');
    if (errorRows.length === 0) {
      showToast('No duplicate or invalid course rows to export.');
      return;
    }

    const headers = ['Row Number', 'Status', 'Course Code', 'Course Title', 'Issue Identified', 'Suggested Correction', 'Is Duplicate In Catalog'];
    const csvRows = errorRows.map((r) => [
      `Row ${r.rowNum}`,
      r.status,
      `"${r.courseCode}"`,
      `"${r.courseTitle}"`,
      `"${r.issue || ''}"`,
      `"${r.suggestedCorrection || ''}"`,
      r.isDuplicate ? 'YES' : 'NO',
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...csvRows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'Course_Import_Validation_Error_Report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Exported Course Validation Error Report.');
  };

  // =========================================================================
  // USER IMPORT WORKFLOW
  // =========================================================================
  const handleSimulateUserUpload = (fileName = 'Vetri_Enrolled_Students_Batch2025.xlsx', size = '48.2 KB') => {
    setUserFileName(fileName);
    setUserFileSize(size);
    setUserProgressState('uploading');
    setUserUploadPercent(0);

    // Step 1: Uploading Simulation
    const interval = setInterval(() => {
      setUserUploadPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Step 2: Validating Simulation
          setUserProgressState('validating');
          setTimeout(() => {
            setUserRows(SAMPLE_USER_ROWS);
            setUserProgressState('ready_to_import');
            showToast('User batch validation complete: 8 rows parsed.');
          }, 900);
          return 100;
        }
        return prev + 25;
      });
    }, 150);
  };

  const handleCommitUserImport = () => {
    setUserProgressState('importing');
    setTimeout(() => {
      setUserProgressState('completed');
      const validCount = userRows.filter((r) => r.status === 'Valid' || (userSkipErrors && r.status === 'Warning')).length;
      showToast(`Successfully committed import of ${validCount} user records into ERP.`);
      onTriggerAiJob?.('User Bulk Synchronization', 'bulk_operations');
    }, 1200);
  };

  const handleResetUserImport = () => {
    setUserProgressState('idle');
    setUserUploadPercent(0);
    setUserFileName(null);
    setUserFileSize(null);
    setUserRows([]);
  };

  const handleApplyUserRowCorrection = (rowNum: number, correctedValue: string) => {
    setUserRows((prev) =>
      prev.map((r) => {
        if (r.rowNum === rowNum) {
          return {
            ...r,
            status: 'Valid',
            email: r.field === 'Email' ? correctedValue : r.email,
            registerNumber: r.field === 'Register Number' ? correctedValue : r.registerNumber,
            batch: r.field === 'Batch' ? correctedValue : r.batch,
            programme: r.field === 'Programme' ? correctedValue : r.programme,
            issue: undefined,
            invalidValue: undefined,
            suggestedCorrection: undefined,
          };
        }
        return r;
      })
    );
    setSelectedUserErrorRow(null);
    showToast(`Applied correction to Row #${rowNum}. Row is now Valid.`);
  };

  const handleDiscardUserRow = (rowNum: number) => {
    setUserRows((prev) => prev.filter((r) => r.rowNum !== rowNum));
    setSelectedUserErrorRow(null);
    showToast(`Row #${rowNum} discarded from import queue.`);
  };

  const handleSimulateInvalidFileUpload = (type: 'size' | 'extension') => {
    if (type === 'size') {
      setFileRejection({
        fileName: 'Institutional_Student_Records_2026_FullArchive.zip',
        sizeFormatted: '38.4 MB',
        reason: 'size_exceeded',
      });
    } else {
      setFileRejection({
        fileName: 'Student_Roster_Batch_2026.exe',
        sizeFormatted: '12.1 MB',
        reason: 'unsupported_extension',
      });
    }
  };

  // =========================================================================
  // COURSE IMPORT WORKFLOW
  // =========================================================================
  const handleSimulateCourseUpload = (fileName = 'R2024_UG_Course_Catalog_Master.csv', size = '34.6 KB') => {
    setCourseFileName(fileName);
    setCourseFileSize(size);
    setCourseProgressState('uploading');
    setCourseUploadPercent(0);

    // Step 1: Uploading Simulation
    const interval = setInterval(() => {
      setCourseUploadPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Step 2: Dry Run Validation
          setCourseProgressState('validating');
          setTimeout(() => {
            setCourseRows(SAMPLE_COURSE_ROWS);
            setCourseProgressState('ready_to_import');
            showToast('Dry run validation complete: Duplicates and L-T-P-C verified.');
          }, 950);
          return 100;
        }
        return prev + 25;
      });
    }, 150);
  };

  const handleCommitCourseImport = () => {
    setCourseProgressState('importing');
    setTimeout(() => {
      setCourseProgressState('completed');
      const validCount = courseRows.filter((r) => r.status === 'Valid' || (courseSkipDuplicates && r.status === 'Warning')).length;
      showToast(`Successfully committed import of ${validCount} course catalog items.`);
      onTriggerAiJob?.('Course Catalog Bulk Ingestion', 'bulk_operations');
    }, 1200);
  };

  const handleResetCourseImport = () => {
    setCourseProgressState('idle');
    setCourseUploadPercent(0);
    setCourseFileName(null);
    setCourseFileSize(null);
    setCourseRows([]);
  };

  // =========================================================================
  // FILTERING LOGIC
  // =========================================================================
  const filteredUserRows = userRows.filter((r) => {
    const matchesStatus = userStatusFilter === 'all' || r.status === userStatusFilter;
    const matchesSearch =
      r.email.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
      r.registerNumber.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
      r.firstName.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
      (r.lastName && r.lastName.toLowerCase().includes(userSearchTerm.toLowerCase())) ||
      r.department.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
      (r.issue && r.issue.toLowerCase().includes(userSearchTerm.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const userStats = {
    total: userRows.length,
    valid: userRows.filter((r) => r.status === 'Valid').length,
    warning: userRows.filter((r) => r.status === 'Warning').length,
    error: userRows.filter((r) => r.status === 'Error').length,
  };

  const filteredCourseRows = courseRows.filter((r) => {
    const matchesStatus = courseStatusFilter === 'all' || r.status === courseStatusFilter;
    const matchesSearch =
      r.courseCode.toLowerCase().includes(courseSearchTerm.toLowerCase()) ||
      r.courseTitle.toLowerCase().includes(courseSearchTerm.toLowerCase()) ||
      r.department.toLowerCase().includes(courseSearchTerm.toLowerCase()) ||
      (r.issue && r.issue.toLowerCase().includes(courseSearchTerm.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const courseStats = {
    total: courseRows.length,
    valid: courseRows.filter((r) => r.status === 'Valid').length,
    warning: courseRows.filter((r) => r.status === 'Warning').length,
    error: courseRows.filter((r) => r.status === 'Error').length,
    duplicates: courseRows.filter((r) => r.isDuplicate).length,
  };

  // Render Pipeline Progress Header
  const renderProgressStepper = (state: ProgressState, percent: number) => {
    const steps: { key: ProgressState; label: string; sub: string }[] = [
      { key: 'uploading', label: 'Uploading', sub: 'Parsing Excel / CSV' },
      { key: 'validating', label: 'Dry Run Validating', sub: 'Schema & Duplicate Checks' },
      { key: 'ready_to_import', label: 'Ready to Import', sub: 'Review & Resolution' },
      { key: 'completed', label: 'Completed', sub: 'Committed to Database' },
    ];

    const getStepState = (stepKey: ProgressState) => {
      if (state === 'idle') return 'pending';
      if (state === 'failed') return stepKey === 'validating' ? 'failed' : 'pending';

      const order: ProgressState[] = ['idle', 'uploading', 'validating', 'ready_to_import', 'importing', 'completed'];
      const currentIndex = order.indexOf(state);
      const stepIndex = order.indexOf(stepKey);

      if (state === 'importing' && stepKey === 'ready_to_import') return 'current';
      if (stepIndex < currentIndex) return 'completed';
      if (stepIndex === currentIndex) return 'current';
      return 'pending';
    };

    return (
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Bulk Execution Pipeline State
            </span>
          </div>

          <div className="flex items-center gap-2">
            {state === 'uploading' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 animate-pulse">
                <RefreshCw className="w-3 h-3 animate-spin" /> Uploading ({percent}%)
              </span>
            )}
            {state === 'validating' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 animate-pulse">
                <Sparkles className="w-3 h-3 animate-spin" /> Running Dry Run Rules...
              </span>
            )}
            {state === 'ready_to_import' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                <CheckCircle2 className="w-3 h-3 text-indigo-600" /> Ready to Commit
              </span>
            )}
            {state === 'importing' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200 animate-pulse">
                <RefreshCw className="w-3 h-3 animate-spin" /> Ingesting to DB...
              </span>
            )}
            {state === 'completed' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Import Successfully Committed
              </span>
            )}
            {state === 'failed' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                <XCircle className="w-3 h-3 text-rose-600" /> Pipeline Failed
              </span>
            )}
            {state === 'idle' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                Awaiting Upload
              </span>
            )}
          </div>
        </div>

        {/* Progress Step Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-1">
          {steps.map((s, idx) => {
            const stepState = getStepState(s.key);
            return (
              <div
                key={s.key}
                className={`p-3 rounded-xl border transition-all ${
                  stepState === 'completed'
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                    : stepState === 'current'
                    ? 'bg-indigo-50/80 border-indigo-300 ring-2 ring-indigo-500/20 text-indigo-950'
                    : stepState === 'failed'
                    ? 'bg-rose-50 border-rose-300 text-rose-950'
                    : 'bg-slate-50 border-slate-200/80 text-slate-500 opacity-60'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                      stepState === 'completed'
                        ? 'bg-emerald-600 text-white'
                        : stepState === 'current'
                        ? 'bg-indigo-600 text-white animate-pulse'
                        : stepState === 'failed'
                        ? 'bg-rose-600 text-white'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {stepState === 'completed' ? <Check className="w-3 h-3 stroke-[3]" /> : idx + 1}
                  </div>
                  <span className="text-xs font-bold block leading-tight">{s.label}</span>
                </div>
                <p className="text-[10px] leading-tight text-slate-500">{s.sub}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div id="bulk-operations-root" className="space-y-6 animate-fadeIn pb-16">
      {/* Toast Alert */}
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
                <FileSpreadsheet className="w-4 h-4" />
              </div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">
                Bulk Ingestion & Operations Master
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">
                Dry Run Verified
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Ingest student cohorts and course catalogs with strict schema validation, duplicate detection, and automated error diagnostics.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'users'
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>User Import</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('courses')}
              className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'courses'
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Course Import</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: USER IMPORT                                                        */}
      {/* ========================================================================= */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          {/* Pipeline Progress Stepper */}
          {renderProgressStepper(userProgressState, userUploadPercent)}

          {/* Top Actions & Template Download Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Step 1 Card: Download Template */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-xs font-bold text-slate-900">Download Template</h3>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Get the official spreadsheet template with pre-formatted column headers and data constraints.
                </p>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-[10px] text-slate-600 space-y-0.5 font-mono">
                  <div><strong>Required:</strong> Email, Register Number, First Name, Programme, Department, Batch</div>
                  <div><strong>Optional:</strong> Last Name</div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadUserTemplate}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 border border-slate-200 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download User Template (.CSV)</span>
              </button>
            </div>

            {/* Step 2 Card: Upload Excel / CSV */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3 md:col-span-2 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-xs font-bold text-slate-900">Upload Excel or CSV File</h3>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">Supports .xlsx, .xls, .csv up to 15MB</span>
                </div>

                {/* Dropzone */}
                <div
                  onClick={() => handleSimulateUserUpload()}
                  className="border-2 border-dashed border-indigo-200 hover:border-indigo-400 bg-indigo-50/30 hover:bg-indigo-50/60 transition-all rounded-xl p-5 text-center cursor-pointer space-y-2 group"
                >
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-indigo-950 block">
                      Click to upload or drag and drop spreadsheet
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Simulates parsing and executes strict dry-run integrity validation
                    </span>
                  </div>
                </div>

                {/* Quick Test States */}
                <div className="flex items-center justify-between pt-1 text-[11px]">
                  <span className="text-slate-400 font-medium">Test Ingestion Guardrails:</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSimulateInvalidFileUpload('extension');
                      }}
                      className="px-2 py-0.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold border border-rose-200 cursor-pointer"
                    >
                      Test Unsupported .exe
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSimulateInvalidFileUpload('size');
                      }}
                      className="px-2 py-0.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 font-semibold border border-amber-200 cursor-pointer"
                    >
                      Test Exceeded &gt;25MB
                    </button>
                  </div>
                </div>
              </div>

              {/* Sample Quick Action Bar if file loaded */}
              {userFileName && (
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                    <div>
                      <strong className="text-slate-800 block text-xs">{userFileName}</strong>
                      <span className="text-[10px] text-slate-400">{userFileSize} • 8 records detected</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetUserImport}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    title="Remove file"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Step 3 & 4: Validation Stage & Summary */}
          {userRows.length > 0 && (
            <div className="space-y-6 animate-fadeIn">
              {/* Metric Summary Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Total Rows
                  </span>
                  <strong className="text-2xl font-black text-slate-900 mt-1 block">
                    {userStats.total}
                  </strong>
                  <span className="text-[10px] text-slate-500">Parsed from file</span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-emerald-100 bg-emerald-50/20 shadow-2xs text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 block">
                    Valid Records
                  </span>
                  <strong className="text-2xl font-black text-emerald-800 mt-1 block">
                    {userStats.valid}
                  </strong>
                  <span className="text-[10px] text-emerald-700 font-semibold">100% Ready for import</span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-amber-100 bg-amber-50/20 shadow-2xs text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 block">
                    Warnings
                  </span>
                  <strong className="text-2xl font-black text-amber-800 mt-1 block">
                    {userStats.warning}
                  </strong>
                  <span className="text-[10px] text-amber-700 font-semibold">Auto-correctable</span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-rose-100 bg-rose-50/20 shadow-2xs text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 block">
                    Errors
                  </span>
                  <strong className="text-2xl font-black text-rose-800 mt-1 block">
                    {userStats.error}
                  </strong>
                  <span className="text-[10px] text-rose-700 font-semibold">Must resolve before commit</span>
                </div>
              </div>

              {/* Validation Result Filter & Actions */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3">
                <div className="relative w-full md:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search in validation results..."
                    value={userSearchTerm}
                    onChange={(e) => setUserSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
                  {/* Status Pills */}
                  <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs">
                    {(['all', 'Valid', 'Warning', 'Error'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setUserStatusFilter(st)}
                        className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                          userStatusFilter === st
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        {st === 'all' ? 'All Rows' : st}
                      </button>
                    ))}
                  </div>

                  {/* Export Error Report */}
                  <button
                    type="button"
                    onClick={handleDownloadUserErrorReport}
                    className="px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold flex items-center gap-1.5 border border-slate-200 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Error Report</span>
                  </button>
                </div>
              </div>

              {/* Validation Result Table */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-indigo-600" />
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Validation Diagnostics Table
                    </h3>
                  </div>
                  <span className="text-xs text-slate-500">
                    Showing {filteredUserRows.length} of {userRows.length} records
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50/90 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                        <th className="py-3 px-3 w-16 text-center">Row</th>
                        <th className="py-3 px-3 min-w-[120px]">Field</th>
                        <th className="py-3 px-3 min-w-[160px]">Value</th>
                        <th className="py-3 px-4 min-w-[240px]">Issue Description</th>
                        <th className="py-3 px-4 min-w-[220px]">Suggested Correction</th>
                        <th className="py-3 px-3 text-center w-28">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredUserRows.map((row) => (
                        <tr
                          key={row.rowNum}
                          onClick={() => {
                            if (row.status === 'Error' || row.status === 'Warning') {
                              setSelectedUserErrorRow(row);
                            }
                          }}
                          className={`transition-colors ${
                            row.status === 'Error'
                              ? 'bg-rose-50/30 hover:bg-rose-50/70 cursor-pointer'
                              : row.status === 'Warning'
                              ? 'bg-amber-50/30 hover:bg-amber-50/70 cursor-pointer'
                              : 'hover:bg-slate-50/80'
                          }`}
                        >
                          {/* Row */}
                          <td className="py-3 px-3 text-center font-mono font-bold text-slate-600">
                            #{row.rowNum}
                          </td>

                          {/* Field */}
                          <td className="py-3 px-3 font-semibold text-slate-800">
                            {row.field ? (
                              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-mono border border-slate-200">
                                {row.field}
                              </span>
                            ) : (
                              <span className="text-slate-400 text-[11px]">—</span>
                            )}
                          </td>

                          {/* Value */}
                          <td className="py-3 px-3">
                            <span className="font-mono text-slate-700 text-[11px] block truncate max-w-[200px]" title={row.invalidValue || row.email}>
                              {row.invalidValue || row.email}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {row.firstName} {row.lastName} ({row.registerNumber})
                            </span>
                          </td>

                          {/* Issue */}
                          <td className="py-3 px-4">
                            {row.issue ? (
                              <div className="flex items-start gap-1.5">
                                {row.status === 'Error' ? (
                                  <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                                ) : (
                                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                                )}
                                <div>
                                  <span className="text-xs text-slate-800">{row.issue}</span>
                                  <span className="text-[10px] text-indigo-600 font-bold block mt-0.5 underline">
                                    Click to resolve discrepancy
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <span className="text-emerald-700 text-xs font-medium flex items-center gap-1">
                                <Check className="w-3 h-3 text-emerald-600" /> Passed all schema rules
                              </span>
                            )}
                          </td>

                          {/* Suggested Correction */}
                          <td className="py-3 px-4">
                            {row.suggestedCorrection ? (
                              <span className="text-xs text-indigo-700 font-medium bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 block">
                                {row.suggestedCorrection}
                              </span>
                            ) : (
                              <span className="text-slate-400 text-xs">Ready for commit</span>
                            )}
                          </td>

                          {/* Status */}
                          <td className="py-3 px-3 text-center">
                            {row.status === 'Valid' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <CheckCircle2 className="w-3 h-3" /> Valid
                              </span>
                            )}
                            {row.status === 'Warning' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                                <AlertTriangle className="w-3 h-3" /> Warning
                              </span>
                            )}
                            {row.status === 'Error' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                                <XCircle className="w-3 h-3" /> Error
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Bottom Commit Bar */}
                <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="skipErrorsUser"
                      checked={userSkipErrors}
                      onChange={(e) => setUserSkipErrors(e.target.checked)}
                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    />
                    <label htmlFor="skipErrorsUser" className="text-xs text-slate-700 cursor-pointer font-medium">
                      Skip invalid rows ({userStats.error}) and import valid rows ({userStats.valid + userStats.warning}) only
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleResetUserImport}
                      className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition-colors cursor-pointer"
                    >
                      Cancel & Reset
                    </button>

                    <button
                      type="button"
                      disabled={userProgressState === 'importing' || userProgressState === 'completed' || (!userSkipErrors && userStats.error > 0)}
                      onClick={handleCommitUserImport}
                      className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                    >
                      {userProgressState === 'importing' ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Ingesting Database...</span>
                        </>
                      ) : userProgressState === 'completed' ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Committed Successfully</span>
                        </>
                      ) : (
                        <>
                          <ArrowRight className="w-3.5 h-3.5" />
                          <span>Commit Import ({userSkipErrors ? userStats.valid + userStats.warning : userStats.valid} Rows)</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: COURSE IMPORT                                                      */}
      {/* ========================================================================= */}
      {activeTab === 'courses' && (
        <div className="space-y-6">
          {/* Pipeline Progress Stepper */}
          {renderProgressStepper(courseProgressState, courseUploadPercent)}

          {/* Top Actions & Template Download Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Step 1 Card: Download Template */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-xs font-bold text-slate-900">Course Catalog Template</h3>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Download the official course master spreadsheet template with L-T-P-C calculation headers.
                </p>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-[10px] text-slate-600 space-y-0.5 font-mono">
                  <div><strong>Columns:</strong> Course Code, Course Title, L, T, P, Credits, Dept, Semester, Regulation</div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadCourseTemplate}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 border border-slate-200 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Course Template (.CSV)</span>
              </button>
            </div>

            {/* Step 2 Card: Upload Course Catalog */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3 md:col-span-2 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-xs font-bold text-slate-900">Upload Course Master Spreadsheet</h3>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">Automatic Duplicate & LTPC Validation</span>
                </div>

                {/* Dropzone */}
                <div
                  onClick={() => handleSimulateCourseUpload()}
                  className="border-2 border-dashed border-indigo-200 hover:border-indigo-400 bg-indigo-50/30 hover:bg-indigo-50/60 transition-all rounded-xl p-5 text-center cursor-pointer space-y-2 group"
                >
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-indigo-950 block">
                      Click to upload course spreadsheet
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Runs instant dry-run validation to detect duplicate course codes
                    </span>
                  </div>
                </div>
              </div>

              {/* Sample Quick Action Bar if file loaded */}
              {courseFileName && (
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                    <div>
                      <strong className="text-slate-800 block text-xs">{courseFileName}</strong>
                      <span className="text-[10px] text-slate-400">{courseFileSize} • 7 catalog items</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetCourseImport}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    title="Remove file"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Step 3 & 4: Review Stage & Duplicate Detection */}
          {courseRows.length > 0 && (
            <div className="space-y-6 animate-fadeIn">
              {/* Duplicate Warning Banner */}
              {courseStats.duplicates > 0 && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 shadow-2xs">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-amber-950">
                      {courseStats.duplicates} Duplicate Course Codes Flagged
                    </h4>
                    <p className="text-[11px] text-amber-900/90 leading-relaxed">
                      Dry run validation detected course codes that conflict with the existing Master Catalog (e.g. <strong>CS301</strong>) or occur more than once in this upload file (e.g. <strong>CS305</strong>). Invalid rows will not be silently imported.
                    </p>
                  </div>
                </div>
              )}

              {/* Metric Summary Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Total Courses
                  </span>
                  <strong className="text-2xl font-black text-slate-900 mt-1 block">
                    {courseStats.total}
                  </strong>
                  <span className="text-[10px] text-slate-500">In upload sheet</span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-emerald-100 bg-emerald-50/20 shadow-2xs text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 block">
                    Valid & Unique
                  </span>
                  <strong className="text-2xl font-black text-emerald-800 mt-1 block">
                    {courseStats.valid}
                  </strong>
                  <span className="text-[10px] text-emerald-700 font-semibold">Ready to commit</span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-amber-100 bg-amber-50/20 shadow-2xs text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 block">
                    L-T-P Warnings
                  </span>
                  <strong className="text-2xl font-black text-amber-800 mt-1 block">
                    {courseStats.warning}
                  </strong>
                  <span className="text-[10px] text-amber-700 font-semibold">Credit discrepancy</span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-rose-100 bg-rose-50/20 shadow-2xs text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 block">
                    Duplicate Errors
                  </span>
                  <strong className="text-2xl font-black text-rose-800 mt-1 block">
                    {courseStats.duplicates}
                  </strong>
                  <span className="text-[10px] text-rose-700 font-semibold">Blocked from import</span>
                </div>
              </div>

              {/* Course Validation Filter & Export */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3">
                <div className="relative w-full md:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by code, title, issue..."
                    value={courseSearchTerm}
                    onChange={(e) => setCourseSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
                  {/* Status Pills */}
                  <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs">
                    {(['all', 'Valid', 'Warning', 'Error'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setCourseStatusFilter(st)}
                        className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                          courseStatusFilter === st
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        {st === 'all' ? 'All Courses' : st}
                      </button>
                    ))}
                  </div>

                  {/* Export Error Report */}
                  <button
                    type="button"
                    onClick={handleDownloadCourseErrorReport}
                    className="px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold flex items-center gap-1.5 border border-slate-200 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Duplicate Report</span>
                  </button>
                </div>
              </div>

              {/* Course Validation Table */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Dry Run Review & Duplicate Isolation Table
                    </h3>
                  </div>
                  <span className="text-xs text-slate-500">
                    Showing {filteredCourseRows.length} of {courseRows.length} courses
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50/90 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                        <th className="py-3 px-3 w-16 text-center">Row</th>
                        <th className="py-3 px-3 min-w-[110px]">Course Code</th>
                        <th className="py-3 px-4 min-w-[200px]">Course Title</th>
                        <th className="py-3 px-3 text-center min-w-[100px]">L-T-P-C</th>
                        <th className="py-3 px-3 min-w-[90px]">Dept</th>
                        <th className="py-3 px-4 min-w-[240px]">Dry Run Diagnostics</th>
                        <th className="py-3 px-3 text-center w-28">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredCourseRows.map((row) => (
                        <tr
                          key={row.rowNum}
                          className={`hover:bg-slate-50/80 transition-colors ${
                            row.isDuplicate || row.status === 'Error'
                              ? 'bg-rose-50/30'
                              : row.status === 'Warning'
                              ? 'bg-amber-50/30'
                              : ''
                          }`}
                        >
                          {/* Row */}
                          <td className="py-3 px-3 text-center font-mono font-bold text-slate-600">
                            #{row.rowNum}
                          </td>

                          {/* Course Code */}
                          <td className="py-3 px-3">
                            <span className="font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 text-[11px]">
                              {row.courseCode}
                            </span>
                            {row.isDuplicate && (
                              <span className="block text-[9px] font-black text-rose-600 uppercase mt-0.5">
                                Duplicate Flag
                              </span>
                            )}
                          </td>

                          {/* Course Title */}
                          <td className="py-3 px-4 font-bold text-slate-900">
                            {row.courseTitle}
                            <span className="text-[10px] text-slate-400 block font-normal">
                              {row.semester} • {row.regulation}
                            </span>
                          </td>

                          {/* L-T-P-C */}
                          <td className="py-3 px-3 text-center font-mono text-slate-700">
                            <span className="font-bold text-slate-900">{row.l}-{row.t}-{row.p}</span>
                            <span className="text-[10px] text-indigo-600 block font-bold">({row.credits} C)</span>
                          </td>

                          {/* Dept */}
                          <td className="py-3 px-3 font-semibold text-slate-700">
                            <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-100">
                              {row.department}
                            </span>
                          </td>

                          {/* Diagnostics & Issue */}
                          <td className="py-3 px-4">
                            {row.issue ? (
                              <div className="space-y-0.5">
                                <div className="flex items-start gap-1 text-slate-800 text-xs">
                                  {row.status === 'Error' ? (
                                    <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                                  ) : (
                                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                                  )}
                                  <span>{row.issue}</span>
                                </div>
                                {row.suggestedCorrection && (
                                  <span className="text-[11px] text-indigo-700 font-medium block pl-4.5">
                                    ➔ {row.suggestedCorrection}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="text-emerald-700 text-xs font-medium flex items-center gap-1">
                                <Check className="w-3 h-3 text-emerald-600" /> Unique code & valid credit structure
                              </span>
                            )}
                          </td>

                          {/* Status */}
                          <td className="py-3 px-3 text-center">
                            {row.status === 'Valid' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <CheckCircle2 className="w-3 h-3" /> Valid
                              </span>
                            )}
                            {row.status === 'Warning' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                                <AlertTriangle className="w-3 h-3" /> Warning
                              </span>
                            )}
                            {row.status === 'Error' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                                <XCircle className="w-3 h-3" /> Blocked
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Bottom Commit Bar */}
                <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="skipDuplicatesCourse"
                      checked={courseSkipDuplicates}
                      onChange={(e) => setCourseSkipDuplicates(e.target.checked)}
                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    />
                    <label htmlFor="skipDuplicatesCourse" className="text-xs text-slate-700 cursor-pointer font-medium">
                      Omit duplicates & blocked rows ({courseStats.error}) and commit clean courses ({courseStats.valid + courseStats.warning})
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleResetCourseImport}
                      className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition-colors cursor-pointer"
                    >
                      Discard & Reset
                    </button>

                    <button
                      type="button"
                      disabled={courseProgressState === 'importing' || courseProgressState === 'completed' || (!courseSkipDuplicates && courseStats.error > 0)}
                      onClick={handleCommitCourseImport}
                      className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                    >
                      {courseProgressState === 'importing' ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Ingesting Catalog...</span>
                        </>
                      ) : courseProgressState === 'completed' ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Committed Successfully</span>
                        </>
                      ) : (
                        <>
                          <ArrowRight className="w-3.5 h-3.5" />
                          <span>Commit Import ({courseSkipDuplicates ? courseStats.valid + courseStats.warning : courseStats.valid} Courses)</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================== */}
      {/* 4. MODALS & DIAGNOSTIC INSPECTION DRAWERS                 */}
      {/* ========================================================== */}
      
      {/* Row Error Diagnostic Modal */}
      {selectedUserErrorRow && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Integrity Inspector
                </span>
                <span className="text-xs font-mono font-bold text-slate-800">
                  Row #{selectedUserErrorRow.rowNum}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUserErrorRow(null)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedUserErrorRow.field === 'Register Number' && selectedUserErrorRow.issue?.includes('Duplicate') ? (
              <DuplicateUserError
                conflictingField="registerNumber"
                conflictingValue={selectedUserErrorRow.invalidValue || selectedUserErrorRow.registerNumber}
                existingUserName="Kavin Raj (B.Tech CSE Student)"
                existingUserId="USR-2024-CS1042"
                existingUserRole="Active Enrollment (Batch 2024–2028)"
                onViewExisting={() => showToast('Inspecting existing roster record...')}
                onEditConflict={() => {
                  const newCode = prompt('Enter non-conflicting Register Number:', `${selectedUserErrorRow.registerNumber}-NEW`);
                  if (newCode) {
                    handleApplyUserRowCorrection(selectedUserErrorRow.rowNum, newCode);
                  }
                }}
              />
            ) : (
              <BulkRowValidationError
                rowNum={selectedUserErrorRow.rowNum}
                fieldName={selectedUserErrorRow.field || 'General Schema'}
                invalidValue={selectedUserErrorRow.invalidValue || selectedUserErrorRow.email}
                issueDescription={selectedUserErrorRow.issue || 'Constraint violation in parsed record.'}
                suggestedCorrection={selectedUserErrorRow.suggestedCorrection}
                onApplyCorrection={
                  selectedUserErrorRow.suggestedCorrection
                    ? () => handleApplyUserRowCorrection(selectedUserErrorRow.rowNum, selectedUserErrorRow.suggestedCorrection!)
                    : undefined
                }
                onManualEdit={() => {
                  const customVal = prompt(`Edit value for column "${selectedUserErrorRow.field}":`, selectedUserErrorRow.invalidValue || selectedUserErrorRow.email);
                  if (customVal) {
                    handleApplyUserRowCorrection(selectedUserErrorRow.rowNum, customVal);
                  }
                }}
                onDiscardRow={() => handleDiscardUserRow(selectedUserErrorRow.rowNum)}
              />
            )}
          </div>
        </div>
      )}

      {/* Invalid File Rejection Modal */}
      {fileRejection && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Client Pre-Ingestion Filter
              </span>
              <button
                type="button"
                onClick={() => setFileRejection(null)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <InvalidFileUploadState
              fileName={fileRejection.fileName}
              fileSizeFormatted={fileRejection.sizeFormatted}
              allowedFormats={['.xlsx (Excel)', '.xls', '.csv (Comma Delimited)']}
              maxSizeFormatted="15.0 MB"
              rejectionReason={fileRejection.reason}
              onTryAgain={() => {
                setFileRejection(null);
                handleSimulateUserUpload();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

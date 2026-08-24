import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  UploadCloud,
  Search,
  Filter,
  MoreVertical,
  Edit3,
  Eye,
  Lock,
  Unlock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Mail,
  Building,
  GraduationCap,
  Calendar,
  ShieldCheck,
  RotateCcw,
  Download,
  FileSpreadsheet,
  Check,
  X,
  ChevronDown,
  Sparkles,
  RefreshCw,
  Send,
  Trash2,
  Clock,
  KeyRound,
  ShieldAlert
} from 'lucide-react';

export type UserRole =
  | 'Super Admin'
  | 'ERP Admin'
  | 'Course Coordinator'
  | 'Course Instructor'
  | 'Student';

export type UserStatus = 'Invited' | 'Active' | 'Locked' | 'Inactive';

export interface UserRecord {
  id: string;
  firstName: string;
  lastName: string;
  name: string;
  email: string;
  registerNumber: string;
  role: UserRole;
  department: string;
  programme: string;
  batch: string;
  status: UserStatus;
  joinedDate: string;
  lastLogin?: string;
  failedLoginAttempts?: number;
}

const INITIAL_USERS: UserRecord[] = [
  {
    id: 'usr_001',
    firstName: 'Arun',
    lastName: 'Kumar',
    name: 'Arun Kumar',
    email: 'arun.kumar@vetri.edu.in',
    registerNumber: 'FAC-CSE-018',
    role: 'Course Coordinator',
    department: 'Computer Science & Engineering',
    programme: 'B.E. Computer Science and Engineering',
    batch: 'Faculty / Staff',
    status: 'Active',
    joinedDate: '15 June 2021',
    lastLogin: '10 mins ago',
  },
  {
    id: 'usr_002',
    firstName: 'Priya',
    lastName: 'Selvam',
    name: 'Priya Selvam',
    email: 'priya.selvam@vetri.edu.in',
    registerNumber: 'FAC-CSE-042',
    role: 'Course Instructor',
    department: 'Computer Science & Engineering',
    programme: 'B.E. Computer Science and Engineering',
    batch: 'Faculty / Staff',
    status: 'Active',
    joinedDate: '10 Jan 2022',
    lastLogin: 'Today, 08:30 AM',
  },
  {
    id: 'usr_003',
    firstName: 'Kavin',
    lastName: 'Raj',
    name: 'Kavin Raj',
    email: 'kavin.raj@student.vetri.edu.in',
    registerNumber: '24CS1042',
    role: 'Student',
    department: 'Computer Science & Engineering',
    programme: 'B.E. Computer Science and Engineering',
    batch: '2024–2028',
    status: 'Active',
    joinedDate: '01 Aug 2024',
    lastLogin: 'Yesterday, 04:15 PM',
  },
  {
    id: 'usr_004',
    firstName: 'Nivetha',
    lastName: 'Krishnan',
    name: 'Nivetha Krishnan',
    email: 'nivetha.k@student.vetri.edu.in',
    registerNumber: '24CS1088',
    role: 'Student',
    department: 'Computer Science & Engineering',
    programme: 'B.E. Computer Science and Engineering',
    batch: '2024–2028',
    status: 'Active',
    joinedDate: '01 Aug 2024',
    lastLogin: '2 days ago',
  },
  {
    id: 'usr_005',
    firstName: 'Sanjay',
    lastName: 'Murugan',
    name: 'Sanjay Murugan',
    email: 'sanjay.murugan@vetri.edu.in',
    registerNumber: 'FAC-AIDS-012',
    role: 'Course Instructor',
    department: 'Artificial Intelligence & Data Science',
    programme: 'B.Tech Artificial Intelligence & Data Science',
    batch: 'Faculty / Staff',
    status: 'Invited',
    joinedDate: '20 Feb 2026',
    lastLogin: 'Never (Invite Pending)',
  },
  {
    id: 'usr_006',
    firstName: 'Harini',
    lastName: 'Ramesh',
    name: 'Harini Ramesh',
    email: 'harini.ramesh@student.vetri.edu.in',
    registerNumber: '23AI1019',
    role: 'Student',
    department: 'Artificial Intelligence & Data Science',
    programme: 'B.Tech Artificial Intelligence & Data Science',
    batch: '2023–2027',
    status: 'Locked',
    joinedDate: '05 Aug 2023',
    lastLogin: '3 days ago',
    failedLoginAttempts: 5,
  },
  {
    id: 'usr_007',
    firstName: 'Vignesh',
    lastName: 'Kumar',
    name: 'Vignesh Kumar',
    email: 'vignesh.kumar@vetri.edu.in',
    registerNumber: 'FAC-ECE-031',
    role: 'Course Coordinator',
    department: 'Electronics & Communication Engineering',
    programme: 'B.E. Electronics & Communication Engineering',
    batch: 'Faculty / Staff',
    status: 'Inactive',
    joinedDate: '12 Nov 2020',
    lastLogin: '1 month ago',
  },
  {
    id: 'usr_008',
    firstName: 'Keerthana',
    lastName: 'Ravi',
    name: 'Keerthana Ravi',
    email: 'keerthana.ravi@student.vetri.edu.in',
    registerNumber: '22IT1055',
    role: 'Student',
    department: 'Information Technology',
    programme: 'B.Tech Information Technology',
    batch: '2022–2026',
    status: 'Active',
    joinedDate: '01 Aug 2022',
    lastLogin: '5 hours ago',
  },
  {
    id: 'usr_009',
    firstName: 'Meena',
    lastName: 'Subramanian',
    name: 'Meena Subramanian',
    email: 'meena.subramanian@vetri.edu.in',
    registerNumber: 'ADM-ERP-001',
    role: 'ERP Admin',
    department: 'Academic Office & Examination Wing',
    programme: 'Institutional Administration',
    batch: 'Faculty / Staff',
    status: 'Active',
    joinedDate: '01 Jan 2019',
    lastLogin: 'Currently Active',
  },
];

const DEPARTMENTS = [
  'All Departments',
  'Computer Science & Engineering',
  'Artificial Intelligence & Data Science',
  'Electronics & Communication Engineering',
  'Information Technology',
  'Mechanical Engineering',
  'Academic Office & Examination Wing',
];

const PROGRAMMES = [
  'All Programmes',
  'B.E. Computer Science and Engineering',
  'B.Tech Artificial Intelligence & Data Science',
  'B.E. Electronics & Communication Engineering',
  'B.Tech Information Technology',
  'B.E. Mechanical Engineering',
];

const BATCHES = [
  'All Batches',
  '2024–2028',
  '2023–2027',
  '2022–2026',
  '2021–2025',
  'Faculty / Staff',
];

const ROLES: ('All Roles' | UserRole)[] = [
  'All Roles',
  'Course Coordinator',
  'Course Instructor',
  'Student',
  'ERP Admin',
  'Super Admin',
];

const STATUSES: ('All Statuses' | UserStatus)[] = [
  'All Statuses',
  'Active',
  'Invited',
  'Locked',
  'Inactive',
];

interface UserManagementViewProps {
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const UserManagementView: React.FC<UserManagementViewProps> = ({ onTriggerAiJob }) => {
  const [users, setUsers] = useState<UserRecord[]>(INITIAL_USERS);

  // Filter Bar State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<'All Roles' | UserRole>('All Roles');
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [selectedProgramme, setSelectedProgramme] = useState('All Programmes');
  const [selectedBatch, setSelectedBatch] = useState('All Batches');
  const [selectedStatus, setSelectedStatus] = useState<'All Statuses' | UserStatus>('All Statuses');

  // Add User Drawer / State
  const [isAddUserDrawerOpen, setIsAddUserDrawerOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    registerNumber: '',
    department: 'Computer Science & Engineering',
    programme: 'B.E. Computer Science and Engineering',
    batch: '2024–2028',
    role: 'Student' as UserRole,
  });

  // Create User Success State in Drawer
  const [createdUserSuccess, setCreatedUserSuccess] = useState<{
    user: UserRecord;
    tempPasswordKey: string;
  } | null>(null);

  // Bulk Import Modal State
  const [isBulkImportOpen, setIsBulkImportOpen] = useState(false);
  const [importRole, setImportRole] = useState<UserRole>('Student');
  const [importBatch, setImportBatch] = useState('2024–2028');
  const [importDept, setImportDept] = useState('Computer Science & Engineering');
  const [isImportProcessing, setIsImportProcessing] = useState(false);
  const [importDoneCount, setImportDoneCount] = useState<number | null>(null);

  // View & Edit Modal State
  const [viewingUser, setViewingUser] = useState<UserRecord | null>(null);
  const [editingUser, setEditingUser] = useState<UserRecord | null>(null);

  // Toast Notification
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Handle Form Submit: Add User
  const handleAddUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim() || !formData.registerNumber.trim()) {
      showToast('Please fill all required fields.', 'warning');
      return;
    }

    const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`;
    const newUser: UserRecord = {
      id: `usr_${Date.now()}`,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      name: fullName,
      email: formData.email.trim(),
      registerNumber: formData.registerNumber.trim().toUpperCase(),
      role: formData.role,
      department: formData.department,
      programme: formData.programme,
      batch: formData.batch,
      status: 'Active',
      joinedDate: 'Today, 22 Feb 2026',
      lastLogin: 'Never (Credentials Dispatched)',
    };

    setUsers([newUser, ...users]);
    const generatedKey = `NEURO-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    setCreatedUserSuccess({
      user: newUser,
      tempPasswordKey: generatedKey,
    });

    showToast(`User ${fullName} created successfully.`);
    onTriggerAiJob?.(`Provisioned user account for ${fullName} (${newUser.registerNumber})`, 'ERP User Provisioning');
  };

  // Reset Add User Drawer
  const handleCloseAddDrawer = () => {
    setIsAddUserDrawerOpen(false);
    setCreatedUserSuccess(null);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      registerNumber: '',
      department: 'Computer Science & Engineering',
      programme: 'B.E. Computer Science and Engineering',
      batch: '2024–2028',
      role: 'Student',
    });
  };

  // Handle Save Edit User
  const handleSaveEditUser = () => {
    if (!editingUser) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === editingUser.id ? { ...editingUser, name: `${editingUser.firstName} ${editingUser.lastName}` } : u))
    );
    showToast(`Updated user details for ${editingUser.firstName} ${editingUser.lastName}.`);
    setEditingUser(null);
  };

  // User State Mutations
  const handleUpdateUserStatus = (userId: string, newStatus: UserStatus, actionName: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          return {
            ...u,
            status: newStatus,
            failedLoginAttempts: newStatus === 'Active' ? 0 : u.failedLoginAttempts,
          };
        }
        return u;
      })
    );
    const target = users.find((u) => u.id === userId);
    showToast(`${target?.name || 'User'} marked as ${newStatus} (${actionName}).`);
    onTriggerAiJob?.(`Account state changed: ${target?.name} -> ${newStatus}`, 'ERP Access Control');
  };

  // Handle Bulk Import Simulation
  const handleExecuteBulkImport = () => {
    setIsImportProcessing(true);
    setTimeout(() => {
      const simulatedRoster: UserRecord[] = [
        {
          id: `usr_bulk_${Date.now()}_1`,
          firstName: 'Dharshini',
          lastName: 'Sundar',
          name: 'Dharshini Sundar',
          email: 'dharshini.s@student.vetri.edu.in',
          registerNumber: '24CS1092',
          role: importRole,
          department: importDept,
          programme: 'B.E. Computer Science and Engineering',
          batch: importBatch,
          status: 'Active',
          joinedDate: '22 Feb 2026',
          lastLogin: 'Never',
        },
        {
          id: `usr_bulk_${Date.now()}_2`,
          firstName: 'Gokul',
          lastName: 'Prasath',
          name: 'Gokul Prasath',
          email: 'gokul.p@student.vetri.edu.in',
          registerNumber: '24CS1093',
          role: importRole,
          department: importDept,
          programme: 'B.E. Computer Science and Engineering',
          batch: importBatch,
          status: 'Active',
          joinedDate: '22 Feb 2026',
          lastLogin: 'Never',
        },
        {
          id: `usr_bulk_${Date.now()}_3`,
          firstName: 'Ananya',
          lastName: 'Muthukumar',
          name: 'Ananya Muthukumar',
          email: 'ananya.m@student.vetri.edu.in',
          registerNumber: '24CS1094',
          role: importRole,
          department: importDept,
          programme: 'B.E. Computer Science and Engineering',
          batch: importBatch,
          status: 'Active',
          joinedDate: '22 Feb 2026',
          lastLogin: 'Never',
        },
      ];

      setUsers((prev) => [...simulatedRoster, ...prev]);
      setIsImportProcessing(false);
      setImportDoneCount(simulatedRoster.length);
      showToast(`Successfully imported ${simulatedRoster.length} users into ${importDept}.`);
      onTriggerAiJob?.(`Bulk imported ${simulatedRoster.length} users into ${importBatch}`, 'ERP Bulk Ingestion');
    }, 1200);
  };

  // Filtered Users List
  const filteredUsers = users.filter((u) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      u.name.toLowerCase().includes(query) ||
      u.email.toLowerCase().includes(query) ||
      u.registerNumber.toLowerCase().includes(query) ||
      u.department.toLowerCase().includes(query);

    const matchesRole = selectedRole === 'All Roles' || u.role === selectedRole;
    const matchesDept = selectedDept === 'All Departments' || u.department === selectedDept;
    const matchesProg = selectedProgramme === 'All Programmes' || u.programme === selectedProgramme;
    const matchesBatch = selectedBatch === 'All Batches' || u.batch === selectedBatch;
    const matchesStatus = selectedStatus === 'All Statuses' || u.status === selectedStatus;

    return matchesSearch && matchesRole && matchesDept && matchesProg && matchesBatch && matchesStatus;
  });

  // Render Status Badge
  const renderStatusBadge = (status: UserStatus) => {
    switch (status) {
      case 'Active':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
            Active
          </span>
        );
      case 'Invited':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-800 border border-blue-200">
            <Send className="w-3 h-3 text-blue-600" />
            Invited
          </span>
        );
      case 'Locked':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-200 animate-pulse">
            <Lock className="w-3 h-3 text-rose-600" />
            Locked
          </span>
        );
      case 'Inactive':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
            <XCircle className="w-3 h-3 text-slate-400" />
            Inactive
          </span>
        );
    }
  };

  // Render Role Badge
  const renderRoleBadge = (role: UserRole) => {
    switch (role) {
      case 'Course Coordinator':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
            Course Coordinator
          </span>
        );
      case 'Course Instructor':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
            Course Instructor
          </span>
        );
      case 'Student':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200">
            Student
          </span>
        );
      case 'ERP Admin':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
            ERP Admin
          </span>
        );
      case 'Super Admin':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-50 text-rose-800 border border-rose-200">
            Super Admin
          </span>
        );
    }
  };

  return (
    <div id="user-management-root" className="space-y-6 animate-fadeIn pb-16">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-3 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 animate-slideDown">
          {toast.type === 'warning' ? (
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          )}
          <span className="text-xs font-semibold">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-white ml-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ========================================================== */}
      {/* 1. PAGE HEADER                                             */}
      {/* ========================================================== */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">
                Users
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">
                {users.length} Total Registered
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>Institution: <strong className="text-slate-800">Vetri Institute of Technology</strong></span>
              <span>•</span>
              <span>Admin: <strong className="text-slate-800">Meena Subramanian</strong></span>
              <span>•</span>
              <span>Regulation: <strong className="text-indigo-600 font-bold">R2024 CBCS Autonomous</strong></span>
            </div>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Secondary CTA: Bulk Import */}
            <button
              type="button"
              onClick={() => {
                setImportDoneCount(null);
                setIsBulkImportOpen(true);
              }}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-2 border border-slate-200/90 transition-all cursor-pointer"
            >
              <UploadCloud className="w-4 h-4 text-slate-600" />
              Bulk Import
            </button>

            {/* Primary CTA: + Add User */}
            <button
              type="button"
              onClick={() => {
                setCreatedUserSuccess(null);
                setIsAddUserDrawerOpen(true);
              }}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              + Add User
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================== */}
      {/* 2. FILTER BAR                                              */}
      {/* ========================================================== */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3">
          
          {/* Search Input */}
          <div className="lg:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, email, register number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>

          {/* Role Filter */}
          <div>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {/* Department Filter */}
          <div>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* Programme Filter */}
          <div>
            <select
              value={selectedProgramme}
              onChange={(e) => setSelectedProgramme(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {PROGRAMMES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Batch & Status Filters Row */}
          <div className="grid grid-cols-2 gap-2">
            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {BATCHES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as any)}
              className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filters Summary Tag Bar */}
        {(searchQuery || selectedRole !== 'All Roles' || selectedDept !== 'All Departments' || selectedProgramme !== 'All Programmes' || selectedBatch !== 'All Batches' || selectedStatus !== 'All Statuses') && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
            <span className="text-slate-400 font-medium">Active filters:</span>
            {searchQuery && (
              <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-semibold flex items-center gap-1">
                Query: "{searchQuery}"
                <button type="button" onClick={() => setSearchQuery('')} className="cursor-pointer hover:text-indigo-900">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {selectedRole !== 'All Roles' && (
              <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-semibold flex items-center gap-1">
                Role: {selectedRole}
                <button type="button" onClick={() => setSelectedRole('All Roles')} className="cursor-pointer hover:text-indigo-900">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {selectedDept !== 'All Departments' && (
              <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-semibold flex items-center gap-1">
                Dept: {selectedDept}
                <button type="button" onClick={() => setSelectedDept('All Departments')} className="cursor-pointer hover:text-indigo-900">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {selectedStatus !== 'All Statuses' && (
              <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-semibold flex items-center gap-1">
                Status: {selectedStatus}
                <button type="button" onClick={() => setSelectedStatus('All Statuses')} className="cursor-pointer hover:text-indigo-900">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedRole('All Roles');
                setSelectedDept('All Departments');
                setSelectedProgramme('All Programmes');
                setSelectedBatch('All Batches');
                setSelectedStatus('All Statuses');
              }}
              className="text-indigo-600 hover:text-indigo-800 font-bold ml-auto cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* ========================================================== */}
      {/* 3. USER TABLE                                              */}
      {/* ========================================================== */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700">Roster Directory</span>
            <span className="text-xs text-slate-400">({filteredUsers.length} shown of {users.length})</span>
          </div>
          <div className="text-[11px] text-slate-400">
            Authentication Provider: <strong>Vetri Single-Sign-On (SAML / OAuth)</strong>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 min-w-[200px]">Name & Profile</th>
                <th className="py-3.5 px-3 min-w-[190px]">Email</th>
                <th className="py-3.5 px-3 w-32 font-mono">Register No.</th>
                <th className="py-3.5 px-3 min-w-[140px]">Role</th>
                <th className="py-3.5 px-3 min-w-[180px]">Department</th>
                <th className="py-3.5 px-3 min-w-[180px]">Programme</th>
                <th className="py-3.5 px-3 w-28">Batch</th>
                <th className="py-3.5 px-3 w-24">Status</th>
                <th className="py-3.5 px-4 text-right min-w-[180px]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/80 transition-colors group">
                  {/* Name */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-bold flex items-center justify-center text-xs shadow-xs shrink-0">
                        {u.firstName[0]}
                        {u.lastName[0]}
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 block leading-tight">
                          {u.name}
                        </span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          Joined {u.joinedDate}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-1.5 text-slate-700">
                      <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="font-mono text-[11px] truncate max-w-[170px]" title={u.email}>
                        {u.email}
                      </span>
                    </div>
                  </td>

                  {/* Register Number */}
                  <td className="py-3.5 px-3 font-mono font-bold text-slate-800 text-xs">
                    {u.registerNumber}
                  </td>

                  {/* Role */}
                  <td className="py-3.5 px-3">
                    {renderRoleBadge(u.role)}
                  </td>

                  {/* Department */}
                  <td className="py-3.5 px-3 text-slate-700 text-xs truncate max-w-[180px]" title={u.department}>
                    {u.department}
                  </td>

                  {/* Programme */}
                  <td className="py-3.5 px-3 text-slate-600 text-xs truncate max-w-[180px]" title={u.programme}>
                    {u.programme}
                  </td>

                  {/* Batch */}
                  <td className="py-3.5 px-3 text-slate-700 text-xs font-semibold">
                    {u.batch}
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-3">
                    {renderStatusBadge(u.status)}
                  </td>

                  {/* Actions Column: View, Edit, Activate, Deactivate, Unlock */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {/* View Action */}
                      <button
                        type="button"
                        onClick={() => setViewingUser(u)}
                        title="View User Details"
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      {/* Edit Action */}
                      <button
                        type="button"
                        onClick={() => setEditingUser(u)}
                        title="Edit User"
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      {/* State Transitions: Unlock / Activate / Deactivate */}
                      {u.status === 'Locked' && (
                        <button
                          type="button"
                          onClick={() => handleUpdateUserStatus(u.id, 'Active', 'Unlocked')}
                          title="Unlock Account"
                          className="px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold text-[10px] flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Unlock className="w-3 h-3" />
                          Unlock
                        </button>
                      )}

                      {u.status === 'Inactive' && (
                        <button
                          type="button"
                          onClick={() => handleUpdateUserStatus(u.id, 'Active', 'Reactivated')}
                          title="Activate Account"
                          className="px-2 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold text-[10px] flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Check className="w-3 h-3" />
                          Activate
                        </button>
                      )}

                      {u.status === 'Active' && (
                        <button
                          type="button"
                          onClick={() => handleUpdateUserStatus(u.id, 'Inactive', 'Deactivated')}
                          title="Deactivate Account"
                          className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 font-medium text-[10px] transition-colors cursor-pointer"
                        >
                          Deactivate
                        </button>
                      )}

                      {u.status === 'Invited' && (
                        <button
                          type="button"
                          onClick={() => {
                            showToast(`Invitation email re-dispatched to ${u.email}`);
                            onTriggerAiJob?.(`Resent invitation credentials to ${u.email}`, 'ERP Mail Delivery');
                          }}
                          title="Resend Invite"
                          className="px-2 py-1 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-800 font-bold text-[10px] flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Send className="w-3 h-3" />
                          Resend
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="p-10 text-center space-y-2">
            <Users className="w-8 h-8 text-slate-300 mx-auto" />
            <h4 className="text-xs font-bold text-slate-700">No users match your criteria</h4>
            <p className="text-xs text-slate-400">Try adjusting your search filters or clearing the active search query.</p>
          </div>
        )}
      </div>

      {/* ========================================================== */}
      {/* 4. ADD USER DRAWER / MODAL                                 */}
      {/* ========================================================== */}
      {isAddUserDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white h-full w-full max-w-lg shadow-2xl border-l border-slate-200 flex flex-col justify-between animate-slideLeft overflow-y-auto">
            {/* Drawer Header */}
            <div>
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                    <UserPlus className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Add New User</h2>
                    <p className="text-xs text-slate-500">
                      Provision institutional stakeholder for OBE workflows
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCloseAddDrawer}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* SUCCESS STATE VIEW */}
              {createdUserSuccess ? (
                <div className="p-6 space-y-6 animate-fadeIn">
                  <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs shrink-0">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-base font-black text-emerald-950">
                          User created successfully
                        </h3>
                        <p className="text-xs font-semibold text-emerald-800">
                          Initial credentials queued for email delivery.
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 text-xs text-emerald-900 space-y-1 border-t border-emerald-200/80">
                      <div>An activation dispatch has been sent to: <strong>{createdUserSuccess.user.email}</strong></div>
                      <div>Register Number: <strong className="font-mono">{createdUserSuccess.user.registerNumber}</strong></div>
                    </div>
                  </div>

                  {/* Temporary Credential Card */}
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-700 flex items-center gap-1.5">
                        <KeyRound className="w-4 h-4 text-indigo-600" />
                        Temporary Password Key:
                      </span>
                      <span className="font-mono font-black text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                        {createdUserSuccess.tempPasswordKey}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      User will be prompted to establish their personal password and MFA during their initial sign-in.
                    </p>
                  </div>

                  {/* Action choices */}
                  <div className="space-y-3 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setCreatedUserSuccess(null);
                        setFormData({
                          firstName: '',
                          lastName: '',
                          email: '',
                          registerNumber: '',
                          department: 'Computer Science & Engineering',
                          programme: 'B.E. Computer Science and Engineering',
                          batch: '2024–2028',
                          role: 'Student',
                        });
                      }}
                      className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <UserPlus className="w-4 h-4" />
                      Add Another User
                    </button>

                    <button
                      type="button"
                      onClick={handleCloseAddDrawer}
                      className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Return to Users Roster
                    </button>
                  </div>
                </div>
              ) : (
                /* FORM VIEW */
                <form onSubmit={handleAddUserSubmit} className="p-6 space-y-4 text-xs">
                  {/* First Name & Last Name */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 block">
                        First Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Arun"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 block">
                        Last Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Kumar"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Email & Register Number */}
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">
                      Institutional Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. arun.kumar@vetri.edu.in"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">
                      Register / Faculty Employee Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 24CS1042 or FAC-CSE-018"
                      value={formData.registerNumber}
                      onChange={(e) => setFormData({ ...formData, registerNumber: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 uppercase"
                    />
                  </div>

                  {/* Role Selector */}
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">
                      Primary Role <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) => {
                        const newRole = e.target.value as UserRole;
                        setFormData({
                          ...formData,
                          role: newRole,
                          batch: newRole === 'Student' ? '2024–2028' : 'Faculty / Staff',
                        });
                      }}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                    >
                      <option value="Student">Student (OBE Portfolio & Outcome Tracker)</option>
                      <option value="Course Instructor">Course Instructor (Classroom & Marks Extraction)</option>
                      <option value="Course Coordinator">Course Coordinator (Curriculum Studio & CO-PO)</option>
                      <option value="ERP Admin">ERP Admin (Master Data & User Governance)</option>
                      <option value="Super Admin">Super Admin (Executive Accreditation & Limits)</option>
                    </select>
                  </div>

                  {/* Department & Programme */}
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">
                      Department <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                    >
                      {DEPARTMENTS.filter((d) => d !== 'All Departments').map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">
                      Programme / Degree <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.programme}
                      onChange={(e) => setFormData({ ...formData, programme: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                    >
                      {PROGRAMMES.filter((p) => p !== 'All Programmes').map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Batch */}
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">
                      Academic Batch <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.batch}
                      onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                    >
                      {BATCHES.filter((b) => b !== 'All Batches').map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Dispatch Notice */}
                  <div className="p-3 bg-indigo-50/70 border border-indigo-200/80 rounded-xl text-indigo-900 flex items-start gap-2 leading-relaxed">
                    <Mail className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>
                      Upon saving, an automated welcome email with initial temporary access credentials and OBE orientation will be queued for immediate delivery.
                    </span>
                  </div>

                  {/* Drawer Action Buttons */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleCloseAddDrawer}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      <UserPlus className="w-4 h-4" />
                      Create User
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* 5. BULK IMPORT MODAL                                       */}
      {/* ========================================================== */}
      {isBulkImportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Bulk User Import</h3>
                  <p className="text-xs text-slate-500">
                    Upload student rosters, faculty batches, or department cohorts via CSV/Excel
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsBulkImportOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {importDoneCount !== null ? (
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-950 space-y-4 text-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <div>
                  <h4 className="text-base font-black">Bulk Ingestion Completed</h4>
                  <p className="text-xs font-semibold text-emerald-800 mt-1">
                    {importDoneCount} user accounts successfully added and queued for email delivery.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsBulkImportOpen(false)}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Close & View Directory
                </button>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                {/* Target Configuration */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">Target Role:</label>
                    <select
                      value={importRole}
                      onChange={(e) => setImportRole(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 cursor-pointer"
                    >
                      <option value="Student">Student Roster</option>
                      <option value="Course Instructor">Faculty Roster</option>
                      <option value="Course Coordinator">Coordinators</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">Batch Cohort:</label>
                    <select
                      value={importBatch}
                      onChange={(e) => setImportBatch(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 cursor-pointer"
                    >
                      {BATCHES.filter((b) => b !== 'All Batches').map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Department:</label>
                  <select
                    value={importDept}
                    onChange={(e) => setImportDept(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 cursor-pointer"
                  >
                    {DEPARTMENTS.filter((d) => d !== 'All Departments').map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Upload Box */}
                <div className="border-2 border-dashed border-slate-300 hover:border-indigo-400 bg-slate-50 rounded-2xl p-6 text-center space-y-2 cursor-pointer transition-colors">
                  <FileSpreadsheet className="w-8 h-8 text-indigo-600 mx-auto" />
                  <div className="font-bold text-slate-800 text-xs">
                    Drop CSV or Excel (.xlsx) file here, or browse
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Expected columns: First Name, Last Name, Email, Register No, Programme
                  </p>
                </div>

                {/* Sample Template Link */}
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                  <span>Need the standard CSV structure?</span>
                  <button
                    type="button"
                    onClick={() => showToast('Sample CSV template downloaded.', 'info')}
                    className="text-indigo-600 font-bold hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <Download className="w-3 h-3" />
                    Download Template
                  </button>
                </div>

                {/* Modal Footer Actions */}
                <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsBulkImportOpen(false)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isImportProcessing}
                    onClick={handleExecuteBulkImport}
                    className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-2"
                  >
                    {isImportProcessing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Validating & Ingesting...
                      </>
                    ) : (
                      <>
                        <UploadCloud className="w-4 h-4" />
                        Execute Import (3 sample records)
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* 6. VIEW USER MODAL                                         */}
      {/* ========================================================== */}
      {viewingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-black text-base flex items-center justify-center shadow-xs">
                  {viewingUser.firstName[0]}
                  {viewingUser.lastName[0]}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    {viewingUser.name}
                    {renderStatusBadge(viewingUser.status)}
                  </h3>
                  <p className="text-xs text-slate-500 font-mono">
                    {viewingUser.registerNumber} • {viewingUser.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setViewingUser(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Role</span>
                <span className="font-bold text-slate-900 mt-0.5 block">{viewingUser.role}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Batch</span>
                <span className="font-bold text-slate-900 mt-0.5 block">{viewingUser.batch}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 col-span-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Department</span>
                <span className="font-bold text-slate-900 mt-0.5 block">{viewingUser.department}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 col-span-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Programme</span>
                <span className="font-bold text-slate-900 mt-0.5 block">{viewingUser.programme}</span>
              </div>
            </div>

            {/* Account Activity Logs */}
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-xs">
              <div className="font-bold text-slate-700 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                Access & Security Audit
              </div>
              <div className="text-[11px] text-slate-600">Joined on: <strong>{viewingUser.joinedDate}</strong></div>
              <div className="text-[11px] text-slate-600">Last Active: <strong>{viewingUser.lastLogin || 'N/A'}</strong></div>
              {viewingUser.failedLoginAttempts ? (
                <div className="text-[11px] text-rose-700 font-semibold">
                  Failed Attempts: <strong>{viewingUser.failedLoginAttempts} attempts (Account Locked)</strong>
                </div>
              ) : null}
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setEditingUser(viewingUser);
                  setViewingUser(null);
                }}
                className="px-4 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Edit Profile
              </button>
              <button
                type="button"
                onClick={() => setViewingUser(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* 7. EDIT USER MODAL                                         */}
      {/* ========================================================== */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <Edit3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Edit User Profile</h3>
                  <p className="text-xs text-slate-500 font-mono">{editingUser.registerNumber}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Names */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">First Name</label>
                  <input
                    type="text"
                    value={editingUser.firstName}
                    onChange={(e) => setEditingUser({ ...editingUser, firstName: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Last Name</label>
                  <input
                    type="text"
                    value={editingUser.lastName}
                    onChange={(e) => setEditingUser({ ...editingUser, lastName: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Email & Register No */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Email</label>
                  <input
                    type="email"
                    value={editingUser.email}
                    onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Register No</label>
                  <input
                    type="text"
                    value={editingUser.registerNumber}
                    onChange={(e) => setEditingUser({ ...editingUser, registerNumber: e.target.value.toUpperCase() })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 font-mono uppercase focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Role & Status */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Role</label>
                  <select
                    value={editingUser.role}
                    onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value as UserRole })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 cursor-pointer"
                  >
                    <option value="Student">Student</option>
                    <option value="Course Instructor">Course Instructor</option>
                    <option value="Course Coordinator">Course Coordinator</option>
                    <option value="ERP Admin">ERP Admin</option>
                    <option value="Super Admin">Super Admin</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Status</label>
                  <select
                    value={editingUser.status}
                    onChange={(e) => setEditingUser({ ...editingUser, status: e.target.value as UserStatus })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Invited">Invited</option>
                    <option value="Locked">Locked</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Department */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Department</label>
                <select
                  value={editingUser.department}
                  onChange={(e) => setEditingUser({ ...editingUser, department: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 cursor-pointer"
                >
                  {DEPARTMENTS.filter((d) => d !== 'All Departments').map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveEditUser}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

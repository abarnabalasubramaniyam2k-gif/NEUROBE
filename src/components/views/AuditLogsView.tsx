import React, { useState, useMemo } from 'react';
import {
  FileCheck2,
  Search,
  Filter,
  Download,
  Calendar,
  User,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Layers,
  ArrowUpDown,
  RotateCcw,
  Sparkles,
  ChevronRight,
  Eye,
  SlidersHorizontal,
  Table as TableIcon,
  GitCommit,
  Hash,
  FileSpreadsheet,
  Check,
  Lock,
  ArrowUpRight,
  Tag,
  Laptop,
  ArrowRight
} from 'lucide-react';
import { AUDIT_LOG_ENTRIES } from '../../mockData';
import { AuditLogEntry, AuditActionType, AuditEntityType, AuditStatus } from '../../types';
import { AuditLogDetailsDrawer } from './AuditLogDetailsDrawer';

interface AuditLogsViewProps {
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const AuditLogsView: React.FC<AuditLogsViewProps> = ({ onTriggerAiJob }) => {
  // View mode: Table vs Timeline
  const [viewMode, setViewMode] = useState<'table' | 'timeline'>('table');

  // Search and Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<string>('all');
  const [selectedActionType, setSelectedActionType] = useState<string>('all');
  const [selectedEntityType, setSelectedEntityType] = useState<string>('all');
  const [selectedDateRange, setSelectedDateRange] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Selected Log for Details Drawer
  const [selectedEntry, setSelectedEntry] = useState<AuditLogEntry | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Export State
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  // Extract unique users from entries
  const userOptions = useMemo(() => {
    const userMap = new Map<string, string>();
    AUDIT_LOG_ENTRIES.forEach((e) => {
      userMap.set(e.actor.id, e.actor.name);
    });
    return Array.from(userMap.entries()).map(([id, name]) => ({ id, name }));
  }, []);

  // Action types
  const actionTypeOptions: AuditActionType[] = [
    'User Management',
    'Curriculum & Syllabus',
    'Assessments & Marks',
    'Feature & Governance',
    'CO-PO Mapping',
    'Academic Structure',
    'System & Security',
  ];

  // Entity types
  const entityTypeOptions: AuditEntityType[] = [
    'User Profile',
    'Syllabus Master',
    'Exam Marks',
    'Feature Configuration',
    'CO-PO Matrix',
    'Course Offering',
    'Program Outcome',
  ];

  // Filtered entries
  const filteredEntries = useMemo(() => {
    return AUDIT_LOG_ENTRIES.filter((entry) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesActor = entry.actor.name.toLowerCase().includes(q) || entry.actor.email.toLowerCase().includes(q);
        const matchesAction = entry.action.toLowerCase().includes(q);
        const matchesEntity = entry.entity.toLowerCase().includes(q) || entry.entityType.toLowerCase().includes(q);
        const matchesSummary = entry.summary?.toLowerCase().includes(q);
        const matchesJustification = entry.justification?.toLowerCase().includes(q);
        const matchesId = entry.id.toLowerCase().includes(q);

        if (!matchesActor && !matchesAction && !matchesEntity && !matchesSummary && !matchesJustification && !matchesId) {
          return false;
        }
      }

      // 2. User Filter
      if (selectedUser !== 'all' && entry.actor.id !== selectedUser && !entry.actor.name.includes(selectedUser)) {
        return false;
      }

      // 3. Action Type Filter
      if (selectedActionType !== 'all' && entry.actionType !== selectedActionType) {
        return false;
      }

      // 4. Entity Type Filter
      if (selectedEntityType !== 'all' && entry.entityType !== selectedEntityType) {
        return false;
      }

      // 5. Status Filter
      if (selectedStatus !== 'all' && entry.status !== selectedStatus) {
        return false;
      }

      // 6. Date Range Filter
      if (selectedDateRange !== 'all') {
        const entryDate = new Date(entry.timestamp);
        const now = new Date('2026-08-23T23:59:59Z');
        const diffHours = (now.getTime() - entryDate.getTime()) / (1000 * 60 * 60);

        if (selectedDateRange === 'today' && diffHours > 24) return false;
        if (selectedDateRange === '7d' && diffHours > 24 * 7) return false;
        if (selectedDateRange === '30d' && diffHours > 24 * 30) return false;
      }

      return true;
    });
  }, [searchQuery, selectedUser, selectedActionType, selectedEntityType, selectedDateRange, selectedStatus]);

  const handleOpenDrawer = (entry: AuditLogEntry) => {
    setSelectedEntry(entry);
    setIsDrawerOpen(true);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedUser('all');
    setSelectedActionType('all');
    setSelectedEntityType('all');
    setSelectedDateRange('all');
    setSelectedStatus('all');
  };

  const handleExportCsv = () => {
    setIsExporting(true);
    if (onTriggerAiJob) {
      onTriggerAiJob('Exporting NBA Accreditation Criterion 3 & 4 Immutable Audit Log Trail', 'Institutional Governance');
    }

    setTimeout(() => {
      // Build CSV string
      const headers = ['Audit ID', 'Timestamp', 'User/Actor', 'Actor Role', 'Action', 'Action Type', 'Entity', 'Entity Type', 'Status', 'Summary', 'Justification'];
      const rows = filteredEntries.map((e) => [
        `"${e.id}"`,
        `"${e.timestamp}"`,
        `"${e.actor.name}"`,
        `"${e.actor.roleTitle}"`,
        `"${e.action}"`,
        `"${e.actionType}"`,
        `"${e.entity}"`,
        `"${e.entityType}"`,
        `"${e.status}"`,
        `"${(e.summary || '').replace(/"/g, '""')}"`,
        `"${(e.justification || '').replace(/"/g, '""')}"`,
      ]);

      const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `NEUROBE_Audit_Logs_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 2500);
    }, 800);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
      case 'Success':
      case 'Completed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Modified':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Flagged':
      case 'Warning':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Rejected':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getActionTypeBadge = (type: string) => {
    switch (type) {
      case 'User Management':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Curriculum & Syllabus':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Assessments & Marks':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Feature & Governance':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'CO-PO Mapping':
        return 'bg-cyan-50 text-cyan-700 border-cyan-200';
      case 'Academic Structure':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedUser !== 'all' ||
    selectedActionType !== 'all' ||
    selectedEntityType !== 'all' ||
    selectedDateRange !== 'all' ||
    selectedStatus !== 'all';

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-xs font-bold border border-purple-200">
              Institutional Governance
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Cryptographically Signed Logs
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-mono border border-slate-200">
              NBA Criteria 3 & 4
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Academic Audit Trail & Activity Logs
          </h1>
          <p className="text-xs text-slate-600 max-w-2xl">
            Searchable, tamper-evident chronological timeline of institutional modifications, approvals, roster updates, and curriculum endorsements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={isExporting}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            {isExporting ? (
              <RotateCcw className="w-4 h-4 animate-spin text-purple-400" />
            ) : exportSuccess ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Download className="w-4 h-4 text-purple-300" />
            )}
            {exportSuccess ? 'Downloaded CSV' : 'Export Audit Report'}
          </button>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-semibold uppercase tracking-wider text-[11px]">Total Filtered Events</span>
            <FileCheck2 className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">{filteredEntries.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">Across 7 Academic Modules</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-semibold uppercase tracking-wider text-[11px]">Approvals & Sign-offs</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-600">
            {AUDIT_LOG_ENTRIES.filter((e) => e.status === 'Approved' || e.status === 'Success').length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Human-in-the-Loop Verified</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-semibold uppercase tracking-wider text-[11px]">Manual Overrides / Edits</span>
            <SlidersHorizontal className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-blue-600">
            {AUDIT_LOG_ENTRIES.filter((e) => e.status === 'Modified').length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">e.g. OCR mark corrections</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-semibold uppercase tracking-wider text-[11px]">Privacy Protection</span>
            <Lock className="w-4 h-4 text-slate-700" />
          </div>
          <div className="text-2xl font-black text-slate-800">100%</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1">Zero Passwords / Tokens Exposed</div>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        {/* Search Bar + View Toggle */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by actor (e.g. Meena, Arun, Priya, Karthik), action, entity (CS301, Kavin Raj), or justification..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all font-medium"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* View Mode Toggle */}
            <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
                Table View
              </button>
              <button
                type="button"
                onClick={() => setViewMode('timeline')}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  viewMode === 'timeline'
                    ? 'bg-white text-purple-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <GitCommit className="w-3.5 h-3.5" />
                Timeline View
              </button>
            </div>
          </div>
        </div>

        {/* Structured Dropdown Filters */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
          {/* 1. Filter: User */}
          <div>
            <label className="block text-[10.5px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Actor / User
            </label>
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
            >
              <option value="all">All Stakeholders</option>
              {userOptions.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Filter: Action Type */}
          <div>
            <label className="block text-[10.5px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Action Type
            </label>
            <select
              value={selectedActionType}
              onChange={(e) => setSelectedActionType(e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
            >
              <option value="all">All Action Types</option>
              {actionTypeOptions.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Filter: Entity Type */}
          <div>
            <label className="block text-[10.5px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Entity Type
            </label>
            <select
              value={selectedEntityType}
              onChange={(e) => setSelectedEntityType(e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
            >
              <option value="all">All Entity Types</option>
              {entityTypeOptions.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Filter: Date Range */}
          <div>
            <label className="block text-[10.5px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Date Window
            </label>
            <select
              value={selectedDateRange}
              onChange={(e) => setSelectedDateRange(e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
            >
              <option value="all">All Time History</option>
              <option value="today">Today (Past 24 Hours)</option>
              <option value="7d">Past 7 Days</option>
              <option value="30d">Past 30 Days</option>
            </select>
          </div>
        </div>

        {/* Quick Filter Tag Bar */}
        <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-slate-500 font-semibold text-[11px] mr-1">Quick Scenarios:</span>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('Kavin Raj');
                setSelectedActionType('User Management');
              }}
              className="px-2.5 py-1 rounded-md bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 text-[11px] font-medium transition-colors cursor-pointer"
            >
              User Creation (Kavin Raj)
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('syllabus');
                setSelectedActionType('Curriculum & Syllabus');
              }}
              className="px-2.5 py-1 rounded-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-[11px] font-medium transition-colors cursor-pointer"
            >
              Syllabus Approvals (Arun Kumar)
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('mark');
                setSelectedActionType('Assessments & Marks');
              }}
              className="px-2.5 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[11px] font-medium transition-colors cursor-pointer"
            >
              OCR Mark Corrections (Priya Selvam)
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('feature');
                setSelectedActionType('Feature & Governance');
              }}
              className="px-2.5 py-1 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 text-[11px] font-medium transition-colors cursor-pointer"
            >
              Feature Configs (Karthik Rajan)
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('CO–PO');
                setSelectedActionType('CO-PO Mapping');
              }}
              className="px-2.5 py-1 rounded-md bg-cyan-50 hover:bg-cyan-100 text-cyan-700 border border-cyan-200 text-[11px] font-medium transition-colors cursor-pointer"
            >
              CO-PO Mapping (Arun Kumar)
            </button>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-slate-500 hover:text-purple-700 font-bold flex items-center gap-1 text-[11px] cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Main Content: Table or Timeline */}
      {filteredEntries.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 shadow-xs text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800">No matching audit logs found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search criteria, clearing active filters, or expanding the date window.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : viewMode === 'table' ? (
        /* TABLE VIEW */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Activity Records ({filteredEntries.length})
            </span>
            <span className="text-[11px] text-slate-500 font-mono">
              Click any record to inspect Before & After states
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100/60 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                  <th className="py-3 px-4">User / Actor</th>
                  <th className="py-3 px-4">Action</th>
                  <th className="py-3 px-4">Entity</th>
                  <th className="py-3 px-4">Date / Time</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEntries.map((entry) => (
                  <tr
                    key={entry.id}
                    onClick={() => handleOpenDrawer(entry)}
                    className="hover:bg-purple-50/40 transition-colors cursor-pointer group"
                  >
                    {/* 1. User Column */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-slate-800 text-purple-300 font-bold text-xs flex items-center justify-center shrink-0">
                          {entry.actor.name.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <span className="font-bold text-slate-900 text-xs block group-hover:text-purple-700 transition-colors">
                            {entry.actor.name}
                          </span>
                          <span className="text-[10px] text-slate-500 font-medium block truncate max-w-[150px]">
                            {entry.actor.roleTitle}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* 2. Action Column */}
                    <td className="py-3.5 px-4">
                      <div className="space-y-1 max-w-sm">
                        <span className="font-semibold text-slate-900 block leading-tight text-xs">
                          {entry.action}
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.2 rounded-md border ${getActionTypeBadge(
                              entry.actionType
                            )}`}
                          >
                            {entry.actionType}
                          </span>
                          {entry.diffSummary && (
                            <span className="text-[10.5px] text-slate-500 font-mono truncate max-w-[220px]">
                              {entry.diffSummary}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* 3. Entity Column */}
                    <td className="py-3.5 px-4">
                      <div className="space-y-0.5">
                        <span className="font-semibold text-slate-800 block text-xs truncate max-w-[180px]">
                          {entry.entity}
                        </span>
                        <span className="text-[10px] text-purple-700 bg-purple-50 border border-purple-200/60 px-1.5 py-0.2 rounded inline-block font-mono">
                          {entry.entityType}
                        </span>
                      </div>
                    </td>

                    {/* 4. Date / Time Column */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="space-y-0.5">
                        <span className="font-semibold text-slate-800 text-xs block">
                          {entry.relativeTime}
                        </span>
                        <span className="text-[10.5px] text-slate-400 font-mono block">
                          {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </td>

                    {/* 5. Status Column */}
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${getStatusBadge(
                          entry.status
                        )}`}
                      >
                        {entry.status}
                      </span>
                    </td>

                    {/* 6. Action CTA Column */}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDrawer(entry);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-purple-700 hover:bg-purple-100/60 transition-colors inline-flex items-center gap-1 text-xs font-semibold cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Inspect Diff</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* TIMELINE VIEW */
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Chronological Activity Timeline</h2>
              <p className="text-xs text-slate-500">Ordered by event execution timestamp</p>
            </div>
            <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
              {filteredEntries.length} chronological events
            </span>
          </div>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
            {filteredEntries.map((entry) => (
              <div
                key={entry.id}
                onClick={() => handleOpenDrawer(entry)}
                className="relative group cursor-pointer"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-white border-2 border-purple-600 flex items-center justify-center group-hover:scale-125 transition-transform shadow-xs">
                  <div className="w-2 h-2 rounded-full bg-purple-600"></div>
                </div>

                {/* Timeline Card */}
                <div className="bg-slate-50 hover:bg-purple-50/40 p-4 rounded-xl border border-slate-200 group-hover:border-purple-300 transition-all space-y-2.5 shadow-2xs">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="w-7 h-7 rounded-full bg-slate-800 text-purple-300 font-bold text-xs flex items-center justify-center shrink-0">
                        {entry.actor.name.charAt(0)}
                      </div>
                      <span className="font-bold text-slate-900 text-xs">{entry.actor.name}</span>
                      <span className="text-[10px] text-slate-500 font-medium font-mono">
                        ({entry.actor.roleTitle})
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.2 rounded-md border ${getActionTypeBadge(
                          entry.actionType
                        )}`}
                      >
                        {entry.actionType}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10.5px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadge(
                          entry.status
                        )}`}
                      >
                        {entry.status}
                      </span>
                      <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {entry.relativeTime}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-purple-700 transition-colors">
                    {entry.action}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">{entry.summary}</p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 text-xs flex-wrap gap-2">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
                      <span>
                        Target: <strong className="text-slate-800">{entry.entity}</strong>
                      </span>
                      {entry.diffSummary && (
                        <>
                          <span>•</span>
                          <span className="text-purple-700 bg-purple-50 px-1.5 py-0.2 rounded font-sans font-medium">
                            {entry.diffSummary}
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      className="text-purple-700 hover:text-purple-900 font-bold text-xs flex items-center gap-1"
                    >
                      Inspect Before & After
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Details Slide-over Drawer */}
      <AuditLogDetailsDrawer
        entry={selectedEntry}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
};

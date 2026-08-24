import React, { useState } from 'react';
import {
  Gauge,
  Sliders,
  AlertTriangle,
  CheckCircle2,
  X,
  Building,
  Globe,
  RotateCcw,
  History,
  Search,
  Filter,
  Layers,
  ChevronDown,
  Edit3,
  BookOpen,
  FileCheck,
  HelpCircle,
  ScanLine,
  FileSpreadsheet,
  Plus,
  Minus,
  Sparkles,
  Info,
  ShieldCheck,
  Check
} from 'lucide-react';

export interface UsageLimitItem {
  id: string;
  name: string;
  category: string;
  description: string;
  unit: string;
  period: string; // e.g., 'Per Semester', 'Academic Year', 'Per Active Course'
  globalLimit: number;
  institutionOverrides: Record<string, number | undefined>; // instName -> custom limit
  // Mock usage statistics per institution or global
  globalUsage: number;
  institutionUsage: Record<string, number>;
  lastUpdated: string;
  updatedBy: string;
  iconType: 'courses' | 'tests' | 'questions' | 'marks' | 'cia';
}

const INITIAL_USAGE_LIMITS: UsageLimitItem[] = [
  {
    id: 'limit_max_courses',
    name: 'Maximum Courses',
    category: 'Curriculum & Structure',
    description: 'Upper threshold of concurrently active OBE course catalog definitions across academic programs.',
    unit: 'courses',
    period: 'Academic Year',
    globalLimit: 120,
    institutionOverrides: {
      'Vetri Institute of Technology': 140,
      'PSG College of Technology': 160,
    },
    globalUsage: 96,
    institutionUsage: {
      'Vetri Institute of Technology': 118,
      'PSG College of Technology': 132,
      'SSN College of Engineering': 88,
      'Thiagarajar College of Engineering': 75,
      'Kumaraguru College of Technology': 92,
      'Coimbatore Institute of Technology': 80,
      'Sri Sivasubramaniya Nadar College': 70,
    },
    lastUpdated: 'Today at 10:15 AM',
    updatedBy: 'Karthik Rajan (Super Admin)',
    iconType: 'courses',
  },
  {
    id: 'limit_max_tests',
    name: 'Maximum Tests Generated',
    category: 'Assessment Studio',
    description: 'Volume cap for diagnostic, formative, and summative test generation pipelines.',
    unit: 'tests',
    period: 'Per Semester',
    globalLimit: 450,
    institutionOverrides: {
      'Vetri Institute of Technology': 450,
      'SSN College of Engineering': 500,
    },
    globalUsage: 450, // Reached limit!
    institutionUsage: {
      'Vetri Institute of Technology': 450, // 450/450 -> 100% LIMIT REACHED!
      'PSG College of Technology': 390,
      'SSN College of Engineering': 480,
      'Thiagarajar College of Engineering': 310,
      'Kumaraguru College of Technology': 410,
      'Coimbatore Institute of Technology': 350,
      'Sri Sivasubramaniya Nadar College': 290,
    },
    lastUpdated: 'Yesterday at 03:30 PM',
    updatedBy: 'Karthik Rajan (Super Admin)',
    iconType: 'tests',
  },
  {
    id: 'limit_questions_per_course',
    name: 'Maximum Questions per Course',
    category: 'Bloom’s Taxonomy Bank',
    description: 'Maximum AI-synthesized Bloom’s taxonomy (K1–K6) questions permitted in any single course repository.',
    unit: 'questions',
    period: 'Per Course',
    globalLimit: 500,
    institutionOverrides: {
      'Vetri Institute of Technology': 500,
      'PSG College of Technology': 650,
    },
    globalUsage: 320,
    institutionUsage: {
      'Vetri Institute of Technology': 320, // 320 / 500 used (matches user prompt example)
      'PSG College of Technology': 580,
      'SSN College of Engineering': 310,
      'Thiagarajar College of Engineering': 240,
      'Kumaraguru College of Technology': 420,
      'Coimbatore Institute of Technology': 315,
      'Sri Sivasubramaniya Nadar College': 260,
    },
    lastUpdated: '22 Feb 2026, 09:00 AM',
    updatedBy: 'Karthik Rajan (Super Admin)',
    iconType: 'questions',
  },
  {
    id: 'limit_marks_extract_ops',
    name: 'Maximum Marks Extraction Operations per Course',
    category: 'Vision OCR Engine',
    description: 'Handwritten CIA ledger and answer sheet OCR ingestion runs allocated per registered course.',
    unit: 'operations',
    period: 'Per Evaluation Cycle',
    globalLimit: 60,
    institutionOverrides: {
      'Vetri Institute of Technology': 60,
    },
    globalUsage: 48,
    institutionUsage: {
      'Vetri Institute of Technology': 48, // 48 / 60 used (80%)
      'PSG College of Technology': 52,
      'SSN College of Engineering': 41,
      'Thiagarajar College of Engineering': 35,
      'Kumaraguru College of Technology': 58, // 58/60 near limit
      'Coimbatore Institute of Technology': 39,
      'Sri Sivasubramaniya Nadar College': 30,
    },
    lastUpdated: '20 Feb 2026, 01:20 PM',
    updatedBy: 'Karthik Rajan (Super Admin)',
    iconType: 'marks',
  },
  {
    id: 'limit_cia_papers',
    name: 'Maximum CIA Question Papers per Course',
    category: 'Examination Blueprints',
    description: 'Locked Continuous Internal Assessment (CIA I, II, III & Model) multi-set blueprint generation budget.',
    unit: 'paper sets',
    period: 'Per Course / Semester',
    globalLimit: 10,
    institutionOverrides: {
      'Vetri Institute of Technology': 10,
      'PSG College of Technology': 14,
    },
    globalUsage: 8,
    institutionUsage: {
      'Vetri Institute of Technology': 8, // 8 / 10 used (80%)
      'PSG College of Technology': 14, // 14 / 14 (100% reached on override)
      'SSN College of Engineering': 7,
      'Thiagarajar College of Engineering': 6,
      'Kumaraguru College of Technology': 9,
      'Coimbatore Institute of Technology': 8,
      'Sri Sivasubramaniya Nadar College': 5,
    },
    lastUpdated: '19 Feb 2026, 04:45 PM',
    updatedBy: 'Karthik Rajan (Super Admin)',
    iconType: 'cia',
  },
];

const INSTITUTION_LIST = [
  'Vetri Institute of Technology',
  'PSG College of Technology',
  'SSN College of Engineering',
  'Thiagarajar College of Engineering',
  'Kumaraguru College of Technology',
  'Coimbatore Institute of Technology',
  'Sri Sivasubramaniya Nadar College',
];

interface UsageLimitsViewProps {
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const UsageLimitsView: React.FC<UsageLimitsViewProps> = ({ onTriggerAiJob }) => {
  const [limits, setLimits] = useState<UsageLimitItem[]>(INITIAL_USAGE_LIMITS);
  const [scopeType, setScopeType] = useState<'global' | 'institution'>('global');
  const [selectedInstitution, setSelectedInstitution] = useState<string>('Vetri Institute of Technology');

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Normal' | 'Near Limit' | 'Limit Reached' | 'Overridden'>('All');

  // Edit Limit Modal State
  const [editingItem, setEditingItem] = useState<{
    item: UsageLimitItem;
    currentConfiguredLimit: number;
    newLimitValue: number;
    scopeLabel: string;
    isOverride: boolean;
  } | null>(null);

  // Success Toast Notification
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const showNotification = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Helper to compute effective limit, usage, percentage, and state
  const getLimitMetrics = (item: UsageLimitItem) => {
    if (scopeType === 'global') {
      const configuredLimit = item.globalLimit;
      const usage = item.globalUsage;
      const percentage = Math.min(100, Math.round((usage / configuredLimit) * 100));
      const isReached = usage >= configuredLimit;
      const isNearLimit = !isReached && percentage >= 75;
      return {
        configuredLimit,
        usage,
        percentage,
        isReached,
        isNearLimit,
        isOverride: false,
        scopeLabel: 'Global Platform',
      };
    } else {
      const override = item.institutionOverrides[selectedInstitution];
      const isOverride = override !== undefined;
      const configuredLimit = isOverride ? override : item.globalLimit;
      const usage = item.institutionUsage[selectedInstitution] ?? Math.round(configuredLimit * 0.7);
      const percentage = Math.min(100, Math.round((usage / configuredLimit) * 100));
      const isReached = usage >= configuredLimit;
      const isNearLimit = !isReached && percentage >= 75;
      return {
        configuredLimit,
        usage,
        percentage,
        isReached,
        isNearLimit,
        isOverride,
        scopeLabel: selectedInstitution,
      };
    }
  };

  // Open Edit Modal
  const handleOpenEditModal = (item: UsageLimitItem) => {
    const metrics = getLimitMetrics(item);
    setEditingItem({
      item,
      currentConfiguredLimit: metrics.configuredLimit,
      newLimitValue: metrics.configuredLimit,
      scopeLabel: metrics.scopeLabel,
      isOverride: metrics.isOverride,
    });
  };

  // Save Limit Changes from Modal
  const handleSaveLimit = () => {
    if (!editingItem) return;
    const { item, newLimitValue } = editingItem;
    const nowStr = 'Just now';
    const updatedUser = 'Karthik Rajan (Super Admin)';

    if (scopeType === 'global') {
      setLimits((prev) =>
        prev.map((l) =>
          l.id === item.id
            ? {
                ...l,
                globalLimit: newLimitValue,
                lastUpdated: nowStr,
                updatedBy: updatedUser,
              }
            : l
        )
      );
      showNotification(`Global limit for "${item.name}" updated to ${newLimitValue} ${item.unit}.`);
      onTriggerAiJob?.(`Updated global quota: ${item.name} -> ${newLimitValue} ${item.unit}`, 'Quota Governance');
    } else {
      setLimits((prev) =>
        prev.map((l) => {
          if (l.id === item.id) {
            return {
              ...l,
              institutionOverrides: {
                ...l.institutionOverrides,
                [selectedInstitution]: newLimitValue,
              },
              lastUpdated: nowStr,
              updatedBy: updatedUser,
            };
          }
          return l;
        })
      );
      showNotification(`Override limit for ${selectedInstitution} set to ${newLimitValue} ${item.unit}.`);
      onTriggerAiJob?.(
        `Configured tenant quota for ${selectedInstitution}: ${item.name} -> ${newLimitValue} ${item.unit}`,
        'Tenant Quota Governance'
      );
    }

    setEditingItem(null);
  };

  // Reset institution limit to Global baseline
  const handleResetToGlobal = (itemId: string, itemName: string) => {
    setLimits((prev) =>
      prev.map((l) => {
        if (l.id === itemId) {
          const newOverrides = { ...l.institutionOverrides };
          delete newOverrides[selectedInstitution];
          return {
            ...l,
            institutionOverrides: newOverrides,
            lastUpdated: 'Just now',
            updatedBy: 'Karthik Rajan (Super Admin)',
          };
        }
        return l;
      })
    );
    showNotification(`Reset "${itemName}" to inherit Global Platform quota for ${selectedInstitution}.`, 'info');
    onTriggerAiJob?.(`Reset ${itemName} quota override for ${selectedInstitution}`, 'Governance');
  };

  // Render Icon Helper
  const renderLimitIcon = (iconType: UsageLimitItem['iconType'], isReached: boolean) => {
    switch (iconType) {
      case 'courses':
        return <Layers className={`w-5 h-5 ${isReached ? 'text-rose-600' : 'text-purple-600'}`} />;
      case 'tests':
        return <FileCheck className={`w-5 h-5 ${isReached ? 'text-rose-600' : 'text-purple-600'}`} />;
      case 'questions':
        return <BookOpen className={`w-5 h-5 ${isReached ? 'text-rose-600' : 'text-purple-600'}`} />;
      case 'marks':
        return <ScanLine className={`w-5 h-5 ${isReached ? 'text-rose-600' : 'text-purple-600'}`} />;
      case 'cia':
        return <FileSpreadsheet className={`w-5 h-5 ${isReached ? 'text-rose-600' : 'text-purple-600'}`} />;
      default:
        return <Gauge className={`w-5 h-5 ${isReached ? 'text-rose-600' : 'text-purple-600'}`} />;
    }
  };

  // Filter items
  const filteredLimits = limits.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.period.toLowerCase().includes(searchQuery.toLowerCase());

    const { isReached, isNearLimit, isOverride } = getLimitMetrics(item);
    let matchesStatus = true;
    if (statusFilter === 'Normal') matchesStatus = !isReached && !isNearLimit;
    if (statusFilter === 'Near Limit') matchesStatus = isNearLimit;
    if (statusFilter === 'Limit Reached') matchesStatus = isReached;
    if (statusFilter === 'Overridden') matchesStatus = isOverride;

    return matchesSearch && matchesStatus;
  });

  // Calculate summary metrics
  const totalQuotasCount = limits.length;
  const reachedCount = limits.filter((l) => getLimitMetrics(l).isReached).length;
  const nearLimitCount = limits.filter((l) => getLimitMetrics(l).isNearLimit).length;
  const overrideCount = limits.filter((l) => getLimitMetrics(l).isOverride).length;

  return (
    <div id="usage-limits-root" className="space-y-6 animate-fadeIn pb-12">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-3 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 animate-slideDown">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold">{notification.message}</span>
          <button
            type="button"
            onClick={() => setNotification(null)}
            className="text-slate-400 hover:text-white ml-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <Sliders className="w-4 h-4" />
              </div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">
                Usage Limits & Quota Governance
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200">
                Super Admin Scope
              </span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed max-w-2xl">
              Configure and enforce operational thresholds, generative AI allocations, and assessment volume limits across Global Platform baselines or specific autonomous institutions.
            </p>
          </div>

          {/* Quick Summary Pill Badges */}
          <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200/70 text-xs font-medium">
            <div className="px-2.5 py-1 bg-indigo-50 text-indigo-800 rounded-lg font-bold flex items-center gap-1.5 border border-indigo-200/60">
              <Gauge className="w-3.5 h-3.5 text-indigo-600" />
              {totalQuotasCount} Quotas Configured
            </div>
            {reachedCount > 0 && (
              <div className="px-2.5 py-1 bg-rose-50 text-rose-800 rounded-lg font-bold flex items-center gap-1.5 border border-rose-200/60 animate-pulse">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                {reachedCount} Limit Reached
              </div>
            )}
            {nearLimitCount > 0 && (
              <div className="px-2.5 py-1 bg-amber-50 text-amber-800 rounded-lg font-bold flex items-center gap-1.5 border border-amber-200/60">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                {nearLimitCount} Near Capacity
              </div>
            )}
            {scopeType === 'institution' && (
              <div className="px-2.5 py-1 bg-purple-50 text-purple-800 rounded-lg font-bold flex items-center gap-1.5 border border-purple-200/60">
                <Sliders className="w-3.5 h-3.5 text-purple-600" />
                {overrideCount} Overrides
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Scope Selector Control Panel */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-5 text-white shadow-md border border-slate-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Quota Enforcement Scope
            </span>
            <h3 className="text-base font-bold text-white">
              {scopeType === 'global' ? 'Global Platform Quotas' : `Institution Scope: ${selectedInstitution}`}
            </h3>
            <p className="text-xs text-slate-300">
              {scopeType === 'global'
                ? 'Standard platform-wide allocation ceilings applied to all participating universities and campuses.'
                : 'Custom institution allowances, high-capacity campus grants, or specialized evaluation budgets.'}
            </p>
          </div>

          {/* Scope Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Scope Type Segmented Buttons */}
            <div className="bg-slate-800/90 p-1 rounded-xl border border-slate-700 flex items-center shadow-inner">
              <button
                type="button"
                onClick={() => setScopeType('global')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  scopeType === 'global'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                Global Platform
              </button>
              <button
                type="button"
                onClick={() => setScopeType('institution')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  scopeType === 'institution'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Building className="w-3.5 h-3.5" />
                Specific Institution
              </button>
            </div>

            {/* Institution Dropdown */}
            {scopeType === 'institution' && (
              <div className="relative animate-fadeIn">
                <select
                  value={selectedInstitution}
                  onChange={(e) => setSelectedInstitution(e.target.value)}
                  className="appearance-none bg-slate-800 hover:bg-slate-750 text-white text-xs font-bold pl-3.5 pr-8 py-2 rounded-xl border border-indigo-500/50 shadow-xs focus:outline-none focus:ring-2 focus:ring-indigo-400 cursor-pointer min-w-[240px]"
                >
                  {INSTITUTION_LIST.map((inst) => (
                    <option key={inst} value={inst} className="bg-slate-900 text-white py-1">
                      {inst}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-indigo-300 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            )}
          </div>
        </div>

        {/* Scope Context Hint Banner */}
        <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <Info className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>
              {scopeType === 'global' ? (
                <>Global limits protect multi-tenant infrastructure across <strong>18 Institutions</strong> and <strong>1,840 Faculty</strong>.</>
              ) : (
                <>Managing quota overrides for <strong>{selectedInstitution}</strong>. Non-overridden quotas inherit default Global ceilings.</>
              )}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-400">
              Active Academic Session: <strong className="text-slate-200">AY 2025–26 (Odd/Even Sem)</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search limits by name, category, or period..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <div className="flex items-center gap-1 text-xs font-semibold text-slate-600 shrink-0">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span>Filter Status:</span>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          >
            <option value="All">All Quotas ({limits.length})</option>
            <option value="Normal">Normal Usage</option>
            <option value="Near Limit">Near Limit (≥75%)</option>
            <option value="Limit Reached">Limit Reached (100%)</option>
            {scopeType === 'institution' && <option value="Overridden">Institution Overrides</option>}
          </select>
        </div>
      </div>

      {/* Configurable Quota Cards List / Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredLimits.map((item) => {
          const { configuredLimit, usage, percentage, isReached, isNearLimit, isOverride, scopeLabel } =
            getLimitMetrics(item);

          return (
            <div
              key={item.id}
              id={`quota-card-${item.id}`}
              className={`bg-white rounded-2xl border p-5 shadow-2xs transition-all relative overflow-hidden ${
                isReached
                  ? 'border-rose-300 ring-1 ring-rose-200 bg-gradient-to-r from-rose-50/20 via-white to-white'
                  : isNearLimit
                  ? 'border-amber-200/90 hover:border-amber-300'
                  : 'border-slate-200/90 hover:border-indigo-200'
              }`}
            >
              {/* Card Header & Content */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                      isReached
                        ? 'bg-rose-100 border-rose-200 text-rose-700'
                        : isNearLimit
                        ? 'bg-amber-100 border-amber-200 text-amber-700'
                        : 'bg-indigo-50 border-indigo-100 text-indigo-700'
                    }`}
                  >
                    {renderLimitIcon(item.iconType, isReached)}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900 tracking-tight">
                        {item.name}
                      </h3>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                        {item.category}
                      </span>
                      {item.period && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100">
                          Period: {item.period}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Right Top Status & Edit Trigger */}
                <div className="flex items-center gap-3 self-end lg:self-center shrink-0">
                  {/* Current Usage vs Configured Limit Display */}
                  <div className="text-right">
                    <div className="text-xs font-mono font-bold text-slate-900">
                      <span className="text-sm font-black text-indigo-950">{usage.toLocaleString()}</span>
                      <span className="text-slate-400 mx-1">/</span>
                      <span className="text-slate-600">{configuredLimit.toLocaleString()} {item.unit}</span>
                      <span className="text-[11px] text-slate-500 font-normal ml-1">used</span>
                    </div>
                    <span
                      className={`text-[11px] font-bold ${
                        isReached
                          ? 'text-rose-700'
                          : isNearLimit
                          ? 'text-amber-700'
                          : 'text-emerald-700'
                      }`}
                    >
                      {percentage}% consumed
                    </span>
                  </div>

                  {/* Edit Action Button */}
                  <button
                    type="button"
                    onClick={() => handleOpenEditModal(item)}
                    className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center gap-1.5 border border-indigo-200/80 transition-all hover:shadow-xs cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit Limit
                  </button>
                </div>
              </div>

              {/* Progress Bar Component */}
              <div className="space-y-1.5 mb-3">
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
                  <span>Current Utilization</span>
                  <span className="font-mono">{usage} / {configuredLimit} {item.unit} ({percentage}%)</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/60">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isReached
                        ? 'bg-rose-600 shadow-rose-200 shadow-sm'
                        : isNearLimit
                        ? 'bg-amber-500'
                        : 'bg-indigo-600'
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>

              {/* NON-DESTRUCTIVE WARNING STATE (When Limit is Reached) */}
              {isReached && (
                <div className="mt-3 p-3.5 rounded-xl bg-rose-50 border border-rose-200/90 text-rose-900 animate-fadeIn flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0 mt-0.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="text-xs font-bold text-rose-950 flex items-center gap-2">
                      <span>Quota Exhausted: {item.name}</span>
                      <span className="px-2 py-0.2 rounded-full bg-rose-200 text-rose-800 text-[10px] font-mono font-bold">
                        100% Reached
                      </span>
                    </div>
                    <p className="text-xs text-rose-800 leading-relaxed font-medium">
                      “Generation limit reached. Contact platform administrator or update the configured limit.”
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenEditModal(item)}
                    className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold shrink-0 transition-colors shadow-xs cursor-pointer flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Increase Limit
                  </button>
                </div>
              )}

              {/* Bottom Metadata & Badges */}
              <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-500">
                <div className="flex flex-wrap items-center gap-2">
                  {/* Scope Badge */}
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold border border-slate-200">
                    {scopeType === 'global' ? (
                      <Globe className="w-3 h-3 text-slate-500" />
                    ) : (
                      <Building className="w-3 h-3 text-indigo-600" />
                    )}
                    <span>Scope: <strong>{scopeLabel}</strong></span>
                  </div>

                  {scopeType === 'institution' && (
                    <>
                      {isOverride ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-purple-50 text-purple-800 font-bold border border-purple-200">
                          <Sliders className="w-3 h-3 text-purple-600" />
                          Institution Override ({configuredLimit} {item.unit})
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium border border-slate-200">
                          <Globe className="w-3 h-3 text-slate-400" />
                          Inherited from Global ({item.globalLimit} {item.unit})
                        </span>
                      )}

                      {/* Reset override button */}
                      {isOverride && (
                        <button
                          type="button"
                          onClick={() => handleResetToGlobal(item.id, item.name)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-2 py-0.5 rounded-md border border-purple-200 transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-2.5 h-2.5" />
                          Reset to Global
                        </button>
                      )}
                    </>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-slate-400">
                    <History className="w-3 h-3" />
                    <span>Last updated: <strong className="text-slate-600">{item.lastUpdated}</strong></span>
                  </div>
                  <span>By: <strong className="text-slate-600">{item.updatedBy}</strong></span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Safety Policy & Architecture Note */}
      <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Non-Destructive Quota Protection Architecture
            </h4>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              When an operational quota ceiling is met, real-time generation stops gracefully without affecting existing course files, historical test papers, or approved marks ledgers. Administrators can adjust limits on-demand with zero service interruption.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================== */}
      {/* EDIT LIMIT MODAL                                           */}
      {/* ========================================================== */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <Edit3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Configure Quota: {editingItem.item.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Target Scope: <strong className="text-indigo-700">{editingItem.scopeLabel}</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Content */}
            <div className="space-y-4 text-xs">
              {/* Scope & Period Overview Box */}
              <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-slate-700">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Scope
                  </span>
                  <span className="font-bold text-slate-900 text-xs flex items-center gap-1 mt-0.5">
                    {scopeType === 'global' ? (
                      <Globe className="w-3.5 h-3.5 text-slate-600" />
                    ) : (
                      <Building className="w-3.5 h-3.5 text-indigo-600" />
                    )}
                    {editingItem.scopeLabel}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Enforcement Period
                  </span>
                  <span className="font-bold text-slate-900 text-xs mt-0.5 block">
                    {editingItem.item.period}
                  </span>
                </div>
              </div>

              {/* Current Limit vs New Limit */}
              <div className="grid grid-cols-2 gap-3">
                {/* Current Limit (Read-Only) */}
                <div className="p-3 bg-slate-100 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    Current Limit
                  </span>
                  <div className="text-base font-black font-mono text-slate-800">
                    {editingItem.currentConfiguredLimit.toLocaleString()} {editingItem.item.unit}
                  </div>
                  <span className="text-[10px] text-slate-500 block">
                    {editingItem.isOverride ? 'Institution Override' : 'Global Default'}
                  </span>
                </div>

                {/* New Limit Input */}
                <div className="p-3 bg-indigo-50/60 rounded-xl border border-indigo-200 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-900 block">
                    New Limit
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      max={50000}
                      value={editingItem.newLimitValue}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          newLimitValue: Math.max(1, parseInt(e.target.value) || 0),
                        })
                      }
                      className="w-full px-2.5 py-1 text-base font-black font-mono text-indigo-900 bg-white border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <span className="text-[11px] font-bold text-indigo-700 shrink-0">
                      {editingItem.item.unit}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Increase Preset Buttons */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-slate-600 block">Quick Adjustments:</span>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { label: '+10%', mult: 1.1 },
                    { label: '+25%', mult: 1.25 },
                    { label: '+50%', mult: 1.5 },
                    { label: 'Double (2x)', mult: 2.0 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() =>
                        setEditingItem({
                          ...editingItem,
                          newLimitValue: Math.round(editingItem.currentConfiguredLimit * preset.mult),
                        })
                      }
                      className="py-1.5 px-2 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 rounded-lg text-xs font-bold border border-slate-200 transition-colors cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Impact Notice */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 flex items-start gap-2 leading-relaxed">
                <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <span>
                  Updating this limit will immediately unlock or expand generation operations for coordinators and faculty under <strong>{editingItem.scopeLabel}</strong>.
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveLimit}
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

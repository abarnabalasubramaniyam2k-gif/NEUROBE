import React, { useState } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  School,
  Sparkles,
  Layers,
  GraduationCap,
  Users,
  Settings2,
  TrendingUp,
  FileCheck2,
  Download,
  Building,
  Activity,
  Cpu,
  Sliders,
  Database,
  UserPlus,
  RefreshCw,
  Zap,
  ArrowUpRight,
  Search,
  ExternalLink,
  ShieldCheck,
  Check,
  X,
  Clock,
  Key
} from 'lucide-react';
import {
  AreaChart,
  Area,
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
import { SUPER_ADMIN_METRICS, INSTITUTION_INFO, USER_PROFILES } from '../../mockData';
import { StatusChip } from '../common/StatusChip';
import { AiBadge } from '../common/AiBadge';
import { FeatureManagementView } from './FeatureManagementView';
import { UsageLimitsView } from './UsageLimitsView';
import { ProgramOutcomeManagementView } from './ProgramOutcomeManagementView';
import { RolesPermissionsView } from './RolesPermissionsView';
import { AuditLogsView } from './AuditLogsView';

interface SuperAdminViewProps {
  activeModule?: string;
  onSelectModule?: (module: string) => void;
  onOpenExportModal: () => void;
  onTriggerAiJob: (title: string, module: string) => void;
}

export const SuperAdminView: React.FC<SuperAdminViewProps> = ({
  activeModule = 'overview',
  onSelectModule,
  onOpenExportModal,
  onTriggerAiJob,
}) => {
  if (activeModule === 'feature_flags') {
    return <FeatureManagementView onTriggerAiJob={onTriggerAiJob} />;
  }
  if (activeModule === 'usage_limits') {
    return <UsageLimitsView onTriggerAiJob={onTriggerAiJob} />;
  }
  if (activeModule === 'po_management') {
    return <ProgramOutcomeManagementView onTriggerAiJob={onTriggerAiJob} />;
  }
  if (activeModule === 'roles_permissions') {
    return <RolesPermissionsView onTriggerAiJob={onTriggerAiJob} />;
  }
  if (activeModule === 'audit_logs') {
    return <AuditLogsView onTriggerAiJob={onTriggerAiJob} />;
  }
  const [featureFlags, setFeatureFlags] = useState(SUPER_ADMIN_METRICS.featureFlags);
  const [runningHealthCheck, setRunningHealthCheck] = useState(false);
  const [healthSuccess, setHealthSuccess] = useState(false);
  const [institutionSearch, setInstitutionSearch] = useState('');
  const [selectedTimeRange, setSelectedTimeRange] = useState<'6m' | '1y' | 'all'>('6m');

  // Quick Action Modal States
  const [activeModal, setActiveModal] = useState<
    'features' | 'limits' | 'po_versions' | 'users' | null
  >(null);

  // Quick action form states
  const [gpuLimit, setGpuLimit] = useState(1000);
  const [tokenBudgetM, setTokenBudgetM] = useState(50);
  const [rpmLimit, setRpmLimit] = useState(120);
  const [limitsSaved, setLimitsSaved] = useState(false);

  const [poVersionsList, setPoVersionsList] = useState(SUPER_ADMIN_METRICS.poVersions);
  const [selectedPoVersion, setSelectedPoVersion] = useState('po_v4');

  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserName, setNewUserName] = useState('');
  const [newUserRole, setNewUserRole] = useState('erp_admin');
  const [newUserInstitution, setNewUserInstitution] = useState('Vetri Institute of Technology');
  const [userCreatedSuccess, setUserCreatedSuccess] = useState(false);

  const toggleFeature = (key: string) => {
    setFeatureFlags((prev) =>
      prev.map((f) =>
        f.key === key
          ? { ...f, status: f.status === 'Enabled' ? 'Disabled' : 'Enabled' }
          : f
      )
    );
    onTriggerAiJob(`Toggled feature flag: ${key}`, 'Platform Governance');
  };

  const handleRunHealthCheck = () => {
    setRunningHealthCheck(true);
    setHealthSuccess(false);
    onTriggerAiJob('Global NBA Criteria 3 & 4 Comprehensive Audit across 18 Institutions', 'Institutional Governance');
    setTimeout(() => {
      setRunningHealthCheck(false);
      setHealthSuccess(true);
    }, 1500);
  };

  const handleSaveLimits = (e: React.FormEvent) => {
    e.preventDefault();
    setLimitsSaved(true);
    onTriggerAiJob(`Updated System Quotas: GPU=${gpuLimit}h, Tokens=${tokenBudgetM}M, RPM=${rpmLimit}`, 'Resource Allocation Engine');
    setTimeout(() => {
      setLimitsSaved(false);
      setActiveModal(null);
    }, 1200);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserEmail || !newUserName) return;
    setUserCreatedSuccess(true);
    onTriggerAiJob(`Provisioned ${newUserRole} account for ${newUserName} (${newUserEmail})`, 'Identity Federation Service');
    setTimeout(() => {
      setUserCreatedSuccess(false);
      setNewUserEmail('');
      setNewUserName('');
      setActiveModal(null);
    }, 1200);
  };

  const filteredInstitutions = SUPER_ADMIN_METRICS.institutionComparison.filter(
    (inst) =>
      inst.name.toLowerCase().includes(institutionSearch.toLowerCase()) ||
      inst.location.toLowerCase().includes(institutionSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Executive Overview Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 rounded-2xl p-6 text-white shadow-md relative overflow-hidden border border-purple-900/30">
        <div className="absolute right-0 top-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 text-xs font-semibold border border-purple-400/30">
                <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
                Karthik Rajan • Super Admin
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                NBA Tier-1 Multi-Tenancy Hub
              </span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              Global OBE Governance & Intelligence Platform
            </h2>
            <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
              Consolidated outcome monitoring across 18 connected autonomous institutes, supervising 48,250 stakeholders and continuous NBA Tier-1 accreditation health indices.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRunHealthCheck}
              disabled={runningHealthCheck}
              className="px-4 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-950/40 flex items-center gap-2 transition-all cursor-pointer disabled:opacity-75"
            >
              <Sparkles className={`w-4 h-4 ${runningHealthCheck ? 'animate-spin' : 'animate-pulse'}`} />
              {runningHealthCheck ? 'Auditing 18 Institutes...' : 'Run Global NBA Audit'}
            </button>
            <button
              type="button"
              onClick={onOpenExportModal}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Consolidated SAR Dossier
            </button>
          </div>
        </div>

        {healthSuccess && (
          <div className="mt-4 p-3 bg-emerald-500/20 border border-emerald-400/40 rounded-xl text-emerald-200 text-xs flex items-center justify-between animate-fadeIn">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Comprehensive Audit complete: 18/18 Institutions passed SAR Criteria 3 & 4 data integrity benchmark.
            </span>
            <span className="text-[10px] font-mono opacity-80">Sync ID: #AUD-2026-904</span>
          </div>
        )}
      </div>

      {/* 4 Top Required Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Active Institutions */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Active Institutions
            </span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <School className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">
              {SUPER_ADMIN_METRICS.activeInstitutions}
            </span>
            <span className="text-xs font-bold text-emerald-600 flex items-center">
              +2 this sem
            </span>
          </div>
          <p className="text-slate-500 text-xs mt-1">Autonomous & Affiliated Hubs</p>
        </div>

        {/* Total Users */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Platform Users
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">
              {SUPER_ADMIN_METRICS.totalUsers.toLocaleString()}
            </span>
            <span className="text-xs font-bold text-indigo-600">
              3.8k faculty • 44.4k stu
            </span>
          </div>
          <p className="text-slate-500 text-xs mt-1">Across 18 enterprise domains</p>
        </div>

        {/* Active Courses */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Active Courses
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">
              {SUPER_ADMIN_METRICS.activeCourses.toLocaleString()}
            </span>
            <span className="text-xs font-bold text-blue-600">100% OBE mapped</span>
          </div>
          <p className="text-slate-500 text-xs mt-1">R2024 & R2021 CBCS Curricula</p>
        </div>

        {/* AI Operations */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              AI Operations
            </span>
            <div className="w-9 h-9 rounded-xl bg-pink-50 flex items-center justify-center text-pink-600">
              <Cpu className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">
              {SUPER_ADMIN_METRICS.aiOperations.toLocaleString()}
            </span>
            <span className="text-xs font-bold text-pink-600 flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +24% MoM
            </span>
          </div>
          <p className="text-slate-500 text-xs mt-1">Tensor matrices & OCR parses</p>
        </div>
      </div>

      {/* Quick Actions Bar for Super Admin */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-purple-600" />
            <h3 className="text-sm font-bold text-slate-900">Super Admin Quick Actions</h3>
          </div>
          <span className="text-xs text-slate-500">Instant configuration controls</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => {
              if (onSelectModule) {
                onSelectModule('feature_flags');
              } else {
                setActiveModal('features');
              }
            }}
            className="p-3 rounded-xl border border-purple-200 bg-purple-50/50 hover:bg-purple-100 text-purple-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Settings2 className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Manage Features</span>
              <span className="text-[10px] text-purple-700 font-normal">Toggle OBE modules</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              if (onSelectModule) {
                onSelectModule('usage_limits');
              } else {
                setActiveModal('limits');
              }
            }}
            className="p-3 rounded-xl border border-indigo-200 bg-indigo-50/50 hover:bg-indigo-100 text-indigo-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Sliders className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Configure Usage Limits</span>
              <span className="text-[10px] text-indigo-700 font-normal">Quotas & Allocations</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              if (onSelectModule) {
                onSelectModule('po_management');
              } else {
                setActiveModal('po_versions');
              }
            }}
            className="p-3 rounded-xl border border-blue-200 bg-blue-50/50 hover:bg-blue-100 text-blue-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Database className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Manage PO Versions</span>
              <span className="text-[10px] text-blue-700 font-normal">NBA 2026 / WA Scheme</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('users')}
            className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <UserPlus className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Manage Users</span>
              <span className="text-[10px] text-emerald-700 font-normal">Provision accounts</span>
            </div>
          </button>
        </div>
      </div>

      {/* Usage-Limit Alerts Box */}
      <div className="bg-amber-50/80 border border-amber-200/90 rounded-2xl p-4 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <h3 className="text-sm font-bold text-amber-900">Infrastructure & Usage-Limit Alerts</h3>
          </div>
          <span className="text-xs text-amber-700 font-medium">3 Active Notices</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {SUPER_ADMIN_METRICS.usageLimitAlerts.map((alert) => (
            <div
              key={alert.id}
              className="bg-white p-3.5 rounded-xl border border-amber-200/80 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-900">{alert.title}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      alert.type === 'alert'
                        ? 'bg-rose-100 text-rose-700'
                        : alert.type === 'warning'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {alert.type.toUpperCase()}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed mb-3">{alert.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveModal('limits');
                  onTriggerAiJob(`Super Admin selected alert action: ${alert.actionLabel}`, 'Resource Manager');
                }}
                className="text-xs font-bold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 py-1.5 px-2.5 rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer w-full"
              >
                {alert.actionLabel}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modern Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Feature Usage Trend Chart (2 columns) */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900">Feature Usage Trend</h3>
              <p className="text-xs text-slate-500">Monthly breakdown of AI operations across all modules</p>
            </div>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold text-slate-600">
              <button
                type="button"
                onClick={() => setSelectedTimeRange('6m')}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  selectedTimeRange === '6m' ? 'bg-white text-purple-700 shadow-2xs font-bold' : 'hover:text-slate-900'
                }`}
              >
                6 Months
              </button>
              <button
                type="button"
                onClick={() => setSelectedTimeRange('1y')}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  selectedTimeRange === '1y' ? 'bg-white text-purple-700 shadow-2xs font-bold' : 'hover:text-slate-900'
                }`}
              >
                1 Year
              </button>
              <button
                type="button"
                onClick={() => setSelectedTimeRange('all')}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  selectedTimeRange === 'all' ? 'bg-white text-purple-700 shadow-2xs font-bold' : 'hover:text-slate-900'
                }`}
              >
                All Time
              </button>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SUPER_ADMIN_METRICS.featureUsageTrend} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorOcr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EC4899" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#EC4899" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorBlooms" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorCopo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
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
                <Area type="monotone" dataKey="ocrPaperParser" name="OCR Answer Sheets" stroke="#EC4899" strokeWidth={2} fillOpacity={1} fill="url(#colorOcr)" />
                <Area type="monotone" dataKey="bloomsGen" name="Bloom's Questions" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#colorBlooms)" />
                <Area type="monotone" dataKey="copoMapping" name="CO-PO Mapping" stroke="#6366F1" strokeWidth={2} fillOpacity={1} fill="url(#colorCopo)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Usage by Module (1 column) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-base font-bold text-slate-900">AI Usage by Module</h3>
              <AiBadge type="AI Inferred" confidence={99} />
            </div>
            <p className="text-xs text-slate-500">Distribution of 342,890 tensor computations</p>
          </div>

          <div className="space-y-3.5 my-auto">
            {SUPER_ADMIN_METRICS.aiUsageByModule.map((item) => (
              <div key={item.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">{item.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-mono text-[11px]">{item.operations.toLocaleString()} ops</span>
                    <span className="font-bold text-slate-900">{item.percent}%</span>
                  </div>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.percent}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-purple-50 rounded-xl border border-purple-100 text-purple-900 text-xs flex items-center justify-between">
            <span className="font-medium">All 4 AI Sub-engines operational</span>
            <span className="font-bold text-purple-700 font-mono">99.98% SLA</span>
          </div>
        </div>
      </div>

      {/* Platform Activity Chart & Recent Administrative Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Platform Activity Chart (24-Hour Throughput) */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Platform Activity Throughput</h3>
              <p className="text-xs text-slate-500">Requests per minute over 24-hour cycle across 18 connected institutes</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-emerald-700">Peak: 7,490 req/m</span>
            </div>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SUPER_ADMIN_METRICS.platformActivity} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(val: number) => [`${val.toLocaleString()} requests`, 'Traffic']}
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="requests" radius={[6, 6, 0, 0]}>
                  {SUPER_ADMIN_METRICS.platformActivity.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.requests > 6000 ? '#8B5CF6' : entry.requests > 3000 ? '#A78BFA' : '#CBD5E1'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Administrative Activity (1 column) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Recent Admin Activity</h3>
            <button
              type="button"
              onClick={() => onSelectModule?.('audit_logs')}
              className="text-[11px] text-purple-700 font-bold bg-purple-50 hover:bg-purple-100 px-2.5 py-0.5 rounded-full border border-purple-200 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>View All Logs</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
            {SUPER_ADMIN_METRICS.auditLogs.map((log, idx) => (
              <div
                key={idx}
                onClick={() => onSelectModule?.('audit_logs')}
                className="p-2.5 rounded-xl border border-slate-100 hover:border-purple-300 hover:bg-purple-50/40 bg-slate-50/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-slate-900">{log.user}</span>
                  <span className="text-[10px] text-slate-400 font-mono">{log.time}</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">{log.action}</p>
                <div className="flex items-center justify-between mt-1.5 pt-1.5 border-t border-slate-200/50 text-[10px] text-slate-400">
                  <span className="font-medium text-purple-700">{log.role}</span>
                  <span className="font-mono">{log.ip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Institution Usage Comparison Table */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">Institution Usage Comparison</h3>
            <p className="text-xs text-slate-500">Cross-institutional OBE compliance index and AI operational load</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter institution or city..."
                value={institutionSearch}
                onChange={(e) => setInstitutionSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <button
              type="button"
              onClick={() => onTriggerAiJob('Re-benchmark Institution Readiness Scores', 'Governance Aggregator')}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Sync
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] font-bold bg-slate-50/50">
                <th className="py-3 px-4">Institution Name</th>
                <th className="py-3 px-4">Tier & Structure</th>
                <th className="py-3 px-4 text-right">Active Users</th>
                <th className="py-3 px-4 text-right">Active Courses</th>
                <th className="py-3 px-4 text-right">AI Operations</th>
                <th className="py-3 px-4 text-center">NBA Readiness</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInstitutions.map((inst, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{inst.name}</div>
                    <div className="text-[11px] text-slate-500">{inst.location}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold">
                      {inst.tier}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-slate-800">
                    {inst.users.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-medium text-slate-700">
                    {inst.courses}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-purple-700 font-bold">
                    {inst.aiOps.toLocaleString()}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 bg-slate-200 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            inst.readiness >= 95
                              ? 'bg-emerald-500'
                              : inst.readiness >= 90
                              ? 'bg-purple-600'
                              : 'bg-amber-500'
                          }`}
                          style={{ width: `${inst.readiness}%` }}
                        />
                      </div>
                      <span className="font-bold font-mono text-slate-800 text-[11px]">
                        {inst.readiness}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        inst.status === 'Tier-1 Certified'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-100 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {inst.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => onTriggerAiJob(`Audit dossier query for ${inst.name}`, 'Institution Dossier')}
                      className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold rounded-lg text-[11px] transition-colors cursor-pointer"
                    >
                      Inspect
                    </button>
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

      {/* 1. Manage Features Modal */}
      {activeModal === 'features' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                  <Settings2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Manage OBE Platform Features</h3>
                  <p className="text-xs text-slate-500">Toggle active AI modules & institutional guardrails</p>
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

            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {featureFlags.map((flag) => (
                <div
                  key={flag.key}
                  className="p-4 rounded-xl border border-slate-200 hover:border-purple-200 bg-slate-50/50 flex items-start justify-between gap-4 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-slate-900">{flag.name}</span>
                      <span className="px-2 py-0.2 rounded-full bg-slate-200 text-slate-700 text-[10px] font-semibold">
                        {flag.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{flag.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFeature(flag.key)}
                    className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      flag.status === 'Enabled'
                        ? 'bg-purple-600 text-white shadow-xs'
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    {flag.status}
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Configure Usage Limits Modal */}
      {activeModal === 'limits' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <Sliders className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Configure Platform Usage Limits</h3>
                  <p className="text-xs text-slate-500">Tune GPU pools, token quotas and throttle rates</p>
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

            <form onSubmit={handleSaveLimits} className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label className="font-bold text-slate-800">Vision OCR GPU Hours Pool</label>
                  <span className="font-mono font-bold text-purple-700">{gpuLimit} GPU-Hours</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="3000"
                  step="50"
                  value={gpuLimit}
                  onChange={(e) => setGpuLimit(Number(e.target.value))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
                <span className="text-[11px] text-slate-500">Supports up to ~150,000 OCR answer booklet pages per month</span>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label className="font-bold text-slate-800">Gemini LLM Token Budget (Monthly)</label>
                  <span className="font-mono font-bold text-indigo-700">{tokenBudgetM} Million Tokens</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="200"
                  step="5"
                  value={tokenBudgetM}
                  onChange={(e) => setTokenBudgetM(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
                <span className="text-[11px] text-slate-500">Syllabus correlation, question generation & remedial tutoring drills</span>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label className="font-bold text-slate-800">Max Ingestion Requests Per Minute (RPM)</label>
                  <span className="font-mono font-bold text-slate-800">{rpmLimit} RPM / Institution</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="300"
                  step="10"
                  value={rpmLimit}
                  onChange={(e) => setRpmLimit(Number(e.target.value))}
                  className="w-full accent-slate-800 cursor-pointer"
                />
                <span className="text-[11px] text-slate-500">Rate limit cap per autonomous institute tenant</span>
              </div>

              {limitsSaved && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Usage limits updated and applied across all nodes in real time.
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
                  className="px-5 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                >
                  Save Quotas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Manage PO Versions Modal */}
      {activeModal === 'po_versions' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Manage NBA Program Outcome (PO) Versions</h3>
                  <p className="text-xs text-slate-500">Configure global PO1-PO12 definitions and PSO schemas</p>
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

            <div className="space-y-3">
              {poVersionsList.map((ver) => (
                <div
                  key={ver.id}
                  onClick={() => setSelectedPoVersion(ver.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedPoVersion === ver.id
                      ? 'border-purple-600 bg-purple-50/60 ring-2 ring-purple-400/20'
                      : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">{ver.version}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          ver.status.includes('Active')
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {ver.status}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 font-mono">Released: {ver.releaseDate}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-600 mt-2">
                    <span><strong>{ver.posCount}</strong> Program Outcomes (PO1–PO12)</span>
                    <span>•</span>
                    <span><strong>{ver.psosCount}</strong> Discipline PSOs</span>
                    <span>•</span>
                    <span>Bound to <strong>{ver.regulationsCount}</strong> Active Regulations</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl text-blue-950 text-xs">
              <strong>NBA 2026 Tier-1 v4.2 Note:</strong> In accordance with Washington Accord 2026 revisions, PO5 (Modern Tools) now mandates AI-assisted software modeling and ethical safety bounds.
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onTriggerAiJob('Deploy PO Version Diff Report for NBA Review Committee', 'Governance')}
                className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export Schema Diff
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onTriggerAiJob(`Set active global PO version to: ${selectedPoVersion}`, 'Governance Engine');
                    setActiveModal(null);
                  }}
                  className="px-5 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Set as Active Global Version
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Manage Users Modal */}
      {activeModal === 'users' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Provision Institutional User</h3>
                  <p className="text-xs text-slate-500">Add institutional admins, coordinators, and faculty</p>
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

            <form onSubmit={handleCreateUser} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Rajesh Sundaram"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Institutional Email</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. rajesh.sundaram@vetri.edu.in"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Assigned Persona Role</label>
                  <select
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="erp_admin">ERP Admin (COE Cell)</option>
                    <option value="course_coordinator">Course Coordinator</option>
                    <option value="course_instructor">Course Instructor</option>
                    <option value="super_admin">Super Admin / Dean</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Institution</label>
                  <select
                    value={newUserInstitution}
                    onChange={(e) => setNewUserInstitution(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    {SUPER_ADMIN_METRICS.institutionComparison.map((i) => (
                      <option key={i.name} value={i.name}>{i.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {userCreatedSuccess && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Account provisioned successfully. Temporary credential dispatched via institutional SSO.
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
                  className="px-5 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Provision User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

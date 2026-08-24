import React, { useState } from 'react';
import {
  Settings2,
  FileText,
  CalendarClock,
  BookOpen,
  ListTodo,
  ScanLine,
  FileSpreadsheet,
  Check,
  X,
  AlertTriangle,
  Info,
  Building,
  Globe,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  History,
  Search,
  Filter,
  CheckCircle2,
  ChevronDown,
  Layers,
  ArrowRight,
  Cpu,
  Lock,
  Eye,
  SlidersHorizontal
} from 'lucide-react';
import { SUPER_ADMIN_METRICS, INSTITUTION_INFO } from '../../mockData';

export interface FeatureItem {
  id: string;
  name: string;
  category: 'AI Extraction' | 'Content Generation' | 'Assessment & Blueprints' | 'Outcome Analytics';
  description: string;
  iconName: 'file-text' | 'calendar-clock' | 'book-open' | 'list-todo' | 'scan-line' | 'file-spreadsheet';
  globalStatus: 'Enabled' | 'Disabled';
  institutionOverrides: Record<string, 'Enabled' | 'Disabled' | undefined>; // instName -> status
  lastUpdated: string;
  updatedBy: string;
  aiEngine: string;
  quotaImpact: string;
  approvedArtifactsNote: string;
}

const INITIAL_FEATURES: FeatureItem[] = [
  {
    id: 'feat_syllabus_extract',
    name: 'Syllabus Extraction',
    category: 'AI Extraction',
    description: 'Automated OCR & NLP parsing of university curriculum PDFs into structured units, topics, and Bloom’s level prerequisite graphs.',
    iconName: 'file-text',
    globalStatus: 'Enabled',
    institutionOverrides: {
      'Vetri Institute of Technology': 'Enabled',
      'PSG College of Technology': 'Enabled',
    },
    lastUpdated: 'Today at 09:30 AM',
    updatedBy: 'Karthik Rajan (Super Admin)',
    aiEngine: 'Gemini 1.5 Pro Vision & Parser',
    quotaImpact: '15 tokens/page • Low GPU',
    approvedArtifactsNote: 'Existing syllabus schemas, course objectives, and unit trees remain archived.',
  },
  {
    id: 'feat_lesson_plan',
    name: 'Lesson Plan Generation',
    category: 'Content Generation',
    description: 'AI-assisted semester lecture roadmaps, period allocations, pedagogical strategies, and laboratory milestone schedules.',
    iconName: 'calendar-clock',
    globalStatus: 'Enabled',
    institutionOverrides: {
      'Vetri Institute of Technology': 'Enabled',
      'SSN College of Engineering': 'Disabled', // Example override
    },
    lastUpdated: 'Yesterday at 04:15 PM',
    updatedBy: 'Karthik Rajan (Super Admin)',
    aiEngine: 'Gemini 1.5 Flash Reasoning',
    quotaImpact: '45k tokens/plan • Zero GPU',
    approvedArtifactsNote: 'Approved lesson plans and published period calendars remain accessible to faculty and students.',
  },
  {
    id: 'feat_learning_material',
    name: 'Learning Material Generation',
    category: 'Content Generation',
    description: 'Synthesizes course lecture notes, multimedia concept summaries, slide outlines, and remedial study guides tailored to course outcomes.',
    iconName: 'book-open',
    globalStatus: 'Enabled',
    institutionOverrides: {
      'Vetri Institute of Technology': 'Enabled',
    },
    lastUpdated: '22 Feb 2026, 11:20 AM',
    updatedBy: 'Karthik Rajan (Super Admin)',
    aiEngine: 'Gemini 1.5 Pro Pedagogical Synthesis',
    quotaImpact: '80k tokens/module • Moderate GPU',
    approvedArtifactsNote: 'Previously distributed notes and downloadable study guides will stay in student libraries.',
  },
  {
    id: 'feat_question_gen',
    name: 'Question Generation',
    category: 'Assessment & Blueprints',
    description: 'Generates Bloom’s Taxonomy-aligned question banks (K1–K6) with rubrics, model answer schemes, and rigorous CO distribution.',
    iconName: 'list-todo',
    globalStatus: 'Enabled',
    institutionOverrides: {
      'Vetri Institute of Technology': 'Enabled',
      'PSG College of Technology': 'Disabled',
    },
    lastUpdated: '20 Feb 2026, 02:40 PM',
    updatedBy: 'Karthik Rajan (Super Admin)',
    aiEngine: 'Gemini 1.5 Pro Question Blueprinter',
    quotaImpact: '35k tokens/blueprint • Low GPU',
    approvedArtifactsNote: 'Existing approved CIA question papers and locked question banks will remain viewable and printable.',
  },
  {
    id: 'feat_marks_extract',
    name: 'Marks Extraction',
    category: 'AI Extraction',
    description: 'Deep OCR ingestion of handwritten CIA evaluation sheets and mark ledgers with automatic anomaly detection and total validation.',
    iconName: 'scan-line',
    globalStatus: 'Enabled',
    institutionOverrides: {
      'Vetri Institute of Technology': 'Enabled',
    },
    lastUpdated: 'Today at 08:10 AM',
    updatedBy: 'Karthik Rajan (Super Admin)',
    aiEngine: 'Vision Tensor OCR Ingestion Core',
    quotaImpact: '2.5 GPU-sec/sheet • High OCR',
    approvedArtifactsNote: 'All historical verified marks, uploaded audit logs, and locked grade sheets will remain permanent in the ledger.',
  },
  {
    id: 'feat_copo_attain',
    name: 'CO–PO Attainment',
    category: 'Outcome Analytics',
    description: 'Direct & indirect outcome computation engine, student-wise threshold mapping, and automated NBA SAR Criteria 3 table exports.',
    iconName: 'file-spreadsheet',
    globalStatus: 'Enabled',
    institutionOverrides: {
      'Vetri Institute of Technology': 'Enabled',
    },
    lastUpdated: '18 Feb 2026, 05:00 PM',
    updatedBy: 'Karthik Rajan (Super Admin)',
    aiEngine: 'Mathematical Tensor OBE Engine',
    quotaImpact: 'Deterministic Engine • Zero AI Token Cost',
    approvedArtifactsNote: 'Calculated attainment dossiers, batch matrix scores, and NBA SAR tables remain intact and exportable.',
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

interface FeatureManagementViewProps {
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const FeatureManagementView: React.FC<FeatureManagementViewProps> = ({
  onTriggerAiJob,
}) => {
  const [features, setFeatures] = useState<FeatureItem[]>(INITIAL_FEATURES);
  const [scopeType, setScopeType] = useState<'global' | 'institution'>('global');
  const [selectedInstitution, setSelectedInstitution] = useState<string>('Vetri Institute of Technology');
  
  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Enabled' | 'Disabled' | 'Overridden'>('All');

  // Disable Confirmation Modal
  const [pendingDisableFeature, setPendingDisableFeature] = useState<FeatureItem | null>(null);

  // Success Notification toast
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const showNotification = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3500);
  };

  // Helper to get effective status and state for a feature in current scope
  const getFeatureState = (feature: FeatureItem) => {
    if (scopeType === 'global') {
      return {
        status: feature.globalStatus,
        isOverride: false,
        scopeLabel: 'Global Platform',
        canReset: false,
      };
    } else {
      const override = feature.institutionOverrides[selectedInstitution];
      const isOverridden = override !== undefined;
      const effectiveStatus = isOverridden ? override : feature.globalStatus;
      return {
        status: effectiveStatus,
        isOverride: isOverridden,
        scopeLabel: selectedInstitution,
        canReset: isOverridden,
      };
    }
  };

  // Handle Toggle Click
  const handleToggleClick = (feature: FeatureItem) => {
    const { status } = getFeatureState(feature);
    
    // If currently Enabled, toggling will Disable it -> Show Confirmation Modal
    if (status === 'Enabled') {
      setPendingDisableFeature(feature);
    } else {
      // Toggling from Disabled to Enabled -> Execute immediately
      executeToggle(feature, 'Enabled');
    }
  };

  // Execute Toggle (after confirmation or when enabling)
  const executeToggle = (feature: FeatureItem, targetStatus: 'Enabled' | 'Disabled') => {
    const nowStr = 'Just now';
    const updatedUser = 'Karthik Rajan (Super Admin)';

    if (scopeType === 'global') {
      setFeatures((prev) =>
        prev.map((f) =>
          f.id === feature.id
            ? {
                ...f,
                globalStatus: targetStatus,
                lastUpdated: nowStr,
                updatedBy: updatedUser,
              }
            : f
        )
      );

      const actionText = `${targetStatus === 'Enabled' ? 'Enabled' : 'Disabled'} ${feature.name} globally`;
      showNotification(`Global setting updated: ${feature.name} is now ${targetStatus}.`);
      onTriggerAiJob?.(actionText, 'Feature Governance');
    } else {
      // Institution Scope Override
      setFeatures((prev) =>
        prev.map((f) => {
          if (f.id === feature.id) {
            return {
              ...f,
              institutionOverrides: {
                ...f.institutionOverrides,
                [selectedInstitution]: targetStatus,
              },
              lastUpdated: nowStr,
              updatedBy: updatedUser,
            };
          }
          return f;
        })
      );

      const actionText = `Applied institution override for ${feature.name} (${selectedInstitution}) -> ${targetStatus}`;
      showNotification(`Institution override saved for ${selectedInstitution}: ${feature.name} is ${targetStatus}.`);
      onTriggerAiJob?.(actionText, 'Tenant Feature Governance');
    }

    setPendingDisableFeature(null);
  };

  // Reset institution override to inherit from global
  const handleResetToGlobal = (featureId: string, featureName: string) => {
    setFeatures((prev) =>
      prev.map((f) => {
        if (f.id === featureId) {
          const newOverrides = { ...f.institutionOverrides };
          delete newOverrides[selectedInstitution];
          return {
            ...f,
            institutionOverrides: newOverrides,
            lastUpdated: 'Just now',
            updatedBy: 'Karthik Rajan (Super Admin)',
          };
        }
        return f;
      })
    );

    showNotification(`Reset ${featureName} to inherit Global Platform configuration for ${selectedInstitution}.`, 'info');
    onTriggerAiJob?.(`Reset override for ${featureName} on ${selectedInstitution}`, 'Governance');
  };

  // Bulk actions
  const handleBulkSet = (status: 'Enabled' | 'Disabled') => {
    const nowStr = 'Just now';
    if (scopeType === 'global') {
      setFeatures((prev) =>
        prev.map((f) => ({
          ...f,
          globalStatus: status,
          lastUpdated: nowStr,
          updatedBy: 'Karthik Rajan (Super Admin)',
        }))
      );
      showNotification(`All 6 features set to ${status} globally.`);
      onTriggerAiJob?.(`Bulk set all features to ${status} (Global)`, 'Feature Governance');
    } else {
      setFeatures((prev) =>
        prev.map((f) => ({
          ...f,
          institutionOverrides: {
            ...f.institutionOverrides,
            [selectedInstitution]: status,
          },
          lastUpdated: nowStr,
          updatedBy: 'Karthik Rajan (Super Admin)',
        }))
      );
      showNotification(`All 6 features overridden to ${status} for ${selectedInstitution}.`);
      onTriggerAiJob?.(`Bulk set features to ${status} for ${selectedInstitution}`, 'Tenant Governance');
    }
  };

  // Render Icon helper
  const renderFeatureIcon = (iconName: FeatureItem['iconName']) => {
    switch (iconName) {
      case 'file-text':
        return <FileText className="w-5 h-5" />;
      case 'calendar-clock':
        return <CalendarClock className="w-5 h-5" />;
      case 'book-open':
        return <BookOpen className="w-5 h-5" />;
      case 'list-todo':
        return <ListTodo className="w-5 h-5" />;
      case 'scan-line':
        return <ScanLine className="w-5 h-5" />;
      case 'file-spreadsheet':
        return <FileSpreadsheet className="w-5 h-5" />;
      default:
        return <Settings2 className="w-5 h-5" />;
    }
  };

  // Filter features
  const filteredFeatures = features.filter((f) => {
    const matchesSearch =
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = categoryFilter === 'All' || f.category === categoryFilter;

    const { status, isOverride } = getFeatureState(f);
    let matchesStatus = true;
    if (statusFilter === 'Enabled') matchesStatus = status === 'Enabled';
    if (statusFilter === 'Disabled') matchesStatus = status === 'Disabled';
    if (statusFilter === 'Overridden') matchesStatus = isOverride;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const enabledCount = features.filter((f) => getFeatureState(f).status === 'Enabled').length;
  const disabledCount = features.length - enabledCount;
  const overrideCount = features.filter((f) => getFeatureState(f).isOverride).length;

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-3 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 animate-slideDown">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold">{notification.message}</span>
          <button
            type="button"
            onClick={() => setNotification(null)}
            className="text-slate-400 hover:text-white ml-2"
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
              <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
                <Settings2 className="w-4 h-4" />
              </div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">
                Feature Management
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-xs font-bold border border-purple-200">
                Super Admin Scope
              </span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed max-w-2xl">
              Control AI and academic modules available within configured scope. Toggle global platform availability or apply institutional overrides for specific autonomous campuses.
            </p>
          </div>

          {/* Quick Summary Pill Badges */}
          <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200/70 text-xs font-medium">
            <div className="px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded-lg font-bold flex items-center gap-1.5 border border-emerald-200/60">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              {enabledCount} Active
            </div>
            {disabledCount > 0 && (
              <div className="px-2.5 py-1 bg-rose-50 text-rose-800 rounded-lg font-bold flex items-center gap-1.5 border border-rose-200/60">
                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                {disabledCount} Disabled
              </div>
            )}
            {scopeType === 'institution' && (
              <div className="px-2.5 py-1 bg-purple-50 text-purple-800 rounded-lg font-bold flex items-center gap-1.5 border border-purple-200/60">
                <SlidersHorizontal className="w-3.5 h-3.5 text-purple-600" />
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
            <span className="text-[11px] font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Target Execution Scope
            </span>
            <h3 className="text-base font-bold text-white">
              {scopeType === 'global' ? 'Global Platform Scope' : `Institution: ${selectedInstitution}`}
            </h3>
            <p className="text-xs text-slate-300">
              {scopeType === 'global'
                ? 'Changes applied here act as default baselines across all 18 connected institutions unless overridden.'
                : 'Configure specific feature allowances, compliance exemptions, or sandbox modules for this tenant.'}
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
                    ? 'bg-purple-600 text-white shadow-sm'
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
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Building className="w-3.5 h-3.5" />
                Specific Institution
              </button>
            </div>

            {/* Institution Dropdown (When Specific Institution is selected) */}
            {scopeType === 'institution' && (
              <div className="relative animate-fadeIn">
                <select
                  value={selectedInstitution}
                  onChange={(e) => setSelectedInstitution(e.target.value)}
                  className="appearance-none bg-slate-800 hover:bg-slate-750 text-white text-xs font-bold pl-3.5 pr-8 py-2 rounded-xl border border-purple-500/50 shadow-xs focus:outline-none focus:ring-2 focus:ring-purple-400 cursor-pointer min-w-[240px]"
                >
                  {INSTITUTION_LIST.map((inst) => (
                    <option key={inst} value={inst} className="bg-slate-900 text-white py-1">
                      {inst}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-purple-300 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            )}
          </div>
        </div>

        {/* Global/Override Context Hint Banner */}
        <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <Info className="w-4 h-4 text-purple-400 shrink-0" />
            <span>
              {scopeType === 'global' ? (
                <>Global baseline applies to <strong>18 Institutions</strong>, <strong>1,840 Faculty</strong>, and <strong>24,000+ Students</strong>.</>
              ) : (
                <>Managing tenant overrides for <strong>{selectedInstitution}</strong>. Unmodified features automatically inherit Global state.</>
              )}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleBulkSet('Enabled')}
              className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-semibold border border-emerald-500/30 transition-colors cursor-pointer text-[11px]"
            >
              Enable All in Scope
            </button>
            <button
              type="button"
              onClick={() => handleBulkSet('Disabled')}
              className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-semibold border border-rose-500/30 transition-colors cursor-pointer text-[11px]"
            >
              Disable All in Scope
            </button>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search features by name, module, or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <div className="flex items-center gap-1 text-xs font-semibold text-slate-600 shrink-0">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span>Category:</span>
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
          >
            <option value="All">All Categories</option>
            <option value="AI Extraction">AI Extraction</option>
            <option value="Content Generation">Content Generation</option>
            <option value="Assessment & Blueprints">Assessment & Blueprints</option>
            <option value="Outcome Analytics">Outcome Analytics</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Enabled">Enabled Only</option>
            <option value="Disabled">Disabled Only</option>
            {scopeType === 'institution' && <option value="Overridden">Institution Overrides Only</option>}
          </select>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredFeatures.map((feature) => {
          const { status, isOverride, scopeLabel, canReset } = getFeatureState(feature);
          const isEnabled = status === 'Enabled';

          return (
            <div
              key={feature.id}
              className={`bg-white rounded-2xl border p-5 shadow-2xs transition-all flex flex-col justify-between relative overflow-hidden ${
                isEnabled
                  ? 'border-slate-200/90 hover:border-purple-200'
                  : 'border-rose-200/90 bg-rose-50/10'
              }`}
            >
              {/* Top Row: Icon, Name, Category & Status Toggle */}
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isEnabled
                          ? 'bg-purple-50 text-purple-600 border border-purple-100'
                          : 'bg-slate-100 text-slate-400 border border-slate-200'
                      }`}
                    >
                      {renderFeatureIcon(feature.iconName)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-bold text-slate-900 tracking-tight">
                          {feature.name}
                        </h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                          {feature.category}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">
                        {feature.aiEngine}
                      </span>
                    </div>
                  </div>

                  {/* Toggle Control */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleClick(feature)}
                      role="switch"
                      aria-checked={isEnabled}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-600 focus:ring-offset-2 ${
                        isEnabled ? 'bg-purple-600' : 'bg-slate-300'
                      }`}
                    >
                      <span className="sr-only">Toggle {feature.name}</span>
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                          isEnabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-lg ${
                        isEnabled
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {status}
                    </span>
                  </div>
                </div>

                {/* Short Description */}
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {feature.description}
                </p>

                {/* UX State Badges & Scope Label */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {/* Scope Label Badge */}
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
                    {scopeType === 'global' ? (
                      <Globe className="w-3.5 h-3.5 text-slate-500" />
                    ) : (
                      <Building className="w-3.5 h-3.5 text-purple-600" />
                    )}
                    <span>Scope: <strong>{scopeLabel}</strong></span>
                  </div>

                  {/* UX State: Inherited vs Override */}
                  {scopeType === 'institution' && (
                    <>
                      {isOverride ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-50 text-purple-800 text-xs font-bold border border-purple-200">
                          <SlidersHorizontal className="w-3.5 h-3.5 text-purple-600" />
                          Institution Override
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium border border-slate-200">
                          <Globe className="w-3.5 h-3.5 text-slate-400" />
                          Inherited from Global ({feature.globalStatus})
                        </span>
                      )}

                      {/* Reset to Global button if override active */}
                      {canReset && (
                        <button
                          type="button"
                          onClick={() => handleResetToGlobal(feature.id, feature.name)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-2 py-1 rounded-lg border border-purple-200 transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Reset to Global
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Bottom Metadata Bar */}
              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-500">
                <div className="flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 text-slate-400" />
                  <span>Last updated: <strong className="text-slate-700">{feature.lastUpdated}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span>By: <strong className="text-slate-700">{feature.updatedBy}</strong></span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Safety Policy & Architecture Note */}
      <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 mt-0.5">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              OBE Governance & Artifact Retention Policy
            </h4>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              When a module is disabled, real-time AI generation triggers are locked. All previously generated syllabus files, validated OCR marks, question papers, and NBA SAR Criteria reports remain fully preserved in read-only compliance state.
            </p>
          </div>
        </div>
      </div>

      {/* Confirmation Modal for Disabling a Feature */}
      {pendingDisableFeature && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Disable Feature: {pendingDisableFeature.name}?
                  </h3>
                  <p className="text-xs text-slate-500">
                    Target Scope: <strong className="text-purple-700">{scopeType === 'global' ? 'Global Platform' : selectedInstitution}</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingDisableFeature(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Explanation & Impact Body */}
            <div className="space-y-3.5 text-xs text-slate-600">
              <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-950 space-y-1.5">
                <div className="font-bold flex items-center gap-1.5 text-rose-900">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  New AI and Academic Generation will be unavailable
                </div>
                <p className="leading-relaxed">
                  Faculty and coordinators within <strong>{scopeType === 'global' ? 'all 18 institutions' : selectedInstitution}</strong> will no longer be able to initiate new <strong>{pendingDisableFeature.name}</strong> jobs or trigger AI generation for this module.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 space-y-1.5">
                <div className="font-bold flex items-center gap-1.5 text-slate-900">
                  <Eye className="w-4 h-4 text-emerald-600 shrink-0" />
                  Existing Approved Artifacts Remain Visible
                </div>
                <p className="leading-relaxed">
                  {pendingDisableFeature.approvedArtifactsNote} Historical records, audit trails, and SAR compliance documents will remain completely accessible for accreditation reviews.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setPendingDisableFeature(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Keep Enabled
              </button>
              <button
                type="button"
                onClick={() => executeToggle(pendingDisableFeature, 'Disabled')}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <X className="w-4 h-4" />
                Confirm Disable
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import {
  Target,
  History,
  GitBranch,
  Layers,
  CheckCircle2,
  Clock,
  Archive,
  Plus,
  Edit3,
  Eye,
  Copy,
  Building,
  GraduationCap,
  Sparkles,
  AlertTriangle,
  FileCheck,
  ShieldCheck,
  Search,
  Filter,
  Info,
  Calendar,
  ChevronRight,
  ArrowRight,
  X,
  Check,
  RotateCcw,
  BookOpen,
  Lock,
  ChevronDown
} from 'lucide-react';

export interface ProgramOutcomeItem {
  id: string;
  code: string;
  name: string;
  description: string;
  category: 'Graduate Attribute (WA)' | 'Program Specific Outcome (PSO)';
  status: 'Active' | 'Draft' | 'Deprecated';
}

export interface PoVersion {
  id: string;
  versionTag: string; // e.g., 'PO 2025 v1'
  title: string;
  status: 'Active' | 'Draft' | 'Archived';
  effectiveFrom: string; // e.g. 'AY 2024-25 Onwards'
  effectivePeriod: string; // e.g., 'July 2024 – June 2028'
  regulationRef: string; // e.g., 'NBA Tier-1 / Washington Accord R2024'
  institutionScope: string; // 'All Institutions (Global)' or specific institution name
  programmeScope: string; // 'All Engineering Programmes' or 'B.E. Computer Science & Engg'
  approvedBy: string;
  approvedDate: string;
  versionNotes: string;
  poList: ProgramOutcomeItem[];
  changeSummary?: string[];
}

const DEFAULT_PO_LIST_V1: ProgramOutcomeItem[] = [
  {
    id: 'po_1',
    code: 'PO1',
    name: 'Engineering Knowledge',
    description: 'Apply the knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to the solution of complex engineering problems.',
    category: 'Graduate Attribute (WA)',
    status: 'Active',
  },
  {
    id: 'po_2',
    code: 'PO2',
    name: 'Problem Analysis',
    description: 'Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences, and engineering sciences.',
    category: 'Graduate Attribute (WA)',
    status: 'Active',
  },
  {
    id: 'po_3',
    code: 'PO3',
    name: 'Design / Development of Solutions',
    description: 'Design solutions for complex engineering problems and design system components or processes that meet the specified needs with appropriate consideration for the public health and safety, and the cultural, societal, and environmental considerations.',
    category: 'Graduate Attribute (WA)',
    status: 'Active',
  },
  {
    id: 'po_4',
    code: 'PO4',
    name: 'Conduct Investigations of Complex Problems',
    description: 'Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of the information to provide valid conclusions.',
    category: 'Graduate Attribute (WA)',
    status: 'Active',
  },
  {
    id: 'po_5',
    code: 'PO5',
    name: 'Modern Tool Usage',
    description: 'Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modeling to complex engineering activities with an understanding of the limitations.',
    category: 'Graduate Attribute (WA)',
    status: 'Active',
  },
  {
    id: 'po_6',
    code: 'PO6',
    name: 'The Engineer and Society',
    description: 'Apply reasoning informed by the contextual knowledge to assess societal, health, safety, legal and cultural issues and the consequent responsibilities relevant to the professional engineering practice.',
    category: 'Graduate Attribute (WA)',
    status: 'Active',
  },
  {
    id: 'po_7',
    code: 'PO7',
    name: 'Environment and Sustainability',
    description: 'Understand the impact of the professional engineering solutions in societal and environmental contexts, and demonstrate the knowledge of, and need for sustainable development.',
    category: 'Graduate Attribute (WA)',
    status: 'Active',
  },
  {
    id: 'po_8',
    code: 'PO8',
    name: 'Ethics and Professional Conduct',
    description: 'Apply ethical principles and commit to professional ethics and responsibilities and norms of the engineering practice.',
    category: 'Graduate Attribute (WA)',
    status: 'Active',
  },
  {
    id: 'po_9',
    code: 'PO9',
    name: 'Individual and Team Work',
    description: 'Function effectively as an individual, and as a member or leader in diverse teams, and in multidisciplinary settings.',
    category: 'Graduate Attribute (WA)',
    status: 'Active',
  },
  {
    id: 'po_10',
    code: 'PO10',
    name: 'Communication Skills',
    description: 'Communicate effectively on complex engineering activities with the engineering community and with society at large, such as, being able to comprehend and write effective reports and design documentation, make effective presentations, and give and receive clear instructions.',
    category: 'Graduate Attribute (WA)',
    status: 'Active',
  },
  {
    id: 'po_11',
    code: 'PO11',
    name: 'Project Management and Finance',
    description: 'Demonstrate knowledge and understanding of the engineering and management principles and apply these to one’s own work, as a member and leader in a team, to manage projects and in multidisciplinary environments.',
    category: 'Graduate Attribute (WA)',
    status: 'Active',
  },
  {
    id: 'po_12',
    code: 'PO12',
    name: 'Life-long Learning',
    description: 'Recognize the need for, and have the preparation and ability to engage in independent and life-long learning in the broadest context of technological change.',
    category: 'Graduate Attribute (WA)',
    status: 'Active',
  },
  {
    id: 'pso_1',
    code: 'PSO1',
    name: 'Algorithmic & System Software Design',
    description: 'Design, develop, and optimize high-throughput computational workflows, distributed architectures, and secure system software adhering to industry standards.',
    category: 'Program Specific Outcome (PSO)',
    status: 'Active',
  },
  {
    id: 'pso_2',
    code: 'PSO2',
    name: 'AI & Data-Driven Intelligent Systems',
    description: 'Synthesize applied artificial intelligence, deep learning models, and automated data engineering pipelines to formulate robust cognitive solutions.',
    category: 'Program Specific Outcome (PSO)',
    status: 'Active',
  },
];

const INITIAL_PO_VERSIONS: PoVersion[] = [
  {
    id: 'ver_2025_v1',
    versionTag: 'PO 2025 v1',
    title: 'NBA Tier-1 / Washington Accord Baseline (R2024)',
    status: 'Active',
    effectiveFrom: 'June 2024 (AY 2024–25)',
    effectivePeriod: '2024 – 2028 (4 Year Cohort Cycle)',
    regulationRef: 'NBA Tier-1 Criteria 2 & 3 Compliance',
    institutionScope: 'Global Platform (All Participating Institutions)',
    programmeScope: 'Undergraduate Engineering (B.E. / B.Tech CBCS)',
    approvedBy: 'Academic Council & Board of Studies',
    approvedDate: '12 May 2024',
    versionNotes: 'Standard 12 Washington Accord Graduate Attributes + 2 Program Specific Outcomes for Computing disciplines.',
    poList: DEFAULT_PO_LIST_V1,
    changeSummary: [
      'Ratified 12 standard Washington Accord Graduate Attributes',
      'Integrated PSO1 & PSO2 specific to modern data and cognitive systems',
      'Established uniform 3-level (1-Slight, 2-Moderate, 3-Substantial) CO-PO mapping rubric',
    ],
  },
  {
    id: 'ver_2026_draft',
    versionTag: 'PO 2026 Draft v2',
    title: 'Proposed AICTE / NEP-2020 Sustainability Harmonization',
    status: 'Draft',
    effectiveFrom: 'Proposed July 2026 (AY 2026–27)',
    effectivePeriod: '2026 – 2030 (Planned)',
    regulationRef: 'NEP 2020 & AICTE Model Curriculum Update',
    institutionScope: 'Vetri Institute of Technology',
    programmeScope: 'B.E. Computer Science and Engineering',
    approvedBy: 'Pending Board of Studies Approval',
    approvedDate: 'In Review (Work in Progress)',
    versionNotes: 'Draft version emphasizing generative AI ethics, circular economy modeling in PO7, and micro-credentials alignment.',
    poList: DEFAULT_PO_LIST_V1.map((p) =>
      p.code === 'PO7'
        ? {
            ...p,
            description:
              'Analyze the societal and environmental ramifications of computational systems, incorporating circular computing, carbon-aware cloud algorithms, and UN Sustainable Development Goals (SDGs).',
          }
        : p
    ),
    changeSummary: [
      'Refined PO7 to explicitly include circular computing & UN SDG impact metrics',
      'Strengthened PO8 with Generative AI copyright and algorithmic ethics compliance',
    ],
  },
  {
    id: 'ver_2021_archived',
    versionTag: 'PO 2021 Legacy',
    title: 'Regulation 2021 NBA Baseline',
    status: 'Archived',
    effectiveFrom: 'June 2021',
    effectivePeriod: '2021 – 2024 (Completed Cohorts)',
    regulationRef: 'Anna University R2021 Scheme',
    institutionScope: 'Global Platform (All Participating Institutions)',
    programmeScope: 'All Engineering Programmes',
    approvedBy: 'State University Academic Senate',
    approvedDate: '24 April 2021',
    versionNotes: 'Historical PO definition framework used for past cohort accreditation audits.',
    poList: DEFAULT_PO_LIST_V1.slice(0, 12),
    changeSummary: [
      'Original 12 NBA Graduate Attributes without discipline-specific PSOs',
    ],
  },
];

const INSTITUTION_OPTIONS = [
  'Global Platform (All Institutions)',
  'Vetri Institute of Technology',
  'PSG College of Technology',
  'SSN College of Engineering',
  'Thiagarajar College of Engineering',
  'Kumaraguru College of Technology',
  'Coimbatore Institute of Technology',
];

const PROGRAMME_OPTIONS = [
  'All Engineering Programmes (Institutional Core)',
  'B.E. Computer Science and Engineering',
  'B.Tech Artificial Intelligence & Data Science',
  'B.E. Electronics & Communication Engineering',
  'B.E. Mechanical Engineering',
  'B.Tech Information Technology',
];

interface ProgramOutcomeManagementViewProps {
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const ProgramOutcomeManagementView: React.FC<ProgramOutcomeManagementViewProps> = ({
  onTriggerAiJob,
}) => {
  const [versions, setVersions] = useState<PoVersion[]>(INITIAL_PO_VERSIONS);
  const [selectedVersionId, setSelectedVersionId] = useState<string>('ver_2025_v1');

  // Flexible Context Selectors (Open Product Decision)
  const [selectedInstitutionContext, setSelectedInstitutionContext] = useState<string>(
    'Global Platform (All Institutions)'
  );
  const [selectedProgrammeContext, setSelectedProgrammeContext] = useState<string>(
    'All Engineering Programmes (Institutional Core)'
  );

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'WA' | 'PSO'>('All');

  // Modals State
  const [isCreateVersionModalOpen, setIsCreateVersionModalOpen] = useState(false);
  const [newVersionTag, setNewVersionTag] = useState('');
  const [newVersionTitle, setNewVersionTitle] = useState('');
  const [newVersionEffectiveFrom, setNewVersionEffectiveFrom] = useState('');
  const [newVersionNotes, setNewVersionNotes] = useState('');
  const [baseVersionIdToCopy, setBaseVersionIdToCopy] = useState('ver_2025_v1');

  // Edit Single PO Modal (Only allowed for Draft versions)
  const [editingPo, setEditingPo] = useState<ProgramOutcomeItem | null>(null);

  // Toast Notification
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const selectedVersion = versions.find((v) => v.id === selectedVersionId) || versions[0];
  const isDraft = selectedVersion.status === 'Draft';
  const isActive = selectedVersion.status === 'Active';
  const isArchived = selectedVersion.status === 'Archived';

  // Handler: Create New Version Draft (Strict Non-Overwrite Rule)
  const handleCreateNewVersion = () => {
    if (!newVersionTag.trim() || !newVersionTitle.trim()) {
      showToast('Please specify a version tag and title.', 'warning');
      return;
    }

    const baseVer = versions.find((v) => v.id === baseVersionIdToCopy) || selectedVersion;
    const newId = `ver_${Date.now()}`;
    const newDraft: PoVersion = {
      id: newId,
      versionTag: newVersionTag.trim(),
      title: newVersionTitle.trim(),
      status: 'Draft',
      effectiveFrom: newVersionEffectiveFrom.trim() || 'Upcoming Academic Year (Draft)',
      effectivePeriod: 'Pending Ratification',
      regulationRef: baseVer.regulationRef,
      institutionScope: selectedInstitutionContext,
      programmeScope: selectedProgrammeContext,
      approvedBy: 'Draft Created by Super Admin (Requires Academic Council Ratification)',
      approvedDate: 'Draft in Progress',
      versionNotes: newVersionNotes.trim() || `Cloned from ${baseVer.versionTag} for curriculum review. Historical version remains immutable.`,
      poList: JSON.parse(JSON.stringify(baseVer.poList)), // Deep copy, never mutates base
      changeSummary: [
        `Initialized new draft cloned from immutable baseline ${baseVer.versionTag}`,
        `Scoped under ${selectedInstitutionContext} / ${selectedProgrammeContext}`,
      ],
    };

    setVersions([newDraft, ...versions]);
    setSelectedVersionId(newId);
    setIsCreateVersionModalOpen(false);
    setNewVersionTag('');
    setNewVersionTitle('');
    setNewVersionEffectiveFrom('');
    setNewVersionNotes('');

    showToast(`Created new draft version "${newDraft.versionTag}". Historical versions remain locked.`);
    onTriggerAiJob?.(`Cloned PO Version: ${newDraft.versionTag}`, 'PO Governance');
  };

  // Handler: Save PO Edit in Draft
  const handleSavePoEdit = () => {
    if (!editingPo || !isDraft) return;

    setVersions((prev) =>
      prev.map((ver) => {
        if (ver.id === selectedVersion.id) {
          return {
            ...ver,
            poList: ver.poList.map((p) => (p.id === editingPo.id ? editingPo : p)),
          };
        }
        return ver;
      })
    );

    showToast(`Updated outcome statement for ${editingPo.code} in draft.`);
    setEditingPo(null);
  };

  // Handler: Archive Version (Only allowed for non-active versions)
  const handleArchiveVersion = (verId: string) => {
    const target = versions.find((v) => v.id === verId);
    if (!target) return;
    if (target.status === 'Active') {
      showToast('Active version cannot be archived directly. Promote another draft to Active first.', 'warning');
      return;
    }

    setVersions((prev) =>
      prev.map((v) => (v.id === verId ? { ...v, status: 'Archived' as const } : v))
    );
    showToast(`Version ${target.versionTag} archived successfully.`, 'info');
  };

  // Handler: Publish Draft to Active
  const handlePublishDraft = (verId: string) => {
    const target = versions.find((v) => v.id === verId);
    if (!target) return;

    setVersions((prev) =>
      prev.map((v) => {
        if (v.id === verId) {
          return {
            ...v,
            status: 'Active' as const,
            approvedBy: 'Academic Council Super Admin Confirmation',
            approvedDate: 'Today (Ratified)',
          };
        }
        if (v.status === 'Active') {
          return {
            ...v,
            status: 'Archived' as const,
          };
        }
        return v;
      })
    );

    showToast(`Published ${target.versionTag} as the new Active PO framework.`);
    onTriggerAiJob?.(`Activated PO Version: ${target.versionTag}`, 'Accreditation Matrix');
  };

  // Filtered POs
  const filteredPoList = selectedVersion.poList.filter((item) => {
    const matchesSearch =
      item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      categoryFilter === 'All'
        ? true
        : categoryFilter === 'WA'
        ? item.category === 'Graduate Attribute (WA)'
        : item.category === 'Program Specific Outcome (PSO)';

    return matchesSearch && matchesCategory;
  });

  return (
    <div id="po-management-root" className="space-y-6 animate-fadeIn pb-16">
      {/* Toast Alert */}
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

      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <Target className="w-4 h-4" />
              </div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">
                Program Outcome (PO) Management & Versioning
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200">
                Washington Accord Framework
              </span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed max-w-3xl">
              Define, version, and govern institutional Program Outcomes (PO1–PO12) and Program Specific Outcomes (PSOs). 
              Course Coordinators map Course Outcomes (COs) against these versioned baselines.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setBaseVersionIdToCopy(selectedVersion.id);
                setNewVersionTag(`PO ${new Date().getFullYear()} v${versions.length}`);
                setNewVersionTitle(`Revised OBE Blueprint (${new Date().getFullYear()})`);
                setIsCreateVersionModalOpen(true);
              }}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Create New Version
            </button>
          </div>
        </div>

        {/* Course Coordinator Downstream Clarification Banner */}
        <div className="mt-4 p-3.5 bg-indigo-50/70 border border-indigo-100 rounded-xl flex items-start gap-3">
          <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 mt-0.5">
            <Info className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-xs text-indigo-950 leading-relaxed">
            <strong className="font-bold">Architectural Governance Note: </strong>
            Program Outcomes defined here establish the top-level institutional benchmark. Course Coordinators do <em>not</em> invent POs; in their Curriculum Studio, they formulate course-level <strong>Course Outcomes (COs)</strong> and articulate mapping weights (1–3) against this approved, versioned PO catalog.
          </div>
        </div>
      </div>

      {/* Flexible Institution / Programme Context Selector (Open Product Decision) */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Contextual Scope Selector (Evaluated Dynamically)
            </span>
            <h3 className="text-sm font-bold text-white">
              Institutional & Programme Scoping
            </h3>
            <p className="text-[11px] text-slate-300 max-w-xl">
              Because PO versioning can apply university-wide or be tailored per engineering department, choose the active context below to review or draft specific outcome sets.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Institution Context */}
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-400 block flex items-center gap-1">
                <Building className="w-3 h-3 text-indigo-400" />
                Institution Context
              </label>
              <div className="relative">
                <select
                  value={selectedInstitutionContext}
                  onChange={(e) => setSelectedInstitutionContext(e.target.value)}
                  className="appearance-none bg-slate-800 hover:bg-slate-750 text-white text-xs font-semibold pl-3 pr-8 py-2 rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer min-w-[220px]"
                >
                  {INSTITUTION_OPTIONS.map((inst) => (
                    <option key={inst} value={inst}>
                      {inst}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Programme Context */}
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-400 block flex items-center gap-1">
                <GraduationCap className="w-3 h-3 text-purple-400" />
                Programme / Discipline
              </label>
              <div className="relative">
                <select
                  value={selectedProgrammeContext}
                  onChange={(e) => setSelectedProgrammeContext(e.target.value)}
                  className="appearance-none bg-slate-800 hover:bg-slate-750 text-white text-xs font-semibold pl-3 pr-8 py-2 rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer min-w-[240px]"
                >
                  {PROGRAMME_OPTIONS.map((prog) => (
                    <option key={prog} value={prog}>
                      {prog}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: PO Versions Panel (Left) & PO Definitions Table (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ========================================================== */}
        {/* 1. PO VERSIONS PANEL (Left 4 cols)                         */}
        {/* ========================================================== */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-indigo-600" />
                <h2 className="text-sm font-bold text-slate-900">PO Versions & Baselines</h2>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {versions.length} Frameworks
              </span>
            </div>

            <div className="space-y-3">
              {versions.map((ver) => {
                const isSelected = ver.id === selectedVersionId;
                return (
                  <div
                    key={ver.id}
                    onClick={() => setSelectedVersionId(ver.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer text-left relative ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/40 shadow-xs ring-1 ring-indigo-500'
                        : 'border-slate-200 bg-white hover:border-indigo-200 hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <span className="font-black text-xs text-slate-900 tracking-tight flex items-center gap-1.5">
                        {ver.versionTag}
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          ver.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            : ver.status === 'Draft'
                            ? 'bg-amber-100 text-amber-800 border border-amber-200 animate-pulse'
                            : 'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}
                      >
                        {ver.status}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-slate-700 leading-snug line-clamp-1 mb-2">
                      {ver.title}
                    </p>

                    <div className="space-y-1 text-[11px] text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-slate-400 shrink-0" />
                        <span>Effective: <strong className="text-slate-700">{ver.effectiveFrom}</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Layers className="w-3 h-3 text-slate-400 shrink-0" />
                        <span>Outcomes: <strong className="text-slate-700">{ver.poList.length} Statements</strong></span>
                      </div>
                    </div>

                    {/* Quick Action Badges */}
                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 truncate max-w-[150px]">
                        {ver.regulationRef}
                      </span>
                      <span className="font-bold text-indigo-600 flex items-center gap-0.5 hover:underline">
                        {isSelected ? 'Viewing' : 'Select'} <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Version Action Buttons */}
            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setBaseVersionIdToCopy(selectedVersion.id);
                  setNewVersionTag(`PO ${new Date().getFullYear()} Draft`);
                  setNewVersionTitle(`Clone of ${selectedVersion.versionTag}`);
                  setIsCreateVersionModalOpen(true);
                }}
                className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 text-xs font-bold flex items-center justify-center gap-2 border border-slate-200 transition-colors cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                Clone Current into New Draft
              </button>

              {isDraft && (
                <button
                  type="button"
                  onClick={() => handlePublishDraft(selectedVersion.id)}
                  className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Publish & Activate Draft
                </button>
              )}

              {!isActive && !isArchived && (
                <button
                  type="button"
                  onClick={() => handleArchiveVersion(selectedVersion.id)}
                  className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-rose-50 hover:text-rose-700 text-slate-500 text-xs font-semibold flex items-center justify-center gap-1.5 border border-slate-200 transition-colors cursor-pointer"
                >
                  <Archive className="w-3.5 h-3.5" />
                  Archive Draft Version
                </button>
              )}
            </div>
          </div>

          {/* ========================================================== */}
          {/* 3. VERSION TIMELINE / HISTORY SECTION                      */}
          {/* ========================================================== */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-indigo-600" />
              <h2 className="text-sm font-bold text-slate-900">Version History & Audit Trail</h2>
            </div>

            <div className="relative pl-5 border-l-2 border-slate-200 space-y-4">
              {versions.map((ver, idx) => (
                <div key={ver.id} className="relative group">
                  {/* Timeline Dot */}
                  <span
                    className={`absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full border-2 bg-white ${
                      ver.status === 'Active'
                        ? 'border-emerald-500 bg-emerald-500 ring-2 ring-emerald-100'
                        : ver.status === 'Draft'
                        ? 'border-amber-500 bg-amber-500 ring-2 ring-amber-100'
                        : 'border-slate-400 bg-slate-200'
                    }`}
                  />
                  <div className="space-y-0.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">{ver.versionTag}</span>
                      <span className="text-[10px] text-slate-400">{ver.approvedDate}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">{ver.title}</p>
                    <span className="text-[10px] text-slate-400 block">{ver.approvedBy}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Selected Version Detailed Changelog */}
            <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
              <span className="text-[11px] font-bold text-slate-700 block">
                Changelog for {selectedVersion.versionTag}:
              </span>
              <ul className="space-y-1.5 text-xs text-slate-600">
                {selectedVersion.changeSummary?.map((ch, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-[11px]">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ========================================================== */}
        {/* 2. PO DEFINITIONS TABLE (Right 8 cols)                     */}
        {/* ========================================================== */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
            
            {/* Version Meta Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-base font-black text-slate-900">{selectedVersion.versionTag}</span>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      selectedVersion.status === 'Active'
                        ? 'bg-emerald-100 text-emerald-800'
                        : selectedVersion.status === 'Draft'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {selectedVersion.status} Version
                  </span>
                  {selectedVersion.status === 'Active' && (
                    <span className="text-[10px] font-semibold text-slate-500 flex items-center gap-1">
                      <Lock className="w-3 h-3 text-slate-400" /> Immutable Approved State
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600">{selectedVersion.title}</p>
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-1">
                  <span>Effective: <strong>{selectedVersion.effectiveFrom}</strong></span>
                  <span>•</span>
                  <span>Scope: <strong>{selectedVersion.institutionScope}</strong></span>
                </div>
              </div>

              {isDraft ? (
                <span className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold flex items-center gap-1.5 self-start sm:self-center">
                  <Edit3 className="w-3.5 h-3.5 text-amber-600" /> Editable Draft
                </span>
              ) : (
                <span className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold flex items-center gap-1.5 self-start sm:self-center">
                  <Eye className="w-3.5 h-3.5 text-slate-500" /> Read-Only Approved Catalog
                </span>
              )}
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter POs by code (e.g. PO1, PSO1), name, or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-1 text-xs font-semibold text-slate-600">
                  <Filter className="w-3.5 h-3.5 text-slate-400" />
                  <span>Category:</span>
                </div>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as any)}
                  className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  <option value="All">All Categories ({selectedVersion.poList.length})</option>
                  <option value="WA">Graduate Attributes (PO1–PO12)</option>
                  <option value="PSO">Program Specific (PSOs)</option>
                </select>
              </div>
            </div>

            {/* PO Definitions Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200/80">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-3 w-16">Code</th>
                    <th className="py-3 px-4 min-w-[180px]">Outcome Title & Description</th>
                    <th className="py-3 px-3 w-28">Version</th>
                    <th className="py-3 px-3 w-24">Status</th>
                    <th className="py-3 px-3 w-32">Effective From</th>
                    <th className="py-3 px-3 text-right w-24">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPoList.map((po) => (
                    <tr
                      key={po.id}
                      className="hover:bg-slate-50/80 transition-colors group"
                    >
                      {/* Code */}
                      <td className="py-3.5 px-3 font-mono font-black text-indigo-700 text-xs align-top">
                        {po.code}
                      </td>

                      {/* Description */}
                      <td className="py-3.5 px-4 align-top space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-xs">{po.name}</span>
                          <span className="text-[9px] font-semibold px-1.5 py-0.2 rounded bg-slate-100 text-slate-600">
                            {po.category === 'Graduate Attribute (WA)' ? 'WA Attribute' : 'PSO'}
                          </span>
                        </div>
                        <p className="text-slate-600 text-[11px] leading-relaxed">
                          {po.description}
                        </p>
                      </td>

                      {/* Version */}
                      <td className="py-3.5 px-3 align-top">
                        <span className="font-mono font-bold text-slate-700 text-[11px]">
                          {selectedVersion.versionTag}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-3 align-top">
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            selectedVersion.status === 'Active'
                              ? 'bg-emerald-100 text-emerald-800'
                              : selectedVersion.status === 'Draft'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {selectedVersion.status}
                        </span>
                      </td>

                      {/* Effective From */}
                      <td className="py-3.5 px-3 align-top text-slate-600 text-[11px]">
                        {selectedVersion.effectiveFrom}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-3 align-top text-right">
                        {isDraft ? (
                          <button
                            type="button"
                            onClick={() => setEditingPo(po)}
                            className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1"
                          >
                            <Edit3 className="w-3 h-3" />
                            Edit
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              showToast(
                                `${po.code} is part of approved version ${selectedVersion.versionTag}. Click 'Clone Current into New Draft' to make changes.`,
                                'info'
                              );
                            }}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1"
                          >
                            <Eye className="w-3 h-3" />
                            View
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty Search Result */}
            {filteredPoList.length === 0 && (
              <div className="p-8 text-center bg-slate-50 rounded-xl border border-slate-200 text-slate-500 text-xs">
                No Program Outcomes match your search criteria.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================== */}
      {/* MODAL: CREATE NEW PO VERSION                               */}
      {/* ========================================================== */}
      {isCreateVersionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <GitBranch className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Create New PO Version Draft
                  </h3>
                  <p className="text-xs text-slate-500">
                    Copies existing baseline into an editable draft with full historical preservation.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateVersionModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Base Version to Copy */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">
                  Copy Outcomes From (Source Baseline):
                </label>
                <select
                  value={baseVersionIdToCopy}
                  onChange={(e) => setBaseVersionIdToCopy(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  {versions.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.versionTag} — {v.title} ({v.status})
                    </option>
                  ))}
                </select>
              </div>

              {/* Version Tag & Title */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Version Tag:</label>
                  <input
                    type="text"
                    value={newVersionTag}
                    onChange={(e) => setNewVersionTag(e.target.value)}
                    placeholder="e.g. PO 2026 v1"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-bold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Effective From:</label>
                  <input
                    type="text"
                    value={newVersionEffectiveFrom}
                    onChange={(e) => setNewVersionEffectiveFrom(e.target.value)}
                    placeholder="e.g. July 2026 (AY 2026-27)"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Framework Title:</label>
                <input
                  type="text"
                  value={newVersionTitle}
                  onChange={(e) => setNewVersionTitle(e.target.value)}
                  placeholder="e.g. AICTE & NBA R2026 Autonomous Regulation"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Scope Confirmation */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-600 space-y-1">
                <div className="font-bold text-slate-800 text-[11px] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                  Assigned Scoping Context:
                </div>
                <div className="text-[11px]">
                  Institution: <strong>{selectedInstitutionContext}</strong>
                </div>
                <div className="text-[11px]">
                  Programme: <strong>{selectedProgrammeContext}</strong>
                </div>
              </div>

              {/* Version Notes */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Draft Notes & Objectives:</label>
                <textarea
                  rows={3}
                  value={newVersionNotes}
                  onChange={(e) => setNewVersionNotes(e.target.value)}
                  placeholder="Describe reasons for version creation, proposed adjustments to PO statements, or BoS meeting references..."
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>

              {/* Immutability Guarantee Notice */}
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 text-[11px] flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Strict Immutability Rule:</strong> Historical versions (like {selectedVersion.versionTag}) will remain completely intact. Existing course matrix mappings are never overwritten.
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsCreateVersionModalOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateNewVersion}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                Create Draft Version
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* MODAL: EDIT SINGLE PO IN DRAFT                             */}
      {/* ========================================================== */}
      {editingPo && isDraft && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 font-mono font-bold">
                  {editingPo.code}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Edit {editingPo.code} Statement
                  </h3>
                  <p className="text-xs text-slate-500">
                    Draft Version: <strong className="text-amber-700">{selectedVersion.versionTag}</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingPo(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Outcome Name / Title:</label>
                <input
                  type="text"
                  value={editingPo.name}
                  onChange={(e) => setEditingPo({ ...editingPo, name: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Comprehensive Description / Statement:</label>
                <textarea
                  rows={5}
                  value={editingPo.description}
                  onChange={(e) => setEditingPo({ ...editingPo, description: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Category:</label>
                <select
                  value={editingPo.category}
                  onChange={(e) => setEditingPo({ ...editingPo, category: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 cursor-pointer"
                >
                  <option value="Graduate Attribute (WA)">Graduate Attribute (WA)</option>
                  <option value="Program Specific Outcome (PSO)">Program Specific Outcome (PSO)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditingPo(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSavePoEdit}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                Save to Draft
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import {
  ShieldCheck,
  Shield,
  Users,
  GraduationCap,
  BookOpen,
  UserCheck,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Layers,
  FileSpreadsheet,
  Target,
  ScanLine,
  Calculator,
  Sliders,
  Settings2,
  Sparkles,
  ArrowRight,
  Info,
  Lock,
  Eye,
  Plus,
  Edit3,
  Check,
  FileCheck2,
  ChevronRight,
  Building,
  School,
  FileText
} from 'lucide-react';

export type StandardRoleId =
  | 'super_admin'
  | 'erp_admin'
  | 'course_coordinator'
  | 'course_instructor'
  | 'student';

export interface PermissionItem {
  id: string;
  name: string;
  description: string;
  canRead: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canApprove: boolean;
  note?: string;
}

export interface PermissionGroup {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  permissions: PermissionItem[];
}

export interface RoleDetail {
  id: StandardRoleId;
  name: string;
  tagline: string;
  description: string;
  scope: string;
  scopeLevel: 'Institutional Executive' | 'Master Data' | 'Course Wide' | 'Classroom Delivery' | 'Individual';
  assignedUsersCount: number;
  badgeColor: string;
  icon: React.ElementType;
  inheritedRule?: {
    title: string;
    description: string;
    targetRole: string;
  };
  permissionGroups: PermissionGroup[];
}

const ROLES_DATA: Record<StandardRoleId, RoleDetail> = {
  super_admin: {
    id: 'super_admin',
    name: 'Super Admin',
    tagline: 'Institutional Accreditation & Executive Governance',
    description: 'Executive authority governing institution-wide NBA Tier-1 accreditation parameters, global Program Outcomes (PO) versioning, AI quota allocations, and compliance audit records.',
    scope: 'Institution-wide (All Departments, Programmes, and Academic Regulations)',
    scopeLevel: 'Institutional Executive',
    assignedUsersCount: 3,
    badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
    icon: ShieldCheck,
    permissionGroups: [
      {
        id: 'nba_po_governance',
        name: 'NBA & Program Outcomes (PO) Governance',
        description: 'Manage Washington Accord Graduate Attributes, Program Specific Outcomes (PSOs), and immutable version baselines.',
        icon: Target,
        permissions: [
          { id: 'po_def', name: 'PO1–PO12 & PSO Catalogs', description: 'Define and standardize institutional Graduate Attributes', canRead: true, canCreate: true, canEdit: true, canApprove: true },
          { id: 'po_ver', name: 'PO Version Promotion & Locking', description: 'Publish new regulatory outcome drafts and lock active versions', canRead: true, canCreate: true, canEdit: true, canApprove: true },
          { id: 'sar_gen', name: 'NBA SAR Auto-Generation', description: 'Compile and ratify Criterion 3 Self-Assessment Reports', canRead: true, canCreate: true, canEdit: true, canApprove: true },
        ],
      },
      {
        id: 'system_limits_flags',
        name: 'AI Quotas & Platform Governance',
        description: 'Oversee AI token allowances, OCR quotas, module feature flags, and multi-tenant parameters.',
        icon: Sliders,
        permissions: [
          { id: 'quotas', name: 'Token & OCR Quota Limits', description: 'Configure department and programme processing capacities', canRead: true, canCreate: true, canEdit: true, canApprove: true },
          { id: 'feature_flags', name: 'Feature Management', description: 'Enable or disable AI Question Generator, OCR extraction, and auto-mapping', canRead: true, canCreate: true, canEdit: true, canApprove: true },
          { id: 'audit_logs', name: 'Accreditation Audit Trail', description: 'Inspect tamper-evident immutable logs across all stakeholders', canRead: true, canCreate: false, canEdit: false, canApprove: true },
        ],
      },
      {
        id: 'curriculum_review',
        name: 'Curriculum & Attainment Oversight',
        description: 'Institutional-level read and review access across all departments and programs.',
        icon: FileSpreadsheet,
        permissions: [
          { id: 'dept_attain', name: 'Department Attainment Summary', description: 'Review macro direct and indirect attainment rates', canRead: true, canCreate: false, canEdit: false, canApprove: true },
          { id: 'copo_oversight', name: 'CO-PO Matrix Final Signoff', description: 'Review academic council curriculum articulation baselines', canRead: true, canCreate: false, canEdit: false, canApprove: true },
        ],
      },
    ],
  },
  erp_admin: {
    id: 'erp_admin',
    name: 'ERP Admin',
    tagline: 'Academic Master Data & Stakeholder Identity Hub',
    description: 'Operational manager responsible for regulations, curriculum schemes, departments, course catalogs, academic batches, and user provisioning across the institution.',
    scope: 'Institutional Administration (Master Data & User Governance)',
    scopeLevel: 'Master Data',
    assignedUsersCount: 6,
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: Building,
    permissionGroups: [
      {
        id: 'master_data',
        name: 'Academic Master Data & Schemes',
        description: 'Maintain curriculum schemes, regulations, departments, and course catalogs.',
        icon: Layers,
        permissions: [
          { id: 'regulations', name: 'Regulations & Schemes (R2024)', description: 'Create and configure CBCS regulation frameworks', canRead: true, canCreate: true, canEdit: true, canApprove: true },
          { id: 'course_catalog', name: 'Master Course Catalog', description: 'Register course codes, credits, lecture hours, and syllabi', canRead: true, canCreate: true, canEdit: true, canApprove: false },
          { id: 'programmes_batches', name: 'Programmes & Batches', description: 'Configure academic batches, semesters, and intake limits', canRead: true, canCreate: true, canEdit: true, canApprove: true },
        ],
      },
      {
        id: 'user_management',
        name: 'User Directory & Account Governance',
        description: 'Provision and maintain faculty, coordinator, instructor, and student accounts.',
        icon: Users,
        permissions: [
          { id: 'user_crud', name: 'User Management (Add/Edit)', description: 'Register single users and assign roles', canRead: true, canCreate: true, canEdit: true, canApprove: false },
          { id: 'bulk_import', name: 'Bulk Student/Faculty Ingestion', description: 'Batch import rosters via CSV/Excel sheets', canRead: true, canCreate: true, canEdit: true, canApprove: false },
          { id: 'account_locks', name: 'Account State (Activate/Unlock)', description: 'Unlock accounts, manage invitations, and deactivate access', canRead: true, canCreate: false, canEdit: true, canApprove: true },
        ],
      },
      {
        id: 'course_allocation',
        name: 'Faculty Course Allocation',
        description: 'Map Course Coordinators and Instructors to specific academic course offerings.',
        icon: UserCheck,
        permissions: [
          { id: 'assign_coord', name: 'Assign Course Coordinator', description: 'Designate lead faculty responsible for course syllabus and COs', canRead: true, canCreate: true, canEdit: true, canApprove: true },
          { id: 'assign_instr', name: 'Assign Course Instructors', description: 'Map section handling faculty for classroom evaluation', canRead: true, canCreate: true, canEdit: true, canApprove: true },
        ],
      },
    ],
  },
  course_coordinator: {
    id: 'course_coordinator',
    name: 'Course Coordinator',
    tagline: 'Curriculum Architect & CO-PO Articulation Lead',
    description: 'Senior faculty member responsible for designing Course Outcomes (COs), formulating the CO-PO Articulation Matrix, establishing attainment targets, and approving question blueprints for an assigned course.',
    scope: 'Assigned Course & Sections (Curriculum + Classroom Delivery)',
    scopeLevel: 'Course Wide',
    assignedUsersCount: 24,
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    icon: BookOpen,
    inheritedRule: {
      title: 'Includes Instructor access for same course',
      description: 'Every Course Coordinator is automatically granted full Course Instructor permissions for their assigned course without requiring a secondary profile. They can create assessment blueprints, upload & OCR marksheets, and manage classroom gradebooks.',
      targetRole: 'Course Instructor',
    },
    permissionGroups: [
      {
        id: 'curriculum_studio',
        name: 'Curriculum & Outcome Studio',
        description: 'Formulate Course Outcomes (CO1–CO6) with Bloom’s taxonomy mapping.',
        icon: Target,
        permissions: [
          { id: 'co_define', name: 'Course Outcome (CO) Definitions', description: 'Draft and revise CO statements and target percentages', canRead: true, canCreate: true, canEdit: true, canApprove: true },
          { id: 'bloom_map', name: 'Bloom’s Taxonomy Classification', description: 'Assign Cognitive Levels (K1–K6) to individual COs', canRead: true, canCreate: true, canEdit: true, canApprove: true },
          { id: 'syllabus_units', name: 'Unit-wise Syllabus Correlation', description: 'Map COs to corresponding syllabus modules', canRead: true, canCreate: true, canEdit: true, canApprove: true },
        ],
      },
      {
        id: 'copo_matrix',
        name: 'CO-PO & PSO Articulation Matrix',
        description: 'Establish correlation weights (1: Slight, 2: Moderate, 3: Substantial) and AI justifications.',
        icon: FileSpreadsheet,
        permissions: [
          { id: 'matrix_weights', name: 'Correlation Matrix Weights (1/2/3)', description: 'Define matrix linkage between CO1–CO6 and PO1–PO12 + PSOs', canRead: true, canCreate: true, canEdit: true, canApprove: true },
          { id: 'ai_rationale', name: 'AI Mapping Rationales', description: 'Generate and fine-tune pedagogical justifications for NBA review', canRead: true, canCreate: true, canEdit: true, canApprove: false },
          { id: 'benchmarks', name: 'Attainment Target Benchmarks', description: 'Set passing cut-offs (e.g. 60% marks scored by 70% students)', canRead: true, canCreate: true, canEdit: true, canApprove: true },
        ],
      },
      {
        id: 'instructor_inherited',
        name: 'Classroom Delivery & Evaluation (Inherited)',
        description: 'Auto-inherited instructor capabilities for this assigned course.',
        icon: UserCheck,
        permissions: [
          { id: 'blueprints', name: 'Question Paper Blueprints', description: 'Build Bloom’s compliant CIA 1/2 and Assignment blueprints', canRead: true, canCreate: true, canEdit: true, canApprove: true },
          { id: 'ocr_marks', name: 'OCR Marksheet Review & Verification', description: 'Scan handwritten marksheets and confirm AI extracted marks', canRead: true, canCreate: true, canEdit: true, canApprove: true },
          { id: 'gap_action', name: 'Attainment Gap Action Plans', description: 'Formulate remedial classes and enrichment tasks for non-attained COs', canRead: true, canCreate: true, canEdit: true, canApprove: true },
        ],
      },
    ],
  },
  course_instructor: {
    id: 'course_instructor',
    name: 'Course Instructor',
    tagline: 'Classroom Delivery & Continuous Evaluation',
    description: 'Faculty member responsible for delivering lectures to assigned student sections, generating question blueprints, recording marks via AI OCR, and tracking continuous internal assessments (CIA).',
    scope: 'Assigned Course Sections (Classroom & Assessment Ingestion)',
    scopeLevel: 'Classroom Delivery',
    assignedUsersCount: 52,
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    icon: UserCheck,
    permissionGroups: [
      {
        id: 'assessment_blueprints',
        name: 'Assessments & Bloom’s Blueprints',
        description: 'Draft CIA question papers aligned with the approved CO-PO matrix.',
        icon: FileText,
        permissions: [
          { id: 'blueprint_create', name: 'CIA 1 & CIA 2 Question Blueprints', description: 'Select CO tags and Bloom taxonomy levels for question items', canRead: true, canCreate: true, canEdit: true, canApprove: false, note: 'Approved by Course Coordinator' },
          { id: 'ai_qgen', name: 'AI Question Generation', description: 'Synthesize Bloom-aligned questions from syllabus topics', canRead: true, canCreate: true, canEdit: true, canApprove: false },
        ],
      },
      {
        id: 'marks_evaluation',
        name: 'Marks Ingestion & OCR Processing',
        description: 'Upload physical marksheets, review AI OCR extractions, and finalize gradebooks.',
        icon: ScanLine,
        permissions: [
          { id: 'ocr_upload', name: 'Scan & Ingest Marksheets', description: 'Upload digitized camera/scanner marksheets for AI extraction', canRead: true, canCreate: true, canEdit: true, canApprove: false },
          { id: 'ocr_verify', name: 'Review OCR Confidence Scores', description: 'Verify low-confidence digits and approve final student scores', canRead: true, canCreate: false, canEdit: true, canApprove: true },
          { id: 'attainment_view', name: 'Section Attainment & Gap Analysis', description: 'View section-level CO achievement rates and student gaps', canRead: true, canCreate: false, canEdit: false, canApprove: false },
        ],
      },
      {
        id: 'remedial_actions',
        name: 'Student Support & Remedials',
        description: 'Conduct remedial sessions for students falling below benchmark thresholds.',
        icon: Sparkles,
        permissions: [
          { id: 'remedial_plan', name: 'Assign Remedial Worksheets', description: 'Deploy corrective assessments to improve outcome mastery', canRead: true, canCreate: true, canEdit: true, canApprove: false },
        ],
      },
    ],
  },
  student: {
    id: 'student',
    name: 'Student',
    tagline: 'Self-Paced Outcome Mastery & Competency Portfolio',
    description: 'Enrolled learner accessing personalized Course Outcome attainments, 14-vector Program Outcome radar charts, and AI-recommended remedial enrichment plans.',
    scope: 'Personal Academic Record (Enrolled Courses & Self Portfolio)',
    scopeLevel: 'Individual',
    assignedUsersCount: 840,
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
    icon: GraduationCap,
    permissionGroups: [
      {
        id: 'student_portfolio',
        name: 'Outcome Portfolio & Competency Radar',
        description: 'Personalized visual analytics of Graduate Attribute (PO1–PO12) mastery.',
        icon: Target,
        permissions: [
          { id: 'view_radar', name: 'PO Competency Radar (14 Vectors)', description: 'View personal cumulative attainment across engineering attributes', canRead: true, canCreate: false, canEdit: false, canApprove: false },
          { id: 'co_mastery', name: 'Course Outcome Attainments', description: 'Inspect CO-level score breakdowns across CIA 1, CIA 2, and End Semester', canRead: true, canCreate: false, canEdit: false, canApprove: false },
          { id: 'download_trans', name: 'Download OBE Competency Transcript', description: 'Export verified Outcome transcript for placement and higher studies', canRead: true, canCreate: false, canEdit: false, canApprove: false },
        ],
      },
      {
        id: 'student_remedial',
        name: 'AI Remedial Learning & Quizzes',
        description: 'Engage with tailored practice questions to bridge identified outcome gaps.',
        icon: Sparkles,
        permissions: [
          { id: 'practice_quiz', name: 'Engage AI Remedial Practice', description: 'Attempt adaptive quizzes targeting weak Bloom taxonomy levels', canRead: true, canCreate: true, canEdit: false, canApprove: false },
          { id: 'indirect_survey', name: 'Course Exit & PO Surveys', description: 'Submit anonymous indirect outcome survey ratings', canRead: true, canCreate: true, canEdit: false, canApprove: false },
        ],
      },
    ],
  },
};

interface RolesPermissionsViewProps {
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const RolesPermissionsView: React.FC<RolesPermissionsViewProps> = ({ onTriggerAiJob }) => {
  const [selectedRoleId, setSelectedRoleId] = useState<StandardRoleId>('course_coordinator');
  const [searchTerm, setSearchTerm] = useState('');

  const selectedRole = ROLES_DATA[selectedRoleId];

  // Indicator Renderer: Clean, understandable badge indicators
  const renderIndicator = (allowed: boolean, label: string, color: 'emerald' | 'indigo' | 'amber' | 'purple') => {
    if (!allowed) {
      return (
        <span
          title={`${label}: Not Permitted`}
          className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-slate-100 text-slate-300 border border-slate-200/80 text-[10px]"
        >
          <XCircle className="w-3.5 h-3.5" />
        </span>
      );
    }

    const colorClasses = {
      emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      amber: 'bg-amber-50 text-amber-700 border-amber-200',
      purple: 'bg-purple-50 text-purple-700 border-purple-200',
    }[color];

    return (
      <span
        title={`${label}: Permitted`}
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${colorClasses}`}
      >
        <Check className="w-3 h-3 stroke-[2.5]" />
        {label}
      </span>
    );
  };

  const filteredGroups = selectedRole.permissionGroups.map((group) => {
    if (!searchTerm.trim()) return group;
    const query = searchTerm.toLowerCase();
    const matchesGroupName = group.name.toLowerCase().includes(query);
    const matchedPerms = group.permissions.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        (p.note && p.note.toLowerCase().includes(query))
    );
    if (matchesGroupName) return group;
    return {
      ...group,
      permissions: matchedPerms,
    };
  }).filter((g) => g.permissions.length > 0);

  return (
    <div id="roles-permissions-root" className="space-y-6 animate-fadeIn pb-16">
      {/* ========================================================== */}
      {/* 1. HEADER                                                  */}
      {/* ========================================================== */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">
                Roles & Permissions
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">
                5 Standard OBE Roles
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Clear, transparent capability boundaries tailored for Washington Accord & NBA Tier-1 OBE accreditation.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600">
            <Info className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>
              Institution: <strong className="text-slate-800">Vetri Institute of Technology</strong>
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================== */}
      {/* 2. ROLES SELECTOR CARDS                                    */}
      {/* ========================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {(Object.keys(ROLES_DATA) as StandardRoleId[]).map((roleKey) => {
          const r = ROLES_DATA[roleKey];
          const isSelected = selectedRoleId === roleKey;
          const Icon = r.icon;

          return (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                setSelectedRoleId(roleKey);
                setSearchTerm('');
              }}
              className={`p-4 rounded-2xl text-left border transition-all cursor-pointer relative flex flex-col justify-between ${
                isSelected
                  ? 'bg-indigo-900 text-white border-indigo-900 shadow-md ring-2 ring-indigo-600/30'
                  : 'bg-white hover:bg-slate-50 border-slate-200/80 text-slate-800 shadow-2xs'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {r.assignedUsersCount} Users
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-sm leading-snug">{r.name}</h3>
                  <p
                    className={`text-[11px] mt-1 line-clamp-2 ${
                      isSelected ? 'text-indigo-200' : 'text-slate-500'
                    }`}
                  >
                    {r.tagline}
                  </p>
                </div>
              </div>

              {/* Special Indicator for Course Coordinator Relationship */}
              {r.inheritedRule && (
                <div
                  className={`mt-3 pt-2 border-t text-[10px] font-semibold flex items-center gap-1 ${
                    isSelected
                      ? 'border-indigo-800 text-indigo-200'
                      : 'border-slate-100 text-purple-700'
                  }`}
                >
                  <ArrowRight className="w-3 h-3 shrink-0" />
                  <span className="truncate">Includes Instructor access</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* ========================================================== */}
      {/* 3. IMPORTANT BUSINESS RULE CALLOUT (FOR COORDINATOR)       */}
      {/* ========================================================== */}
      {selectedRole.inheritedRule && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-50 via-indigo-50/50 to-white border border-purple-200 shadow-2xs space-y-3 animate-fadeIn">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs shrink-0 mt-0.5">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-purple-900 bg-purple-100 px-2 py-0.5 rounded">
                  Core Business Rule
                </span>
                <h4 className="text-sm font-black text-purple-950">
                  Course Coordinator → Includes Instructor access for same course
                </h4>
              </div>
              <p className="text-xs text-purple-900/90 leading-relaxed">
                {selectedRole.inheritedRule.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs border-t border-purple-200/70">
            <div className="p-2.5 rounded-xl bg-white/80 border border-purple-100 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-slate-700 font-medium">
                <strong>Forward Inheritance:</strong> Coordinator inherits Question Blueprint, OCR Marks, & Remedials.
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/80 border border-purple-100 flex items-center gap-2">
              <Info className="w-4 h-4 text-indigo-600 shrink-0" />
              <span className="text-slate-700 font-medium">
                <strong>Strict Boundary:</strong> Standalone Course Instructors <em>do not</em> possess Coordinator syllabus editing rights.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* 4. ROLE DETAIL VIEW                                        */}
      {/* ========================================================== */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden space-y-6 p-6">
        
        {/* Detail Header & Scope Badge */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 shadow-xs">
              <selectedRole.icon className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-black text-slate-900">
                  {selectedRole.name}
                </h2>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${selectedRole.badgeColor}`}>
                  {selectedRole.scopeLevel}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-xs font-semibold">
                  {selectedRole.assignedUsersCount} Assigned Users
                </span>
              </div>
              <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
                {selectedRole.description}
              </p>
            </div>
          </div>

          <div className="shrink-0 space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-200/90 text-right">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Authorization Scope
            </span>
            <span className="text-xs font-bold text-slate-800 block">
              {selectedRole.scope}
            </span>
          </div>
        </div>

        {/* Permission Indicators Legend & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50/80 p-3.5 rounded-xl border border-slate-200/80">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500 font-bold text-[11px] mr-1">Capability Indicators:</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border bg-emerald-50 text-emerald-700 border-emerald-200">
              <Check className="w-3 h-3 stroke-[2.5]" /> Read
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border bg-indigo-50 text-indigo-700 border-indigo-200">
              <Check className="w-3 h-3 stroke-[2.5]" /> Create
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border bg-amber-50 text-amber-700 border-amber-200">
              <Check className="w-3 h-3 stroke-[2.5]" /> Edit
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border bg-purple-50 text-purple-700 border-purple-200">
              <Check className="w-3 h-3 stroke-[2.5]" /> Approve / Signoff
            </span>
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-slate-200/70 text-slate-400 text-[10px]">
              <XCircle className="w-3.5 h-3.5" />
            </span>
            <span className="text-slate-400 text-[11px]">Prohibited</span>
          </div>

          <div className="w-full md:w-64">
            <input
              type="text"
              placeholder="Filter permissions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* ========================================================== */}
        {/* 5. PERMISSION GROUPS TABLE                                 */}
        {/* ========================================================== */}
        <div className="space-y-6">
          {filteredGroups.map((group) => {
            const GroupIcon = group.icon;

            return (
              <div
                key={group.id}
                className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs"
              >
                {/* Group Header */}
                <div className="p-3.5 bg-slate-50/90 border-b border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-700 flex items-center justify-center shadow-xs">
                      <GroupIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{group.name}</h4>
                      <p className="text-[10px] text-slate-500">{group.description}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                    {group.permissions.length} Capabilities
                  </span>
                </div>

                {/* Table of specific items */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-white border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                        <th className="py-2.5 px-4 min-w-[240px]">Permission Area & Description</th>
                        <th className="py-2.5 px-2 text-center w-24">Read</th>
                        <th className="py-2.5 px-2 text-center w-24">Create</th>
                        <th className="py-2.5 px-2 text-center w-24">Edit</th>
                        <th className="py-2.5 px-2 text-center w-28">Approve / Signoff</th>
                        <th className="py-2.5 px-4 text-left w-52">Operational Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {group.permissions.map((perm) => (
                        <tr key={perm.id} className="hover:bg-slate-50/60 transition-colors">
                          {/* Name & Desc */}
                          <td className="py-3 px-4">
                            <span className="font-bold text-slate-900 block">{perm.name}</span>
                            <span className="text-[11px] text-slate-500 block mt-0.5">
                              {perm.description}
                            </span>
                          </td>

                          {/* Read */}
                          <td className="py-3 px-2 text-center">
                            {renderIndicator(perm.canRead, 'Read', 'emerald')}
                          </td>

                          {/* Create */}
                          <td className="py-3 px-2 text-center">
                            {renderIndicator(perm.canCreate, 'Create', 'indigo')}
                          </td>

                          {/* Edit */}
                          <td className="py-3 px-2 text-center">
                            {renderIndicator(perm.canEdit, 'Edit', 'amber')}
                          </td>

                          {/* Approve */}
                          <td className="py-3 px-2 text-center">
                            {renderIndicator(perm.canApprove, 'Approve', 'purple')}
                          </td>

                          {/* Operational Notes */}
                          <td className="py-3 px-4 text-[11px] text-slate-500">
                            {perm.note ? (
                              <span className="inline-flex items-center gap-1 text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/80 font-medium">
                                <AlertCircle className="w-3 h-3 shrink-0" />
                                {perm.note}
                              </span>
                            ) : (
                              <span className="text-slate-400 italic">Standard access policy</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* ========================================================== */}
      {/* 6. GOVERNANCE COMPLIANCE FOOTER                            */}
      {/* ========================================================== */}
      <div className="p-4 bg-slate-900 rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
            <FileCheck2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">
              NBA Criterion 3 & 4 Access Audit Ratification
            </h4>
            <p className="text-[11px] text-slate-400">
              Role permissions strictly prevent unauthorized CO/PO tampering and enforce segregation of duties.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onTriggerAiJob?.('Generated Role Permission Matrix for NBA SAR Audit', 'Accreditation Compliance')}
          className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
        >
          Export Role Matrix (PDF/SAR)
        </button>
      </div>
    </div>
  );
};

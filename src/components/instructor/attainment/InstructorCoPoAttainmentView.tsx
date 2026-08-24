import React, { useState, useMemo } from 'react';
import {
  Calculator,
  Sliders,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  FileCheck,
  Eye,
  Lock,
  RotateCcw,
  ArrowRight,
  TrendingUp,
  Download,
  BookOpen,
  Layers,
  Search,
  Filter,
  UserCheck,
  ShieldCheck,
  Info,
  Calendar,
  Check,
  ChevronRight,
  FileText,
  Clock,
  Zap,
  BarChart3,
  ExternalLink,
  Award,
  Users
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';
import {
  AttainmentCalculationState,
  AttainmentFormulaVersion,
  ProgramOutcomeVersion,
  CoAttainmentItem,
  PoAttainmentItem,
  AssessmentEvidenceItem,
  StudentAttainmentRecord,
  CalculationAuditReport
} from './attainmentTypes';
import {
  COURSE_INFO,
  FORMULA_VERSIONS,
  PO_VERSIONS,
  INITIAL_CO_ATTAINMENT,
  INITIAL_PO_ATTAINMENT,
  MOCK_ASSESSMENT_EVIDENCE,
  MOCK_STUDENT_ATTAINMENT_ROSTER,
  INITIAL_AUDIT_REPORT
} from './mockAttainmentData';
import { EvidenceDrawer } from './EvidenceDrawer';
import { ReviewCalculationModal } from './ReviewCalculationModal';
import { ApproveAttainmentModal } from './ApproveAttainmentModal';
import { FormulaVersionSelectorModal } from './FormulaVersionSelectorModal';

interface InstructorCoPoAttainmentViewProps {
  onTriggerAiJob?: (title: string, module: string) => void;
  onOpenExportModal?: () => void;
}

export const InstructorCoPoAttainmentView: React.FC<InstructorCoPoAttainmentViewProps> = ({
  onTriggerAiJob,
  onOpenExportModal,
}) => {
  // Course State
  const [course] = useState(COURSE_INFO);

  // Attainment Lifecycle State
  // Simulated states: Draft, Calculating, Calculated, Approved, Superseded
  const [attainmentState, setAttainmentState] = useState<AttainmentCalculationState>('Calculated');
  const [calculatingStepIndex, setCalculatingStepIndex] = useState<number>(0);
  const [calculatingProgress, setCalculatingProgress] = useState<number>(0);

  // Sub-view Tab: 'course_level' vs 'student_level'
  const [subView, setSubView] = useState<'course_level' | 'student_level'>('course_level');

  // Formula and PO Versions
  const [formulaVersions, setFormulaVersions] = useState<AttainmentFormulaVersion[]>(FORMULA_VERSIONS);
  const [selectedFormula, setSelectedFormula] = useState<AttainmentFormulaVersion>(FORMULA_VERSIONS[0]);
  const [poVersions, setPoVersions] = useState<ProgramOutcomeVersion[]>(PO_VERSIONS);
  const [selectedPoVersion, setSelectedPoVersion] = useState<ProgramOutcomeVersion>(PO_VERSIONS[0]);

  // CO & PO Attainment Data
  const [coAttainments, setCoAttainments] = useState<CoAttainmentItem[]>(INITIAL_CO_ATTAINMENT);
  const [poAttainments, setPoAttainments] = useState<PoAttainmentItem[]>(INITIAL_PO_ATTAINMENT);
  const [studentsRoster, setStudentsRoster] = useState<StudentAttainmentRecord[]>(MOCK_STUDENT_ATTAINMENT_ROSTER);
  const [evidenceList, setEvidenceList] = useState<AssessmentEvidenceItem[]>(MOCK_ASSESSMENT_EVIDENCE);
  const [auditReport, setAuditReport] = useState<CalculationAuditReport>(INITIAL_AUDIT_REPORT);

  // Modals & Drawers
  const [isEvidenceDrawerOpen, setIsEvidenceDrawerOpen] = useState<boolean>(false);
  const [selectedCoForEvidence, setSelectedCoForEvidence] = useState<CoAttainmentItem | null>(null);
  const [isReviewCalcModalOpen, setIsReviewCalcModalOpen] = useState<boolean>(false);
  const [isApproveModalOpen, setIsApproveModalOpen] = useState<boolean>(false);
  const [isFormulaConfigModalOpen, setIsFormulaConfigModalOpen] = useState<boolean>(false);

  // Search & Filter for Student-level view
  const [studentSearchQuery, setStudentSearchQuery] = useState<string>('');
  const [studentSectionFilter, setStudentSectionFilter] = useState<'All' | 'A' | 'B'>('All');
  const [studentStatusFilter, setStudentStatusFilter] = useState<'All' | 'Exemplary' | 'Proficient' | 'Needs Support'>('All');

  // Calculation Lifecycle Steps
  const CALC_STEPS = [
    'Aggregating verified CIA-1, CIA-2, MCQ Quiz, and Lab marks...',
    `Applying ${selectedFormula.versionCode.split(' - ')[0]} weights (CIE: ${selectedFormula.cieWeight * 100}%, SEE: ${selectedFormula.seeWeight * 100}%)...`,
    `Evaluating CO1–CO5 student threshold compliance (Target: ${selectedFormula.targetStudentPercentage}% scoring >= ${selectedFormula.level2Threshold}%)...`,
    `Computing CO-PO dot-product mapping against ${selectedPoVersion.code} matrix...`,
    'Generating cryptographically signed Attainment Audit Report...',
  ];

  // Trigger "Calculate Attainment" Action
  const handleCalculateAttainment = () => {
    setAttainmentState('Calculating');
    setCalculatingProgress(15);
    setCalculatingStepIndex(0);

    if (onTriggerAiJob) {
      onTriggerAiJob(
        `Calculating Direct CO-PO Attainment for CS301 using ${selectedFormula.versionCode.split(' - ')[0]}`,
        'OBE Attainment Engine'
      );
    }

    // Step 1
    setTimeout(() => {
      setCalculatingStepIndex(1);
      setCalculatingProgress(38);
    }, 600);

    // Step 2
    setTimeout(() => {
      setCalculatingStepIndex(2);
      setCalculatingProgress(62);
    }, 1200);

    // Step 3
    setTimeout(() => {
      setCalculatingStepIndex(3);
      setCalculatingProgress(84);
    }, 1800);

    // Step 4 & Finalize
    setTimeout(() => {
      setCalculatingStepIndex(4);
      setCalculatingProgress(100);

      // Recompute slightly based on chosen formula
      const modifier = selectedFormula.id === 'form_v23' ? 1.02 : selectedFormula.id === 'form_v30' ? 0.98 : 1.0;
      setCoAttainments((prev) =>
        prev.map((co) => ({
          ...co,
          attainedPercentage: Number(Math.min(98, co.attainedPercentage * modifier).toFixed(1)),
          attainmentLevel: Number(Math.min(3.0, (co.attainedPercentage * modifier * 3) / 100 + 0.3).toFixed(2)),
          status: co.attainedPercentage * modifier >= co.targetPercentage ? 'Target Met' : 'Needs Remediation',
        }))
      );

      setPoAttainments((prev) =>
        prev.map((po) => ({
          ...po,
          calculatedAttainmentPct: po.calculatedAttainmentPct > 0 ? Number(Math.min(96, po.calculatedAttainmentPct * modifier).toFixed(1)) : 0,
          calculatedAttainmentLevel: po.calculatedAttainmentLevel > 0 ? Number(Math.min(3.0, po.calculatedAttainmentLevel * modifier).toFixed(2)) : 0,
        }))
      );

      setAuditReport((prev) => ({
        ...prev,
        calculatedAt: new Date().toISOString(),
        formulaVersion: selectedFormula.versionCode,
        poVersion: selectedPoVersion.code,
        auditHash: '0x' + Math.random().toString(16).substring(2, 10).toUpperCase() + Math.random().toString(16).substring(2, 10).toUpperCase() + '8D31',
        isApproved: false,
      }));

      setAttainmentState('Calculated');
    }, 2400);
  };

  // Handle Official Approval
  const handleConfirmApprove = (facultyRemarks: string) => {
    setAttainmentState('Approved');
    setAuditReport((prev) => ({
      ...prev,
      isApproved: true,
      approvedBy: 'Prof. Priya Selvam (Faculty Sign-off)',
      approvedAt: new Date().toISOString(),
    }));

    if (onTriggerAiJob) {
      onTriggerAiJob(
        'Locked and Approved Course Attainment File for CS301 Data Structures (NBA SAR Criterion 3)',
        'Academic Governance Ledger'
      );
    }
  };

  // Open Evidence Drawer for specific CO
  const handleOpenCoEvidence = (co: CoAttainmentItem) => {
    setSelectedCoForEvidence(co);
    setIsEvidenceDrawerOpen(true);
  };

  // Filtered Students for student-level view
  const filteredStudents = useMemo(() => {
    return studentsRoster.filter((stud) => {
      const matchesSearch =
        stud.name.toLowerCase().includes(studentSearchQuery.toLowerCase()) ||
        stud.regNo.toLowerCase().includes(studentSearchQuery.toLowerCase());
      const matchesSection = studentSectionFilter === 'All' || stud.section === studentSectionFilter;
      const matchesStatus = studentStatusFilter === 'All' || stud.overallStatus === studentStatusFilter;
      return matchesSearch && matchesSection && matchesStatus;
    });
  }, [studentsRoster, studentSearchQuery, studentSectionFilter, studentStatusFilter]);

  // Overall Direct Attainment Metric
  const averageDirectAttainment = useMemo(() => {
    const sum = coAttainments.reduce((acc, co) => acc + co.attainedPercentage, 0);
    return (sum / coAttainments.length).toFixed(1);
  }, [coAttainments]);

  // Chart data for CO target vs attained
  const coBarChartData = useMemo(() => {
    return coAttainments.map((co) => ({
      name: co.coCode,
      target: co.targetPercentage,
      attained: co.attainedPercentage,
      status: co.status,
    }));
  }, [coAttainments]);

  // Radar data for PO attainment
  const poRadarChartData = useMemo(() => {
    return poAttainments
      .filter((p) => p.mappedCos.length > 0)
      .map((p) => ({
        subject: p.poCode,
        attained: p.calculatedAttainmentPct,
        target: p.targetAttainment,
        fullMark: 100,
      }));
  }, [poAttainments]);

  return (
    <div className="space-y-6">
      {/* ------------------------------------------------------------------------- */}
      {/* 1. HEADER BANNER: ATTAINMENT, FORMULA VERSION, PO VERSION, EVIDENCE STATUS */}
      {/* ------------------------------------------------------------------------- */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
        {/* Top Title & Primary Actions */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  CO–PO Attainment Engine
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-100 text-purple-800 border border-purple-200">
                  {course.code} — {course.name}
                </span>

                {/* State Pill */}
                <span
                  className={`px-3 py-0.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 ${
                    attainmentState === 'Approved'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : attainmentState === 'Calculated'
                      ? 'bg-purple-100 text-purple-900 border border-purple-300'
                      : attainmentState === 'Calculating'
                      ? 'bg-blue-100 text-blue-900 border border-blue-300 animate-pulse'
                      : attainmentState === 'Superseded'
                      ? 'bg-slate-200 text-slate-700 border border-slate-300'
                      : 'bg-amber-100 text-amber-900 border border-amber-300'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-current" />
                  State: {attainmentState}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Instructor: <strong>{course.instructor}</strong> • {course.department} • {course.semester}
              </p>
            </div>
          </div>

          {/* Header Action CTAs */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Quick State Simulation Switcher for Testing */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-[11px]">
              <span className="text-[10px] font-bold text-slate-400 px-2">State Simulator:</span>
              {(['Draft', 'Calculated', 'Approved', 'Superseded'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setAttainmentState(st)}
                  className={`px-2 py-0.5 font-bold rounded-lg transition-colors cursor-pointer ${
                    attainmentState === st
                      ? 'bg-white text-purple-700 shadow-2xs font-extrabold'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* Formula Configurator Modal Trigger */}
            <button
              type="button"
              onClick={() => setIsFormulaConfigModalOpen(true)}
              className="px-3.5 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold rounded-xl border border-purple-200 shadow-2xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Sliders className="w-4 h-4" />
              <span>Configure Formula</span>
            </button>

            {/* PRIMARY CTA: Calculate Attainment */}
            <button
              type="button"
              onClick={handleCalculateAttainment}
              disabled={attainmentState === 'Calculating'}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-2 transition-all cursor-pointer"
            >
              <Calculator className={`w-4 h-4 ${attainmentState === 'Calculating' ? 'animate-spin' : ''}`} />
              <span>{attainmentState === 'Calculating' ? 'Calculating...' : 'Calculate Attainment'}</span>
            </button>
          </div>
        </div>

        {/* 4 Header Meta Blocks: Attainment, Formula Version, PO Version, Evidence Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-slate-100">
          {/* 1. Attainment Summary */}
          <div className="p-3 bg-purple-50/70 border border-purple-200/80 rounded-2xl space-y-1">
            <div className="text-[10px] font-bold text-purple-900 uppercase tracking-wider flex items-center justify-between">
              <span>Direct Attainment</span>
              <Award className="w-3.5 h-3.5 text-purple-600" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-xl font-black text-slate-900">{averageDirectAttainment}%</span>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">
                Level 2.51 / 3.0
              </span>
            </div>
            <p className="text-[11px] text-purple-800 font-medium">
              4 of 5 COs met institutional target
            </p>
          </div>

          {/* 2. Formula Version (Configured / Selected) */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
              <span>Formula Version</span>
              <button
                type="button"
                onClick={() => setIsFormulaConfigModalOpen(true)}
                className="text-purple-600 hover:text-purple-800 text-[10px] font-bold underline cursor-pointer"
              >
                Change
              </button>
            </div>
            <div className="font-mono text-xs font-bold text-slate-900 truncate" title={selectedFormula.versionCode}>
              {selectedFormula.versionCode.split(' - ')[0]}
            </div>
            <p className="text-[11px] text-slate-500 truncate" title={selectedFormula.description}>
              CIE: {selectedFormula.cieWeight * 100}% • SEE: {selectedFormula.seeWeight * 100}% ({selectedFormula.regulation})
            </p>
          </div>

          {/* 3. PO Version */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
              <span>PO Version</span>
              <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="font-mono text-xs font-bold text-slate-900">
              {selectedPoVersion.code}
            </div>
            <p className="text-[11px] text-slate-500">
              {selectedPoVersion.totalPos} Outcomes • {selectedPoVersion.framework}
            </p>
          </div>

          {/* 4. Evidence Status */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
              <span>Evidence Status</span>
              <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>{course.verifiedScriptsCount}/{course.enrolledStudentsCount} Scripts Verified</span>
            </div>
            <p className="text-[11px] text-slate-500">
              4 Assessments Linked • 0 Ambiguities
            </p>
          </div>
        </div>

        {/* Calculating Progress Bar Banner if Active */}
        {attainmentState === 'Calculating' && (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl space-y-2 animate-fadeIn">
            <div className="flex items-center justify-between text-xs text-blue-900 font-bold">
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600 animate-spin" />
                {CALC_STEPS[calculatingStepIndex]}
              </span>
              <span className="font-mono">{calculatingProgress}%</span>
            </div>
            <div className="w-full bg-blue-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${calculatingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Post-Calculation Action Ribbon (Review Calculation & Approve Attainment) */}
        <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500">
            <Info className="w-4 h-4 text-purple-600 shrink-0" />
            <span>
              Calculated for <strong>68 students</strong> using {selectedFormula.versionCode.split(' - ')[0]} • Audit Hash:{' '}
              <span className="font-mono font-bold text-slate-800">{auditReport.auditHash.substring(0, 16)}...</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Review Calculation Modal CTA */}
            <button
              type="button"
              onClick={() => setIsReviewCalcModalOpen(true)}
              className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl border border-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-slate-600" />
              <span>Review Calculation</span>
            </button>

            {/* Approve Attainment Modal CTA */}
            {attainmentState !== 'Approved' ? (
              <button
                type="button"
                onClick={() => setIsApproveModalOpen(true)}
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-2xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Approve Attainment</span>
              </button>
            ) : (
              <span className="px-3 py-1.5 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-xl font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Approved & Signed by Prof. Priya Selvam</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------------- */}
      {/* 2. SUB-VIEW TOGGLE: COURSE-LEVEL VIEW VS STUDENT-LEVEL VIEW                */}
      {/* ------------------------------------------------------------------------- */}
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSubView('course_level')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              subView === 'course_level'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Course-Level View (CO & PO Direct Attainment)</span>
          </button>

          <button
            type="button"
            onClick={() => setSubView('student_level')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              subView === 'student_level'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Student-Level View (Individual Roster & Evidence)</span>
            <span className="px-2 py-0.2 rounded-full text-[10px] bg-slate-100 text-slate-700 font-mono font-bold">
              68
            </span>
          </button>
        </div>

        {/* Global Evidence Drawer Trigger */}
        <button
          type="button"
          onClick={() => {
            setSelectedCoForEvidence(null);
            setIsEvidenceDrawerOpen(true);
          }}
          className="text-xs font-bold text-purple-700 hover:text-purple-900 flex items-center gap-1.5 cursor-pointer bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-xl border border-purple-200 transition-colors"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Open Evidence Drawer</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* 3. VIEW 1: COURSE-LEVEL VIEW (CO1-CO5 Cards/Table, Charts, PO Section)   */}
      {/* ========================================================================= */}
      {subView === 'course_level' && (
        <div className="space-y-6 animate-fadeIn">
          {/* CO Attainment Cards (CO1, CO2, CO3, CO4, CO5) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                  Course Outcomes Attainment Cards (CO1 – CO5)
                </h3>
                <p className="text-xs text-slate-500">
                  Click any card or "Inspect Evidence" to examine aligned assessment questions & marks
                </p>
              </div>
              <span className="text-xs font-bold text-slate-500">
                Formula: <strong className="text-purple-700 font-mono">{selectedFormula.versionCode.split(' - ')[0]}</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {coAttainments.map((co) => {
                const isMet = co.status === 'Target Met' || co.status === 'Target Exceeded';
                return (
                  <div
                    key={co.coCode}
                    className={`bg-white p-4 rounded-2xl border transition-all shadow-2xs hover:shadow-md space-y-3 flex flex-col justify-between ${
                      !isMet
                        ? 'border-rose-300 ring-1 ring-rose-100'
                        : 'border-slate-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="space-y-2">
                      {/* Top Header: CO Code & Bloom Level */}
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm font-black text-purple-900 bg-purple-50 px-2 py-0.5 rounded-lg border border-purple-200">
                          {co.coCode}
                        </span>
                        <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                          {co.bloomsLevel}
                        </span>
                      </div>

                      {/* CO Title */}
                      <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug" title={co.title}>
                        {co.title}
                      </h4>

                      {/* Attainment Value & Target */}
                      <div className="pt-2 border-t border-slate-100 space-y-1">
                        <div className="flex items-baseline justify-between">
                          <span className="text-[11px] text-slate-500 font-medium">Attained:</span>
                          <span className="font-mono text-lg font-black text-slate-900">
                            {co.attainedPercentage}%
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                          <span>Target: {co.targetPercentage}%</span>
                          <span className="font-bold text-purple-700">Level {co.attainmentLevel}/3.0</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              isMet ? 'bg-purple-600' : 'bg-rose-500'
                            }`}
                            style={{ width: `${Math.min(100, (co.attainedPercentage / 100) * 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Status & Evidence Count */}
                    <div className="pt-2 border-t border-slate-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isMet
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800 font-black animate-pulse'
                          }`}
                        >
                          {co.status} ({co.gapPercentage > 0 ? `+${co.gapPercentage}%` : `${co.gapPercentage}%`})
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {co.evidenceCount} items
                        </span>
                      </div>

                      {/* Inspect Evidence Button */}
                      <button
                        type="button"
                        onClick={() => handleOpenCoEvidence(co)}
                        className="w-full py-1.5 bg-slate-50 hover:bg-purple-50 text-purple-700 hover:text-purple-900 border border-slate-200 hover:border-purple-300 text-[11px] font-bold rounded-xl flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Inspect Evidence</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visual Charts: CO Attainment vs Target & PO Attainment Radar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left: CO Target vs Attained Bar Chart (col-span-7) */}
            <div className="lg:col-span-7 bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Course Outcome Attainment vs Configured Targets
                  </h3>
                  <p className="text-xs text-slate-500">Comparing calculated direct attainment against NBA targets</p>
                </div>
                <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-xl">
                  NBA Tier-1 Criteria
                </span>
              </div>

              <div className="h-64 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={coBarChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fontWeight: 700 }} stroke="#64748b" />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} stroke="#64748b" />
                    <Tooltip
                      formatter={(val: number) => [`${val}%`, 'Score']}
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        color: '#fff',
                        borderRadius: '0.75rem',
                        fontSize: '11px',
                        border: 'none',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                    <Bar dataKey="target" name="Target Threshold (%)" fill="#cbd5e1" radius={[6, 6, 0, 0]} barSize={24} />
                    <Bar dataKey="attained" name="Attained Score (%)" fill="#9333ea" radius={[6, 6, 0, 0]} barSize={24}>
                      {coBarChartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.status === 'Needs Remediation' ? '#f43f5e' : '#9333ea'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right: PO Attainment Radar (col-span-5) */}
            <div className="lg:col-span-5 bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    PO Contribution Radar
                  </h3>
                  <p className="text-xs text-slate-500">Direct dot-product projection</p>
                </div>
                <span className="text-[11px] font-mono font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-lg">
                  {selectedPoVersion.code}
                </span>
              </div>

              <div className="h-64 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={poRadarChartData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fontWeight: 700, fill: '#475569' }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9 }} />
                    <Radar name="Target (%)" dataKey="target" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.2} />
                    <Radar name="Attained (%)" dataKey="attained" stroke="#9333ea" fill="#9333ea" fillOpacity={0.5} />
                    <Legend wrapperStyle={{ fontSize: '10px' }} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* ------------------------------------------------------------------------- */}
          {/* PO ATTAINMENT SECTION (PO Code, PO Name, Mapped COs, Calculated Attainment) */}
          {/* ------------------------------------------------------------------------- */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Program Outcome (PO & PSO) Direct Attainment Matrix
                </h3>
                <p className="text-xs text-slate-500">
                  Weighted dot-product mapping calculated via formula: PO_j = &Sigma;(CO_i &times; W_ij) / &Sigma;(W_ij)
                </p>
              </div>
              <span className="font-mono text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-xl border border-purple-200">
                PO Framework: {selectedPoVersion.code}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold text-[11px]">
                    <th className="py-3 px-3">PO Code</th>
                    <th className="py-3 px-4">Program Outcome (PO) Name & Graduate Attribute</th>
                    <th className="py-3 px-3">Mapped Course Outcomes & Correlation Weights</th>
                    <th className="py-3 px-3 text-center">Target (%)</th>
                    <th className="py-3 px-3 text-center">Calculated Attainment</th>
                    <th className="py-3 px-3 text-center">Level / 3.0</th>
                    <th className="py-3 px-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {poAttainments.map((po) => {
                    const hasMapping = po.mappedCos.length > 0;
                    return (
                      <tr key={po.poCode} className="hover:bg-slate-50/80 transition-colors">
                        {/* PO Code */}
                        <td className="py-3 px-3 font-mono font-extrabold text-purple-900">
                          {po.poCode}
                        </td>

                        {/* PO Name */}
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900">{po.poName}</div>
                          <div className="text-[11px] text-slate-500">{po.shortName}</div>
                        </td>

                        {/* Mapped COs */}
                        <td className="py-3 px-3">
                          {hasMapping ? (
                            <div className="flex flex-wrap items-center gap-1.5">
                              {po.mappedCos.map((m) => (
                                <span
                                  key={m.coCode}
                                  className="px-2 py-0.5 rounded-md font-mono text-[10px] font-bold bg-purple-50 text-purple-800 border border-purple-200"
                                >
                                  {m.coCode} ({m.correlationLevel})
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="text-[11px] text-slate-400 italic">No direct mapping</span>
                          )}
                        </td>

                        {/* Target */}
                        <td className="py-3 px-3 text-center font-mono font-medium text-slate-600">
                          {hasMapping ? `${po.targetAttainment}%` : '—'}
                        </td>

                        {/* Calculated Attainment */}
                        <td className="py-3 px-3 text-center font-mono font-extrabold text-slate-900">
                          {hasMapping ? `${po.calculatedAttainmentPct}%` : '—'}
                        </td>

                        {/* Level */}
                        <td className="py-3 px-3 text-center font-mono font-bold text-purple-700">
                          {hasMapping ? `${po.calculatedAttainmentLevel}` : '—'}
                        </td>

                        {/* Status */}
                        <td className="py-3 px-3 text-center">
                          {hasMapping ? (
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                po.status === 'High Attainment'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : po.status === 'Moderate'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {po.status}
                            </span>
                          ) : (
                            <span className="text-slate-400 text-[10px]">N/A</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. VIEW 2: STUDENT-LEVEL VIEW (Cohort Table & Individual Breakdown)       */}
      {/* ========================================================================= */}
      {subView === 'student_level' && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4 animate-fadeIn">
          {/* Header & Filter Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Student-Wise Outcome Attainment Roster
              </h3>
              <p className="text-xs text-slate-500">
                Evaluating 68 students across Continuous Internal Evaluations (CIA 1, CIA 2, Quizzes, Lab)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              {/* Search */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search student or Reg No..."
                  value={studentSearchQuery}
                  onChange={(e) => setStudentSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 w-44 sm:w-52 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Section Filter */}
              <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200">
                {(['All', 'A', 'B'] as const).map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setStudentSectionFilter(sec)}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors cursor-pointer ${
                      studentSectionFilter === sec
                        ? 'bg-white text-purple-700 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sec === 'All' ? 'All Sec' : `Sec ${sec}`}
                  </button>
                ))}
              </div>

              {/* Status Filter */}
              <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200">
                {(['All', 'Exemplary', 'Proficient', 'Needs Support'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStudentStatusFilter(st)}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors cursor-pointer ${
                      studentStatusFilter === st
                        ? 'bg-white text-purple-700 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Student Attainment Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold text-[11px]">
                  <th className="py-3 px-3">Reg No</th>
                  <th className="py-3 px-3">Student Name</th>
                  <th className="py-3 px-2 text-center">Sec</th>
                  <th className="py-3 px-2 text-center">CIA 1 (50)</th>
                  <th className="py-3 px-2 text-center">CIA 2 (50)</th>
                  <th className="py-3 px-2 text-center">Quiz (20)</th>
                  <th className="py-3 px-2 text-center">Lab (25)</th>
                  <th className="py-3 px-2 text-center">CO1</th>
                  <th className="py-3 px-2 text-center">CO2</th>
                  <th className="py-3 px-2 text-center">CO3</th>
                  <th className="py-3 px-2 text-center">CO4</th>
                  <th className="py-3 px-2 text-center">CO5</th>
                  <th className="py-3 px-3 text-center">Overall (%)</th>
                  <th className="py-3 px-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStudents.map((stud) => (
                  <tr key={stud.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-purple-900">
                      {stud.regNo}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-slate-900">
                      {stud.name}
                    </td>
                    <td className="py-2.5 px-2 text-center font-mono font-semibold text-slate-500">
                      {stud.section}
                    </td>
                    <td className="py-2.5 px-2 text-center font-mono text-slate-700">{stud.cia1Total}</td>
                    <td className="py-2.5 px-2 text-center font-mono text-slate-700">{stud.cia2Total}</td>
                    <td className="py-2.5 px-2 text-center font-mono text-slate-700">{stud.quizTotal}</td>
                    <td className="py-2.5 px-2 text-center font-mono text-slate-700">{stud.labTotal}</td>

                    {/* CO1 to CO5 columns */}
                    {(['CO1', 'CO2', 'CO3', 'CO4', 'CO5'] as const).map((coCode) => {
                      const coInfo = stud.coScores[coCode];
                      const isMet = coInfo.status === 'Met';
                      return (
                        <td key={coCode} className="py-2.5 px-2 text-center font-mono">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              isMet
                                ? 'text-emerald-700 bg-emerald-50'
                                : 'text-rose-700 bg-rose-50 font-bold'
                            }`}
                          >
                            {coInfo.pct}%
                          </span>
                        </td>
                      );
                    })}

                    {/* Overall Attainment */}
                    <td className="py-2.5 px-3 text-center font-mono font-extrabold text-slate-900">
                      {stud.overallAttainmentPct}%
                    </td>

                    {/* Action: Open Evidence */}
                    <td className="py-2.5 px-3 text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCoForEvidence(null);
                          setIsEvidenceDrawerOpen(true);
                        }}
                        className="p-1.5 text-purple-700 hover:text-purple-900 hover:bg-purple-100 rounded-lg transition-colors cursor-pointer"
                        title="Inspect Student Evidence"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------------- */}
      {/* MODALS & DRAWERS                                                          */}
      {/* ------------------------------------------------------------------------- */}
      <EvidenceDrawer
        isOpen={isEvidenceDrawerOpen}
        onClose={() => setIsEvidenceDrawerOpen(false)}
        selectedCo={selectedCoForEvidence}
        allEvidence={evidenceList}
      />

      <ReviewCalculationModal
        isOpen={isReviewCalcModalOpen}
        onClose={() => setIsReviewCalcModalOpen(false)}
        formulaVersion={selectedFormula}
        poVersion={selectedPoVersion}
        coAttainments={coAttainments}
        poAttainments={poAttainments}
        auditReport={auditReport}
        onProceedToApprove={() => setIsApproveModalOpen(true)}
      />

      <ApproveAttainmentModal
        isOpen={isApproveModalOpen}
        onClose={() => setIsApproveModalOpen(false)}
        formulaVersion={selectedFormula}
        poVersion={selectedPoVersion}
        auditReport={auditReport}
        onConfirmApprove={handleConfirmApprove}
      />

      <FormulaVersionSelectorModal
        isOpen={isFormulaConfigModalOpen}
        onClose={() => setIsFormulaConfigModalOpen(false)}
        formulaVersions={formulaVersions}
        selectedFormula={selectedFormula}
        onSelectFormula={setSelectedFormula}
        poVersions={poVersions}
        selectedPoVersion={selectedPoVersion}
        onSelectPoVersion={setSelectedPoVersion}
      />
    </div>
  );
};

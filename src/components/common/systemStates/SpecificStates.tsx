import React from 'react';
import {
  AlertTriangle,
  XCircle,
  RotateCcw,
  Sparkles,
  ShieldAlert,
  UserX,
  FileSpreadsheet,
  Layers,
  Lock,
  ArrowRight,
  FileWarning,
  Calculator,
  Clock,
  CheckCircle2,
  Edit2,
  ExternalLink,
  Info,
  HelpCircle,
  Copy,
  Check
} from 'lucide-react';

/* =========================================================================
   1. Bulk Import: Row-level Validation Error
   ========================================================================= */
export interface BulkRowValidationErrorProps {
  rowNum: number;
  fieldName: string;
  invalidValue: string;
  issueDescription: string;
  suggestedCorrection?: string;
  onApplyCorrection?: () => void;
  onManualEdit?: () => void;
  onDiscardRow?: () => void;
  className?: string;
}

export const BulkRowValidationError: React.FC<BulkRowValidationErrorProps> = ({
  rowNum,
  fieldName,
  invalidValue,
  issueDescription,
  suggestedCorrection,
  onApplyCorrection,
  onManualEdit,
  onDiscardRow,
  className = '',
}) => {
  return (
    <div className={`p-4 bg-rose-50/70 border border-rose-200 rounded-2xl space-y-3 text-left ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-md bg-rose-600 text-white font-mono font-bold text-xs">
            Row #{rowNum}
          </span>
          <span className="text-xs font-bold text-rose-950">
            Validation Error in Column: <span className="underline decoration-rose-400">{fieldName}</span>
          </span>
        </div>
        <span className="text-[10.5px] font-mono text-rose-700 bg-rose-100 px-2 py-0.5 rounded border border-rose-200">
          Rejection Flag
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white/80 p-3 rounded-xl border border-rose-100">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Invalid Parsed Value:</span>
          <span className="font-mono text-rose-700 font-semibold bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200 inline-block mt-0.5">
            "{invalidValue || '<EMPTY>'}"
          </span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Constraint Violation:</span>
          <span className="text-slate-700 font-medium">{issueDescription}</span>
        </div>
      </div>

      {suggestedCorrection && (
        <div className="flex items-center justify-between gap-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-emerald-950 font-medium">
              Suggested Fix: <strong className="font-mono text-emerald-800">{suggestedCorrection}</strong>
            </span>
          </div>
          {onApplyCorrection && (
            <button
              type="button"
              onClick={onApplyCorrection}
              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-lg shrink-0 transition-colors cursor-pointer"
            >
              Auto-Apply
            </button>
          )}
        </div>
      )}

      <div className="flex items-center justify-end gap-2 pt-1">
        {onDiscardRow && (
          <button
            type="button"
            onClick={onDiscardRow}
            className="px-3 py-1.5 text-slate-500 hover:text-rose-700 text-xs font-semibold rounded-lg hover:bg-rose-100/50 transition-colors cursor-pointer"
          >
            Discard Row
          </button>
        )}
        {onManualEdit && (
          <button
            type="button"
            onClick={onManualEdit}
            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Inline Edit</span>
          </button>
        )}
      </div>
    </div>
  );
};

/* =========================================================================
   2. Duplicate User: Identify Conflicting Field
   ========================================================================= */
export interface DuplicateUserErrorProps {
  conflictingField: 'email' | 'registerNumber' | 'rollNo' | 'nationalId';
  conflictingValue: string;
  existingUserName: string;
  existingUserId: string;
  existingUserRole: string;
  onViewExisting?: () => void;
  onEditConflict?: () => void;
  className?: string;
}

export const DuplicateUserError: React.FC<DuplicateUserErrorProps> = ({
  conflictingField,
  conflictingValue,
  existingUserName,
  existingUserId,
  existingUserRole,
  onViewExisting,
  onEditConflict,
  className = '',
}) => {
  const fieldLabel =
    conflictingField === 'email'
      ? 'Institutional Email Address'
      : conflictingField === 'registerNumber'
      ? 'University Register Number'
      : conflictingField === 'rollNo'
      ? 'Department Roll Number'
      : 'National Identifier';

  return (
    <div className={`p-6 bg-white rounded-2xl border border-amber-300 shadow-xs space-y-4 text-left ${className}`}>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
          <UserX className="w-5 h-5" />
        </div>
        <div className="space-y-0.5 flex-1">
          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider mb-1 border border-amber-200">
            Duplicate Entity Conflict
          </div>
          <h3 className="text-sm font-bold text-slate-900">
            A user with this {fieldLabel.toLowerCase()} already exists.
          </h3>
          <p className="text-xs text-slate-500">
            The unique key <strong className="font-mono text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded">{conflictingValue}</strong> is already allocated in the institutional roster.
          </p>
        </div>
      </div>

      <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
        <span className="text-[10px] uppercase font-bold text-slate-400 block">Existing Profile in Directory:</span>
        <div className="flex items-center justify-between">
          <div>
            <span className="font-bold text-slate-900 block">{existingUserName}</span>
            <span className="text-[11px] text-slate-500 font-mono">ID: {existingUserId} • {existingUserRole}</span>
          </div>
          {onViewExisting && (
            <button
              type="button"
              onClick={onViewExisting}
              className="text-xs font-bold text-purple-700 hover:text-purple-900 flex items-center gap-1 cursor-pointer"
            >
              <span>Inspect Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-1">
        {onEditConflict && (
          <button
            type="button"
            onClick={onEditConflict}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Change Conflicting {fieldLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
};

/* =========================================================================
   3. AI Generation Failure: Failed + Retry
   ========================================================================= */
export interface AiGenerationFailureStateProps {
  moduleName?: string;
  errorMessage?: string;
  onRetry: () => void;
  onFallbackManual?: () => void;
  modelAttempted?: string;
  className?: string;
}

export const AiGenerationFailureState: React.FC<AiGenerationFailureStateProps> = ({
  moduleName = 'OBE Question Formulation Engine',
  errorMessage = 'The AI inference call exceeded the gateway timeout window or encountered rate limits.',
  onRetry,
  onFallbackManual,
  modelAttempted = 'Gemini 1.5 Pro',
  className = '',
}) => {
  return (
    <div className={`p-8 bg-white rounded-2xl border border-rose-200 shadow-xs text-center space-y-4 ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 mx-auto shadow-inner">
        <Sparkles className="w-7 h-7" />
      </div>

      <div className="space-y-1 max-w-md mx-auto">
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10.5px] font-bold uppercase tracking-wider mb-1 border border-rose-200">
          Generation Failed
        </div>
        <h3 className="text-base font-bold text-slate-900 tracking-tight">
          AI Generation Interrupted: {moduleName}
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">{errorMessage}</p>
      </div>

      <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-500 text-[11px] font-mono">
        <span>Engine: {modelAttempted}</span>
        <span>•</span>
        <span>Status: Network / Token Rejection</span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onRetry}
          className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Retry Generation</span>
        </button>

        {onFallbackManual && (
          <button
            type="button"
            onClick={onFallbackManual}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Create / Input Manually
          </button>
        )}
      </div>
    </div>
  );
};

/* =========================================================================
   4. Invalid AI Output: Do Not Silently Save
   ========================================================================= */
export interface InvalidAiOutputStateProps {
  unmetSchemaRules: string[];
  rawSnippet?: string;
  onRegenerate: () => void;
  onManualReviewAndFix: () => void;
  onDiscard: () => void;
  className?: string;
}

export const InvalidAiOutputState: React.FC<InvalidAiOutputStateProps> = ({
  unmetSchemaRules,
  rawSnippet,
  onRegenerate,
  onManualReviewAndFix,
  onDiscard,
  className = '',
}) => {
  return (
    <div className={`p-6 bg-white rounded-2xl border border-rose-300 shadow-xs space-y-4 text-left ${className}`}>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shrink-0">
          <FileWarning className="w-5 h-5" />
        </div>
        <div className="space-y-1 flex-1">
          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-bold uppercase tracking-wider mb-0.5 border border-rose-200">
            Integrity Guardrail Triggered
          </div>
          <h3 className="text-sm font-bold text-slate-900">
            Invalid AI Output — Unsaved to Prevent Database Corruption
          </h3>
          <p className="text-xs text-slate-600">
            The generated response failed strict OBE schema and Bloom taxonomy validation. NEUROBE refused to save this output silently.
          </p>
        </div>
      </div>

      <div className="p-3.5 bg-rose-50/60 border border-rose-200 rounded-xl space-y-2 text-xs">
        <span className="text-[10px] uppercase font-bold text-rose-800 block">Unmet Schema Constraints:</span>
        <ul className="space-y-1 text-rose-900 list-disc list-inside">
          {unmetSchemaRules.map((rule, idx) => (
            <li key={idx} className="leading-tight font-medium">{rule}</li>
          ))}
        </ul>
      </div>

      {rawSnippet && (
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Raw Schema Fragment:</span>
          <pre className="p-2.5 bg-slate-900 text-rose-300 rounded-lg text-[10.5px] font-mono overflow-x-auto max-h-24">
            {rawSnippet}
          </pre>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-100">
        <button
          type="button"
          onClick={onDiscard}
          className="px-3 py-1.5 text-slate-500 hover:text-rose-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
        >
          Discard Output
        </button>
        <button
          type="button"
          onClick={onManualReviewAndFix}
          className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
        >
          Inspect & Fix Manually
        </button>
        <button
          type="button"
          onClick={onRegenerate}
          className="px-4 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Regenerate with Strict Prompt</span>
        </button>
      </div>
    </div>
  );
};

/* =========================================================================
   5. Question Bank Insufficient: Show Exact Unmet Constraints
   ========================================================================= */
export interface QuestionBankConstraintItem {
  coCode: string;
  bloomLevel: string;
  marksPerQuestion: number;
  requiredCount: number;
  availableCount: number;
}

export interface QuestionBankInsufficientStateProps {
  unmetConstraints: QuestionBankConstraintItem[];
  onTriggerAiGeneration?: () => void;
  onRelaxConstraints?: () => void;
  onAddManualQuestions?: () => void;
  className?: string;
}

export const QuestionBankInsufficientState: React.FC<QuestionBankInsufficientStateProps> = ({
  unmetConstraints,
  onTriggerAiGeneration,
  onRelaxConstraints,
  onAddManualQuestions,
  className = '',
}) => {
  const totalShortage = unmetConstraints.reduce(
    (acc, curr) => acc + Math.max(0, curr.requiredCount - curr.availableCount),
    0
  );

  return (
    <div className={`p-6 bg-white rounded-2xl border border-amber-300 shadow-xs space-y-4 text-left ${className}`}>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
          <Layers className="w-5 h-5" />
        </div>
        <div className="space-y-1 flex-1">
          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider mb-0.5 border border-amber-200">
            Pool Capacity Shortage ({totalShortage} Missing)
          </div>
          <h3 className="text-sm font-bold text-slate-900">
            Insufficient Question Bank Items for Configured Blueprint
          </h3>
          <p className="text-xs text-slate-600">
            The active question repository does not have enough validated questions to satisfy your assessment paper rules.
          </p>
        </div>
      </div>

      {/* Breakdown Table */}
      <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px] uppercase font-bold text-slate-500">
              <th className="py-2 px-3">Outcome</th>
              <th className="py-2 px-3">Bloom's Level</th>
              <th className="py-2 px-3">Mark Weight</th>
              <th className="py-2 px-3 text-center">Required</th>
              <th className="py-2 px-3 text-center">Available</th>
              <th className="py-2 px-3 text-right">Shortage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {unmetConstraints.map((item, idx) => {
              const shortage = Math.max(0, item.requiredCount - item.availableCount);
              return (
                <tr key={idx} className="hover:bg-amber-50/40">
                  <td className="py-2.5 px-3 font-bold text-purple-700">{item.coCode}</td>
                  <td className="py-2.5 px-3 font-medium text-slate-700">{item.bloomLevel}</td>
                  <td className="py-2.5 px-3 text-slate-600">{item.marksPerQuestion} Marks</td>
                  <td className="py-2.5 px-3 text-center font-semibold text-slate-800">{item.requiredCount}</td>
                  <td className="py-2.5 px-3 text-center font-semibold text-slate-500">{item.availableCount}</td>
                  <td className="py-2.5 px-3 text-right font-bold text-rose-600">-{shortage}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-100">
        {onRelaxConstraints && (
          <button
            type="button"
            onClick={onRelaxConstraints}
            className="px-3 py-1.5 text-slate-600 hover:text-slate-900 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Relax Blueprint Constraints
          </button>
        )}
        {onAddManualQuestions && (
          <button
            type="button"
            onClick={onAddManualQuestions}
            className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            Add Manual Questions
          </button>
        )}
        {onTriggerAiGeneration && (
          <button
            type="button"
            onClick={onTriggerAiGeneration}
            className="px-4 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate Missing {totalShortage} with AI</span>
          </button>
        )}
      </div>
    </div>
  );
};

/* =========================================================================
   6. Marks Total Mismatch: Highlight & Require Verification
   ========================================================================= */
export interface MarksTotalMismatchStateProps {
  scannedHeaderTotal: number;
  calculatedQuestionSum: number;
  maxMarks: number;
  bookletId: string;
  studentName?: string;
  onVerifyAndAcknowledge: (verifiedSum: number) => void;
  onInspectBookletScan: () => void;
  className?: string;
}

export const MarksTotalMismatchState: React.FC<MarksTotalMismatchStateProps> = ({
  scannedHeaderTotal,
  calculatedQuestionSum,
  maxMarks,
  bookletId,
  studentName,
  onVerifyAndAcknowledge,
  onInspectBookletScan,
  className = '',
}) => {
  const delta = calculatedQuestionSum - scannedHeaderTotal;
  const [selectedSumChoice, setSelectedSumChoice] = React.useState<'calculated' | 'header'>('calculated');

  return (
    <div className={`p-6 bg-white rounded-2xl border-2 border-rose-400 shadow-sm space-y-4 text-left ${className}`}>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-300 flex items-center justify-center text-rose-600 shrink-0">
          <Calculator className="w-5 h-5" />
        </div>
        <div className="space-y-1 flex-1">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[10.5px] font-bold uppercase tracking-wider mb-0.5 border border-rose-200">
            Discrepancy Block: Arithmetic Mismatch
          </div>
          <h3 className="text-base font-black text-slate-900">
            Total Marks Arithmetic Mismatch on Booklet #{bookletId}
          </h3>
          <p className="text-xs text-slate-600">
            {studentName ? `${studentName} — ` : ''}The sum of individual question marks does not equal the handwritten total on the booklet front cover. Verification is mandatory prior to OBE attainment calculation.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Question Sum (Calculated)
          </span>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {calculatedQuestionSum} <span className="text-xs font-normal text-slate-400">/ {maxMarks}</span>
          </div>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Cover Page OCR Scanned
          </span>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {scannedHeaderTotal} <span className="text-xs font-normal text-slate-400">/ {maxMarks}</span>
          </div>
        </div>

        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 block mb-1">
            Discrepancy (Delta)
          </span>
          <div className="text-2xl font-black text-rose-600 font-mono">
            {delta > 0 ? `+${delta}` : delta} Marks
          </div>
        </div>
      </div>

      <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl text-xs space-y-2">
        <span className="font-bold text-amber-950 block">Faculty Verification Override:</span>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="verifySum"
              checked={selectedSumChoice === 'calculated'}
              onChange={() => setSelectedSumChoice('calculated')}
              className="text-purple-600 focus:ring-purple-500"
            />
            <span className="text-slate-800">
              Confirm Question Breakdown Sum (<strong className="font-mono">{calculatedQuestionSum}</strong>)
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="verifySum"
              checked={selectedSumChoice === 'header'}
              onChange={() => setSelectedSumChoice('header')}
              className="text-purple-600 focus:ring-purple-500"
            />
            <span className="text-slate-800">
              Confirm Cover Page Scanned (<strong className="font-mono">{scannedHeaderTotal}</strong>)
            </span>
          </label>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100 flex-wrap">
        <button
          type="button"
          onClick={onInspectBookletScan}
          className="text-xs font-bold text-purple-700 hover:text-purple-900 underline cursor-pointer"
        >
          View Scanned Booklet PDF & OCR Matrix
        </button>

        <button
          type="button"
          onClick={() => onVerifyAndAcknowledge(selectedSumChoice === 'calculated' ? calculatedQuestionSum : scannedHeaderTotal)}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Authorize & Commit Verified Marks</span>
        </button>
      </div>
    </div>
  );
};

/* =========================================================================
   7. Expired Test Code: Clear Access Denied Message
   ========================================================================= */
export interface ExpiredTestCodeStateProps {
  inputCode: string;
  testName: string;
  scheduledWindow: string;
  expiredAt: string;
  instructorName: string;
  onRetryNewCode?: () => void;
  onBackToTestList?: () => void;
  className?: string;
}

export const ExpiredTestCodeState: React.FC<ExpiredTestCodeStateProps> = ({
  inputCode,
  testName,
  scheduledWindow,
  expiredAt,
  instructorName,
  onRetryNewCode,
  onBackToTestList,
  className = '',
}) => {
  return (
    <div className={`p-8 bg-white rounded-2xl border border-rose-200 shadow-xs text-center space-y-4 ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 mx-auto shadow-inner">
        <Clock className="w-7 h-7" />
      </div>

      <div className="space-y-1 max-w-md mx-auto">
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10.5px] font-bold uppercase tracking-wider mb-1 border border-rose-200">
          Access Window Elapsed
        </div>
        <h3 className="text-base font-bold text-slate-900 tracking-tight">
          Test Passcode Expired: {testName}
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          The passcode <strong className="font-mono text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded">{inputCode}</strong> is no longer valid. The scheduled active submission window has closed.
        </p>
      </div>

      <div className="w-full max-w-md mx-auto bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-left text-xs space-y-2">
        <div className="flex justify-between items-center pb-2 border-b border-slate-200">
          <span className="text-slate-500 text-[11px]">Scheduled Assessment:</span>
          <span className="font-semibold text-slate-800">{testName}</span>
        </div>
        <div className="flex justify-between items-center pb-2 border-b border-slate-200">
          <span className="text-slate-500 text-[11px]">Window Closed At:</span>
          <span className="font-mono text-slate-700 font-semibold">{expiredAt}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-500 text-[11px]">Course Instructor:</span>
          <span className="text-slate-800 font-medium">{instructorName}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {onRetryNewCode && (
          <button
            type="button"
            onClick={onRetryNewCode}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <span>Enter Different Passcode</span>
          </button>
        )}

        {onBackToTestList && (
          <button
            type="button"
            onClick={onBackToTestList}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Return to Active Tests
          </button>
        )}
      </div>
    </div>
  );
};

/* =========================================================================
   8. Unauthorized Course: Simple Protected Access Error
   ========================================================================= */
export interface UnauthorizedCourseStateProps {
  courseCode: string;
  courseTitle: string;
  requiredDepartment?: string;
  onRequestEnrollment?: () => void;
  onSwitchCourse?: () => void;
  className?: string;
}

export const UnauthorizedCourseState: React.FC<UnauthorizedCourseStateProps> = ({
  courseCode = 'CS402',
  courseTitle = 'Advanced Distributed Systems',
  requiredDepartment = 'Computer Science & Engineering',
  onRequestEnrollment,
  onSwitchCourse,
  className = '',
}) => {
  return (
    <div className={`p-8 sm:p-10 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col items-center justify-center text-center space-y-4 ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 shadow-inner">
        <Lock className="w-7 h-7" />
      </div>

      <div className="space-y-1 max-w-md">
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10.5px] font-bold uppercase tracking-wider mb-1 border border-slate-200">
          Protected Course Workspace
        </div>
        <h3 className="text-base font-bold text-slate-900 tracking-tight">
          Protected Access: {courseCode} — {courseTitle}
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          You are currently not enrolled or assigned as an instructor for this course offering.
        </p>
      </div>

      <div className="w-full max-w-md bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-left text-xs space-y-2">
        <div className="flex justify-between items-center pb-2 border-b border-slate-200">
          <span className="text-slate-500 text-[11px]">Offering Department:</span>
          <span className="font-semibold text-slate-800">{requiredDepartment}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-500 text-[11px]">Status:</span>
          <span className="text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
            Restricted Enrollment
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {onRequestEnrollment && (
          <button
            type="button"
            onClick={onRequestEnrollment}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <span>Request Course Enrollment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

        {onSwitchCourse && (
          <button
            type="button"
            onClick={onSwitchCourse}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Browse My Enrolled Courses
          </button>
        )}
      </div>
    </div>
  );
};

/* =========================================================================
   9. Invalid File Type / Size: Reject Before Processing
   ========================================================================= */
export interface InvalidFileUploadStateProps {
  fileName: string;
  fileSizeFormatted: string;
  allowedFormats: string[];
  maxSizeFormatted: string;
  rejectionReason: 'unsupported_extension' | 'size_exceeded';
  onTryAgain: () => void;
  className?: string;
}

export const InvalidFileUploadState: React.FC<InvalidFileUploadStateProps> = ({
  fileName,
  fileSizeFormatted,
  allowedFormats,
  maxSizeFormatted,
  rejectionReason,
  onTryAgain,
  className = '',
}) => {
  const isSize = rejectionReason === 'size_exceeded';

  return (
    <div className={`p-6 bg-white rounded-2xl border border-rose-300 shadow-xs space-y-4 text-left ${className}`}>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shrink-0">
          <FileWarning className="w-5 h-5" />
        </div>
        <div className="space-y-1 flex-1">
          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-bold uppercase tracking-wider mb-0.5 border border-rose-200">
            Upload Rejected Before Ingestion
          </div>
          <h3 className="text-sm font-bold text-slate-900">
            {isSize ? 'File Exceeds Allowed Size Limit' : 'Unsupported File Format'}
          </h3>
          <p className="text-xs text-slate-600">
            {isSize
              ? `The file "${fileName}" (${fileSizeFormatted}) exceeds the maximum upload threshold of ${maxSizeFormatted}.`
              : `The file format of "${fileName}" is not supported by NEUROBE OCR & Ingestion engines.`}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Permitted Formats:</span>
          <span className="text-slate-800 font-semibold">{allowedFormats.join(', ')}</span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Max File Size:</span>
          <span className="text-slate-800 font-semibold">{maxSizeFormatted}</span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
        <button
          type="button"
          onClick={onTryAgain}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Select Another File</span>
        </button>
      </div>
    </div>
  );
};

import React from 'react';
import {
  X,
  Calculator,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldCheck,
  FileText,
  Layers,
  ArrowRight,
  TrendingUp,
  Percent,
  Check
} from 'lucide-react';
import {
  AttainmentFormulaVersion,
  ProgramOutcomeVersion,
  CoAttainmentItem,
  PoAttainmentItem,
  CalculationAuditReport
} from './attainmentTypes';

interface ReviewCalculationModalProps {
  isOpen: boolean;
  onClose: () => void;
  formulaVersion: AttainmentFormulaVersion;
  poVersion: ProgramOutcomeVersion;
  coAttainments: CoAttainmentItem[];
  poAttainments: PoAttainmentItem[];
  auditReport: CalculationAuditReport;
  onProceedToApprove: () => void;
}

export const ReviewCalculationModal: React.FC<ReviewCalculationModalProps> = ({
  isOpen,
  onClose,
  formulaVersion,
  poVersion,
  coAttainments,
  poAttainments,
  auditReport,
  onProceedToApprove,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col justify-between animate-scaleUp">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-slate-900">
                  Attainment Calculation Formula & Mathematical Audit
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 text-purple-800 border border-purple-200">
                  {formulaVersion.versionCode.split(' - ')[0]}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                CS301 Data Structures • {formulaVersion.regulation} • Evaluated for 68 Students
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-slate-700">
          {/* Formula Version Card */}
          <div className="p-4 bg-purple-50/80 rounded-2xl border border-purple-200/90 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-purple-700" />
                <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">
                  Configured Attainment Engine Formula: {formulaVersion.name}
                </h4>
              </div>
              <span className="font-mono text-[11px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-md border border-purple-200">
                Formula ID: {formulaVersion.id}
              </span>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {formulaVersion.description}
            </p>

            {/* Parameter Weight Matrix */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-purple-200/60 text-center font-mono">
              <div className="p-2 bg-white rounded-xl border border-purple-100">
                <div className="text-[10px] text-slate-500 font-sans font-bold">Direct CIE Weight</div>
                <div className="font-bold text-sm text-purple-900">{formulaVersion.cieWeight * 100}%</div>
              </div>
              <div className="p-2 bg-white rounded-xl border border-purple-100">
                <div className="text-[10px] text-slate-500 font-sans font-bold">Semester End (SEE)</div>
                <div className="font-bold text-sm text-purple-900">{formulaVersion.seeWeight * 100}%</div>
              </div>
              <div className="p-2 bg-white rounded-xl border border-purple-100">
                <div className="text-[10px] text-slate-500 font-sans font-bold">Student Target Pct</div>
                <div className="font-bold text-sm text-purple-900">{formulaVersion.targetStudentPercentage}%</div>
              </div>
              <div className="p-2 bg-white rounded-xl border border-purple-100">
                <div className="text-[10px] text-slate-500 font-sans font-bold">Attainment Level 3</div>
                <div className="font-bold text-sm text-purple-900">&ge; {formulaVersion.level3Threshold}%</div>
              </div>
            </div>
          </div>

          {/* Step-by-Step Derivation */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-600" />
              Algorithmic Step-by-Step Calculation Breakdown
            </h4>

            <div className="space-y-3">
              {/* Step 1 */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex items-center justify-between font-bold text-slate-800">
                  <span>Step 1: Continuous Internal Evaluation (CIE) Weighting</span>
                  <span className="font-mono text-purple-700">CIA1(30%) + CIA2(30%) + Quiz(15%) + Lab(25%)</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  For every course outcome CO_i, the student cohort average is computed across all aligned question instances from verified answer booklets.
                </p>
              </div>

              {/* Step 2 */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex items-center justify-between font-bold text-slate-800">
                  <span>Step 2: Level-Based Threshold Criterion (NBA Direct Attainment)</span>
                  <span className="font-mono text-purple-700">Level 0..3 Scale</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono pt-1">
                  <div className="p-1.5 bg-white rounded-lg border border-slate-200">
                    <span className="font-bold text-slate-800">Level 1:</span> 50%–59% students &ge; 60%
                  </div>
                  <div className="p-1.5 bg-white rounded-lg border border-slate-200">
                    <span className="font-bold text-slate-800">Level 2:</span> 60%–69% students &ge; 60%
                  </div>
                  <div className="p-1.5 bg-white rounded-lg border border-emerald-300 bg-emerald-50/50">
                    <span className="font-bold text-emerald-800">Level 3:</span> &ge; 70% students &ge; 60%
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex items-center justify-between font-bold text-slate-800">
                  <span>Step 3: Program Outcome (PO) Matrix Dot-Product Mapping</span>
                  <span className="font-mono text-purple-700">PO_j = &Sigma;(CO_i &times; W_ij) / &Sigma;(W_ij)</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Calculates weighted projection for PO1 through PO12 and PSO1–PSO2 based on approved articulation correlation levels (1=Low, 2=Medium, 3=High).
                </p>
              </div>
            </div>
          </div>

          {/* Summary Attainment Table */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              Course Outcome Attainment Results (CO1 – CO5)
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold text-[11px]">
                    <th className="py-2.5 px-3">CO Code</th>
                    <th className="py-2.5 px-2">Bloom</th>
                    <th className="py-2.5 px-2 text-center">Students &ge; 60%</th>
                    <th className="py-2.5 px-2 text-center">CIE (80%)</th>
                    <th className="py-2.5 px-2 text-center">SEE (20%)</th>
                    <th className="py-2.5 px-3 text-center">Calculated Attainment</th>
                    <th className="py-2.5 px-2 text-center">Level / 3.0</th>
                    <th className="py-2.5 px-2 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {coAttainments.map((co) => (
                    <tr key={co.coCode} className="hover:bg-slate-50/80">
                      <td className="py-2.5 px-3 font-mono font-bold text-purple-900">{co.coCode}</td>
                      <td className="py-2.5 px-2 font-medium text-slate-600">{co.bloomsLevel}</td>
                      <td className="py-2.5 px-2 text-center font-mono">{co.studentsMeetingThreshold}/{co.studentsAttempted}</td>
                      <td className="py-2.5 px-2 text-center font-mono">{co.directCieScore}%</td>
                      <td className="py-2.5 px-2 text-center font-mono">{co.seeScore}%</td>
                      <td className="py-2.5 px-3 text-center font-mono font-extrabold text-slate-900">
                        {co.attainedPercentage}%
                      </td>
                      <td className="py-2.5 px-2 text-center font-mono font-bold text-purple-700">
                        {co.attainmentLevel}
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            co.status === 'Target Met' || co.status === 'Target Exceeded'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {co.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
          <div className="text-slate-500 font-mono text-[11px]">
            Audit Hash: <strong className="text-slate-800">{auditReport.auditHash.substring(0, 18)}...</strong>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onProceedToApprove();
              }}
              className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Check className="w-4 h-4" />
              Proceed to Sign-off & Approve
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

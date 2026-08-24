import React from 'react';
import {
  X,
  Sliders,
  CheckCircle2,
  Settings,
  ShieldCheck,
  Percent,
  Layers,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { AttainmentFormulaVersion, ProgramOutcomeVersion } from './attainmentTypes';

interface FormulaVersionSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  formulaVersions: AttainmentFormulaVersion[];
  selectedFormula: AttainmentFormulaVersion;
  onSelectFormula: (formula: AttainmentFormulaVersion) => void;
  poVersions: ProgramOutcomeVersion[];
  selectedPoVersion: ProgramOutcomeVersion;
  onSelectPoVersion: (poVersion: ProgramOutcomeVersion) => void;
}

export const FormulaVersionSelectorModal: React.FC<FormulaVersionSelectorModalProps> = ({
  isOpen,
  onClose,
  formulaVersions,
  selectedFormula,
  onSelectFormula,
  poVersions,
  selectedPoVersion,
  onSelectPoVersion,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Formula & Program Outcome (PO) Version Configurator
              </h3>
              <p className="text-xs text-slate-500">
                Select institutionally approved evaluation models and graduate attribute frameworks
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section 1: Formula Versions */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider">
            1. Select Attainment Calculation Formula Version:
          </label>
          <div className="space-y-2.5">
            {formulaVersions.map((formula) => {
              const isSelected = formula.id === selectedFormula.id;
              return (
                <div
                  key={formula.id}
                  onClick={() => onSelectFormula(formula)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-purple-50/80 border-purple-600 ring-2 ring-purple-300 shadow-2xs'
                      : 'bg-white border-slate-200 hover:border-purple-200 hover:bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-black text-purple-900 bg-purple-100 px-2.5 py-0.5 rounded-lg border border-purple-200">
                        {formula.versionCode.split(' - ')[0]}
                      </span>
                      <span className="font-bold text-xs text-slate-900">{formula.name}</span>
                    </div>
                    {isSelected && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Active Configuration
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{formula.description}</p>
                  <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-slate-500 font-mono">
                    <span>Direct CIE: <strong>{formula.cieWeight * 100}%</strong></span>
                    <span>SEE: <strong>{formula.seeWeight * 100}%</strong></span>
                    <span>Level 3 Threshold: <strong>&ge; {formula.level3Threshold}%</strong></span>
                    <span>Regulation: <strong>{formula.regulation}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: PO Versions */}
        <div className="space-y-3 pt-3 border-t border-slate-100">
          <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider">
            2. Select Program Outcome (PO) Graduate Attributes Framework:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {poVersions.map((poVer) => {
              const isSelected = poVer.id === selectedPoVersion.id;
              return (
                <div
                  key={poVer.id}
                  onClick={() => onSelectPoVersion(poVer)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-indigo-50/80 border-indigo-600 ring-2 ring-indigo-300 shadow-2xs'
                      : 'bg-white border-slate-200 hover:border-indigo-200 hover:bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-indigo-900">{poVer.code}</span>
                    {isSelected && (
                      <span className="text-[10px] font-bold text-indigo-700">✓ Selected</span>
                    )}
                  </div>
                  <div className="font-bold text-xs text-slate-800">{poVer.name}</div>
                  <div className="text-[11px] text-slate-500">{poVer.totalPos} Outcomes • {poVer.effectiveAcademicYear}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 text-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            Apply & Update Configuration
          </button>
        </div>
      </div>
    </div>
  );
};

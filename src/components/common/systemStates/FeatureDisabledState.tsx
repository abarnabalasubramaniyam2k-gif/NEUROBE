import React from 'react';
import { ToggleLeft, SlidersHorizontal, ArrowRight, Building, HelpCircle, Shield } from 'lucide-react';
import { INSTITUTION_INFO } from '../../../mockData';

export interface FeatureDisabledStateProps {
  featureName?: string;
  category?: string;
  governanceNote?: string;
  onContactAdmin?: () => void;
  onViewFeatures?: () => void;
  className?: string;
}

export const FeatureDisabledState: React.FC<FeatureDisabledStateProps> = ({
  featureName = 'Selected Academic Module',
  category = 'Curriculum & Assessment Engine',
  governanceNote,
  onContactAdmin,
  onViewFeatures,
  className = '',
}) => {
  return (
    <div className={`p-8 sm:p-10 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col items-center justify-center text-center space-y-4 ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 shadow-inner">
        <ToggleLeft className="w-7 h-7 text-slate-400" />
      </div>

      <div className="space-y-1.5 max-w-md">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10.5px] font-bold uppercase tracking-wider mb-1 border border-slate-200">
          <Shield className="w-3 h-3 text-slate-500" />
          Institutional Feature Governance
        </div>
        <h3 className="text-base font-bold text-slate-900 tracking-tight">
          This feature is currently unavailable for your institution.
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          The <span className="font-semibold text-slate-800">{featureName}</span> capability has been toggled off by policy or license scope for <span className="font-medium text-slate-700">{INSTITUTION_INFO.name}</span>.
        </p>
      </div>

      <div className="w-full max-w-md bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-left text-xs space-y-2">
        <div className="flex justify-between items-center pb-2 border-b border-slate-200">
          <span className="text-slate-500 text-[11px]">Feature Module:</span>
          <span className="font-semibold text-slate-800 text-[11px]">{featureName}</span>
        </div>
        <div className="flex justify-between items-center pb-2 border-b border-slate-200">
          <span className="text-slate-500 text-[11px]">Category:</span>
          <span className="text-slate-700 text-[11px] font-medium">{category}</span>
        </div>
        <div className="space-y-1 pt-0.5">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Governance Policy:</span>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            {governanceNote || 'Institutional Super Admins can re-enable this module in Feature Management settings.'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {onViewFeatures && (
          <button
            type="button"
            onClick={onViewFeatures}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Manage Feature Flags</span>
          </button>
        )}

        {onContactAdmin && (
          <button
            type="button"
            onClick={onContactAdmin}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Contact Dean / Administrator
          </button>
        )}
      </div>
    </div>
  );
};

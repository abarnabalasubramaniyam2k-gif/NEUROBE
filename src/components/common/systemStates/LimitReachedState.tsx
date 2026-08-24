import React from 'react';
import { Gauge, ArrowUpRight, HelpCircle, AlertCircle, Clock, RotateCcw } from 'lucide-react';
import { INSTITUTION_INFO } from '../../../mockData';

export interface LimitReachedStateProps {
  resourceName?: string;
  currentUsage: number;
  limitThreshold: number;
  unit?: string;
  period?: string;
  exactReason?: string;
  resetDate?: string;
  onRequestQuotaIncrease?: () => void;
  onManageUsage?: () => void;
  className?: string;
}

export const LimitReachedState: React.FC<LimitReachedStateProps> = ({
  resourceName = 'AI Assessment Generation Quota',
  currentUsage = 150,
  limitThreshold = 150,
  unit = 'generations',
  period = 'Academic Month',
  exactReason = 'Institution has consumed 100% of allocated monthly generation tokens for Tier-1 Accreditation.',
  resetDate = 'September 1, 2026 at 00:00 UTC',
  onRequestQuotaIncrease,
  onManageUsage,
  className = '',
}) => {
  const percentage = Math.min(100, Math.round((currentUsage / (limitThreshold || 1)) * 100));

  return (
    <div className={`p-8 sm:p-10 bg-white rounded-2xl border border-amber-200/90 shadow-xs flex flex-col items-center justify-center text-center space-y-4 ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shadow-inner">
        <Gauge className="w-7 h-7" />
      </div>

      <div className="space-y-1 max-w-md">
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10.5px] font-bold uppercase tracking-wider mb-1 border border-amber-200">
          Capacity Reached ({percentage}%)
        </div>
        <h3 className="text-base font-bold text-slate-900 tracking-tight">
          Usage Limit Reached: {resourceName}
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          {exactReason}
        </p>
      </div>

      <div className="w-full max-w-md bg-slate-50 border border-slate-200 rounded-xl p-4 text-left space-y-3">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-500">Current Consumption</span>
          <span className="font-mono font-bold text-amber-700">
            {currentUsage} / {limitThreshold} {unit}
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
          <div className="bg-amber-500 h-full rounded-full w-full" />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 text-xs">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Quota Window</span>
            <span className="text-slate-700 font-medium text-[11px]">{period}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Automatic Reset</span>
            <span className="text-slate-700 font-medium text-[11px] flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" />
              {resetDate}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {onRequestQuotaIncrease && (
          <button
            type="button"
            onClick={onRequestQuotaIncrease}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <span>Request Quota Expansion</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        )}

        {onManageUsage && (
          <button
            type="button"
            onClick={onManageUsage}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            View Usage Limits Dashboard
          </button>
        )}
      </div>
    </div>
  );
};

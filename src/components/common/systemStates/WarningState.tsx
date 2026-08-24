import React from 'react';
import { AlertTriangle, ArrowRight, Check, X } from 'lucide-react';

export interface WarningStateProps {
  title: string;
  description: string;
  remedyAction?: string;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  impactList?: string[];
  bannerOnly?: boolean;
  className?: string;
}

export const WarningState: React.FC<WarningStateProps> = ({
  title,
  description,
  remedyAction,
  primaryActionLabel,
  onPrimaryAction,
  secondaryActionLabel,
  onSecondaryAction,
  impactList,
  bannerOnly = false,
  className = '',
}) => {
  if (bannerOnly) {
    return (
      <div className={`p-4 bg-amber-50/90 border border-amber-300 rounded-2xl flex items-start gap-3 text-left ${className}`}>
        <div className="w-8 h-8 rounded-xl bg-amber-100 border border-amber-300/80 flex items-center justify-center text-amber-700 shrink-0">
          <AlertTriangle className="w-4 h-4" />
        </div>
        <div className="space-y-1 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-bold text-amber-950">{title}</h4>
            {primaryActionLabel && onPrimaryAction && (
              <button
                type="button"
                onClick={onPrimaryAction}
                className="text-[11px] font-bold text-amber-800 hover:text-amber-950 underline cursor-pointer"
              >
                {primaryActionLabel}
              </button>
            )}
          </div>
          <p className="text-[11.5px] text-amber-800 leading-relaxed">{description}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-8 sm:p-10 bg-white rounded-2xl border border-amber-200/90 shadow-xs flex flex-col items-center justify-center text-center space-y-4 ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shadow-inner">
        <AlertTriangle className="w-7 h-7" />
      </div>

      <div className="space-y-1 max-w-md">
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10.5px] font-bold uppercase tracking-wider mb-1 border border-amber-200">
          Attention Required
        </div>
        <h3 className="text-base font-bold text-slate-900 tracking-tight">{title}</h3>
        <p className="text-xs text-slate-600 leading-relaxed">{description}</p>
      </div>

      {remedyAction && (
        <div className="p-3 bg-amber-50/80 border border-amber-200 rounded-xl text-left max-w-md w-full">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 block mb-0.5">
            Recommended Action:
          </span>
          <p className="text-xs text-amber-900 font-medium">{remedyAction}</p>
        </div>
      )}

      {impactList && impactList.length > 0 && (
        <div className="w-full max-w-md bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-left space-y-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Potential Implications:
          </span>
          <ul className="space-y-1 text-xs text-slate-600 list-disc list-inside">
            {impactList.map((item, idx) => (
              <li key={idx} className="leading-tight">{item}</li>
            ))}
          </ul>
        </div>
      )}

      {(primaryActionLabel || secondaryActionLabel) && (
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {primaryActionLabel && onPrimaryAction && (
            <button
              type="button"
              onClick={onPrimaryAction}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <span>{primaryActionLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {secondaryActionLabel && onSecondaryAction && (
            <button
              type="button"
              onClick={onSecondaryAction}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
            >
              {secondaryActionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { LucideIcon, FolderSearch, Plus, Sparkles, RefreshCw } from 'lucide-react';

export interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  primaryActionIcon?: LucideIcon;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  aiSuggestion?: string;
  onTriggerAi?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon = FolderSearch,
  title,
  description,
  primaryActionLabel,
  onPrimaryAction,
  primaryActionIcon: PrimaryIcon = Plus,
  secondaryActionLabel,
  onSecondaryAction,
  aiSuggestion,
  onTriggerAi,
  className = '',
}) => {
  return (
    <div className={`p-8 sm:p-12 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col items-center justify-center text-center space-y-4 ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-400 shadow-inner">
        <Icon className="w-7 h-7" />
      </div>

      <div className="space-y-1 max-w-md">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">{title}</h3>
        <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
      </div>

      {aiSuggestion && onTriggerAi && (
        <div className="p-3 bg-purple-50/80 border border-purple-200/70 rounded-xl max-w-md w-full flex items-center justify-between gap-3 text-left">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600 shrink-0" />
            <span className="text-[11px] text-purple-900 font-medium leading-tight">
              {aiSuggestion}
            </span>
          </div>
          <button
            type="button"
            onClick={onTriggerAi}
            className="px-2.5 py-1 bg-purple-600 hover:bg-purple-700 text-white text-[10px] font-bold rounded-lg shrink-0 shadow-xs cursor-pointer"
          >
            Auto-Generate
          </button>
        </div>
      )}

      {(primaryActionLabel || secondaryActionLabel) && (
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {primaryActionLabel && onPrimaryAction && (
            <button
              type="button"
              onClick={onPrimaryAction}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <PrimaryIcon className="w-4 h-4" />
              <span>{primaryActionLabel}</span>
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

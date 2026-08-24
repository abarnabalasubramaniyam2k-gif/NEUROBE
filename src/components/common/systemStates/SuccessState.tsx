import React from 'react';
import { CheckCircle2, ArrowRight, LucideIcon, Check, Copy } from 'lucide-react';

export interface SuccessStateProps {
  title: string;
  description: string;
  transactionId?: string;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  metadataItems?: { label: string; value: string }[];
  className?: string;
}

export const SuccessState: React.FC<SuccessStateProps> = ({
  title,
  description,
  transactionId,
  primaryActionLabel,
  onPrimaryAction,
  secondaryActionLabel,
  onSecondaryAction,
  metadataItems,
  className = '',
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopyId = () => {
    if (!transactionId) return;
    navigator.clipboard?.writeText(transactionId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`p-8 sm:p-10 bg-white rounded-2xl border border-emerald-200/80 shadow-xs flex flex-col items-center justify-center text-center space-y-4 ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-inner">
        <CheckCircle2 className="w-7 h-7" />
      </div>

      <div className="space-y-1 max-w-md">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">{title}</h3>
        <p className="text-xs text-slate-600 leading-relaxed">{description}</p>
      </div>

      {transactionId && (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-200 text-slate-600 text-[11px] font-mono">
          <span>Reference: {transactionId}</span>
          <button
            type="button"
            onClick={handleCopyId}
            className="text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
            title="Copy ID"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      )}

      {metadataItems && metadataItems.length > 0 && (
        <div className="w-full max-w-md bg-slate-50/70 border border-slate-200/80 rounded-xl p-3.5 text-left grid grid-cols-2 gap-2 text-xs">
          {metadataItems.map((item, idx) => (
            <div key={idx} className="space-y-0.5">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">{item.label}</span>
              <span className="text-xs font-semibold text-slate-800 block truncate">{item.value}</span>
            </div>
          ))}
        </div>
      )}

      {(primaryActionLabel || secondaryActionLabel) && (
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {primaryActionLabel && onPrimaryAction && (
            <button
              type="button"
              onClick={onPrimaryAction}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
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

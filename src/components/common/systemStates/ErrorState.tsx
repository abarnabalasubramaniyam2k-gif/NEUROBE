import React from 'react';
import { AlertOctagon, RotateCcw, ArrowRight, HelpCircle, Copy, Check } from 'lucide-react';

export interface ErrorStateProps {
  title: string;
  description: string;
  errorCode?: string;
  onRetry?: () => void;
  retryLabel?: string;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  technicalDetails?: string;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title,
  description,
  errorCode,
  onRetry,
  retryLabel = 'Retry Action',
  secondaryActionLabel,
  onSecondaryAction,
  technicalDetails,
  className = '',
}) => {
  const [showTech, setShowTech] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const handleCopyCode = () => {
    if (!errorCode && !technicalDetails) return;
    const text = `Error: ${title}\nCode: ${errorCode || 'N/A'}\nDetails: ${technicalDetails || description}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`p-8 sm:p-10 bg-white rounded-2xl border border-rose-200 shadow-xs flex flex-col items-center justify-center text-center space-y-4 ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shadow-inner">
        <AlertOctagon className="w-7 h-7" />
      </div>

      <div className="space-y-1 max-w-md">
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10.5px] font-bold uppercase tracking-wider mb-1 border border-rose-200">
          Action Failed
        </div>
        <h3 className="text-base font-bold text-slate-900 tracking-tight">{title}</h3>
        <p className="text-xs text-slate-600 leading-relaxed">{description}</p>
      </div>

      {errorCode && (
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-xl border border-slate-200 text-slate-500 text-[11px] font-mono">
          <span>Error Code: {errorCode}</span>
          <button
            type="button"
            onClick={handleCopyCode}
            className="text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
            title="Copy Error Details"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      )}

      {technicalDetails && (
        <div className="w-full max-w-md text-left">
          <button
            type="button"
            onClick={() => setShowTech(!showTech)}
            className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
          >
            <span>{showTech ? 'Hide Technical Diagnostics' : 'View Diagnostic Info'}</span>
          </button>
          {showTech && (
            <pre className="mt-2 p-3 bg-slate-900 text-rose-300 rounded-xl text-[11px] font-mono overflow-x-auto whitespace-pre-wrap leading-tight">
              {technicalDetails}
            </pre>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{retryLabel}</span>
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
    </div>
  );
};

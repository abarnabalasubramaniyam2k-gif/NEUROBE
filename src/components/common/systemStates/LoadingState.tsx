import React from 'react';
import { Loader2, Sparkles } from 'lucide-react';

export interface LoadingStateProps {
  title?: string;
  description?: string;
  variant?: 'spinner' | 'ai' | 'progress' | 'inline' | 'fullscreen';
  progress?: number; // 0 to 100
  estimatedTime?: string;
  onCancel?: () => void;
  className?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  title = 'Processing...',
  description = 'Please wait while NEUROBE processes your request.',
  variant = 'spinner',
  progress,
  estimatedTime,
  onCancel,
  className = '',
}) => {
  if (variant === 'inline') {
    return (
      <div className={`inline-flex items-center gap-2 text-xs text-slate-600 font-medium ${className}`}>
        <Loader2 className="w-4 h-4 text-purple-600 animate-spin" />
        <span>{title}</span>
      </div>
    );
  }

  if (variant === 'fullscreen') {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl border border-slate-200 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center mx-auto text-purple-600 shadow-inner">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900">{title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
          </div>
          {progress !== undefined && (
            <div className="space-y-1.5 pt-2">
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>{progress}% Completed</span>
                {estimatedTime && <span>Est: {estimatedTime}</span>}
              </div>
            </div>
          )}
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="mt-2 px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              Cancel Operation
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`p-8 bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col items-center justify-center text-center space-y-4 ${className}`}>
      {variant === 'ai' ? (
        <div className="relative">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
            <Sparkles className="w-7 h-7 animate-pulse" />
          </div>
          <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-purple-500 border-2 border-white" />
          </span>
        </div>
      ) : (
        <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      )}

      <div className="space-y-1 max-w-sm">
        <h3 className="text-sm font-bold text-slate-900 tracking-tight">{title}</h3>
        <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
      </div>

      {progress !== undefined && (
        <div className="w-full max-w-xs space-y-1.5">
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-purple-600 to-indigo-600 h-full rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 font-mono">
            <span>{progress}%</span>
            {estimatedTime && <span>{estimatedTime} remaining</span>}
          </div>
        </div>
      )}

      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer pt-1"
        >
          Cancel
        </button>
      )}
    </div>
  );
};

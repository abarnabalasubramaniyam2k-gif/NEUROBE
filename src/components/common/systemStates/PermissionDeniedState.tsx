import React from 'react';
import { ShieldAlert, Lock, ArrowRight, UserCheck, ShieldCheck } from 'lucide-react';

export interface PermissionDeniedStateProps {
  title?: string;
  description?: string;
  requiredRole?: string;
  currentRole?: string;
  onRequestAccess?: () => void;
  onSwitchRole?: () => void;
  className?: string;
}

export const PermissionDeniedState: React.FC<PermissionDeniedStateProps> = ({
  title = 'Permission Denied',
  description = 'You do not have the required institutional authorization to access or modify this resource.',
  requiredRole = 'Super Admin / Controller of Examinations',
  currentRole,
  onRequestAccess,
  onSwitchRole,
  className = '',
}) => {
  return (
    <div className={`p-8 sm:p-10 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col items-center justify-center text-center space-y-4 ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shadow-inner">
        <ShieldAlert className="w-7 h-7" />
      </div>

      <div className="space-y-1 max-w-md">
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10.5px] font-bold uppercase tracking-wider mb-1 border border-slate-200">
          <Lock className="w-3 h-3 text-slate-500" />
          Restricted Resource
        </div>
        <h3 className="text-base font-bold text-slate-900 tracking-tight">{title}</h3>
        <p className="text-xs text-slate-600 leading-relaxed">{description}</p>
      </div>

      <div className="w-full max-w-md bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-left text-xs space-y-2">
        <div className="flex justify-between items-center pb-2 border-b border-slate-200">
          <span className="text-slate-500 text-[11px]">Required Authorization:</span>
          <span className="font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200 text-[11px]">
            {requiredRole}
          </span>
        </div>
        {currentRole && (
          <div className="flex justify-between items-center">
            <span className="text-slate-500 text-[11px]">Your Active Role:</span>
            <span className="font-semibold text-slate-700 text-[11px]">{currentRole}</span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {onRequestAccess && (
          <button
            type="button"
            onClick={onRequestAccess}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <span>Request Elevated Access</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

        {onSwitchRole && (
          <button
            type="button"
            onClick={onSwitchRole}
            className="px-4 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <UserCheck className="w-4 h-4" />
            <span>Switch Authorized Persona</span>
          </button>
        )}
      </div>
    </div>
  );
};

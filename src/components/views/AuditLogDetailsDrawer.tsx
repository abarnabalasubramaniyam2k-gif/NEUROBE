import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  User,
  Clock,
  FileText,
  Layers,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Hash,
  Laptop,
  Lock,
  Copy,
  Check,
  Download,
  Calendar,
  ExternalLink,
  Tag,
  KeyRound,
  Eye,
  Code
} from 'lucide-react';
import { AuditLogEntry } from '../../types';

interface AuditLogDetailsDrawerProps {
  entry: AuditLogEntry | null;
  isOpen: boolean;
  onClose: () => void;
}

export const AuditLogDetailsDrawer: React.FC<AuditLogDetailsDrawerProps> = ({
  entry,
  isOpen,
  onClose,
}) => {
  const [copiedHash, setCopiedHash] = useState(false);
  const [showRawJson, setShowRawJson] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  if (!isOpen || !entry) return null;

  const handleCopyHash = () => {
    if (entry.auditChainHash) {
      navigator.clipboard.writeText(entry.auditChainHash);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2000);
    }
  };

  const handleCopyJson = () => {
    const sanitizedRecord = {
      id: entry.id,
      timestamp: entry.timestamp,
      actor: {
        name: entry.actor.name,
        role: entry.actor.roleTitle,
        email: entry.actor.email,
        ipAddress: entry.actor.ipAddress,
        authMethod: entry.actor.authMethod,
      },
      action: entry.action,
      actionType: entry.actionType,
      entity: entry.entity,
      entityType: entry.entityType,
      status: entry.status,
      justification: entry.justification,
      beforeState: entry.beforeState,
      afterState: entry.afterState,
      auditChainHash: entry.auditChainHash,
    };
    navigator.clipboard.writeText(JSON.stringify(sanitizedRecord, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
      case 'Success':
      case 'Completed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Modified':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Flagged':
      case 'Warning':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Rejected':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getActionTypeBadge = (type: string) => {
    switch (type) {
      case 'User Management':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Curriculum & Syllabus':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Assessments & Marks':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Feature & Governance':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'CO-PO Mapping':
        return 'bg-cyan-50 text-cyan-700 border-cyan-200';
      case 'Academic Structure':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-2xl bg-white shadow-2xl border-l border-slate-200 flex flex-col transform transition ease-in-out duration-300">
          {/* Drawer Header */}
          <div className="p-6 bg-slate-900 text-white flex items-start justify-between">
            <div className="space-y-1.5 pr-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {entry.id}
                </span>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadge(
                    entry.status
                  )}`}
                >
                  {entry.status}
                </span>
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${getActionTypeBadge(
                    entry.actionType
                  )}`}
                >
                  {entry.actionType}
                </span>
              </div>
              <h2 className="text-lg font-bold text-white tracking-tight leading-snug">
                {entry.action}
              </h2>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {entry.relativeTime}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 font-mono text-[11px]">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {new Date(entry.timestamp).toLocaleString('en-US', {
                    dateStyle: 'medium',
                    timeStyle: 'medium',
                  })}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close details"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
            {/* Actor Card */}
            <div className="bg-white p-4.5 rounded-xl border border-slate-200 shadow-xs space-y-3.5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <User className="w-3.5 h-3.5 text-indigo-600" />
                  Actor & Authorization Context
                </div>
                <span className="text-[11px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                  {entry.actor.authMethod || 'Institutional SSO'}
                </span>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-xs shrink-0">
                  {entry.actor.name.charAt(0)}
                </div>
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{entry.actor.name}</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-purple-100 text-purple-800 border border-purple-200 uppercase">
                      {entry.actor.role.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">{entry.actor.roleTitle}</p>
                  <p className="text-xs font-mono text-slate-400 truncate">{entry.actor.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                <div className="p-2 bg-slate-50 rounded-lg flex items-center gap-2">
                  <Laptop className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] text-slate-400 uppercase block font-bold">Terminal / IP</span>
                    <span className="font-mono text-slate-700 font-semibold text-[11px] truncate block">
                      {entry.actor.ipAddress || '10.20.1.8'} ({entry.actor.device || 'Internal Node'})
                    </span>
                  </div>
                </div>

                <div className="p-2 bg-slate-50 rounded-lg flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] text-slate-400 uppercase block font-bold">Security Token</span>
                    <span className="font-mono text-emerald-800 font-semibold text-[11px] truncate block">
                      MFA Verified Session
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Target Entity Card */}
            <div className="bg-white p-4.5 rounded-xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Layers className="w-3.5 h-3.5 text-purple-600" />
                  Target Academic Entity
                </div>
                <span className="text-xs font-semibold text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-md">
                  {entry.entityType}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{entry.entity}</span>
                  {entry.entityId && (
                    <span className="text-xs font-mono text-slate-400 shrink-0">ID: {entry.entityId}</span>
                  )}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  {entry.summary}
                </p>
                {entry.justification && (
                  <div className="text-xs text-slate-700 bg-amber-50/70 border border-amber-200/80 p-2.5 rounded-lg">
                    <strong className="text-amber-900 font-semibold">Audit Justification: </strong>
                    {entry.justification}
                  </div>
                )}
              </div>

              {entry.metadata?.nbaCriterion && (
                <div className="text-[11px] text-indigo-700 bg-indigo-50 border border-indigo-100 p-2 rounded-lg flex items-center gap-1.5 font-medium">
                  <Tag className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                  Accreditation Alignment: <strong>{entry.metadata.nbaCriterion}</strong>
                </div>
              )}
            </div>

            {/* Before vs After State Comparison */}
            <div className="bg-white p-4.5 rounded-xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800">
                  <FileText className="w-3.5 h-3.5 text-purple-600" />
                  State Transition Diff (Before & After)
                </div>
                <button
                  type="button"
                  onClick={() => setShowRawJson(!showRawJson)}
                  className="text-xs font-semibold text-slate-600 hover:text-purple-700 flex items-center gap-1 cursor-pointer bg-slate-100 hover:bg-purple-50 px-2.5 py-1 rounded-md transition-colors"
                >
                  <Code className="w-3.5 h-3.5" />
                  {showRawJson ? 'Structured View' : 'Raw JSON Diff'}
                </button>
              </div>

              {showRawJson ? (
                /* Raw JSON side-by-side */
                <div className="grid grid-cols-2 gap-3 text-[11px] font-mono">
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-rose-500"></span> Before State
                    </div>
                    <pre className="p-3 bg-slate-900 text-slate-200 rounded-lg overflow-x-auto max-h-64 border border-slate-800 leading-relaxed text-[10.5px]">
                      {entry.beforeState ? JSON.stringify(entry.beforeState, null, 2) : 'null // (New Record Created)'}
                    </pre>
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-emerald-600 uppercase flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span> After State
                    </div>
                    <pre className="p-3 bg-slate-900 text-emerald-300 rounded-lg overflow-x-auto max-h-64 border border-slate-800 leading-relaxed text-[10.5px]">
                      {JSON.stringify(entry.afterState, null, 2)}
                    </pre>
                  </div>
                </div>
              ) : (
                /* Structured Diff Key-Value Table */
                <div className="space-y-2.5">
                  {entry.diffs && entry.diffs.length > 0 ? (
                    <div className="border border-slate-200 rounded-lg overflow-hidden divide-y divide-slate-100 text-xs">
                      <div className="grid grid-cols-12 bg-slate-100/80 px-3 py-2 font-bold text-slate-600 text-[11px] uppercase tracking-wider">
                        <div className="col-span-4">Attribute Field</div>
                        <div className="col-span-4">Before State</div>
                        <div className="col-span-4">After State</div>
                      </div>
                      {entry.diffs.map((d, idx) => (
                        <div key={idx} className="grid grid-cols-12 px-3 py-2.5 items-center hover:bg-slate-50/80">
                          <div className="col-span-4 font-semibold text-slate-800 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                            {d.field}
                          </div>
                          <div className="col-span-4 text-slate-500 font-mono text-[11.5px] pr-2">
                            {d.before === null || d.before === undefined ? (
                              <span className="text-slate-400 italic text-[11px]">null (None)</span>
                            ) : typeof d.before === 'boolean' ? (
                              <span className={d.before ? 'text-emerald-700' : 'text-slate-500'}>
                                {d.before ? 'True' : 'False'}
                              </span>
                            ) : (
                              <span className="bg-rose-50 text-rose-800 px-1.5 py-0.5 rounded border border-rose-200/60 line-through">
                                {String(d.before)}
                              </span>
                            )}
                          </div>
                          <div className="col-span-4 text-emerald-800 font-mono text-[11.5px] font-semibold">
                            {d.after === null || d.after === undefined ? (
                              <span className="text-slate-400 italic">null</span>
                            ) : typeof d.after === 'boolean' ? (
                              <span className="text-emerald-700">{d.after ? 'True' : 'False'}</span>
                            ) : (
                              <span className="bg-emerald-50 text-emerald-800 px-1.5 py-0.5 rounded border border-emerald-200/80">
                                {String(d.after)}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* Fallback side-by-side key-values */
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 bg-rose-50/40 border border-rose-200 rounded-lg space-y-1.5">
                        <span className="text-[10px] font-bold text-rose-800 uppercase block">Before State</span>
                        {entry.beforeState ? (
                          <div className="space-y-1 text-slate-700 font-mono text-[11px]">
                            {Object.entries(entry.beforeState).map(([k, v]) => (
                              <div key={k} className="flex justify-between border-b border-rose-100 pb-0.5">
                                <span className="text-slate-500">{k}:</span>
                                <span className="font-semibold text-slate-800">{String(v)}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-slate-400 italic text-xs">No prior record (Newly Created)</span>
                        )}
                      </div>

                      <div className="p-3 bg-emerald-50/40 border border-emerald-200 rounded-lg space-y-1.5">
                        <span className="text-[10px] font-bold text-emerald-800 uppercase block">After State</span>
                        <div className="space-y-1 text-slate-700 font-mono text-[11px]">
                          {Object.entries(entry.afterState).map(([k, v]) => (
                            <div key={k} className="flex justify-between border-b border-emerald-100 pb-0.5">
                              <span className="text-slate-500">{k}:</span>
                              <span className="font-semibold text-emerald-900">{String(v)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Privacy & Safeguard Compliance Box */}
            <div className="p-3.5 bg-slate-100 border border-slate-200 rounded-xl space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-800 font-bold">
                <Lock className="w-3.5 h-3.5 text-slate-600" />
                Data Privacy & Sensitive Field Masking Notice
              </div>
              <p className="text-slate-600 leading-relaxed text-[11.5px]">
                In accordance with institutional data protection standards, passwords, API tokens, and private student PII are masked or excluded from this immutable audit slip.
              </p>
              {entry.auditChainHash && (
                <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <div className="flex items-center gap-1 truncate max-w-[360px]">
                    <Hash className="w-3 h-3 text-purple-600 shrink-0" />
                    <span className="truncate">{entry.auditChainHash}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyHash}
                    className="text-purple-700 hover:text-purple-900 font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    {copiedHash ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    {copiedHash ? 'Copied' : 'Copy Hash'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Drawer Footer Actions */}
          <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleCopyJson}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              {copiedJson ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedJson ? 'JSON Copied' : 'Copy Audit Slip'}
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer transition-colors"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

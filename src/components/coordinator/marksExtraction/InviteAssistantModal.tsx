import React, { useState } from 'react';
import {
  X,
  UserCheck,
  ShieldCheck,
  Key,
  Link,
  Copy,
  Check,
  Clock,
  AlertTriangle,
  Send,
  Calendar,
  Layers,
  CheckCircle2,
  Trash2,
  ExternalLink,
  RefreshCw,
  Users
} from 'lucide-react';
import { AssistantLinkStatus, AssistantVerificationInvite } from './marksExtractionTypes';
import { AVAILABLE_COURSES, AVAILABLE_ASSESSMENTS } from './mockMarksExtractionData';

interface InviteAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  invites: AssistantVerificationInvite[];
  onAddInvite: (newInvite: AssistantVerificationInvite) => void;
  onRevokeInvite: (inviteId: string) => void;
  onOpenAssistantView: (invite: AssistantVerificationInvite) => void;
}

export const InviteAssistantModal: React.FC<InviteAssistantModalProps> = ({
  isOpen,
  onClose,
  invites,
  onAddInvite,
  onRevokeInvite,
  onOpenAssistantView,
}) => {
  const [activeTab, setActiveTab] = useState<'create' | 'manage'>('create');

  // Form Fields
  const [selectedCourseCode, setSelectedCourseCode] = useState<string>('CS3401');
  const [selectedAssessmentId, setSelectedAssessmentId] = useState<string>('assess_cia1');
  const [assistantName, setAssistantName] = useState<string>('Kavya Raman');
  const [assistantEmail, setAssistantEmail] = useState<string>('kavya.raman@vetri.edu');
  const [assistantRole, setAssistantRole] = useState<string>('Teaching Assistant / Evaluator');
  const [expiryDays, setExpiryDays] = useState<number>(3);
  const [maxUsage, setMaxUsage] = useState<string>('10');
  const [notes, setNotes] = useState<string>('Assigned to verify Part A digit glyphs and QuickSort recurrence boundary steps.');
  const [allowSuggestions, setAllowSuggestions] = useState<boolean>(true);

  // Generated Link State
  const [generatedInvite, setGeneratedInvite] = useState<AssistantVerificationInvite | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();

    const randomPin = `${Math.floor(100 + Math.random() * 900)}-${Math.floor(100 + Math.random() * 900)}`;
    const randomToken = `tok_${assistantName.toLowerCase().replace(/\s+/g, '')}_${Math.floor(10000 + Math.random() * 90000)}`;

    const expDate = new Date();
    expDate.setDate(expDate.getDate() + expiryDays);
    const expDateFormatted = `${expDate.getDate()} ${expDate.toLocaleString('default', { month: 'short' })} ${expDate.getFullYear()}, 11:59 PM`;

    const course = AVAILABLE_COURSES.find((c) => c.code === selectedCourseCode) || AVAILABLE_COURSES[0];
    const assess = AVAILABLE_ASSESSMENTS.find((a) => a.id === selectedAssessmentId) || AVAILABLE_ASSESSMENTS[0];

    const newInvite: AssistantVerificationInvite = {
      id: `inv_${Date.now()}`,
      assistantName,
      assistantEmail,
      assistantRole,
      courseCode: course.code,
      courseName: course.name,
      assessmentId: assess.id,
      assessmentName: assess.name,
      expiryDays,
      expiryDate: expDateFormatted,
      maxUsage: maxUsage ? parseInt(maxUsage, 10) : undefined,
      usageCount: 0,
      secureCode: randomPin,
      secureUrl: `https://obe.vetri.edu/assistant/verify?token=${randomToken}`,
      status: 'Active',
      assignedStudentIds: ['grp_001', 'grp_002', 'grp_003', 'grp_004', 'grp_005'],
      assignedStudentsCount: maxUsage ? parseInt(maxUsage, 10) : 10,
      verifiedByAssistantCount: 0,
      createdAt: 'Just now',
      allowMarkSuggestions: allowSuggestions,
      notes,
    };

    onAddInvite(newInvite);
    setGeneratedInvite(newInvite);
  };

  const handleCopy = (text: string, type: 'link' | 'code') => {
    navigator.clipboard.writeText(text);
    if (type === 'link') {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } else {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const getStatusBadge = (status: AssistantLinkStatus) => {
    switch (status) {
      case 'Active':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Active
          </span>
        );
      case 'Expired':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
            Expired
          </span>
        );
      case 'Revoked':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700 border border-rose-200">
            Revoked
          </span>
        );
      case 'Completed':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 text-purple-800 border border-purple-200">
            Completed
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
              <UserCheck className="w-5 h-5 text-purple-200" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">Invite Verification Assistant</h2>
              <p className="text-xs text-purple-200">
                Grant scoped, time-bound access for teaching assistants to verify answer script extractions
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-5 pt-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveTab('create');
                setGeneratedInvite(null);
              }}
              className={`px-3.5 py-2 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
                activeTab === 'create'
                  ? 'border-purple-600 text-purple-700 bg-white rounded-t-lg shadow-2xs'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              + Generate Secure Link & Code
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('manage')}
              className={`px-3.5 py-2 text-xs font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'manage'
                  ? 'border-purple-600 text-purple-700 bg-white rounded-t-lg shadow-2xs'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Manage Assistant Links</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-purple-100 text-purple-700 font-mono">
                {invites.length}
              </span>
            </button>
          </div>

          <div className="text-[11px] text-slate-500 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Instructor remains final approver</span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {activeTab === 'create' && !generatedInvite && (
            <form onSubmit={handleGenerate} className="space-y-4 text-xs">
              {/* Policy note */}
              <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl text-purple-900 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-purple-950">Strict Scoped Access Guarantee</p>
                  <p className="text-purple-700 text-[11px] mt-0.5">
                    Assistants can only access the assigned assessment and suggest mark corrections. They have{' '}
                    <strong>no sidebar access</strong> to the rest of the course or gradebook. All suggestions require{' '}
                    <strong>Prof. Priya Selvam's final approval</strong>.
                  </p>
                </div>
              </div>

              {/* Course & Assessment Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Course <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={selectedCourseCode}
                    onChange={(e) => setSelectedCourseCode(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                  >
                    {AVAILABLE_COURSES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code} — {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Assessment Scheme <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={selectedAssessmentId}
                    onChange={(e) => setSelectedAssessmentId(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                  >
                    {AVAILABLE_ASSESSMENTS.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Assistant Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Assistant Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={assistantName}
                    onChange={(e) => setAssistantName(e.target.value)}
                    placeholder="e.g. Kavya Raman"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Assistant Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={assistantEmail}
                    onChange={(e) => setAssistantEmail(e.target.value)}
                    placeholder="kavya.raman@vetri.edu"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Role / Designation</label>
                  <input
                    type="text"
                    value={assistantRole}
                    onChange={(e) => setAssistantRole(e.target.value)}
                    placeholder="Teaching Assistant / Evaluator"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              {/* Expiry & Max Usage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Link Expiry <span className="text-rose-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 3, 7].map((days) => (
                      <button
                        key={days}
                        type="button"
                        onClick={() => setExpiryDays(days)}
                        className={`py-2 px-2.5 rounded-xl text-xs font-bold border text-center transition-colors cursor-pointer ${
                          expiryDays === days
                            ? 'bg-purple-50 border-purple-500 text-purple-700 shadow-2xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {days === 1 ? '24 Hours' : `${days} Days`}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Optional Max Usage / Assigned Student Count
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      max="40"
                      value={maxUsage}
                      onChange={(e) => setMaxUsage(e.target.value)}
                      placeholder="e.g. 10 (Leave blank for unlimited)"
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                    />
                    <span className="text-xs text-slate-500 shrink-0">Students</span>
                  </div>
                </div>
              </div>

              {/* Verification Notes / Instructions for Assistant */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Evaluation Instructions & Notes for Assistant
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Special instructions regarding ambiguous handwriting or question rubrics..."
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Suggestions toggle */}
              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <div>
                  <div className="font-bold text-slate-800 text-xs">Allow Mark Modification Suggestions</div>
                  <div className="text-[11px] text-slate-500">
                    Assistant can enter verified marks; changes will be flagged as "Assistant Suggested" for your final approval.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={allowSuggestions}
                  onChange={(e) => setAllowSuggestions(e.target.checked)}
                  className="w-4 h-4 text-purple-600 rounded-md focus:ring-purple-500"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Key className="w-4 h-4" />
                  Generate Secure Link & Code
                </button>
              </div>
            </form>
          )}

          {/* Newly Generated Invite Result View */}
          {activeTab === 'create' && generatedInvite && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-emerald-950">
                    Secure Assistant Verification Link & Code Generated!
                  </h3>
                  <p className="text-xs text-emerald-700">
                    Assigned to <strong>{generatedInvite.assistantName}</strong> ({generatedInvite.assistantEmail}) • Valid until {generatedInvite.expiryDate}
                  </p>
                </div>
              </div>

              {/* Security PIN Code Box */}
              <div className="p-4 bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">6-Digit Security Access PIN:</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(generatedInvite.secureCode, 'code')}
                    className="text-xs text-purple-300 hover:text-white flex items-center gap-1 cursor-pointer bg-slate-800 px-2 py-1 rounded-lg border border-slate-700"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedCode ? 'Copied PIN' : 'Copy PIN'}
                  </button>
                </div>
                <div className="text-center py-2 bg-slate-950 rounded-xl border border-purple-800/40">
                  <span className="font-mono text-2xl sm:text-3xl font-extrabold tracking-widest text-purple-300">
                    {generatedInvite.secureCode}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 text-center">
                  Assistant must enter this code upon accessing the secure verification portal.
                </p>
              </div>

              {/* Secure URL Box */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">Scoped Verification URL:</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(generatedInvite.secureUrl, 'link')}
                    className="text-purple-700 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedLink ? 'Copied URL' : 'Copy Link'}
                  </button>
                </div>
                <div className="p-2.5 bg-white border border-slate-300 rounded-xl font-mono text-xs text-slate-800 break-all select-all">
                  {generatedInvite.secureUrl}
                </div>
              </div>

              {/* Summary Details */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Course</span>
                  <div className="font-bold text-slate-900">{generatedInvite.courseCode}</div>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Assessment</span>
                  <div className="font-bold text-slate-900 truncate">CIA-1 (50M)</div>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Scope</span>
                  <div className="font-bold text-slate-900">{generatedInvite.assignedStudentsCount} Students</div>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Status</span>
                  <div>{getStatusBadge(generatedInvite.status)}</div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setGeneratedInvite(null);
                    setActiveTab('manage');
                  }}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  View All Assistant Links
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onOpenAssistantView(generatedInvite);
                      onClose();
                    }}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open Assistant Portal View
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Manage Existing Invites Tab */}
          {activeTab === 'manage' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold text-slate-900">Active & Historic Verification Links</h3>
                  <p className="text-[11px] text-slate-500">
                    Track status across Active, Expired, Completed, and Revoked evaluator access tokens
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('create');
                    setGeneratedInvite(null);
                  }}
                  className="px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  + New Link
                </button>
              </div>

              <div className="space-y-3">
                {invites.map((inv) => (
                  <div
                    key={inv.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      inv.status === 'Active'
                        ? 'bg-white border-slate-200 shadow-2xs hover:border-purple-300'
                        : inv.status === 'Completed'
                        ? 'bg-purple-50/40 border-purple-200/80'
                        : 'bg-slate-50/80 border-slate-200/80 opacity-80'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                            inv.status === 'Active'
                              ? 'bg-purple-100 text-purple-800 border border-purple-200'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {inv.assistantName.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-xs">{inv.assistantName}</span>
                            <span className="text-[11px] text-slate-500 font-mono">({inv.assistantEmail})</span>
                            {getStatusBadge(inv.status)}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            {inv.assistantRole} • {inv.courseCode} ({inv.assessmentName})
                          </p>
                        </div>
                      </div>

                      {/* PIN & Status Controls */}
                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <div className="px-2.5 py-1 bg-slate-900 text-purple-300 font-mono text-xs font-bold rounded-lg border border-slate-800">
                          PIN: {inv.secureCode}
                        </div>

                        {inv.status === 'Active' && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                onOpenAssistantView(inv);
                                onClose();
                              }}
                              className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                              title="Test Portal"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              Open View
                            </button>
                            <button
                              type="button"
                              onClick={() => onRevokeInvite(inv.id)}
                              className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                              title="Revoke Link"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Revoke
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Progress & Expiry meta */}
                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between text-[11px] text-slate-500 gap-2">
                      <div className="flex items-center gap-3">
                        <span>
                          Progress:{' '}
                          <strong className="text-slate-800">
                            {inv.verifiedByAssistantCount} of {inv.assignedStudentsCount} Verified
                          </strong>
                        </span>
                        <span>•</span>
                        <span>
                          Expires: <strong className="text-slate-800">{inv.expiryDate}</strong>
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 italic">
                        {inv.notes || 'Standard verification instructions'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
          <div className="text-[11px] text-slate-500">
            Example Assistant: <strong>Kavya Raman</strong> (Teaching Assistant)
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

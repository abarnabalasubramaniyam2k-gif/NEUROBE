import React, { useState } from 'react';
import {
  X,
  User,
  Mail,
  Building2,
  GraduationCap,
  Calendar,
  KeyRound,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Copy,
  Check,
  Phone,
  MapPin,
  Clock,
  BadgeCheck,
  Lock,
  Sparkles
} from 'lucide-react';
import { UserProfile, UserRole } from '../../types';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onUpdateProfile?: (updated: Partial<UserProfile>) => void;
  onChangePassword?: (oldPass: string, newPass: string) => boolean;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpdateProfile,
  onChangePassword,
}) => {
  const [activeTab, setActiveTab] = useState<'info' | 'password'>('info');

  // Edit contact info state
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [phoneInput, setPhoneInput] = useState(currentUser.phoneNumber || '+91 98410 00000');
  const [officeInput, setOfficeInput] = useState(currentUser.officeRoom || 'Main Block');
  const [saveInfoSuccess, setSaveInfoSuccess] = useState(false);

  // Change password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!isOpen) return null;

  // Password rules validation
  const hasMinLength = newPassword.length >= 8;
  const hasUpperCase = /[A-Z]/.test(newPassword);
  const hasNumber = /[0-9]/.test(newPassword);
  const hasSpecial = /[@$!%*#?&]/.test(newPassword);
  const isMatching = newPassword !== '' && newPassword === confirmPassword;
  const isPasswordValid = hasMinLength && hasUpperCase && hasNumber && hasSpecial && isMatching;

  const handleCopy = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateProfile) {
      onUpdateProfile({
        phoneNumber: phoneInput,
        officeRoom: officeInput,
      });
    }
    setIsEditingContact(false);
    setSaveInfoSuccess(true);
    setTimeout(() => setSaveInfoSuccess(false), 3000);
  };

  const handleSubmitPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);

    if (!currentPassword) {
      setPasswordError('Please enter your current password.');
      return;
    }

    if (!isPasswordValid) {
      setPasswordError('Please satisfy all institutional password security requirements.');
      return;
    }

    if (onChangePassword) {
      const success = onChangePassword(currentPassword, newPassword);
      if (!success) {
        setPasswordError('Incorrect current password. Please re-check your credentials.');
        return;
      }
    }

    setPasswordSuccess(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordSuccess(false), 4000);
  };

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case 'super_admin':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'erp_admin':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'course_coordinator':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'course_instructor':
        return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'student':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    }
  };

  const getIdentifierLabel = (role: UserRole) => {
    return role === 'student' ? 'Register Number' : 'Institutional Staff ID';
  };

  const getIdentifierValue = (user: UserProfile) => {
    return user.regNo || user.staffId || 'ID-2026-000';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-2xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Profile Banner */}
        <div className="bg-gradient-to-r from-[#0F172A] via-[#1E1B4B] to-[#0F172A] p-6 text-white relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-18 h-18 rounded-2xl object-cover ring-4 ring-purple-400/40 shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-[#0F172A] flex items-center justify-center">
                <Check className="w-3 h-3 text-white stroke-[3]" />
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-black tracking-tight text-white">{currentUser.name}</h2>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getRoleBadgeColor(
                    currentUser.role
                  )}`}
                >
                  {currentUser.badge || currentUser.roleTitle}
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {currentUser.status}
                </span>
              </div>
              <p className="text-xs text-purple-200 font-medium">
                {currentUser.roleTitle} • {currentUser.department}
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-400 pt-0.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Last login: {currentUser.lastLogin || 'Today at 09:15 AM'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50/80 px-6">
          <button
            type="button"
            onClick={() => setActiveTab('info')}
            className={`py-3.5 px-4 text-xs font-bold border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'info'
                ? 'border-indigo-600 text-indigo-700 bg-white shadow-2xs'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Basic Account Information</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('password')}
            className={`py-3.5 px-4 text-xs font-bold border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'password'
                ? 'border-indigo-600 text-indigo-700 bg-white shadow-2xs'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>Change Password</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {saveInfoSuccess && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-2.5 text-xs text-emerald-900 font-medium animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Contact details updated successfully in institutional directory.</span>
            </div>
          )}

          {passwordSuccess && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-3 text-xs text-emerald-900 animate-fadeIn">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-bold block">Password Changed Successfully!</span>
                <span>Your institutional authentication credentials have been updated. Please use the new password on your next sign-in.</span>
              </div>
            </div>
          )}

          {/* TAB 1: BASIC ACCOUNT INFORMATION */}
          {activeTab === 'info' && (
            <div className="space-y-6">
              {/* Primary Institutional Identity Grid */}
              <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-indigo-600" />
                    Institutional Credentials & Profile
                  </h3>
                  <span className="text-[11px] font-semibold text-slate-400 font-mono">
                    R2024 CBCS Framework
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  {/* Name */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 block uppercase">Full Name</span>
                    <div className="font-bold text-slate-900 text-sm flex items-center justify-between">
                      <span>{currentUser.name}</span>
                      {currentUser.tamilName && (
                        <span className="text-[11px] font-normal text-slate-500">{currentUser.tamilName}</span>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 block uppercase">Email Address</span>
                    <div className="font-semibold text-slate-900 flex items-center justify-between">
                      <span className="truncate">{currentUser.email}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(currentUser.email, 'email')}
                        className="p-1 text-slate-400 hover:text-indigo-600 rounded cursor-pointer"
                        title="Copy Email"
                      >
                        {copiedField === 'email' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Register Number / Staff ID */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 block uppercase">
                      {getIdentifierLabel(currentUser.role)}
                    </span>
                    <div className="font-bold text-slate-900 font-mono text-sm flex items-center justify-between">
                      <span>{getIdentifierValue(currentUser)}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(getIdentifierValue(currentUser), 'id')}
                        className="p-1 text-slate-400 hover:text-indigo-600 rounded cursor-pointer"
                        title="Copy ID"
                      >
                        {copiedField === 'id' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Role */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 block uppercase">System Role</span>
                    <div className="font-bold text-slate-900 flex items-center gap-2">
                      <span>{currentUser.roleTitle}</span>
                    </div>
                  </div>

                  {/* Institution */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1 sm:col-span-2">
                    <span className="text-[11px] font-bold text-slate-400 block uppercase">Institution</span>
                    <div className="font-bold text-slate-900 flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-indigo-600 shrink-0" />
                      <span>{currentUser.institution || 'Vetri Institute of Technology (Autonomous)'}</span>
                    </div>
                  </div>

                  {/* Department */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1 sm:col-span-2">
                    <span className="text-[11px] font-bold text-slate-400 block uppercase">Department</span>
                    <div className="font-bold text-slate-900">
                      {currentUser.department || 'Department of Computer Science and Engineering'}
                    </div>
                  </div>

                  {/* Programme */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 block uppercase">Programme</span>
                    <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span>{currentUser.programme || 'B.E. Computer Science and Engineering'}</span>
                    </div>
                  </div>

                  {/* Batch */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 block uppercase">Batch & Academic Term</span>
                    <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span>{currentUser.batch || 'Batch 2024 – 2028 (Semester 5)'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Editable Contact Information */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Contact & Campus Location
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Personal institutional communications and faculty/student room directory
                    </p>
                  </div>
                  {!isEditingContact && (
                    <button
                      type="button"
                      onClick={() => setIsEditingContact(true)}
                      className="px-3 py-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl border border-indigo-200 cursor-pointer transition-colors"
                    >
                      Edit Contact Info
                    </button>
                  )}
                </div>

                {isEditingContact ? (
                  <form onSubmit={handleSaveContact} className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={phoneInput}
                            onChange={(e) => setPhoneInput(e.target.value)}
                            className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                            placeholder="+91 98410 00000"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Office Cabin / Hostel Room
                        </label>
                        <div className="relative">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={officeInput}
                            onChange={(e) => setOfficeInput(e.target.value)}
                            className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                            placeholder="CS Department Block, Cabin C-304"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEditingContact(false)}
                        className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-xs cursor-pointer transition-colors"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 font-bold uppercase block">Phone</span>
                        <span className="font-bold text-slate-900">{currentUser.phoneNumber || phoneInput}</span>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 font-bold uppercase block">
                          Office / Room
                        </span>
                        <span className="font-bold text-slate-900">{currentUser.officeRoom || officeInput}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: CHANGE PASSWORD */}
          {activeTab === 'password' && (
            <div className="space-y-6">
              <div className="bg-amber-50/80 p-4 rounded-2xl border border-amber-200/90 flex items-start gap-3">
                <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 space-y-0.5">
                  <span className="font-bold block">Autonomous Institution Password Policy</span>
                  <span>
                    Your password must be at least 8 characters long and contain uppercase, numeric, and special symbols. It secures your NBA OBE and ERP accreditation access.
                  </span>
                </div>
              </div>

              {passwordError && (
                <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl flex items-center gap-2 text-xs text-rose-900 font-medium">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{passwordError}</span>
                </div>
              )}

              <form onSubmit={handleSubmitPassword} className="space-y-5 text-xs">
                {/* Current Password */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Current Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showCurrentPass ? 'text' : 'password'}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter current password (e.g. NBR@2026...)"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPass(!showCurrentPass)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
                    >
                      {showCurrentPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* New Password */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    New Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showNewPass ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter strong new password"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPass(!showNewPass)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
                    >
                      {showNewPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Confirm New Password */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Confirm New Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPass ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-type new password"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPass(!showConfirmPass)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
                    >
                      {showConfirmPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Real-time Checklist */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                    Password Security Criteria:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                          hasMinLength ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {hasMinLength ? '✓' : '•'}
                      </span>
                      <span className={hasMinLength ? 'text-emerald-800 font-semibold' : 'text-slate-500'}>
                        At least 8 characters
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                          hasUpperCase ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {hasUpperCase ? '✓' : '•'}
                      </span>
                      <span className={hasUpperCase ? 'text-emerald-800 font-semibold' : 'text-slate-500'}>
                        At least 1 uppercase letter
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                          hasNumber ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {hasNumber ? '✓' : '•'}
                      </span>
                      <span className={hasNumber ? 'text-emerald-800 font-semibold' : 'text-slate-500'}>
                        At least 1 numeric digit
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                          hasSpecial ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {hasSpecial ? '✓' : '•'}
                      </span>
                      <span className={hasSpecial ? 'text-emerald-800 font-semibold' : 'text-slate-500'}>
                        Special symbol (@, $, !, %, etc.)
                      </span>
                    </div>

                    <div className="flex items-center gap-2 sm:col-span-2">
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                          isMatching ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {isMatching ? '✓' : '•'}
                      </span>
                      <span className={isMatching ? 'text-emerald-800 font-semibold' : 'text-slate-500'}>
                        New passwords match exactly
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentPassword('');
                      setNewPassword('');
                      setConfirmPassword('');
                    }}
                    className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                  >
                    Reset Form
                  </button>
                  <button
                    type="submit"
                    disabled={!isPasswordValid || !currentPassword}
                    className="px-6 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-2"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>Update Password</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 px-6">
          <span>Security Protocol: Autonomous R2024 Tier-1 Verified</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

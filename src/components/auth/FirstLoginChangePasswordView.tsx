import React, { useState } from 'react';
import {
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  KeyRound,
  Check,
  X,
  Sparkles,
  ArrowLeft,
  School,
  UserCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { AuthUserAccount, UserRole } from '../../types';
import { INSTITUTION_INFO } from '../../mockData';

interface FirstLoginChangePasswordProps {
  user?: AuthUserAccount;
  onSuccess: (user: AuthUserAccount, role: UserRole) => void;
  onBackToLogin: () => void;
}

export const FirstLoginChangePasswordView: React.FC<FirstLoginChangePasswordProps> = ({
  user,
  onSuccess,
  onBackToLogin,
}) => {
  const [currentPassword, setCurrentPassword] = useState<string>('NBR@TEMP2026');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showCurrentPassword, setShowCurrentPassword] = useState<boolean>(false);
  const [showNewPassword, setShowNewPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Password validation checks
  const hasMinLength = newPassword.length >= 8;
  const hasUppercase = /[A-Z]/.test(newPassword);
  const hasLowercase = /[a-z]/.test(newPassword);
  const hasNumber = /[0-9]/.test(newPassword);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(newPassword);
  const passwordsMatch = newPassword.length > 0 && newPassword === confirmPassword;

  const validCount = [hasMinLength, hasUppercase, hasLowercase, hasNumber, hasSpecial].filter(
    Boolean
  ).length;

  const getStrengthLabel = () => {
    if (newPassword.length === 0) return { label: 'Empty', color: 'bg-slate-200', text: 'text-slate-500' };
    if (validCount <= 2) return { label: 'Weak', color: 'bg-rose-500', text: 'text-rose-600' };
    if (validCount <= 4) return { label: 'Moderate', color: 'bg-amber-500', text: 'text-amber-600' };
    return { label: 'Strong & Compliant', color: 'bg-emerald-500', text: 'text-emerald-600' };
  };

  const strength = getStrengthLabel();

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!currentPassword) {
      setErrorMessage('Please enter your current temporary password.');
      return;
    }

    if (validCount < 5) {
      setErrorMessage('Please ensure your new password satisfies all institutional security criteria.');
      return;
    }

    if (!passwordsMatch) {
      setErrorMessage('New password and confirm password do not match.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);

      // Trigger celebratory confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#8B5CF6', '#6366F1', '#10B981', '#F59E0B'],
        });
      } catch (err) {
        // Ignored
      }
    }, 700);
  };

  const handleContinueToDashboard = () => {
    const updatedUser: AuthUserAccount = user || {
      id: 'usr_new',
      name: 'Prof. Deepa Nair',
      email: 'deepa.firstlogin@vetri.edu.in',
      password: newPassword,
      role: 'course_instructor',
      roleTitle: 'Assistant Professor',
      department: 'Computer Science and Engineering',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      status: 'Active',
    };

    onSuccess(updatedUser, updatedUser.role);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center p-3 sm:p-6 lg:p-10 antialiased font-sans">
      <div className="w-full max-w-xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-slate-200/80">
        {/* Header Ribbon */}
        <div className="bg-[#0F172A] p-6 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl ai-gradient flex items-center justify-center font-extrabold text-white text-base shadow-sm">
              N
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-black tracking-tight text-white font-mono">
                  NEURO<span className="text-[#8B5CF6]">BE</span>
                </span>
                <span className="px-1.5 py-0.2 rounded-full bg-purple-500/20 text-purple-300 text-[9px] font-bold border border-purple-500/30">
                  Security
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">
                {INSTITUTION_INFO.name}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToLogin}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Login</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          {isSuccess ? (
            /* SUCCESS CONFIRMATION STATE */
            <div className="text-center py-6 space-y-6 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Permanent Credentials Initialized
                </div>
                <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                  Password Updated Successfully!
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Your institutional OBE account has been securely upgraded with your permanent credentials. You can now access your curriculum and assessment workspaces.
                </p>
              </div>

              {/* User Profile Summary Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 max-w-md mx-auto flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-full ai-gradient flex items-center justify-center text-white font-bold shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-800 truncate">
                    {user ? user.name : 'Prof. Deepa Nair'}
                  </p>
                  <p className="text-[11px] text-purple-700 font-semibold truncate">
                    {user ? user.roleTitle : 'Assistant Professor'}
                  </p>
                  <p className="text-[10px] text-slate-500 truncate">
                    {user ? user.email : 'deepa.firstlogin@vetri.edu.in'}
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  Active
                </span>
              </div>

              <button
                type="button"
                onClick={handleContinueToDashboard}
                className="w-full max-w-md mx-auto py-3 px-4 rounded-xl ai-gradient text-white text-sm font-bold shadow-md hover:shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue to OBE Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            /* FORM STATE */
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-300 text-xs font-semibold mb-2">
                  <KeyRound className="w-3.5 h-3.5 text-amber-600" />
                  First Login: Mandatory Password Setup
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
                  Update Account Password
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  For institutional security compliance, please replace your temporary one-time password with a permanent credential.
                </p>
              </div>

              {/* User Identity Chip */}
              {user && (
                <div className="p-3 bg-purple-500/5 rounded-xl border border-purple-500/20 flex items-center gap-3">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-purple-400/40"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-900 truncate">{user.name}</p>
                    <p className="text-[11px] text-purple-700 truncate">{user.email}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                    Setup Required
                  </span>
                </div>
              )}

              {/* Error Banner */}
              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-900 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div>{errorMessage}</div>
                </div>
              )}

              <form onSubmit={handleUpdatePassword} className="space-y-4">
                {/* Current Password */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Current Temporary Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <KeyRound className="w-4 h-4" />
                    </div>
                    <input
                      type={showCurrentPassword ? 'text' : 'password'}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter temporary password"
                      className="w-full pl-10 pr-11 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent outline-none transition-all font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* New Password */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      New Permanent Password <span className="text-red-500">*</span>
                    </label>
                    <span className={`text-[11px] font-bold ${strength.text}`}>
                      {strength.label}
                    </span>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Create secure permanent password"
                      className="w-full pl-10 pr-11 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent outline-none transition-all font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Password Strength Meter Bar */}
                  <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${strength.color}`}
                      style={{ width: `${(validCount / 5) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Confirm New Password <span className="text-red-500">*</span>
                    </label>
                    {confirmPassword.length > 0 && (
                      <span
                        className={`text-[11px] font-semibold flex items-center gap-1 ${
                          passwordsMatch ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {passwordsMatch ? (
                          <>
                            <Check className="w-3 h-3" /> Passwords match
                          </>
                        ) : (
                          <>
                            <X className="w-3 h-3" /> Mismatch
                          </>
                        )}
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat new password"
                      className="w-full pl-10 pr-11 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent outline-none transition-all font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Password Requirements Checklist */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500 block">
                    Institutional Password Requirements
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div
                      className={`flex items-center gap-1.5 ${
                        hasMinLength ? 'text-emerald-700 font-semibold' : 'text-slate-500'
                      }`}
                    >
                      {hasMinLength ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-400" />}
                      <span>At least 8 characters</span>
                    </div>

                    <div
                      className={`flex items-center gap-1.5 ${
                        hasUppercase ? 'text-emerald-700 font-semibold' : 'text-slate-500'
                      }`}
                    >
                      {hasUppercase ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-400" />}
                      <span>One uppercase letter (A-Z)</span>
                    </div>

                    <div
                      className={`flex items-center gap-1.5 ${
                        hasLowercase ? 'text-emerald-700 font-semibold' : 'text-slate-500'
                      }`}
                    >
                      {hasLowercase ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-400" />}
                      <span>One lowercase letter (a-z)</span>
                    </div>

                    <div
                      className={`flex items-center gap-1.5 ${
                        hasNumber ? 'text-emerald-700 font-semibold' : 'text-slate-500'
                      }`}
                    >
                      {hasNumber ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-400" />}
                      <span>One number (0-9)</span>
                    </div>

                    <div
                      className={`flex items-center gap-1.5 sm:col-span-2 ${
                        hasSpecial ? 'text-emerald-700 font-semibold' : 'text-slate-500'
                      }`}
                    >
                      {hasSpecial ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-400" />}
                      <span>One special symbol (!@#$%^&*)</span>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading || validCount < 5 || !passwordsMatch}
                  className="w-full py-3 px-4 rounded-xl ai-gradient text-white text-sm font-bold shadow-md hover:shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Encrypting & Updating Credentials...</span>
                    </>
                  ) : (
                    <>
                      <span>Update Password & Activate Profile</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  Sparkles,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  School,
  CheckCircle2,
  Cpu,
  Award,
  Layers,
  KeyRound,
  UserX,
  LockKeyhole,
  Info
} from 'lucide-react';
import { AuthUserAccount, UserRole } from '../../types';
import { DUMMY_AUTH_USERS, INSTITUTION_INFO, USER_PROFILES } from '../../mockData';

interface LoginViewProps {
  onLoginSuccess: (user: AuthUserAccount, role: UserRole) => void;
  onNavigateToForgotPassword: () => void;
  onNavigateToFirstLogin: (user: AuthUserAccount) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onLoginSuccess,
  onNavigateToForgotPassword,
  onNavigateToFirstLogin,
}) => {
  const [email, setEmail] = useState<string>('arun.kumar@vetri.edu.in');
  const [password, setPassword] = useState<string>('NBR@2026CC');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorType, setErrorType] = useState<
    'none' | 'invalid_credentials' | 'required_fields' | 'account_locked' | 'account_inactive'
  >('none');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handlePreFill = (user: AuthUserAccount) => {
    setEmail(user.email);
    setPassword(user.password);
    setErrorType('none');
    setErrorMessage('');
  };

  const handleSimulateError = (type: 'invalid' | 'locked' | 'inactive' | 'first_login') => {
    if (type === 'invalid') {
      setEmail('karthik.rajan@neurobe.in');
      setPassword('WrongPassword#123');
      setErrorType('none');
      setErrorMessage('');
    } else if (type === 'locked') {
      const lockedUser = DUMMY_AUTH_USERS.find((u) => u.status === 'Locked');
      if (lockedUser) handlePreFill(lockedUser);
    } else if (type === 'inactive') {
      const inactiveUser = DUMMY_AUTH_USERS.find((u) => u.status === 'Inactive');
      if (inactiveUser) handlePreFill(inactiveUser);
    } else if (type === 'first_login') {
      const firstLoginUser = DUMMY_AUTH_USERS.find((u) => u.status === 'FirstLogin');
      if (firstLoginUser) handlePreFill(firstLoginUser);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorType('none');
    setErrorMessage('');

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    // Required fields validation
    if (!trimmedEmail || !trimmedPassword) {
      setErrorType('required_fields');
      setErrorMessage('Please enter both institutional email and account password.');
      return;
    }

    setIsLoading(true);

    // Simulate authentication evaluation with dummy records
    setTimeout(() => {
      setIsLoading(false);

      const matchedUser = DUMMY_AUTH_USERS.find(
        (u) => u.email.toLowerCase() === trimmedEmail
      );

      if (!matchedUser) {
        setErrorType('invalid_credentials');
        setErrorMessage('Invalid institutional email or password. Please verify your credentials or contact ERP Cell.');
        return;
      }

      // Check Password
      if (matchedUser.password !== trimmedPassword) {
        setErrorType('invalid_credentials');
        setErrorMessage('Authentication failed: Incorrect password for this institutional account.');
        return;
      }

      // Check Account Statuses
      if (matchedUser.status === 'Locked') {
        setErrorType('account_locked');
        setErrorMessage(
          matchedUser.statusReason ||
            'Your institutional account has been locked due to security policy. Please contact Central ERP Cell.'
        );
        return;
      }

      if (matchedUser.status === 'Inactive') {
        setErrorType('account_inactive');
        setErrorMessage(
          matchedUser.statusReason ||
            'Account is currently inactive. Please contact the Office of Dean & Academic Governance.'
        );
        return;
      }

      if (matchedUser.status === 'FirstLogin') {
        // Redirect to mandatory First Login / Change Password view
        onNavigateToFirstLogin(matchedUser);
        return;
      }

      // Successful login
      onLoginSuccess(matchedUser, matchedUser.role);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center p-3 sm:p-6 lg:p-10 antialiased font-sans">
      {/* Outer Card Container */}
      <div className="w-full max-w-6xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-slate-200/80 min-h-[720px]">
        
        {/* ================= LEFT VISUAL PANEL ================= */}
        <div className="lg:col-span-6 bg-[#0F172A] text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
          {/* Ambient Purple Neural Radial Glows */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 -right-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 left-1/3 w-80 h-80 bg-violet-600/25 rounded-full blur-3xl pointer-events-none" />

          {/* Top Logo & Accreditation Header */}
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl ai-gradient flex items-center justify-center font-extrabold text-white text-lg shadow-lg shadow-purple-900/40 border border-purple-400/30">
                  N
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black tracking-tight text-white font-mono">
                      NEURO<span className="text-[#8B5CF6]">BE</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold border border-purple-500/30 tracking-wide">
                      v2.6 PRO
                    </span>
                  </div>
                  <p className="text-xs text-purple-200/80 font-medium tracking-wide">
                    AI-Assisted Outcome Based Education
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-[11px] text-slate-300 font-medium">
                <School className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span>NBA Tier-1 Accredited</span>
              </div>
            </div>
          </div>

          {/* Middle Neural Matrix Graphic */}
          <div className="relative z-10 my-8 sm:my-10 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                Continuous Curriculum & Outcome Intelligence.
              </h2>
              <p className="text-sm text-slate-300 font-normal leading-relaxed">
                Automated Bloom’s question generation, continuous CO-PO articulation matrices, OCR CIA paper ingestion, and predictive NBA accreditation audit trails.
              </p>
            </div>

            {/* Visual Graphic Representation: Neural Bloom's Matrix Nodes */}
            <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-700/80 p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#8B5CF6]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
                    Neural OBE Tensor Pipeline
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Active Model
                </span>
              </div>

              {/* Vector Matrix Flow Graphic */}
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="p-2.5 rounded-xl bg-purple-950/40 border border-purple-500/20 space-y-1">
                  <div className="text-[10px] font-bold text-purple-300 uppercase tracking-wider">
                    Bloom’s Cognitive
                  </div>
                  <div className="text-sm font-bold text-white">K1 → K6</div>
                  <div className="text-[9px] text-slate-400 font-mono">100% Taxonomized</div>
                </div>

                <div className="p-2.5 rounded-xl bg-indigo-950/40 border border-indigo-500/20 space-y-1">
                  <div className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider">
                    Articulation
                  </div>
                  <div className="text-sm font-bold text-white">CO-PO Matrix</div>
                  <div className="text-[9px] text-slate-400 font-mono">Correlation 0.88</div>
                </div>

                <div className="p-2.5 rounded-xl bg-violet-950/40 border border-violet-500/20 space-y-1">
                  <div className="text-[10px] font-bold text-violet-300 uppercase tracking-wider">
                    OCR Ingestion
                  </div>
                  <div className="text-sm font-bold text-white">99.4% Acc.</div>
                  <div className="text-[9px] text-slate-400 font-mono">Real-time Marks</div>
                </div>
              </div>

              {/* Vector Pills */}
              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-purple-400" /> R2024 CBCS Scheme
                </span>
                <span className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-amber-400" /> Criteria 2 & 3 Compliance
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Slogan & Footer */}
          <div className="relative z-10 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
            <p className="font-semibold text-purple-300 tracking-wide uppercase text-[11px]">
              “Plan. Teach. Assess. Measure Outcomes.”
            </p>
            <span className="text-[11px] font-mono text-slate-400">
              {INSTITUTION_INFO.name}
            </span>
          </div>
        </div>

        {/* ================= RIGHT LOGIN PANEL ================= */}
        <div className="lg:col-span-6 bg-white p-8 sm:p-12 flex flex-col justify-between">
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-[#7C3AED] border border-purple-500/20 text-xs font-semibold mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                Institutional Single Sign-On (SSO)
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                Welcome back
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Enter your verified institutional credentials to access your Outcome Based Education workspace.
              </p>
            </div>

            {/* Quick Demo Pre-fill Selector (Evaluator Convenience) */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500 flex items-center gap-1">
                  <KeyRound className="w-3 h-3 text-[#8B5CF6]" />
                  Quick Prototype Demo Autofill
                </span>
                <span className="text-[10px] text-purple-700 font-medium">Click to test role</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => handlePreFill(USER_PROFILES.super_admin)}
                  className={`px-2.5 py-1.5 rounded-lg text-left text-xs transition-all border ${
                    email === 'karthik.rajan@neurobe.in'
                      ? 'bg-purple-100/80 border-purple-400 text-purple-900 font-semibold ring-1 ring-purple-400/50'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold truncate">Super Admin</div>
                  <div className="text-[10px] text-slate-500 truncate">Karthik Rajan</div>
                </button>

                <button
                  type="button"
                  onClick={() => handlePreFill(USER_PROFILES.erp_admin)}
                  className={`px-2.5 py-1.5 rounded-lg text-left text-xs transition-all border ${
                    email === 'meena.subramanian@vetri.edu.in'
                      ? 'bg-purple-100/80 border-purple-400 text-purple-900 font-semibold ring-1 ring-purple-400/50'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold truncate">ERP Admin</div>
                  <div className="text-[10px] text-slate-500 truncate">Meena Subra.</div>
                </button>

                <button
                  type="button"
                  onClick={() => handlePreFill(USER_PROFILES.course_coordinator)}
                  className={`px-2.5 py-1.5 rounded-lg text-left text-xs transition-all border ${
                    email === 'arun.kumar@vetri.edu.in'
                      ? 'bg-purple-100/80 border-purple-400 text-purple-900 font-semibold ring-1 ring-purple-400/50'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold truncate">Coordinator</div>
                  <div className="text-[10px] text-slate-500 truncate">Arun Kumar</div>
                </button>

                <button
                  type="button"
                  onClick={() => handlePreFill(USER_PROFILES.course_instructor)}
                  className={`px-2.5 py-1.5 rounded-lg text-left text-xs transition-all border ${
                    email === 'priya.selvam@vetri.edu.in'
                      ? 'bg-purple-100/80 border-purple-400 text-purple-900 font-semibold ring-1 ring-purple-400/50'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold truncate">Instructor</div>
                  <div className="text-[10px] text-slate-500 truncate">Priya Selvam</div>
                </button>

                <button
                  type="button"
                  onClick={() => handlePreFill(USER_PROFILES.student)}
                  className={`px-2.5 py-1.5 rounded-lg text-left text-xs transition-all border ${
                    email === 'kavin.raj@vetri.edu.in'
                      ? 'bg-purple-100/80 border-purple-400 text-purple-900 font-semibold ring-1 ring-purple-400/50'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold truncate">Student</div>
                  <div className="text-[10px] text-slate-500 truncate">Kavin (24CS1042)</div>
                </button>

                {/* Validation Test Scenarios Trigger */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleSimulateError('locked')}
                    className="flex-1 py-1.5 px-1 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-300 hover:bg-amber-100 text-center"
                    title="Simulate locked account state"
                  >
                    Test Lock
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSimulateError('inactive')}
                    className="flex-1 py-1.5 px-1 rounded-md text-[10px] font-bold bg-rose-50 text-rose-800 border border-rose-300 hover:bg-rose-100 text-center"
                    title="Simulate inactive faculty"
                  >
                    Inactive
                  </button>
                </div>
              </div>
            </div>

            {/* Error Validation Banners */}
            {errorType !== 'none' && (
              <div
                className={`p-4 rounded-xl border flex items-start gap-3 text-xs leading-relaxed animate-in fade-in slide-in-from-top-2 duration-200 ${
                  errorType === 'account_locked'
                    ? 'bg-amber-50 border-amber-300 text-amber-900'
                    : errorType === 'account_inactive'
                    ? 'bg-rose-50 border-rose-300 text-rose-900'
                    : 'bg-red-50 border-red-300 text-red-900'
                }`}
              >
                {errorType === 'account_locked' && <LockKeyhole className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />}
                {errorType === 'account_inactive' && <UserX className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
                {(errorType === 'invalid_credentials' || errorType === 'required_fields') && (
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <div className="font-bold text-[13px] mb-0.5">
                    {errorType === 'account_locked' && 'Institutional Account Locked'}
                    {errorType === 'account_inactive' && 'Account Inactive'}
                    {errorType === 'invalid_credentials' && 'Authentication Error'}
                    {errorType === 'required_fields' && 'Missing Credentials'}
                  </div>
                  <div>{errorMessage}</div>
                  {errorType === 'account_locked' && (
                    <div className="mt-2 text-[11px] font-medium text-amber-800 bg-amber-100/80 p-2 rounded-lg">
                      ERP Helpdesk Extension: <span className="font-bold font-mono">x4021</span> | Email: <span className="font-bold">erp.support@vetri.edu.in</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Institutional Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorType !== 'none') setErrorType('none');
                    }}
                    placeholder="e.g. name@vetri.edu.in or name@neurobe.in"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Account Password <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={onNavigateToForgotPassword}
                    className="text-xs font-semibold text-[#8B5CF6] hover:text-[#7C3AED] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorType !== 'none') setErrorType('none');
                    }}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-11 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent outline-none transition-all font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & First-time Login trigger helper */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-[#8B5CF6] border-slate-300 rounded focus:ring-[#8B5CF6] accent-[#8B5CF6] cursor-pointer"
                  />
                  <span className="text-xs text-slate-600 font-medium">Remember institutional session</span>
                </label>

                <button
                  type="button"
                  onClick={() => handleSimulateError('first_login')}
                  className="text-xs font-semibold text-slate-500 hover:text-purple-700 transition-colors"
                >
                  First-time login?
                </button>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl ai-gradient text-white text-sm font-bold shadow-md hover:shadow-lg hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Verifying Credentials & RBAC Tokens...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to OBE Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Bottom Security Information (No Public Sign Up) */}
          <div className="pt-6 mt-6 border-t border-slate-100 text-center space-y-2">
            <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Secure Institutional Access • TLS 1.3 & AES-256 Encrypted</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-normal max-w-md mx-auto">
              NEUROBE user accounts and access roles are managed exclusively by the institution. Public sign-up is disabled. For access requests, please contact your departmental OBE coordinator.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

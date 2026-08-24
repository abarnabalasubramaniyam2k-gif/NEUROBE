import React, { useState, useEffect } from 'react';
import {
  Mail,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Send,
  HelpCircle,
  RotateCcw,
  Building
} from 'lucide-react';
import { INSTITUTION_INFO } from '../../mockData';

interface ForgotPasswordViewProps {
  onBackToLogin: () => void;
}

export const ForgotPasswordView: React.FC<ForgotPasswordViewProps> = ({ onBackToLogin }) => {
  const [email, setEmail] = useState<string>('arun.kumar@vetri.edu.in');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [countdown, setCountdown] = useState<number>(60);
  const [canResend, setCanResend] = useState<boolean>(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSuccess && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0) {
      setCanResend(true);
    }
    return () => clearTimeout(timer);
  }, [isSuccess, countdown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmed = email.trim();
    if (!trimmed) {
      setErrorMessage('Please enter your registered institutional email.');
      return;
    }

    if (!trimmed.includes('@') || !trimmed.includes('.')) {
      setErrorMessage('Please enter a valid institutional email address (e.g. name@vetri.edu.in).');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setCountdown(60);
      setCanResend(false);
    }, 700);
  };

  const handleResend = () => {
    if (!canResend) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setCountdown(60);
      setCanResend(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center p-3 sm:p-6 lg:p-10 antialiased font-sans">
      <div className="w-full max-w-lg bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-slate-200/80">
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
                  Recovery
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
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Login</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 sm:p-8">
          {isSuccess ? (
            /* SUCCESS CONFIRMATION */
            <div className="text-center py-4 space-y-6 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-2xl bg-purple-50 text-[#8B5CF6] border border-purple-200 flex items-center justify-center mx-auto shadow-lg shadow-purple-500/10">
                <Send className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-purple-800 border border-purple-200 text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  Recovery Instructions Dispatched
                </div>
                <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                  Check Your Institutional Inbox
                </h2>
                <p className="text-sm text-slate-600 max-w-sm mx-auto">
                  We have sent secure password reset instructions and an encrypted one-time recovery token to:
                </p>
                <div className="inline-block px-3.5 py-1.5 rounded-lg bg-slate-100 font-mono font-bold text-slate-900 text-xs border border-slate-200">
                  {email}
                </div>
              </div>

              {/* Institutional Notice Box */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left space-y-2 text-xs text-slate-600">
                <div className="font-bold text-slate-800 flex items-center gap-1.5 text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Institutional Security Policy:
                </div>
                <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-600">
                  <li>The reset link is active for <strong>15 minutes</strong>.</li>
                  <li>Check your institutional junk/spam folder if not received within 60 seconds.</li>
                  <li>Faculty and Student authentication accounts are synchronized with Central LDAP.</li>
                </ul>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={onBackToLogin}
                  className="w-full py-3 px-4 rounded-xl ai-gradient text-white text-sm font-bold shadow-md hover:shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Return to Sign In</span>
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                  <span>Didn’t receive the email?</span>
                  {canResend ? (
                    <button
                      type="button"
                      onClick={handleResend}
                      className="font-bold text-[#8B5CF6] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" /> Resend Token
                    </button>
                  ) : (
                    <span className="text-slate-400 font-mono">
                      Resend in {countdown}s
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* FORGOT PASSWORD FORM */
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-[#7C3AED] border border-purple-500/20 text-xs font-semibold mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Identity Recovery
                </div>
                <h1 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                  Reset Institutional Password
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Enter your registered institutional university email address. We will verify your account and dispatch reset instructions.
                </p>
              </div>

              {/* Error Banner */}
              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-900 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div>{errorMessage}</div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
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
                        setErrorMessage('');
                      }}
                      placeholder="e.g. arun.kumar@vetri.edu.in"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
                  <div className="font-semibold text-slate-800 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-purple-600" />
                    Academic ERP Cell Assistance:
                  </div>
                  <p className="text-[11px] text-slate-500">
                    If you have forgotten your registered university email or your mobile number is unlinked, please visit the Controller of Examinations (COE) Cell or email <span className="font-mono text-purple-700">erp.coe@vetri.edu.in</span>.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-4 rounded-xl ai-gradient text-white text-sm font-bold shadow-md hover:shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Verifying & Sending Instructions...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Reset Instructions</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={onBackToLogin}
                  className="text-xs font-semibold text-slate-600 hover:text-[#8B5CF6] transition-colors"
                >
                  ← Back to Sign In
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

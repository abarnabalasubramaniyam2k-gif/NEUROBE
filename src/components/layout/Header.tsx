import React from 'react';
import {
  Sparkles,
  School,
  Bell,
  Download,
  Users,
  Search,
  BookOpen,
  HelpCircle,
  FileCheck,
  LogOut,
  Lock,
  ShieldCheck
} from 'lucide-react';
import { UserProfile, UserRole } from '../../types';
import { INSTITUTION_INFO, USER_PROFILES } from '../../mockData';

interface HeaderProps {
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  pageTitle: string;
  breadcrumbs: string[];
  currentUser: UserProfile;
  onOpenExportModal: () => void;
  onOpenJobQueue: () => void;
  onOpenNotifications: () => void;
  onOpenProfile: () => void;
  onOpenHelp: () => void;
  onOpenSystemStates?: () => void;
  activeJobCount: number;
  unreadNotificationCount: number;
  onSignOut?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  onSelectRole,
  pageTitle,
  breadcrumbs,
  currentUser,
  onOpenExportModal,
  onOpenJobQueue,
  onOpenNotifications,
  onOpenProfile,
  onOpenHelp,
  onOpenSystemStates,
  activeJobCount,
  unreadNotificationCount,
  onSignOut,
}) => {
  const roles: { role: UserRole; label: string; name: string }[] = [
    { role: 'super_admin', label: '1. Super Admin', name: 'Karthik R.' },
    { role: 'erp_admin', label: '2. ERP Admin', name: 'Meena S.' },
    { role: 'course_coordinator', label: '3. Coordinator', name: 'Arun K.' },
    { role: 'course_instructor', label: '4. Instructor', name: 'Priya S.' },
    { role: 'student', label: '5. Student', name: 'Kavin (24CS1042)' },
  ];

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-[#E2E8F0] shadow-2xs">
      {/* Top Global Role Switcher Ribbon for Seamless Prototype Navigation */}
      <div className="bg-[#0F172A] text-white px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs border-b border-slate-800">
        <div className="flex items-center gap-2 text-slate-300">
          <School className="w-4 h-4 text-[#8B5CF6] shrink-0" />
          <span className="font-semibold text-white">{INSTITUTION_INFO.name}</span>
          <span className="text-slate-400 font-mono text-[11px]">• {INSTITUTION_INFO.location}</span>
          <span className="hidden lg:inline-block px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-semibold border border-purple-500/30">
            {INSTITUTION_INFO.accreditation}
          </span>
        </div>

        {/* 5 Persona Quick Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mr-1 flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-[#8B5CF6]" /> Switch Persona:
          </span>
          {roles.map((r) => {
            const isSelected = currentRole === r.role;
            return (
              <button
                key={r.role}
                type="button"
                onClick={() => onSelectRole(r.role)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'ai-gradient font-bold shadow-xs'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <span>{r.label}</span>
                <span className="opacity-75 font-normal">({r.name})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main App Bar */}
      <div className="px-6 py-3.5 flex items-center justify-between gap-4">
        {/* Title and Breadcrumbs */}
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">
            <span>OUTCOME ANALYSIS</span>
            <span>•</span>
            {breadcrumbs.map((b, idx) => (
              <React.Fragment key={idx}>
                <span className={idx === breadcrumbs.length - 1 ? 'text-[#8B5CF6]' : ''}>
                  {b}
                </span>
                {idx < breadcrumbs.length - 1 && <span>•</span>}
              </React.Fragment>
            ))}
          </div>
          <h1 className="text-xl font-extrabold text-[#0F172A] tracking-tight flex items-center gap-2">
            {pageTitle}
          </h1>
        </div>

        {/* Global Context & Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Active Course Context for Academic Roles */}
          {(currentRole === 'course_coordinator' || currentRole === 'course_instructor' || currentRole === 'student') && (
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-purple-500/10 rounded-full border border-purple-500/20 text-xs text-[#0F172A]">
              <BookOpen className="w-3.5 h-3.5 text-[#8B5CF6]" />
              <span className="font-bold text-[#8B5CF6]">CS3401</span>
              <span className="text-slate-300">|</span>
              <span className="font-medium text-slate-700">Design and Analysis of Algorithms</span>
            </div>
          )}

          {/* NEURO AI Live Activity Trigger */}
          <button
            type="button"
            onClick={onOpenJobQueue}
            className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/10 rounded-full border border-purple-500/20 text-xs font-semibold text-[#7C3AED] hover:bg-purple-500/20 transition-all cursor-pointer"
            title="NEURO AI Engine Status & Queue"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8B5CF6]" />
            </span>
            <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span className="hidden sm:inline">NEURO AI Active</span>
            <span className="px-1.5 py-0.2 rounded-full bg-[#8B5CF6] text-white text-[10px] font-bold">
              {activeJobCount}
            </span>
          </button>

          {/* System States Showcase */}
          {onOpenSystemStates && (
            <button
              type="button"
              onClick={onOpenSystemStates}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-semibold rounded-full border border-slate-200/80 transition-colors cursor-pointer"
              title="Preview & Validate System States (Errors, Skeletons, Institutional Guardrails)"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
              <span>System States</span>
            </button>
          )}

          {/* Export Dossier / NBA Report */}
          <button
            type="button"
            onClick={onOpenExportModal}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white border border-[#E2E8F0] hover:bg-slate-50 text-slate-800 text-xs font-semibold rounded-full shadow-2xs transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span className="hidden sm:inline">Export OBE Dossier</span>
          </button>

          {/* Notification Button */}
          <button
            type="button"
            onClick={onOpenNotifications}
            className="p-2 rounded-full border border-[#E2E8F0] text-slate-600 hover:text-[#8B5CF6] hover:bg-slate-50 relative transition-colors cursor-pointer"
            title="Notifications & OBE Alerts"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationCount > 0 && (
              <span className="absolute -top-1 -right-1 px-1.5 py-0.2 rounded-full bg-rose-500 text-white font-black text-[9px] ring-2 ring-white">
                {unreadNotificationCount}
              </span>
            )}
          </button>

          {/* User Profile Trigger & Sign Out */}
          <div className="flex items-center gap-2 pl-2 border-l border-[#E2E8F0]">
            <button
              type="button"
              onClick={onOpenProfile}
              className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer group text-left"
              title="View & Edit Institutional Profile"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-purple-400/30 group-hover:ring-purple-500 transition-all"
              />
              <div className="hidden xl:block leading-tight">
                <p className="text-xs font-bold text-[#0F172A] group-hover:text-indigo-600 truncate max-w-[130px] transition-colors">
                  {currentUser.name}
                </p>
                <p className="text-[10px] text-[#8B5CF6] font-semibold">
                  {currentUser.badge || currentUser.roleTitle}
                </p>
              </div>
            </button>

            {onSignOut && (
              <button
                type="button"
                onClick={onSignOut}
                className="ml-1 p-2 rounded-full border border-slate-200 text-slate-500 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition-colors cursor-pointer"
                title="Lock Session / Sign Out to Login Screen"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

import React from 'react';
import {
  Sparkles,
  LayoutDashboard,
  Layers,
  FileSpreadsheet,
  Target,
  FileCheck2,
  ScanLine,
  Calculator,
  Compass,
  GraduationCap,
  ShieldCheck,
  Settings2,
  Sliders,
  FileText,
  Activity,
  HelpCircle,
  Bell,
  Cpu,
  ChevronRight,
  School,
  ListTodo,
  LogOut,
  Users,
  BookMarked,
  BookOpen
} from 'lucide-react';
import { UserProfile, UserRole } from '../../types';

interface SidebarProps {
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  activeModule: string;
  onSelectModule: (module: string) => void;
  currentUser: UserProfile;
  onOpenJobQueue: () => void;
  onOpenNotifications: () => void;
  onOpenProfile: () => void;
  onOpenHelp: () => void;
  activeJobCount: number;
  unreadNotificationCount: number;
  onSignOut?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentRole,
  onSelectRole,
  activeModule,
  onSelectModule,
  currentUser,
  onOpenJobQueue,
  onOpenNotifications,
  onOpenProfile,
  onOpenHelp,
  activeJobCount,
  unreadNotificationCount,
  onSignOut,
}) => {
  const getNavItems = () => {
    switch (currentRole) {
      case 'super_admin':
        return [
          { id: 'overview', label: 'Executive Dashboard', icon: LayoutDashboard, badge: 'NBA 94.6%' },
          { id: 'departments', label: 'Department Attainments', icon: School },
          { id: 'roles_permissions', label: 'Roles & Permissions', icon: ShieldCheck, highlight: true },
          { id: 'ai_engine', label: 'NEURO AI Job Engine', icon: Cpu, count: activeJobCount },
          { id: 'feature_flags', label: 'Feature Management', icon: Settings2 },
          { id: 'usage_limits', label: 'Usage Limits', icon: Sliders },
          { id: 'po_management', label: 'Program Outcomes (PO)', icon: Target },
          { id: 'audit_logs', label: 'Academic Audit Trail', icon: FileCheck2 },
        ];
      case 'erp_admin':
        return [
          { id: 'academic_setup', label: 'Academic Setup', icon: Layers },
          { id: 'course_offerings', label: 'Course Offerings', icon: BookMarked, highlight: true, badge: 'Live Delivery' },
          { id: 'bulk_operations', label: 'Bulk Operations', icon: FileSpreadsheet, highlight: true, badge: 'Dry Run' },
          { id: 'user_management', label: 'User Management', icon: Users },
          { id: 'roles_permissions', label: 'Roles & Permissions', icon: ShieldCheck },
          { id: 'audit_logs', label: 'Academic Audit Trail', icon: FileCheck2 },
          { id: 'courses', label: 'Course Catalog Master', icon: FileText },
          { id: 'programmes', label: 'Batches & Programmes', icon: GraduationCap },
          { id: 'psos', label: 'Program Specific Outcomes', icon: Target },
          { id: 'regulations', label: 'Regulations & Schemes', icon: Layers, badge: 'R2024 CBCS' },
        ];
      case 'course_coordinator':
        return [
          { id: 'my_courses', label: 'My Assigned Courses', icon: BookOpen, highlight: true },
          { id: 'course_workspace', label: 'Course Workspace (10 Steps)', icon: LayoutDashboard, badge: 'CS301 Active' },
          { id: 'copo_matrix', label: 'CO-PO Articulation Matrix', icon: FileSpreadsheet },
          { id: 'question_bank', label: 'Bloom’s Question Bank', icon: ListTodo, badge: '68 Questions' },
          { id: 'target_benchmark', label: 'Attainment Benchmarks', icon: Activity },
        ];
      case 'course_instructor':
        return [
          { id: 'instructor_dashboard', label: 'Course Classroom', icon: LayoutDashboard },
          { id: 'question_blueprint', label: 'Bloom’s Question Blueprint', icon: ListTodo, highlight: true },
          { id: 'marks_ocr', label: 'OCR Marks Extraction Review', icon: ScanLine, badge: 'Needs Review', alert: true },
          { id: 'attainment_calc', label: 'Attainment & Gap Remediation', icon: Calculator },
        ];
      case 'student':
        return [
          { id: 'student_portfolio', label: 'My OBE Portfolio', icon: LayoutDashboard },
          { id: 'competency_radar', label: 'PO Competency Radar', icon: Compass, badge: '14 Vectors' },
          { id: 'course_attainment', label: 'Course Outcome Mastery', icon: Target },
          { id: 'ai_enrichment', label: 'AI Remedial Action Plan', icon: Sparkles, highlight: true },
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="w-64 bg-[#0F172A] text-[#94A3B8] flex flex-col shrink-0 border-r border-slate-800 select-none z-30 h-screen sticky top-0">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg ai-gradient flex items-center justify-center font-extrabold text-white text-base shadow-sm">
            N
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-tight text-white font-mono">
                NEURO<span className="text-[#8B5CF6]">BE</span>
              </span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-500/10 text-purple-300 font-semibold border border-purple-500/20">
                v2.6
              </span>
            </div>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
              Outcome Platform
            </p>
          </div>
        </div>
      </div>

      {/* Role Switcher in Sidebar */}
      <div className="p-3.5 border-b border-slate-800 bg-slate-900/50">
        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1.5">
          Active Persona Role
        </label>
        <div className="relative">
          <select
            value={currentRole}
            onChange={(e) => {
              const r = e.target.value as UserRole;
              onSelectRole(r);
            }}
            className="w-full bg-slate-900 border border-slate-700 text-xs text-white font-medium rounded-lg px-2.5 py-2 focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent outline-none cursor-pointer appearance-none"
          >
            <option value="super_admin">1. Super Admin (Dean)</option>
            <option value="erp_admin">2. ERP Admin (COE Cell)</option>
            <option value="course_coordinator">3. Course Coordinator (CSE)</option>
            <option value="course_instructor">4. Course Instructor (Faculty)</option>
            <option value="student">5. Student (Year III)</option>
          </select>
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">
            ▼
          </div>
        </div>
      </div>

      {/* Navigation Modules */}
      <div className="flex-1 overflow-y-auto py-3 space-y-0.5">
        <div className="px-5 pb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Core Workspaces
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectModule(item.id)}
              className={`w-full flex items-center justify-between px-5 py-3 text-[13px] transition-all group relative cursor-pointer ${
                isActive
                  ? 'bg-purple-500/10 text-white font-semibold border-r-4 border-[#8B5CF6]'
                  : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#8B5CF6]'
                      : 'text-[#94A3B8] group-hover:text-white'
                  }`}
                />
                <span className="truncate text-left">{item.label}</span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {item.highlight && (
                  <span className="w-2 h-2 rounded-full bg-[#8B5CF6] ring-4 ring-[#8B5CF6]/20 animate-pulse" />
                )}
                {item.alert && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF7ED] text-[#C2410C] border border-[#FED7AA]">
                    Review
                  </span>
                )}
                {item.badge && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                    {item.badge}
                  </span>
                )}
                {item.count !== undefined && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {item.count}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* AI Job Status Mini Banner */}
      <div className="p-3.5 mx-3 mb-2 rounded-xl bg-slate-900 border border-slate-800">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-emerald-400/30 animate-pulse" />
            <span className="text-[11px] font-bold text-white tracking-tight">NEURO AI Activity</span>
          </div>
          <button
            type="button"
            onClick={onOpenJobQueue}
            className="text-[10px] font-semibold text-[#8B5CF6] hover:text-purple-300 underline cursor-pointer"
          >
            Jobs ({activeJobCount})
          </button>
        </div>
        <p className="text-[10px] text-slate-400 leading-tight">
          AI Tensor Engine processing outcome matrices & blueprints.
        </p>
      </div>

      {/* Bottom Profile & Utilities */}
      <div className="p-3.5 border-t border-slate-800 bg-slate-900/80 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <button
            type="button"
            onClick={onOpenHelp}
            className="hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>OBE Handbook</span>
          </button>
          <button
            type="button"
            onClick={onOpenNotifications}
            className="hover:text-white flex items-center gap-1.5 transition-colors relative cursor-pointer"
            title="Open Notifications & OBE Alerts"
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Alerts</span>
            {unreadNotificationCount > 0 ? (
              <span className="px-1 py-0.2 rounded-full text-[9px] font-black bg-rose-500 text-white leading-none">
                {unreadNotificationCount}
              </span>
            ) : (
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
            )}
          </button>
        </div>

        {/* User Card */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2 px-1">
          <button
            type="button"
            onClick={onOpenProfile}
            className="flex items-center gap-2.5 min-w-0 flex-1 text-left hover:opacity-90 transition-opacity cursor-pointer group"
            title="View & Edit Institutional Profile"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-purple-400/30 group-hover:ring-purple-400 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white group-hover:text-purple-300 transition-colors truncate">
                {currentUser.name}
              </p>
              <p className="text-[10px] text-purple-300 truncate">{currentUser.badge || currentUser.roleTitle}</p>
            </div>
          </button>
          {onSignOut && (
            <button
              type="button"
              onClick={onSignOut}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              title="Lock Session / Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};

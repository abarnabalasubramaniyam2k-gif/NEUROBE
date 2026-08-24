import React, { useState } from 'react';
import {
  Bell,
  X,
  CheckCircle2,
  Clock,
  Sparkles,
  BookOpen,
  Calendar,
  PlayCircle,
  ScanLine,
  Award,
  Target,
  ChevronRight,
  Filter,
  Trash2,
  CheckCheck,
  ArrowRight,
  ExternalLink,
  PlusCircle,
  Layers,
  AlertCircle
} from 'lucide-react';
import { NotificationCategory, NotificationItem, UserRole } from '../../types';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  currentRole: UserRole;
  onNotificationAction: (notif: NotificationItem) => void;
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onDeleteNotification: (id: string) => void;
  onSimulateNotification?: (category: NotificationCategory) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  currentRole,
  onNotificationAction,
  onMarkAsRead,
  onMarkAllAsRead,
  onDeleteNotification,
  onSimulateNotification,
}) => {
  const [tab, setTab] = useState<'unread' | 'all'>('unread');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showSimulator, setShowSimulator] = useState(false);

  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  // Filter based on tab and category
  const filteredNotifications = notifications.filter((n) => {
    if (tab === 'unread' && n.isRead) return false;
    if (selectedCategory !== 'all' && n.type !== selectedCategory) return false;
    return true;
  });

  const getCategoryIcon = (type: NotificationCategory) => {
    switch (type) {
      case 'ai_job_completed':
        return <Sparkles className="w-4 h-4 text-purple-600" />;
      case 'syllabus_review':
        return <BookOpen className="w-4 h-4 text-blue-600" />;
      case 'test_scheduled':
        return <Calendar className="w-4 h-4 text-amber-600" />;
      case 'test_active':
        return <PlayCircle className="w-4 h-4 text-emerald-600" />;
      case 'marks_verification':
        return <ScanLine className="w-4 h-4 text-orange-600" />;
      case 'result_published':
        return <Award className="w-4 h-4 text-teal-600" />;
      case 'attainment_calculated':
        return <Target className="w-4 h-4 text-indigo-600" />;
    }
  };

  const getCategoryBadgeStyle = (type: NotificationCategory) => {
    switch (type) {
      case 'ai_job_completed':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'syllabus_review':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'test_scheduled':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'test_active':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'marks_verification':
        return 'bg-orange-50 text-orange-800 border-orange-200';
      case 'result_published':
        return 'bg-teal-50 text-teal-800 border-teal-200';
      case 'attainment_calculated':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
    }
  };

  const getCategoryName = (type: NotificationCategory) => {
    switch (type) {
      case 'ai_job_completed':
        return 'AI Job';
      case 'syllabus_review':
        return 'Syllabus';
      case 'test_scheduled':
        return 'Test Scheduled';
      case 'test_active':
        return 'Test Active';
      case 'marks_verification':
        return 'Marks Review';
      case 'result_published':
        return 'Results';
      case 'attainment_calculated':
        return 'Attainment';
    }
  };

  const categoriesList: { id: string; label: string }[] = [
    { id: 'all', label: 'All Categories' },
    { id: 'ai_job_completed', label: 'AI Jobs' },
    { id: 'syllabus_review', label: 'Syllabus' },
    { id: 'test_scheduled', label: 'Test Scheduled' },
    { id: 'test_active', label: 'Test Active' },
    { id: 'marks_verification', label: 'Marks Review' },
    { id: 'result_published', label: 'Results' },
    { id: 'attainment_calculated', label: 'Attainment' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-2xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center relative">
              <Bell className="w-5 h-5 text-purple-300" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white font-black text-[9px] flex items-center justify-center ring-2 ring-[#0F172A]">
                  {unreadCount}
                </span>
              )}
            </div>
            <div>
              <h3 className="font-bold text-base text-white tracking-tight flex items-center gap-2">
                Notifications & OBE Alerts
              </h3>
              <p className="text-xs text-purple-200">Continuous Curriculum & Assessment Updates</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab & Global Controls Ribbon */}
        <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
          {/* Unread vs All Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 rounded-xl">
            <button
              type="button"
              onClick={() => setTab('unread')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                tab === 'unread'
                  ? 'bg-white text-indigo-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Unread</span>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-rose-100 text-rose-700 font-black">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                tab === 'all'
                  ? 'bg-white text-indigo-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>All</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-slate-100 text-slate-700 font-bold">
                {notifications.length}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={onMarkAllAsRead}
                className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
                title="Mark all notifications as read"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Mark all read</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowSimulator(!showSimulator)}
              className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 px-2 py-1 bg-white border border-slate-200 rounded-lg cursor-pointer flex items-center gap-1 shadow-2xs"
              title="Test notification simulations"
            >
              <PlusCircle className="w-3 h-3 text-purple-600" />
              <span>Simulate</span>
            </button>
          </div>
        </div>

        {/* Live Event Simulator Dropdown (Accessible tool to test all 7 types) */}
        {showSimulator && onSimulateNotification && (
          <div className="p-3 bg-purple-50/90 border-b border-purple-200 space-y-2 animate-fadeIn text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-purple-950 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                Simulate Live Notification Event:
              </span>
              <button
                type="button"
                onClick={() => setShowSimulator(false)}
                className="text-[10px] text-purple-700 hover:underline cursor-pointer"
              >
                Hide
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => onSimulateNotification('ai_job_completed')}
                className="px-2 py-1 bg-white hover:bg-purple-100 border border-purple-200 rounded-lg text-left text-[11px] text-purple-900 font-medium cursor-pointer truncate"
              >
                1. AI Job Done
              </button>
              <button
                type="button"
                onClick={() => onSimulateNotification('syllabus_review')}
                className="px-2 py-1 bg-white hover:bg-purple-100 border border-purple-200 rounded-lg text-left text-[11px] text-purple-900 font-medium cursor-pointer truncate"
              >
                2. Syllabus Review
              </button>
              <button
                type="button"
                onClick={() => onSimulateNotification('test_scheduled')}
                className="px-2 py-1 bg-white hover:bg-purple-100 border border-purple-200 rounded-lg text-left text-[11px] text-purple-900 font-medium cursor-pointer truncate"
              >
                3. Test Scheduled
              </button>
              <button
                type="button"
                onClick={() => onSimulateNotification('test_active')}
                className="px-2 py-1 bg-white hover:bg-purple-100 border border-purple-200 rounded-lg text-left text-[11px] text-purple-900 font-medium cursor-pointer truncate"
              >
                4. Test Active
              </button>
              <button
                type="button"
                onClick={() => onSimulateNotification('marks_verification')}
                className="px-2 py-1 bg-white hover:bg-purple-100 border border-purple-200 rounded-lg text-left text-[11px] text-purple-900 font-medium cursor-pointer truncate"
              >
                5. Marks Review
              </button>
              <button
                type="button"
                onClick={() => onSimulateNotification('result_published')}
                className="px-2 py-1 bg-white hover:bg-purple-100 border border-purple-200 rounded-lg text-left text-[11px] text-purple-900 font-medium cursor-pointer truncate"
              >
                6. Result Published
              </button>
              <button
                type="button"
                onClick={() => onSimulateNotification('attainment_calculated')}
                className="px-2 py-1 bg-white hover:bg-purple-100 border border-purple-200 rounded-lg text-left text-[11px] text-purple-900 font-medium cursor-pointer truncate col-span-2 sm:col-span-1"
              >
                7. Attainment Done
              </button>
            </div>
          </div>
        )}

        {/* Category Filters Carousel */}
        <div className="px-4 py-2 border-b border-slate-100 overflow-x-auto flex items-center gap-1.5 bg-white shrink-0 scrollbar-none">
          {categoriesList.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Notification List Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredNotifications.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Bell className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-700">No Notifications</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {tab === 'unread'
                    ? 'All notifications have been reviewed!'
                    : 'No notifications matching this category.'}
                </p>
              </div>
              {tab === 'unread' && (
                <button
                  type="button"
                  onClick={() => setTab('all')}
                  className="px-3 py-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl cursor-pointer"
                >
                  View All History ({notifications.length})
                </button>
              )}
            </div>
          ) : (
            filteredNotifications.map((notif) => {
              return (
                <div
                  key={notif.id}
                  className={`p-4 rounded-2xl border transition-all space-y-3 relative group ${
                    notif.isRead
                      ? 'bg-white border-slate-200/90 shadow-2xs'
                      : 'bg-indigo-50/30 border-indigo-200 shadow-sm'
                  }`}
                >
                  {/* Top Bar: Icon, Category Badge, Timestamp, and Unread Dot */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-white shadow-2xs border border-slate-200/80">
                        {getCategoryIcon(notif.type)}
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${getCategoryBadgeStyle(
                          notif.type
                        )}`}
                      >
                        {getCategoryName(notif.type)}
                      </span>
                      {notif.courseCode && (
                        <span className="text-[10px] font-bold font-mono text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                          {notif.courseCode}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                        <Clock className="w-3 h-3" />
                        <span>{notif.timestamp}</span>
                      </div>
                      {!notif.isRead && (
                        <span
                          className="w-2.5 h-2.5 rounded-full bg-indigo-600 ring-2 ring-indigo-200 shrink-0"
                          title="Unread"
                        />
                      )}
                    </div>
                  </div>

                  {/* Message Content */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 tracking-tight leading-snug">
                      {notif.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{notif.message}</p>
                  </div>

                  {/* Bottom Action Footer with Direct Deep-Link CTA */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1">
                      {!notif.isRead && (
                        <button
                          type="button"
                          onClick={() => onMarkAsRead(notif.id)}
                          className="text-[11px] text-slate-500 hover:text-slate-800 font-medium px-2 py-1 rounded hover:bg-slate-100 cursor-pointer"
                        >
                          Mark read
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onDeleteNotification(notif.id)}
                        className="text-[11px] text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-rose-50 cursor-pointer"
                        title="Delete notification"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Direct Deep-link CTA Button */}
                    <button
                      type="button"
                      onClick={() => {
                        onMarkAsRead(notif.id);
                        onNotificationAction(notif);
                      }}
                      className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-2xs transition-all cursor-pointer flex items-center gap-1.5 group-hover:shadow-xs"
                    >
                      <span>{notif.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 px-5 shrink-0">
          <span>Total: {notifications.length} events logged</span>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

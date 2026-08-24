import React, { useState } from 'react';
import {
  Search,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Plus,
  ChevronDown,
  ChevronRight,
  Globe,
  Lock,
  Layers,
  Sparkles,
  Filter
} from 'lucide-react';
import { INITIAL_UNITS_DATA } from '../topicTypes';
import { LearningMaterialDocument, MaterialStatus } from './learningMaterialTypes';

interface TopicNavigationSidebarProps {
  materials: LearningMaterialDocument[];
  activeMaterialId: string | null;
  onSelectMaterial: (material: LearningMaterialDocument) => void;
  onOpenGenerateModal: (topicId?: string) => void;
}

export const TopicNavigationSidebar: React.FC<TopicNavigationSidebarProps> = ({
  materials,
  activeMaterialId,
  onSelectMaterial,
  onOpenGenerateModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState<number | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [expandedUnits, setExpandedUnits] = useState<{ [unit: number]: boolean }>({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
  });

  const toggleUnit = (unit: number) => {
    setExpandedUnits((prev) => ({ ...prev, [unit]: !prev[unit] }));
  };

  const getMaterialForTopic = (topicId: string) => {
    return materials.find((m) => m.topicId === topicId);
  };

  const getStatusBadge = (status: MaterialStatus) => {
    switch (status) {
      case 'Published':
        return (
          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
            <Globe className="w-2.5 h-2.5 text-emerald-600" />
            Published
          </span>
        );
      case 'Approved':
        return (
          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
            <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
            Approved
          </span>
        );
      case 'Under Review':
        return (
          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
            <Clock className="w-2.5 h-2.5 text-amber-600" />
            Review
          </span>
        );
      case 'Draft':
      default:
        return (
          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
            Draft
          </span>
        );
    }
  };

  return (
    <div className="w-full lg:w-80 bg-white border border-slate-200/80 rounded-2xl shadow-2xs flex flex-col h-[750px] overflow-hidden">
      {/* Sidebar Header */}
      <div className="p-3.5 border-b border-slate-100 space-y-2.5 bg-slate-50/70">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-600" />
            <strong className="text-xs font-black text-slate-900 tracking-tight">
              Course Topics Index
            </strong>
          </div>
          <button
            type="button"
            onClick={() => onOpenGenerateModal()}
            className="px-2 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
            title="Generate new material for a topic"
          >
            <Plus className="w-3 h-3" />
            <span>Generate</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter topics..."
            className="w-full pl-8 pr-2.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1 text-[10px]">
          <select
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value === 'all' ? 'all' : parseInt(e.target.value, 10))}
            className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-slate-700 font-bold flex-1"
          >
            <option value="all">All Units (1–5)</option>
            <option value={1}>Unit 1 (Linear)</option>
            <option value={2}>Unit 2 (Trees)</option>
            <option value={3}>Unit 3 (Graphs)</option>
            <option value={4}>Unit 4 (Hashing)</option>
            <option value={5}>Unit 5 (Paradigms)</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-slate-700 font-bold flex-1"
          >
            <option value="all">All Status</option>
            <option value="Published">Published</option>
            <option value="Approved">Approved</option>
            <option value="Under Review">Review</option>
            <option value="Draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Topics Hierarchy List */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-3 divide-y divide-slate-100 text-xs">
        {INITIAL_UNITS_DATA.map((unitGroup) => {
          if (unitFilter !== 'all' && unitGroup.unit !== unitFilter) return null;

          const isExpanded = expandedUnits[unitGroup.unit] ?? true;

          // Filter topics by search and status
          const filteredTopics = unitGroup.topics.filter((top) => {
            const mat = getMaterialForTopic(top.id);
            if (statusFilter !== 'all') {
              if (!mat && statusFilter !== 'uncompiled') return false;
              if (mat && mat.status !== statusFilter) return false;
            }
            if (searchQuery.trim() !== '') {
              const q = searchQuery.toLowerCase();
              const titleMatch = top.title.toLowerCase().includes(q);
              const codeMatch = (top.code || '').toLowerCase().includes(q);
              return titleMatch || codeMatch;
            }
            return true;
          });

          if (filteredTopics.length === 0 && searchQuery.trim() !== '') return null;

          return (
            <div key={unitGroup.unit} className="pt-2 first:pt-0 space-y-1">
              {/* Unit Accordion Header */}
              <button
                type="button"
                onClick={() => toggleUnit(unitGroup.unit)}
                className="w-full flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-100 transition-colors text-left group cursor-pointer"
              >
                <div className="flex items-center gap-1.5 truncate">
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 shrink-0" />
                  )}
                  <span className="font-mono font-black text-indigo-700 text-[11px]">
                    U{unitGroup.unit}
                  </span>
                  <span className="font-bold text-slate-800 text-[11px] truncate">
                    {unitGroup.unitTitle.split('(')[0]}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono font-bold shrink-0 ml-1">
                  {filteredTopics.length}
                </span>
              </button>

              {/* Topics in Unit */}
              {isExpanded && (
                <div className="space-y-1 pl-3">
                  {filteredTopics.map((top) => {
                    const mat = getMaterialForTopic(top.id);
                    const isSelected = mat ? activeMaterialId === mat.id : false;
                    const isStudentVisible = mat?.status === 'Approved' || mat?.status === 'Published';

                    return (
                      <div
                        key={top.id}
                        onClick={() => {
                          if (mat) {
                            onSelectMaterial(mat);
                          } else {
                            // If material doesn't exist yet, trigger generation panel for this topic
                            onOpenGenerateModal(top.id);
                          }
                        }}
                        className={`p-2 rounded-xl transition-all cursor-pointer select-none text-left border ${
                          isSelected
                            ? 'bg-indigo-50 border-indigo-300 ring-1 ring-indigo-400 shadow-2xs'
                            : 'bg-white hover:bg-slate-50 border-slate-100'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1.5">
                          <div className="space-y-0.5 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono font-black text-[10px] text-slate-600">
                                {top.code || `1.${top.id.slice(-1)}`}
                              </span>
                              {mat && (
                                <span className="font-mono text-[9px] font-bold px-1 rounded bg-slate-100 text-slate-700">
                                  {mat.currentVersion}
                                </span>
                              )}
                              {/* Student-visible badge dot */}
                              {isStudentVisible ? (
                                <span
                                  title="Student-Visible: Live on LMS Portal"
                                  className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-emerald-100 inline-block"
                                />
                              ) : (
                                <span
                                  title="Faculty-Only: Hidden from Students"
                                  className="w-1.5 h-1.5 rounded-full bg-slate-300 inline-block"
                                />
                              )}
                            </div>
                            <h4
                              className={`text-[11px] font-bold leading-tight line-clamp-2 ${
                                isSelected ? 'text-indigo-950' : 'text-slate-800'
                              }`}
                            >
                              {top.title}
                            </h4>
                          </div>

                          <div className="shrink-0 self-start">
                            {mat ? (
                              getStatusBadge(mat.status)
                            ) : (
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
                                + Generate
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Sidebar Footer Stats */}
      <div className="p-3 bg-slate-50 border-t border-slate-100 text-[10px] text-slate-500 font-mono flex items-center justify-between">
        <span>{materials.length} Materials Compiled</span>
        <span className="text-emerald-700 font-bold flex items-center gap-1">
          <Globe className="w-3 h-3" />
          {materials.filter((m) => m.status === 'Published' || m.status === 'Approved').length} Live to Students
        </span>
      </div>
    </div>
  );
};

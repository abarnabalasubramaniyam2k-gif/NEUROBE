import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  BookOpen,
  CheckCircle2,
  Layers,
  Search,
  Filter,
  Plus,
  Clock,
  Award,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  Check,
  RotateCcw,
  Sliders,
  FolderTree,
  ListTree,
  AlertCircle,
  FileCheck,
  HelpCircle,
} from 'lucide-react';
import { AssignedCourse, AcademicStepInfo } from '../types';
import {
  TopicItem,
  UnitTopicGroup,
  INITIAL_UNITS_DATA,
  BloomKnowledgeLevel,
  BLOOM_KNOWLEDGE_LEVELS,
} from '../topicTypes';
import { TopicHierarchyTree } from '../topics/TopicHierarchyTree';
import { TopicEditModal } from '../topics/TopicEditModal';
import { BuildTopicStructureModal } from '../topics/BuildTopicStructureModal';

interface TopicsStepProps {
  course: AssignedCourse;
  stepInfo: AcademicStepInfo;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const TopicsStep: React.FC<TopicsStepProps> = ({
  course,
  stepInfo,
  onTriggerAiJob,
}) => {
  const [unitGroups, setUnitGroups] = useState<UnitTopicGroup[]>(INITIAL_UNITS_DATA);
  const [selectedUnitTab, setSelectedUnitTab] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBloomFilter, setSelectedBloomFilter] = useState<string>('all');
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isApprovedStructure, setIsApprovedStructure] = useState(false);

  // Modal State for Add / Edit
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    initialData?: Partial<TopicItem> | null;
    parentTopicTitle?: string;
    targetParentId?: string | null;
    targetUnit?: number;
    isSubtopic?: boolean;
  }>({
    isOpen: false,
    initialData: null,
    targetParentId: null,
    targetUnit: 1,
    isSubtopic: false,
  });

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // --- RECURSIVE TREE HELPERS ---
  const countTopicsRecursive = (items: TopicItem[]): number => {
    return items.reduce((acc, item) => {
      return acc + 1 + (item.children ? countTopicsRecursive(item.children) : 0);
    }, 0);
  };

  const calculateHoursRecursive = (items: TopicItem[]): number => {
    return items.reduce((acc, item) => {
      const childHrs = item.children ? calculateHoursRecursive(item.children) : 0;
      // If item has children, usually hours are partitioned into subtopics or aggregated
      return acc + (item.estimatedHours || 0);
    }, 0);
  };

  const countAiSuggestedRecursive = (items: TopicItem[]): number => {
    return items.reduce((acc, item) => {
      const selfAi = item.status === 'AI Suggested' ? 1 : 0;
      const childAi = item.children ? countAiSuggestedRecursive(item.children) : 0;
      return acc + selfAi + childAi;
    }, 0);
  };

  const countApprovedRecursive = (items: TopicItem[]): number => {
    return items.reduce((acc, item) => {
      const selfApp = item.status === 'Approved' ? 1 : 0;
      const childApp = item.children ? countApprovedRecursive(item.children) : 0;
      return acc + selfApp + childApp;
    }, 0);
  };

  // Global metrics across all 5 units
  const totalTopicsCount = useMemo(() => {
    return unitGroups.reduce((acc, u) => acc + countTopicsRecursive(u.topics), 0);
  }, [unitGroups]);

  const totalCalculatedHours = useMemo(() => {
    return unitGroups.reduce((acc, u) => acc + calculateHoursRecursive(u.topics), 0);
  }, [unitGroups]);

  const totalAiSuggestedCount = useMemo(() => {
    return unitGroups.reduce((acc, u) => acc + countAiSuggestedRecursive(u.topics), 0);
  }, [unitGroups]);

  const totalApprovedCount = useMemo(() => {
    return unitGroups.reduce((acc, u) => acc + countApprovedRecursive(u.topics), 0);
  }, [unitGroups]);

  // --- CRUD TREE MUTATIONS ---

  // Add Top-Level Topic to a Unit
  const handleAddRootTopic = (unitNum: number) => {
    setModalState({
      isOpen: true,
      initialData: null,
      targetParentId: null,
      targetUnit: unitNum,
      isSubtopic: false,
    });
  };

  // Add Subtopic to a specific Parent Node
  const handleAddSubtopic = (parentId: string, unit: number, parentTitle: string) => {
    setModalState({
      isOpen: true,
      initialData: null,
      parentTopicTitle: parentTitle,
      targetParentId: parentId,
      targetUnit: unit,
      isSubtopic: true,
    });
  };

  // Edit existing topic
  const handleEditTopic = (topic: TopicItem) => {
    setModalState({
      isOpen: true,
      initialData: topic,
      targetParentId: null,
      targetUnit: topic.unit,
      isSubtopic: false,
    });
  };

  // Save Modal (handles both Insert Subtopic, Insert Root Topic, and Edit)
  const handleSaveModal = (topicData: Partial<TopicItem>) => {
    const { targetParentId, targetUnit, initialData, isSubtopic } = modalState;

    if (initialData?.id) {
      // Update existing item recursively
      const updateRec = (items: TopicItem[]): TopicItem[] => {
        return items.map((item) => {
          if (item.id === initialData.id) {
            return {
              ...item,
              ...topicData,
              status: item.status === 'AI Suggested' ? 'Approved' : item.status,
            };
          }
          if (item.children) {
            return { ...item, children: updateRec(item.children) };
          }
          return item;
        });
      };

      setUnitGroups((prev) =>
        prev.map((u) => ({
          ...u,
          topics: updateRec(u.topics),
        }))
      );
      showToast(`Updated topic: "${topicData.title}"`);
    } else if (targetParentId) {
      // Insert subtopic under targetParentId
      const newSubtopic: TopicItem = {
        id: `top-${Date.now()}`,
        code: `${targetUnit}.${Math.floor(Math.random() * 90) + 10}`,
        title: topicData.title || 'Untitled Subtopic',
        unit: targetUnit || 1,
        estimatedHours: topicData.estimatedHours || 1.0,
        knowledgeLevel: topicData.knowledgeLevel || 'K3 Apply',
        status: topicData.status || 'Draft',
        description: topicData.description,
        coCode: topicData.coCode || `CO${targetUnit}`,
        children: [],
      };

      const insertSubRec = (items: TopicItem[]): TopicItem[] => {
        return items.map((item) => {
          if (item.id === targetParentId) {
            return {
              ...item,
              children: [...(item.children || []), newSubtopic],
            };
          }
          if (item.children) {
            return { ...item, children: insertSubRec(item.children) };
          }
          return item;
        });
      };

      setUnitGroups((prev) =>
        prev.map((u) => {
          if (u.unit === targetUnit) {
            return { ...u, topics: insertSubRec(u.topics) };
          }
          return u;
        })
      );
      showToast(`Added subtopic to Unit ${targetUnit}`);
    } else {
      // Insert main topic at root of unit
      const uNum = targetUnit || 1;
      const newTopic: TopicItem = {
        id: `top-${Date.now()}`,
        code: `${uNum}.${Math.floor(Math.random() * 9) + 1}`,
        title: topicData.title || 'Untitled Topic',
        unit: uNum,
        estimatedHours: topicData.estimatedHours || 2.0,
        knowledgeLevel: topicData.knowledgeLevel || 'K2 Understand',
        status: topicData.status || 'Draft',
        description: topicData.description,
        coCode: topicData.coCode || `CO${uNum}`,
        children: [],
      };

      setUnitGroups((prev) =>
        prev.map((u) => {
          if (u.unit === uNum) {
            return {
              ...u,
              topics: [...u.topics, newTopic],
            };
          }
          return u;
        })
      );
      showToast(`Added main topic to Unit ${uNum}`);
    }
  };

  // Delete topic recursively
  const handleDeleteTopic = (topicId: string) => {
    const deleteRec = (items: TopicItem[]): TopicItem[] => {
      return items
        .filter((item) => item.id !== topicId)
        .map((item) => {
          if (item.children) {
            return { ...item, children: deleteRec(item.children) };
          }
          return item;
        });
    };

    setUnitGroups((prev) =>
      prev.map((u) => ({
        ...u,
        topics: deleteRec(u.topics),
      }))
    );
    showToast('Topic removed from syllabus structure');
  };

  // Reorder topic up or down within its sibling array
  const handleMoveTopic = (topicId: string, direction: 'up' | 'down') => {
    const moveInList = (list: TopicItem[]): { updatedList: TopicItem[]; found: boolean } => {
      const idx = list.findIndex((x) => x.id === topicId);
      if (idx !== -1) {
        const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (targetIdx >= 0 && targetIdx < list.length) {
          const newList = [...list];
          const temp = newList[idx];
          newList[idx] = newList[targetIdx];
          newList[targetIdx] = temp;
          return { updatedList: newList, found: true };
        }
        return { updatedList: list, found: true };
      }

      // Check in children
      let anyFound = false;
      const newList = list.map((item) => {
        if (item.children && item.children.length > 0) {
          const res = moveInList(item.children);
          if (res.found) {
            anyFound = true;
            return { ...item, children: res.updatedList };
          }
        }
        return item;
      });

      return { updatedList: newList, found: anyFound };
    };

    setUnitGroups((prev) =>
      prev.map((u) => ({
        ...u,
        topics: moveInList(u.topics).updatedList,
      }))
    );
  };

  // Quick Hours Update
  const handleQuickUpdateHours = (topicId: string, hours: number) => {
    const updateHrsRec = (items: TopicItem[]): TopicItem[] => {
      return items.map((item) => {
        if (item.id === topicId) {
          return { ...item, estimatedHours: hours };
        }
        if (item.children) {
          return { ...item, children: updateHrsRec(item.children) };
        }
        return item;
      });
    };

    setUnitGroups((prev) =>
      prev.map((u) => ({
        ...u,
        topics: updateHrsRec(u.topics),
      }))
    );
  };

  // Quick Knowledge Level Update
  const handleQuickUpdateLevel = (topicId: string, level: BloomKnowledgeLevel) => {
    const updateLvlRec = (items: TopicItem[]): TopicItem[] => {
      return items.map((item) => {
        if (item.id === topicId) {
          return { ...item, knowledgeLevel: level };
        }
        if (item.children) {
          return { ...item, children: updateLvlRec(item.children) };
        }
        return item;
      });
    };

    setUnitGroups((prev) =>
      prev.map((u) => ({
        ...u,
        topics: updateLvlRec(u.topics),
      }))
    );
    showToast(`Updated Knowledge Level to ${level}`);
  };

  // Accept single AI topic
  const handleAcceptTopic = (topicId: string) => {
    const acceptRec = (items: TopicItem[]): TopicItem[] => {
      return items.map((item) => {
        if (item.id === topicId) {
          return { ...item, status: 'Approved' };
        }
        if (item.children) {
          return { ...item, children: acceptRec(item.children) };
        }
        return item;
      });
    };

    setUnitGroups((prev) =>
      prev.map((u) => ({
        ...u,
        topics: acceptRec(u.topics),
      }))
    );
    showToast('Accepted AI suggestion into approved syllabus');
  };

  // Bulk Accept All AI Structures
  const handleAcceptAllAiStructure = () => {
    const acceptAllRec = (items: TopicItem[]): TopicItem[] => {
      return items.map((item) => ({
        ...item,
        status: item.status === 'AI Suggested' ? 'Approved' : item.status,
        children: item.children ? acceptAllRec(item.children) : [],
      }));
    };

    setUnitGroups((prev) =>
      prev.map((u) => ({
        ...u,
        topics: acceptAllRec(u.topics),
      }))
    );
    onTriggerAiJob?.(`Accepted AI Topic Hierarchy for ${course.code}`, 'Topic Governance');
    showToast('All AI Suggested topics and subtopics have been accepted and approved!');
  };

  // Apply Generated Matrix from AI Modal
  const handleApplyAiGeneratedHierarchy = () => {
    setUnitGroups(INITIAL_UNITS_DATA);
    onTriggerAiJob?.(
      `Synthesized 5-Unit Topic Hierarchy with NEURO AI for ${course.code}`,
      'Curriculum Engine'
    );
    showToast('NEURO AI Topic Hierarchy applied across all 5 units with contact hour allocations');
  };

  // Approve Full Topic Structure
  const handleApproveFullStructure = () => {
    // Mark everything as approved
    const approveAllRec = (items: TopicItem[]): TopicItem[] => {
      return items.map((item) => ({
        ...item,
        status: 'Approved',
        children: item.children ? approveAllRec(item.children) : [],
      }));
    };

    setUnitGroups((prev) =>
      prev.map((u) => ({
        ...u,
        topics: approveAllRec(u.topics),
      }))
    );
    setIsApprovedStructure(true);
    onTriggerAiJob?.(`Ratified and Approved Topic Catalog for ${course.code}`, 'NBA Compliance');
    showToast('Topic Structure approved and ratified for lesson planning & assessment mapping!');
  };

  // Filtered unit display
  const displayedUnits = unitGroups.filter((u) =>
    selectedUnitTab === 'all' ? true : u.unit === selectedUnitTab
  );

  return (
    <div className="space-y-6">
      {/* 1. MANDATED HEADER: Topics Step | Primary CTA: Build Topic Structure with NEURO AI */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-black text-slate-900 tracking-tight">
              Course Topics & Granular Hierarchy
            </h1>
            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 text-xs font-black border border-indigo-200 font-mono flex items-center gap-1.5">
              <FolderTree className="w-3.5 h-3.5 text-indigo-700" />
              Regulation R2024
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
              5 Units • 45 Total Hours
            </span>
          </div>
          <p className="text-xs text-slate-500 max-w-3xl leading-relaxed">
            Configure the modular multi-level knowledge hierarchy (Unit → Topic → Subtopic → Nested Level). Manage contact hours, cognitive Bloom’s taxonomy levels (K1–K6), and track AI suggestions.
          </p>
        </div>

        {/* Primary CTA: Build Topic Structure with NEURO AI */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {totalAiSuggestedCount > 0 && (
            <button
              type="button"
              onClick={handleAcceptAllAiStructure}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs border border-emerald-300 transition-all cursor-pointer shadow-2xs"
            >
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Accept AI Structure ({totalAiSuggestedCount})</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsAiModalOpen(true)}
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 hover:from-indigo-700 hover:to-purple-800 text-white font-black text-xs shadow-md transition-all cursor-pointer transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            <span>Build Topic Structure with NEURO AI</span>
          </button>
        </div>
      </div>

      {/* 2. SUMMARY METRICS BAR */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Hierarchy Nodes
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-slate-900">{totalTopicsCount} Topics</span>
            <span className="text-xs text-indigo-600 font-bold">Multi-tier</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Estimated Contact Hours
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-indigo-700">{totalCalculatedHours.toFixed(1)} hrs</span>
            <span className="text-xs text-slate-400 font-medium">of 45.0 required</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            AI Suggested
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-amber-600">{totalAiSuggestedCount}</span>
            <span className="text-xs text-amber-700 font-bold">Pending Approval</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Approved Topics
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-emerald-600">{totalApprovedCount}</span>
            <span className="text-xs text-emerald-700 font-bold">
              {Math.round((totalApprovedCount / Math.max(1, totalTopicsCount)) * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* 3. UNIT SELECTOR TABS & SEARCH BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
        {/* Unit Selector Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedUnitTab('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedUnitTab === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Units ({unitGroups.length})
          </button>
          {unitGroups.map((u) => {
            const isSelected = selectedUnitTab === u.unit;
            const count = countTopicsRecursive(u.topics);
            return (
              <button
                key={u.unit}
                type="button"
                onClick={() => setSelectedUnitTab(u.unit)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>Unit {u.unit}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-md ${
                    isSelected ? 'bg-indigo-800 text-indigo-100' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics or subtopics..."
            className="w-full text-xs pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800"
          />
        </div>
      </div>

      {/* 4. MAIN EDITABLE HIERARCHY CONTAINERS */}
      <div className="space-y-6">
        {displayedUnits.map((unitGroup) => {
          const unitTotalHours = calculateHoursRecursive(unitGroup.topics);
          const unitNodeCount = countTopicsRecursive(unitGroup.topics);
          const unitAiCount = countAiSuggestedRecursive(unitGroup.topics);

          return (
            <div
              key={unitGroup.unit}
              className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden transition-all"
            >
              {/* Unit Header Bar */}
              <div className="p-5 bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/30 text-indigo-200 font-mono font-black text-xs border border-indigo-400/30">
                      Unit {unitGroup.unit}
                    </span>
                    <span className="text-xs text-slate-300 font-semibold font-mono">
                      Target: {unitGroup.targetHours} Contact Hours
                    </span>
                    {unitGroup.coMapping.map((co) => (
                      <span
                        key={co}
                        className="px-2 py-0.5 rounded bg-white/10 text-white text-[10px] font-bold font-mono"
                      >
                        {co}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                    {unitGroup.unitTitle}
                  </h3>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
                  <div className="text-right hidden sm:block">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Allocated Hours
                    </span>
                    <span className="text-xs font-mono font-bold text-indigo-200">
                      {unitTotalHours.toFixed(1)} / {unitGroup.targetHours} hrs
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddRootTopic(unitGroup.unit)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer border border-white/20"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Topic</span>
                  </button>
                </div>
              </div>

              {/* Unit Hierarchy Tree Content */}
              <div className="p-5 space-y-3">
                {unitGroup.topics.length === 0 ? (
                  <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-3">
                    <p className="text-xs text-slate-500 font-medium">
                      No topics configured for Unit {unitGroup.unit} yet.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleAddRootTopic(unitGroup.unit)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add First Topic</span>
                    </button>
                  </div>
                ) : (
                  <TopicHierarchyTree
                    topics={unitGroup.topics}
                    depth={0}
                    isUnitRoot={true}
                    onAddSubtopic={handleAddSubtopic}
                    onEditTopic={handleEditTopic}
                    onDeleteTopic={handleDeleteTopic}
                    onMoveTopic={handleMoveTopic}
                    onQuickUpdateHours={handleQuickUpdateHours}
                    onQuickUpdateLevel={handleQuickUpdateLevel}
                    onAcceptTopic={handleAcceptTopic}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 5. FOOTER: Approve Topic Structure & Persistence */}
      <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
          <span>
            Curriculum Status: <strong>{isApprovedStructure ? 'Approved & Locked' : 'Draft In Review'}</strong>
          </span>
          <span className="text-slate-300">•</span>
          <span>Course: <strong>{course.code}</strong></span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => showToast('Topic structure draft auto-saved to cloud repository')}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
          >
            Save Draft
          </button>

          <button
            type="button"
            onClick={handleApproveFullStructure}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-black text-xs transition-all cursor-pointer shadow-md ${
              isApprovedStructure
                ? 'bg-emerald-600 text-white ring-2 ring-emerald-600 shadow-emerald-200'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            {isApprovedStructure ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Topic Structure Approved</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Approve Topic Structure</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 6. MODALS */}
      {modalState.isOpen && (
        <TopicEditModal
          isOpen={modalState.isOpen}
          onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
          onSave={handleSaveModal}
          initialData={modalState.initialData}
          parentTopicTitle={modalState.parentTopicTitle}
          targetUnit={modalState.targetUnit}
          isSubtopic={modalState.isSubtopic}
        />
      )}

      {isAiModalOpen && (
        <BuildTopicStructureModal
          isOpen={isAiModalOpen}
          onClose={() => setIsAiModalOpen(false)}
          onApplyGeneratedHierarchy={handleApplyAiGeneratedHierarchy}
          course={course}
        />
      )}

      {/* 7. TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-slideUp">
          <div className="px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold flex items-center gap-2.5 bg-slate-900 text-white border-slate-700">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
};

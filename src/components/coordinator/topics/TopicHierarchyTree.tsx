import React, { useState } from 'react';
import {
  GripVertical,
  Plus,
  Edit3,
  Trash2,
  ChevronRight,
  ChevronDown,
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowUp,
  ArrowDown,
  Layers,
  Check,
  X,
  FileText,
  Info,
  CornerDownRight
} from 'lucide-react';
import {
  TopicItem,
  BloomKnowledgeLevel,
  BLOOM_KNOWLEDGE_LEVELS,
  TopicStatus
} from '../topicTypes';

interface TopicHierarchyTreeProps {
  topics: TopicItem[];
  depth?: number;
  parentPath?: string;
  onAddSubtopic: (parentId: string, unit: number, parentTitle: string) => void;
  onEditTopic: (topic: TopicItem) => void;
  onDeleteTopic: (topicId: string) => void;
  onMoveTopic: (topicId: string, direction: 'up' | 'down') => void;
  onQuickUpdateHours: (topicId: string, hours: number) => void;
  onQuickUpdateLevel: (topicId: string, level: BloomKnowledgeLevel) => void;
  onAcceptTopic: (topicId: string) => void;
  onToggleExpand?: (topicId: string) => void;
  isUnitRoot?: boolean;
}

export const TopicHierarchyTree: React.FC<TopicHierarchyTreeProps> = ({
  topics,
  depth = 0,
  parentPath = '',
  onAddSubtopic,
  onEditTopic,
  onDeleteTopic,
  onMoveTopic,
  onQuickUpdateHours,
  onQuickUpdateLevel,
  onAcceptTopic,
}) => {
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>(() => {
    // Expand top 2 levels by default
    const map: Record<string, boolean> = {};
    const expandRec = (items: TopicItem[], d: number) => {
      items.forEach((item) => {
        map[item.id] = d < 2;
        if (item.children) expandRec(item.children, d + 1);
      });
    };
    expandRec(topics, depth);
    return map;
  });

  const [inlineEditingId, setInlineEditingId] = useState<string | null>(null);
  const [inlineTitle, setInlineTitle] = useState('');

  const toggleExpand = (id: string) => {
    setExpandedNodes((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleStartInlineEdit = (item: TopicItem) => {
    setInlineEditingId(item.id);
    setInlineTitle(item.title);
  };

  const handleSaveInlineEdit = (item: TopicItem) => {
    if (inlineTitle.trim()) {
      onEditTopic({
        ...item,
        title: inlineTitle.trim(),
        status: item.status === 'AI Suggested' ? 'Approved' : item.status,
      });
    }
    setInlineEditingId(null);
  };

  if (!topics || topics.length === 0) {
    return null;
  }

  return (
    <div className={`space-y-2 ${depth > 0 ? 'mt-2 pl-4 md:pl-6 border-l-2 border-slate-200/80' : ''}`}>
      {topics.map((item, index) => {
        const isExpanded = expandedNodes[item.id] ?? true;
        const hasChildren = item.children && item.children.length > 0;
        const bloomDef =
          BLOOM_KNOWLEDGE_LEVELS.find((b) => b.level === item.knowledgeLevel) ||
          BLOOM_KNOWLEDGE_LEVELS[1];
        const isAiSuggested = item.status === 'AI Suggested';
        const isFirst = index === 0;
        const isLast = index === topics.length - 1;

        return (
          <div
            key={item.id}
            className="group/topic transition-all duration-150"
          >
            {/* Topic Node Card */}
            <div
              className={`rounded-2xl border transition-all ${
                depth === 0
                  ? 'bg-white border-slate-200 shadow-2xs hover:border-indigo-300'
                  : depth === 1
                  ? 'bg-slate-50/90 border-slate-200/90 hover:border-slate-300'
                  : 'bg-white/80 border-slate-150 hover:border-slate-250'
              } ${isAiSuggested ? 'ring-1 ring-amber-300/80 bg-amber-50/20' : ''}`}
            >
              <div className="p-3 sm:p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                {/* Left: Drag Handle, Expand Toggle, Code, Title & Hierarchy Label */}
                <div className="flex items-start gap-2.5 flex-1 min-w-0">
                  {/* Visual Drag Handle (Lightweight prototype styling) */}
                  <div
                    className="mt-1 text-slate-300 group-hover/topic:text-slate-500 cursor-grab active:cursor-grabbing shrink-0"
                    title="Drag handle for visual hierarchy reordering"
                  >
                    <GripVertical className="w-4 h-4" />
                  </div>

                  {/* Expand / Collapse toggle for nodes with subtopics */}
                  {hasChildren ? (
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      className="mt-0.5 p-1 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer shrink-0"
                      title={isExpanded ? 'Collapse Subtopics' : 'Expand Subtopics'}
                    >
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-indigo-600 font-bold" />
                      )}
                    </button>
                  ) : (
                    <div className="w-6 shrink-0 flex items-center justify-center pt-1 text-slate-300">
                      {depth > 0 ? <CornerDownRight className="w-3.5 h-3.5 text-slate-400" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />}
                    </div>
                  )}

                  {/* Title & Hierarchy Indicators */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {/* Code Tag if available */}
                      {item.code && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white font-mono font-black text-[10px] tracking-tight">
                          {item.code}
                        </span>
                      )}

                      {/* Hierarchy Level Tag */}
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        {depth === 0 ? 'Main Topic' : depth === 1 ? 'Subtopic' : `Sub-Level ${depth + 1}`}
                      </span>

                      {/* AI Suggested Badge */}
                      {isAiSuggested && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-black border border-amber-200">
                          <Sparkles className="w-3 h-3 text-amber-600 animate-pulse" />
                          AI Suggested
                        </span>
                      )}

                      {/* Status badge if Approved or Draft */}
                      {item.status === 'Approved' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold border border-emerald-200">
                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                          Approved
                        </span>
                      )}
                      {item.status === 'Draft' && (
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                          Draft
                        </span>
                      )}

                      {item.coCode && (
                        <span className="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-mono text-[10px] font-bold border border-indigo-100">
                          {item.coCode}
                        </span>
                      )}
                    </div>

                    {/* Editable Title */}
                    {inlineEditingId === item.id ? (
                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="text"
                          value={inlineTitle}
                          onChange={(e) => setInlineTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveInlineEdit(item);
                            if (e.key === 'Escape') setInlineEditingId(null);
                          }}
                          className="flex-1 text-xs p-2 rounded-lg border border-indigo-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveInlineEdit(item)}
                          className="p-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer"
                          title="Save Title"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setInlineEditingId(null)}
                          className="p-2 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 transition-colors cursor-pointer"
                          title="Cancel"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div
                        onClick={() => handleStartInlineEdit(item)}
                        className="text-xs font-bold text-slate-900 hover:text-indigo-600 cursor-pointer transition-colors leading-snug py-0.5"
                        title="Click to rename"
                      >
                        {item.title}
                      </div>
                    )}

                    {/* Optional Description */}
                    {item.description && (
                      <p className="text-[11px] text-slate-500 font-normal leading-relaxed line-clamp-2 pt-0.5">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right: Quick Controls: Hours, Knowledge Level, Reorder, Add Subtopic, Actions */}
                <div className="flex flex-wrap items-center gap-2 shrink-0 self-end md:self-center pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                  {/* Estimated Hours Stepper / Quick Badge */}
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 text-[11px] font-bold font-mono">
                    <Clock className="w-3 h-3 text-slate-500" />
                    <span>{item.estimatedHours}h</span>
                    <div className="flex flex-col ml-1">
                      <button
                        type="button"
                        onClick={() => onQuickUpdateHours(item.id, item.estimatedHours + 0.25)}
                        className="text-[9px] text-slate-500 hover:text-indigo-600 font-black cursor-pointer leading-none"
                        title="Add 15 mins"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onQuickUpdateHours(
                            item.id,
                            Math.max(0.25, item.estimatedHours - 0.25)
                          )
                        }
                        className="text-[9px] text-slate-500 hover:text-indigo-600 font-black cursor-pointer leading-none"
                        title="Subtract 15 mins"
                      >
                        -
                      </button>
                    </div>
                  </div>

                  {/* Knowledge Level Selector Badge */}
                  <div className="relative group/bloom">
                    <button
                      type="button"
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-bold font-mono border transition-all cursor-pointer flex items-center gap-1.5 ${bloomDef.bg} ${bloomDef.color} ${bloomDef.border}`}
                      title={`Knowledge Level: ${item.knowledgeLevel}\n${bloomDef.description}\nClick to change level`}
                    >
                      <span>{bloomDef.shortCode}</span>
                      <span className="text-[10px] hidden sm:inline">{item.knowledgeLevel.split(' ')[1]}</span>
                    </button>

                    {/* Quick Bloom Dropdown on hover/focus */}
                    <div className="absolute right-0 top-full mt-1 w-44 bg-white rounded-2xl shadow-xl border border-slate-200 p-1.5 z-40 hidden group-hover/bloom:block space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1 block">
                        Bloom's Level
                      </span>
                      {BLOOM_KNOWLEDGE_LEVELS.map((b) => (
                        <button
                          key={b.level}
                          type="button"
                          onClick={() => onQuickUpdateLevel(item.id, b.level)}
                          className={`w-full text-left px-2 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors cursor-pointer ${
                            item.knowledgeLevel === b.level
                              ? 'bg-indigo-50 font-bold text-indigo-700'
                              : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <span className="font-mono font-bold">{b.shortCode}</span>
                          <span className="text-[11px]">{b.level.split(' ')[1]}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Reorder Buttons (Move Up / Move Down) */}
                  <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      disabled={isFirst}
                      onClick={() => onMoveTopic(item.id, 'up')}
                      className="p-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-white disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      disabled={isLast}
                      onClick={() => onMoveTopic(item.id, 'down')}
                      className="p-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-white disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Accept AI Item Button (if AI Suggested) */}
                  {isAiSuggested && (
                    <button
                      type="button"
                      onClick={() => onAcceptTopic(item.id)}
                      className="p-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 transition-colors cursor-pointer flex items-center gap-1"
                      title="Accept this AI suggestion into approved syllabus"
                    >
                      <Check className="w-3 h-3" />
                      <span className="text-[10px] hidden sm:inline">Accept</span>
                    </button>
                  )}

                  {/* Add Subtopic Button */}
                  <button
                    type="button"
                    onClick={() => onAddSubtopic(item.id, item.unit, item.title)}
                    className="p-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200 transition-colors cursor-pointer flex items-center gap-1"
                    title={`Add nested subtopic under "${item.title}"`}
                  >
                    <Plus className="w-3 h-3" />
                    <span className="text-[10px] hidden sm:inline">Subtopic</span>
                  </button>

                  {/* Edit Topic Modal trigger */}
                  <button
                    type="button"
                    onClick={() => onEditTopic(item)}
                    className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                    title="Edit Topic Details & Scope"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>

                  {/* Delete Draft / Topic */}
                  <button
                    type="button"
                    onClick={() => onDeleteTopic(item.id)}
                    className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    title="Delete this topic item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Recursive Children (Unlimited visible parent-child hierarchy) */}
            {hasChildren && isExpanded && (
              <TopicHierarchyTree
                topics={item.children || []}
                depth={depth + 1}
                parentPath={`${parentPath ? parentPath + ' > ' : ''}${item.title}`}
                onAddSubtopic={onAddSubtopic}
                onEditTopic={onEditTopic}
                onDeleteTopic={onDeleteTopic}
                onMoveTopic={onMoveTopic}
                onQuickUpdateHours={onQuickUpdateHours}
                onQuickUpdateLevel={onQuickUpdateLevel}
                onAcceptTopic={onAcceptTopic}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

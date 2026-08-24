import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Edit2,
  Save,
  X,
  Plus,
  Trash2,
  Copy,
  Archive,
  ArrowUp,
  ArrowDown,
  Sparkles,
  ExternalLink,
  ChevronRight,
  BookOpen,
  HelpCircle,
  MoreVertical,
  Check,
  AlertCircle
} from 'lucide-react';
import {
  LessonPlanEntry,
  LessonPlanStatus,
  SessionType,
  TEXTBOOK_OPTIONS,
  REFERENCE_BOOK_OPTIONS,
  APPROVED_PEDAGOGY_OPTIONS
} from '../lessonPlanTypes';
import { BLOOM_KNOWLEDGE_LEVELS, BloomKnowledgeLevel } from '../topicTypes';

interface LessonPlanTableProps {
  entries: LessonPlanEntry[];
  onUpdateEntry: (updated: LessonPlanEntry) => void;
  onDeleteEntry: (id: string) => void;
  onDuplicateEntry: (entry: LessonPlanEntry) => void;
  onOpenDetailedEdit: (entry: LessonPlanEntry) => void;
  onMoveEntry: (index: number, direction: 'up' | 'down') => void;
  isLocked?: boolean;
}

export const LessonPlanTable: React.FC<LessonPlanTableProps> = ({
  entries,
  onUpdateEntry,
  onDeleteEntry,
  onDuplicateEntry,
  onOpenDetailedEdit,
  onMoveEntry,
  isLocked = false,
}) => {
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<LessonPlanEntry | null>(null);

  const startInlineEdit = (entry: LessonPlanEntry) => {
    setEditingRowId(entry.id);
    setEditFormData({ ...entry });
  };

  const cancelInlineEdit = () => {
    setEditingRowId(null);
    setEditFormData(null);
  };

  const saveInlineEdit = () => {
    if (editFormData) {
      onUpdateEntry(editFormData);
      setEditingRowId(null);
      setEditFormData(null);
    }
  };

  const handleQuickStatusChange = (entry: LessonPlanEntry, newStatus: LessonPlanStatus) => {
    onUpdateEntry({ ...entry, status: newStatus });
  };

  const getBloomBadge = (levelStr: string) => {
    const level = BLOOM_KNOWLEDGE_LEVELS.find((l) => l.level === levelStr || l.shortCode === levelStr.slice(0, 2));
    if (!level) {
      return (
        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-[11px] font-bold border border-slate-200">
          {levelStr}
        </span>
      );
    }
    return (
      <span className={`px-2 py-0.5 rounded-md ${level.bg} ${level.color} font-mono text-[11px] font-bold border ${level.border}`}>
        {level.shortCode}
      </span>
    );
  };

  const getStatusBadge = (status: LessonPlanStatus) => {
    switch (status) {
      case 'Approved':
        return (
          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold flex items-center gap-1 w-fit">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Approved
          </span>
        );
      case 'Reviewed':
        return (
          <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold flex items-center gap-1 w-fit">
            <Clock className="w-3 h-3 text-amber-600" />
            Reviewed
          </span>
        );
      case 'Archived':
        return (
          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 text-[10px] font-bold flex items-center gap-1 w-fit">
            <Archive className="w-3 h-3 text-slate-500" />
            Archived
          </span>
        );
      case 'Draft':
      default:
        return (
          <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-[10px] font-bold flex items-center gap-1 w-fit">
            <Clock className="w-3 h-3 text-blue-500" />
            Draft
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50/90 text-slate-700 border-b border-slate-200 font-bold">
              <th className="p-3 font-mono uppercase text-[10px] w-12 text-center">Seq</th>
              <th className="p-3 uppercase text-[10px] min-w-[260px]">Unit / Topic & Focus</th>
              <th className="p-3 uppercase text-[10px] w-24">Knowledge</th>
              <th className="p-3 uppercase text-[10px] min-w-[180px]">Textbook</th>
              <th className="p-3 uppercase text-[10px] min-w-[180px]">Reference Book</th>
              <th className="p-3 uppercase text-[10px] w-20 text-center">Hours</th>
              <th className="p-3 uppercase text-[10px] min-w-[180px]">Pedagogy</th>
              <th className="p-3 uppercase text-[10px] w-28">Status</th>
              <th className="p-3 uppercase text-[10px] w-28 text-right pr-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {entries.map((entry, index) => {
              const isEditing = editingRowId === entry.id;

              if (isEditing && editFormData) {
                return (
                  <tr key={entry.id} className="bg-indigo-50/40 border-y-2 border-indigo-500">
                    {/* Seq */}
                    <td className="p-2 text-center align-top pt-3">
                      <input
                        type="number"
                        min="1"
                        value={editFormData.sequence}
                        onChange={(e) =>
                          setEditFormData({ ...editFormData, sequence: parseInt(e.target.value, 10) || 1 })
                        }
                        className="w-10 px-1 py-1 text-center font-mono font-bold bg-white border border-indigo-300 rounded text-xs"
                      />
                    </td>

                    {/* Unit / Topic */}
                    <td className="p-2 space-y-1.5 align-top">
                      <div className="flex items-center gap-1.5">
                        <select
                          value={editFormData.unit}
                          onChange={(e) =>
                            setEditFormData({ ...editFormData, unit: parseInt(e.target.value, 10) || 1 })
                          }
                          className="px-2 py-1 bg-white border border-indigo-300 rounded text-xs font-bold"
                        >
                          <option value={1}>Unit 1</option>
                          <option value={2}>Unit 2</option>
                          <option value={3}>Unit 3</option>
                          <option value={4}>Unit 4</option>
                          <option value={5}>Unit 5</option>
                        </select>
                        <input
                          type="text"
                          value={editFormData.topicCode}
                          placeholder="Code (e.g. 1.2)"
                          onChange={(e) => setEditFormData({ ...editFormData, topicCode: e.target.value })}
                          className="w-20 px-2 py-1 bg-white border border-indigo-300 rounded text-xs font-mono font-bold"
                        />
                        <select
                          value={editFormData.sessionType}
                          onChange={(e) =>
                            setEditFormData({ ...editFormData, sessionType: e.target.value as SessionType })
                          }
                          className="px-2 py-1 bg-white border border-indigo-300 rounded text-xs font-medium"
                        >
                          <option value="Theory">Theory</option>
                          <option value="Lab">Lab</option>
                          <option value="Tutorial">Tutorial</option>
                        </select>
                      </div>
                      <input
                        type="text"
                        value={editFormData.topicTitle}
                        placeholder="Topic Title"
                        onChange={(e) => setEditFormData({ ...editFormData, topicTitle: e.target.value })}
                        className="w-full px-2.5 py-1 bg-white border border-indigo-300 rounded text-xs font-bold text-slate-900"
                      />
                      <input
                        type="text"
                        value={editFormData.subtopicDetail || ''}
                        placeholder="Detailed focus / syllabus topics"
                        onChange={(e) => setEditFormData({ ...editFormData, subtopicDetail: e.target.value })}
                        className="w-full px-2.5 py-1 bg-white border border-slate-200 rounded text-[11px] text-slate-600"
                      />
                    </td>

                    {/* Knowledge Level */}
                    <td className="p-2 align-top pt-3">
                      <select
                        value={editFormData.knowledgeLevel}
                        onChange={(e) =>
                          setEditFormData({
                            ...editFormData,
                            knowledgeLevel: e.target.value as BloomKnowledgeLevel,
                          })
                        }
                        className="w-full px-2 py-1 bg-white border border-indigo-300 rounded text-xs font-bold font-mono"
                      >
                        {BLOOM_KNOWLEDGE_LEVELS.map((k) => (
                          <option key={k.level} value={k.level}>
                            {k.shortCode} — {k.level.split(' ')[1]}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Textbook */}
                    <td className="p-2 align-top pt-3">
                      <input
                        type="text"
                        list="textbook-list"
                        value={editFormData.textbookRef}
                        onChange={(e) => setEditFormData({ ...editFormData, textbookRef: e.target.value })}
                        placeholder="Textbook citation"
                        className="w-full px-2 py-1 bg-white border border-indigo-300 rounded text-xs"
                      />
                      <datalist id="textbook-list">
                        {TEXTBOOK_OPTIONS.map((t) => (
                          <option key={t} value={t} />
                        ))}
                      </datalist>
                    </td>

                    {/* Reference Book */}
                    <td className="p-2 align-top pt-3">
                      <input
                        type="text"
                        list="refbook-list"
                        value={editFormData.referenceBookRef}
                        onChange={(e) => setEditFormData({ ...editFormData, referenceBookRef: e.target.value })}
                        placeholder="Reference book citation"
                        className="w-full px-2 py-1 bg-white border border-indigo-300 rounded text-xs"
                      />
                      <datalist id="refbook-list">
                        {REFERENCE_BOOK_OPTIONS.map((r) => (
                          <option key={r} value={r} />
                        ))}
                      </datalist>
                    </td>

                    {/* Hours */}
                    <td className="p-2 align-top pt-3 text-center">
                      <input
                        type="number"
                        step="0.25"
                        min="0.25"
                        max="6"
                        value={editFormData.hours}
                        onChange={(e) =>
                          setEditFormData({
                            ...editFormData,
                            hours: parseFloat(e.target.value) || 1.0,
                          })
                        }
                        className="w-14 px-1 py-1 text-center font-mono font-bold bg-white border border-indigo-300 rounded text-xs"
                      />
                    </td>

                    {/* Pedagogy */}
                    <td className="p-2 align-top pt-3">
                      <select
                        value={editFormData.pedagogy}
                        onChange={(e) => setEditFormData({ ...editFormData, pedagogy: e.target.value })}
                        className="w-full px-2 py-1 bg-white border border-indigo-300 rounded text-xs font-medium"
                      >
                        {APPROVED_PEDAGOGY_OPTIONS.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Status */}
                    <td className="p-2 align-top pt-3">
                      <select
                        value={editFormData.status}
                        onChange={(e) =>
                          setEditFormData({
                            ...editFormData,
                            status: e.target.value as LessonPlanStatus,
                          })
                        }
                        className="w-full px-2 py-1 bg-white border border-indigo-300 rounded text-xs font-bold"
                      >
                        <option value="Draft">Draft</option>
                        <option value="Reviewed">Reviewed</option>
                        <option value="Approved">Approved</option>
                        <option value="Archived">Archived</option>
                      </select>
                    </td>

                    {/* Actions */}
                    <td className="p-2 align-top pt-3 text-right pr-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={saveInlineEdit}
                          className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors cursor-pointer"
                          title="Save Changes"
                        >
                          <Save className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={cancelInlineEdit}
                          className="p-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold transition-colors cursor-pointer"
                          title="Cancel"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              }

              // Normal Render Row
              return (
                <tr
                  key={entry.id}
                  className={`hover:bg-slate-50/80 transition-colors group ${
                    entry.status === 'Archived' ? 'opacity-60 bg-slate-50/40' : ''
                  }`}
                >
                  {/* Sequence */}
                  <td className="p-3 text-center align-top">
                    <span className="font-mono font-black text-slate-800 text-xs px-2 py-1 rounded bg-slate-100 block">
                      {entry.sequence}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono mt-0.5 block">
                      {entry.sessionType === 'Lab' ? 'LAB' : 'LEC'}
                    </span>
                  </td>

                  {/* Unit / Topic & Focus */}
                  <td className="p-3 align-top space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-mono font-bold text-[10px] border border-indigo-200">
                        Unit {entry.unit}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono font-bold text-[10px]">
                        {entry.topicCode}
                      </span>
                      {entry.isAiGenerated && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[9px] font-bold border border-purple-200">
                          <Sparkles className="w-2.5 h-2.5 text-purple-500" />
                          NEURO AI
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenDetailedEdit(entry)}
                      className="text-left font-bold text-slate-900 hover:text-indigo-600 transition-colors block text-xs cursor-pointer"
                    >
                      {entry.topicTitle}
                    </button>

                    {entry.subtopicDetail && (
                      <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                        {entry.subtopicDetail}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-400 font-mono pt-0.5">
                      <span>Mapped: <strong>{entry.coCode}</strong></span>
                      {entry.plannedDate && (
                        <>
                          <span>•</span>
                          <span>Target: {entry.plannedDate}</span>
                        </>
                      )}
                      {entry.facultyName && (
                        <>
                          <span>•</span>
                          <span>Faculty: {entry.facultyName}</span>
                        </>
                      )}
                    </div>
                  </td>

                  {/* Knowledge Level */}
                  <td className="p-3 align-top pt-3.5">
                    {getBloomBadge(entry.knowledgeLevel)}
                  </td>

                  {/* Textbook */}
                  <td className="p-3 align-top">
                    <div className="text-xs text-slate-800 font-medium leading-relaxed bg-slate-50/60 p-1.5 rounded-lg border border-slate-200/60">
                      <span className="font-semibold text-slate-900 block truncate" title={entry.textbookRef}>
                        {entry.textbookRef}
                      </span>
                    </div>
                  </td>

                  {/* Reference Book */}
                  <td className="p-3 align-top">
                    <div className="text-xs text-slate-600 leading-relaxed bg-slate-50/60 p-1.5 rounded-lg border border-slate-200/60">
                      <span className="block truncate text-slate-700" title={entry.referenceBookRef}>
                        {entry.referenceBookRef}
                      </span>
                    </div>
                  </td>

                  {/* Hours */}
                  <td className="p-3 align-top text-center pt-3.5">
                    <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-800 font-mono font-bold text-xs inline-block">
                      {entry.hours.toFixed(1)} h
                    </span>
                  </td>

                  {/* Pedagogy */}
                  <td className="p-3 align-top space-y-1">
                    <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-800 font-bold text-[11px] border border-purple-200 inline-block">
                      {entry.pedagogy}
                    </span>
                    {entry.ictTool && (
                      <span className="text-[10px] text-slate-500 font-mono block truncate" title={entry.ictTool}>
                        Tool: {entry.ictTool}
                      </span>
                    )}
                  </td>

                  {/* Status */}
                  <td className="p-3 align-top pt-3.5">
                    <div className="relative group/status">
                      {getStatusBadge(entry.status)}

                      {/* Quick status dropdown on click/hover if not locked */}
                      {!isLocked && (
                        <div className="hidden group-hover/status:flex absolute left-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-lg p-1 z-30 flex-col gap-1 w-28">
                          <button
                            type="button"
                            onClick={() => handleQuickStatusChange(entry, 'Draft')}
                            className="px-2 py-1 text-left text-[10px] font-bold text-blue-700 hover:bg-blue-50 rounded cursor-pointer"
                          >
                            Set Draft
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickStatusChange(entry, 'Reviewed')}
                            className="px-2 py-1 text-left text-[10px] font-bold text-amber-700 hover:bg-amber-50 rounded cursor-pointer"
                          >
                            Set Reviewed
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickStatusChange(entry, 'Approved')}
                            className="px-2 py-1 text-left text-[10px] font-bold text-emerald-700 hover:bg-emerald-50 rounded cursor-pointer"
                          >
                            Set Approved
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickStatusChange(entry, 'Archived')}
                            className="px-2 py-1 text-left text-[10px] font-bold text-slate-600 hover:bg-slate-100 rounded cursor-pointer"
                          >
                            Set Archived
                          </button>
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="p-3 align-top pt-3 text-right pr-3">
                    <div className="flex items-center justify-end gap-1">
                      {/* Inline Edit */}
                      <button
                        type="button"
                        onClick={() => startInlineEdit(entry)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer"
                        title="Inline Quick Edit"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      {/* Move Up */}
                      <button
                        type="button"
                        onClick={() => onMoveEntry(index, 'up')}
                        disabled={index === 0}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
                        title="Move Up"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>

                      {/* Move Down */}
                      <button
                        type="button"
                        onClick={() => onMoveEntry(index, 'down')}
                        disabled={index === entries.length - 1}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
                        title="Move Down"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>

                      {/* Duplicate */}
                      <button
                        type="button"
                        onClick={() => onDuplicateEntry(entry)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                        title="Duplicate Row"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>

                      {/* Delete */}
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(entry.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Delete Session"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

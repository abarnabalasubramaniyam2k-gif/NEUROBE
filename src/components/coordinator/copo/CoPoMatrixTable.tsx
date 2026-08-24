import React from 'react';
import { Sparkles, CheckCircle2, Edit3, XCircle, HelpCircle, ChevronRight } from 'lucide-react';
import { CoPoMappingItem, ProgramOutcomeDef, CourseOutcomeDef, PO_VERSION_INFO } from '../copoTypes';

interface CoPoMatrixTableProps {
  courseOutcomes: CourseOutcomeDef[];
  programOutcomes: ProgramOutcomeDef[];
  matrixCells: CoPoMappingItem[];
  selectedCell: CoPoMappingItem | null;
  onSelectCell: (coCode: string, poCode: string) => void;
  onQuickCycleCell: (coCode: string, poCode: string, e: React.MouseEvent) => void;
}

export const CoPoMatrixTable: React.FC<CoPoMatrixTableProps> = ({
  courseOutcomes,
  programOutcomes,
  matrixCells,
  selectedCell,
  onSelectCell,
  onQuickCycleCell,
}) => {
  // Separate core POs (PO1-PO12) and PSOs (PSO1-PSO2)
  const corePos = programOutcomes.filter((p) => p.code.startsWith('PO'));
  const psos = programOutcomes.filter((p) => p.code.startsWith('PSO'));

  // Calculate column averages
  const calculateColumnAvg = (poCode: string) => {
    let sum = 0;
    let count = 0;
    courseOutcomes.forEach((co) => {
      const cell = matrixCells.find((c) => c.coCode === co.code && c.poCode === poCode);
      if (cell && cell.level > 0) {
        sum += cell.level;
        count++;
      }
    });
    return count > 0 ? (sum / count).toFixed(2) : '—';
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
      {/* Table Top Toolbar */}
      <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              Direct Articulation Matrix
            </span>
            <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <span>Course Outcomes (CO1–CO{courseOutcomes.length}) ↔ Program Outcomes (PO1–PO12)</span>
            </h3>
          </div>
          <span className="px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200">
            {PO_VERSION_INFO.version}
          </span>
        </div>

        {/* Legend / Strength Guide */}
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600">
          <span className="font-bold text-slate-400 text-[11px] uppercase tracking-wider mr-1">
            Mapping Scale:
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-bold text-[11px] border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            3 = Substantial
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 font-bold text-[11px] border border-indigo-200">
            <span className="w-2 h-2 rounded-full bg-indigo-600" />
            2 = Moderate
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 font-bold text-[11px] border border-blue-200">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            1 = Slight
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 font-bold text-[11px] border border-amber-200">
            <Sparkles className="w-2.5 h-2.5 text-amber-600" />
            AI Suggested
          </span>
        </div>
      </div>

      {/* Responsive Matrix Grid */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-center border-collapse">
          <thead>
            <tr className="bg-slate-100/80 text-slate-700 border-b border-slate-200 font-bold text-[11px]">
              <th className="p-3 text-left font-black uppercase text-[10px] tracking-wider text-slate-500 min-w-[130px]">
                Course Outcome
              </th>
              {corePos.map((po) => (
                <th
                  key={po.code}
                  className="p-2 text-slate-700 font-bold text-[11px] hover:bg-slate-200/60 transition-colors cursor-help min-w-[42px]"
                  title={`${po.code}: ${po.name}\n${po.description}`}
                >
                  <div className="font-mono font-black">{po.code}</div>
                  <div className="text-[9px] text-slate-400 font-normal truncate max-w-[48px] mx-auto">
                    {po.shortName.split(' ')[0]}
                  </div>
                </th>
              ))}
              {psos.map((pso) => (
                <th
                  key={pso.code}
                  className="p-2 text-indigo-900 bg-indigo-50/70 font-bold text-[11px] hover:bg-indigo-100/70 transition-colors cursor-help min-w-[46px] border-l border-indigo-100"
                  title={`${pso.code}: ${pso.name}\n${pso.description}`}
                >
                  <div className="font-mono font-black text-indigo-800">{pso.code}</div>
                  <div className="text-[9px] text-indigo-500 font-normal truncate max-w-[48px] mx-auto">
                    {pso.shortName.split(' ')[0]}
                  </div>
                </th>
              ))}
              <th className="p-2.5 font-bold text-[11px] text-slate-900 bg-slate-100 border-l border-slate-200 min-w-[55px]">
                Row Avg
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {courseOutcomes.map((co) => {
              let rowSum = 0;
              let rowCount = 0;

              return (
                <tr key={co.code} className="hover:bg-slate-50/70 transition-colors">
                  {/* CO Header Column */}
                  <td className="p-3 text-left">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-slate-900 text-white font-mono font-black text-xs">
                        {co.code}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-purple-50 text-purple-700 font-mono text-[10px] font-bold border border-purple-100">
                        {co.bloomsLevel.split(' ')[0]}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-500 line-clamp-1 mt-1 font-normal max-w-[180px]" title={co.statement}>
                      {co.statement}
                    </div>
                  </td>

                  {/* Core POs (PO1 to PO12) */}
                  {corePos.map((po) => {
                    const cell = matrixCells.find((c) => c.coCode === co.code && c.poCode === po.code);
                    const lvl = cell ? cell.level : 0;
                    const isAi = cell?.status === 'AI Suggested';
                    const isApproved = cell?.status === 'Approved';
                    const isSelected = selectedCell?.coCode === co.code && selectedCell?.poCode === po.code;

                    if (lvl > 0) {
                      rowSum += lvl;
                      rowCount++;
                    }

                    return (
                      <td key={po.code} className="p-1.5 align-middle">
                        <button
                          type="button"
                          onClick={() => onSelectCell(co.code, po.code)}
                          onContextMenu={(e) => onQuickCycleCell(co.code, po.code, e)}
                          title={`${co.code} ↔ ${po.code} (Strength: ${lvl > 0 ? lvl : 'None'})\nClick to view AI rationale drawer`}
                          className={`w-8 h-8 rounded-xl font-mono font-black text-xs flex items-center justify-center mx-auto transition-all cursor-pointer relative group ${
                            isSelected
                              ? 'ring-2 ring-indigo-600 ring-offset-1 scale-105 shadow-md z-10'
                              : 'hover:scale-105'
                          } ${
                            lvl === 3
                              ? 'bg-emerald-600 text-white shadow-2xs'
                              : lvl === 2
                              ? 'bg-indigo-600 text-white shadow-2xs'
                              : lvl === 1
                              ? 'bg-blue-500 text-white shadow-2xs'
                              : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                          } ${isAi ? 'ring-2 ring-amber-400 ring-offset-1' : ''}`}
                        >
                          {lvl > 0 ? lvl : '—'}
                          {isAi && (
                            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 border border-white" />
                          )}
                        </button>
                      </td>
                    );
                  })}

                  {/* Program Specific Outcomes (PSO1 & PSO2) */}
                  {psos.map((pso) => {
                    const cell = matrixCells.find((c) => c.coCode === co.code && c.poCode === pso.code);
                    const lvl = cell ? cell.level : 0;
                    const isAi = cell?.status === 'AI Suggested';
                    const isSelected = selectedCell?.coCode === co.code && selectedCell?.poCode === pso.code;

                    if (lvl > 0) {
                      rowSum += lvl;
                      rowCount++;
                    }

                    return (
                      <td key={pso.code} className="p-1.5 align-middle bg-indigo-50/30 border-l border-indigo-100/50">
                        <button
                          type="button"
                          onClick={() => onSelectCell(co.code, pso.code)}
                          onContextMenu={(e) => onQuickCycleCell(co.code, pso.code, e)}
                          title={`${co.code} ↔ ${pso.code} (Strength: ${lvl > 0 ? lvl : 'None'})\nClick to view AI rationale drawer`}
                          className={`w-8 h-8 rounded-xl font-mono font-black text-xs flex items-center justify-center mx-auto transition-all cursor-pointer relative group ${
                            isSelected
                              ? 'ring-2 ring-indigo-600 ring-offset-1 scale-105 shadow-md z-10'
                              : 'hover:scale-105'
                          } ${
                            lvl === 3
                              ? 'bg-emerald-600 text-white shadow-2xs'
                              : lvl === 2
                              ? 'bg-indigo-600 text-white shadow-2xs'
                              : lvl === 1
                              ? 'bg-blue-500 text-white shadow-2xs'
                              : 'bg-indigo-100/50 text-indigo-300 hover:bg-indigo-100'
                          } ${isAi ? 'ring-2 ring-amber-400 ring-offset-1' : ''}`}
                        >
                          {lvl > 0 ? lvl : '—'}
                          {isAi && (
                            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 border border-white" />
                          )}
                        </button>
                      </td>
                    );
                  })}

                  {/* Row Average */}
                  <td className="p-2.5 font-mono font-black text-slate-900 bg-slate-50 border-l border-slate-200">
                    {rowCount > 0 ? (rowSum / rowCount).toFixed(2) : '—'}
                  </td>
                </tr>
              );
            })}

            {/* Bottom Column Average Row */}
            <tr className="bg-slate-100/80 font-bold border-t-2 border-slate-300 text-slate-800">
              <td className="p-3 text-left font-black uppercase text-[10px] tracking-wider text-slate-700">
                PO Target Average
              </td>
              {corePos.map((po) => (
                <td key={po.code} className="p-2 font-mono font-black text-xs text-slate-800">
                  {calculateColumnAvg(po.code)}
                </td>
              ))}
              {psos.map((pso) => (
                <td key={pso.code} className="p-2 font-mono font-black text-xs text-indigo-900 bg-indigo-100/50 border-l border-indigo-200">
                  {calculateColumnAvg(pso.code)}
                </td>
              ))}
              <td className="p-2.5 font-mono font-black text-xs text-indigo-950 bg-indigo-100 border-l border-slate-300">
                {(() => {
                  let totalSum = 0;
                  let totalCount = 0;
                  matrixCells.forEach((c) => {
                    if (c.level > 0) {
                      totalSum += c.level;
                      totalCount++;
                    }
                  });
                  return totalCount > 0 ? (totalSum / totalCount).toFixed(2) : '—';
                })()}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import {
  X,
  History,
  GitCompare,
  CheckCircle2,
  Clock,
  ArrowRight,
  RotateCcw,
  Sparkles,
  User,
  FileText,
  Layers,
  ChevronRight
} from 'lucide-react';
import { LearningMaterialDocument, MaterialVersion } from './learningMaterialTypes';

interface VersionHistoryModalProps {
  material: LearningMaterialDocument;
  onClose: () => void;
  onRestoreVersion: (version: MaterialVersion) => void;
}

export const VersionHistoryModal: React.FC<VersionHistoryModalProps> = ({
  material,
  onClose,
  onRestoreVersion,
}) => {
  const versions = material.versions || [];
  const [selectedVersionLeft, setSelectedVersionLeft] = useState<string>(
    versions.length > 1 ? versions[versions.length - 2]?.versionNumber : versions[0]?.versionNumber || 'v1.0'
  );
  const [selectedVersionRight, setSelectedVersionRight] = useState<string>(
    material.currentVersion || versions[versions.length - 1]?.versionNumber || 'v1.0'
  );
  const [isDiffMode, setIsDiffMode] = useState<boolean>(true);

  const leftVer = versions.find((v) => v.versionNumber === selectedVersionLeft) || versions[0];
  const rightVer =
    versions.find((v) => v.versionNumber === selectedVersionRight) ||
    {
      versionNumber: material.currentVersion,
      createdAt: material.generatedAt,
      createdBy: material.author,
      status: material.status,
      changelog: 'Current working revision',
      wordCount: material.contentMarkdown.split(/\s+/).length,
      isAiGenerated: material.isAiGenerated,
      contentMarkdown: material.contentMarkdown,
    };

  const getLeftContent = () => leftVer?.contentMarkdown || material.contentMarkdown;
  const getRightContent = () => rightVer?.contentMarkdown || material.contentMarkdown;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-6xl max-h-[90vh] flex flex-col overflow-hidden text-xs">
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <History className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-black text-white">Version History & Comparison</h3>
                <span className="px-2 py-0.5 rounded-full bg-indigo-900 text-indigo-200 font-mono text-[10px] font-bold">
                  {material.topicCode}
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                Track chronological revisions, compare changes side-by-side, and restore past baselines safely.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDiffMode(!isDiffMode)}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 border transition-colors cursor-pointer ${
                isDiffMode
                  ? 'bg-indigo-600 border-indigo-400 text-white'
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>{isDiffMode ? 'Side-by-Side Diff Active' : 'Show Diff Comparison'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 overflow-hidden">
          {/* Left Column: Version Logs Timeline (4 cols) */}
          <div className="lg:col-span-4 p-4 bg-slate-50 overflow-y-auto space-y-3 max-h-[400px] lg:max-h-[680px]">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 font-mono block mb-2">
              Revision Log ({versions.length} versions)
            </span>

            {versions.map((ver, idx) => {
              const isCurrent = ver.versionNumber === material.currentVersion;
              return (
                <div
                  key={ver.versionNumber}
                  className={`p-3 rounded-xl border transition-all text-xs space-y-1.5 ${
                    isCurrent
                      ? 'bg-indigo-50/70 border-indigo-300 ring-1 ring-indigo-400 shadow-2xs'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono font-black text-indigo-950 text-xs">
                        {ver.versionNumber}
                      </span>
                      {isCurrent && (
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-indigo-600 text-white">
                          Current Live
                        </span>
                      )}
                      <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-slate-100 text-slate-600">
                        {ver.status}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {new Date(ver.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-700 font-medium leading-relaxed">
                    {ver.changelog || 'Automated synthesis & curricular alignment.'}
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-100">
                    <span className="flex items-center gap-1">
                      {ver.isAiGenerated ? (
                        <Sparkles className="w-3 h-3 text-indigo-500" />
                      ) : (
                        <User className="w-3 h-3 text-slate-400" />
                      )}
                      {ver.createdBy}
                    </span>
                    <span>{ver.wordCount} words</span>
                  </div>

                  {/* Actions for this version */}
                  <div className="flex items-center gap-1.5 pt-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedVersionLeft(ver.versionNumber);
                        setIsDiffMode(true);
                      }}
                      className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <span>Compare as Left</span>
                    </button>

                    {!isCurrent && (
                      <button
                        type="button"
                        onClick={() => onRestoreVersion(ver)}
                        className="px-2 py-1 bg-indigo-100 hover:bg-indigo-200 text-indigo-800 rounded text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Restore This Version</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Side-by-Side Comparison Panels (8 cols) */}
          <div className="lg:col-span-8 flex flex-col h-[400px] lg:h-[680px] bg-white overflow-hidden">
            {/* Version Selectors Bar */}
            <div className="p-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-4 text-xs font-mono">
              <div className="flex items-center gap-2 flex-1">
                <span className="font-bold text-slate-600 text-[10px]">Left Baseline:</span>
                <select
                  value={selectedVersionLeft}
                  onChange={(e) => setSelectedVersionLeft(e.target.value)}
                  className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold font-mono"
                >
                  {versions.map((v) => (
                    <option key={v.versionNumber} value={v.versionNumber}>
                      {v.versionNumber} ({v.status})
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-1 rounded-full bg-slate-200 text-slate-600">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>

              <div className="flex items-center gap-2 flex-1 justify-end">
                <span className="font-bold text-slate-600 text-[10px]">Right Comparison:</span>
                <select
                  value={selectedVersionRight}
                  onChange={(e) => setSelectedVersionRight(e.target.value)}
                  className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold font-mono"
                >
                  {versions.map((v) => (
                    <option key={v.versionNumber} value={v.versionNumber}>
                      {v.versionNumber} ({v.status})
                    </option>
                  ))}
                  <option value={material.currentVersion}>
                    {material.currentVersion} (Current Working)
                  </option>
                </select>
              </div>
            </div>

            {/* Split Comparison Viewer */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 overflow-hidden">
              {/* Left Panel */}
              <div className="flex flex-col h-full overflow-hidden bg-slate-50/50">
                <div className="px-3 py-1.5 bg-slate-100 border-b border-slate-200 font-mono text-[10px] text-slate-600 flex items-center justify-between">
                  <span className="font-bold text-indigo-900">{selectedVersionLeft} Content</span>
                  <span>{leftVer?.status}</span>
                </div>
                <div className="flex-1 p-4 overflow-y-auto prose prose-slate max-w-none text-xs leading-relaxed">
                  <ReactMarkdown>{getLeftContent()}</ReactMarkdown>
                </div>
              </div>

              {/* Right Panel */}
              <div className="flex flex-col h-full overflow-hidden bg-white">
                <div className="px-3 py-1.5 bg-indigo-50 border-b border-indigo-100 font-mono text-[10px] text-indigo-900 flex items-center justify-between">
                  <span className="font-bold text-indigo-900">{selectedVersionRight} Content</span>
                  <span>{rightVer?.status}</span>
                </div>
                <div className="flex-1 p-4 overflow-y-auto prose prose-slate max-w-none text-xs leading-relaxed">
                  <ReactMarkdown>{getRightContent()}</ReactMarkdown>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-mono">
          <span>All historical versions are immutably archived with cryptographic audit trail.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold cursor-pointer"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
};

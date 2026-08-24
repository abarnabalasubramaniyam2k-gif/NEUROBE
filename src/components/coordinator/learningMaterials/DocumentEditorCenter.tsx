import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import {
  Edit3,
  Eye,
  Columns,
  Copy,
  Check,
  Download,
  Save,
  Clock,
  Sparkles,
  Bold,
  Italic,
  List,
  Code2,
  Table as TableIcon,
  Quote,
  CheckSquare,
  HelpCircle,
  Calculator,
  Terminal,
  FileDown,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { LearningMaterialDocument } from './learningMaterialTypes';

interface DocumentEditorCenterProps {
  material: LearningMaterialDocument;
  onSaveContent: (newMarkdown: string) => void;
  onRegeneratePrompt?: () => void;
}

export const DocumentEditorCenter: React.FC<DocumentEditorCenterProps> = ({
  material,
  onSaveContent,
}) => {
  const [content, setContent] = useState<string>(material.contentMarkdown);
  const [viewMode, setViewMode] = useState<'preview' | 'split' | 'edit'>('split');
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isSavedRecently, setIsSavedRecently] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Sync content when material changes
  useEffect(() => {
    setContent(material.contentMarkdown);
  }, [material.id, material.currentVersion, material.contentMarkdown]);

  // Derived metrics
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const readTimeMin = Math.max(1, Math.ceil(wordCount / 180));
  const hasUnsavedChanges = content !== material.contentMarkdown;

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(content);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSave = () => {
    onSaveContent(content);
    setIsSavedRecently(true);
    setTimeout(() => setIsSavedRecently(false), 2500);
  };

  const handleDownloadMarkdown = () => {
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = `${material.topicCode.replace(/\./g, '_')}_${material.topicTitle.replace(/\s+/g, '_').toLowerCase()}.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Quick insertion helpers for editor
  const insertMarkdownSnippet = (before: string, after: string = '') => {
    const textarea = document.getElementById('markdown-editor-textarea') as HTMLTextAreaElement | null;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const previousText = textarea.value;
    const selected = previousText.substring(start, end);
    const replacement = before + (selected || 'text') + after;

    const newContent = previousText.substring(0, start) + replacement + previousText.substring(end);
    setContent(newContent);

    // restore cursor
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + (selected.length || 4));
    }, 50);
  };

  return (
    <div
      className={`bg-white border border-slate-200/80 rounded-2xl shadow-2xs flex flex-col transition-all overflow-hidden ${
        isFullscreen ? 'fixed inset-4 z-50 shadow-2xl' : 'flex-1 min-h-[750px]'
      }`}
    >
      {/* Top Document Toolbar */}
      <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Document Topic Title & Version */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-1.5 rounded-lg bg-indigo-100 text-indigo-800">
            <Code2 className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono font-black text-xs text-indigo-700">
                Unit {material.unit} • {material.topicCode}
              </span>
              <span className="px-1.5 py-0.2 rounded text-[10px] font-mono font-bold bg-slate-200 text-slate-700">
                {material.currentVersion}
              </span>
              {hasUnsavedChanges && (
                <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-amber-100 text-amber-800 animate-pulse">
                  Unsaved Edits
                </span>
              )}
            </div>
            <h3 className="text-xs font-bold text-slate-900 truncate max-w-md">
              {material.topicTitle}
            </h3>
          </div>
        </div>

        {/* Center: View Switcher (Preview / Split / Edit) */}
        <div className="flex items-center bg-white border border-slate-200 rounded-xl p-0.5 shadow-2xs text-xs">
          <button
            type="button"
            onClick={() => setViewMode('edit')}
            className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === 'edit'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Editor</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('split')}
            className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === 'split'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Columns className="w-3.5 h-3.5" />
            <span>Split View</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('preview')}
            className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === 'preview'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Rendered</span>
          </button>
        </div>

        {/* Right: Quick Action Controls (Save Draft, Copy, Export, Fullscreen) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
            title="Copy Raw Markdown"
          >
            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isCopied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
            title="Download Markdown (.md)"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer ${
              hasUnsavedChanges
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md ring-2 ring-indigo-300'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
            }`}
          >
            {isSavedRecently ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Save className="w-3.5 h-3.5" />}
            <span>{isSavedRecently ? 'Saved!' : 'Save Draft'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Editor'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Formatting Quick Insert Toolbar (when editing or split) */}
      {(viewMode === 'edit' || viewMode === 'split') && (
        <div className="px-3.5 py-1.5 bg-slate-100/70 border-b border-slate-200 flex flex-wrap items-center gap-1 text-xs">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mr-2 font-mono">
            Format:
          </span>
          <button
            type="button"
            onClick={() => insertMarkdownSnippet('## ')}
            className="px-2 py-0.5 rounded bg-white hover:bg-slate-200 border border-slate-200 text-slate-700 font-bold text-[11px] cursor-pointer"
            title="Heading 2"
          >
            H2
          </button>
          <button
            type="button"
            onClick={() => insertMarkdownSnippet('### ')}
            className="px-2 py-0.5 rounded bg-white hover:bg-slate-200 border border-slate-200 text-slate-700 font-bold text-[11px] cursor-pointer"
            title="Heading 3"
          >
            H3
          </button>
          <button
            type="button"
            onClick={() => insertMarkdownSnippet('**', '**')}
            className="px-2 py-0.5 rounded bg-white hover:bg-slate-200 border border-slate-200 text-slate-700 font-bold text-[11px] flex items-center gap-0.5 cursor-pointer"
            title="Bold text"
          >
            <Bold className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => insertMarkdownSnippet('*', '*')}
            className="px-2 py-0.5 rounded bg-white hover:bg-slate-200 border border-slate-200 text-slate-700 font-bold text-[11px] flex items-center gap-0.5 cursor-pointer"
            title="Italic text"
          >
            <Italic className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => insertMarkdownSnippet('\n- ')}
            className="px-2 py-0.5 rounded bg-white hover:bg-slate-200 border border-slate-200 text-slate-700 font-bold text-[11px] flex items-center gap-0.5 cursor-pointer"
            title="Bullet list"
          >
            <List className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => insertMarkdownSnippet('\n```cpp\n', '\n```\n')}
            className="px-2 py-0.5 rounded bg-white hover:bg-slate-200 border border-slate-200 text-slate-700 font-bold text-[11px] flex items-center gap-0.5 cursor-pointer"
            title="C++ Code block"
          >
            <Terminal className="w-3 h-3" />
            <span>Code</span>
          </button>
          <button
            type="button"
            onClick={() =>
              insertMarkdownSnippet(
                '\n> **Key Concept:** ',
                '\n'
              )
            }
            className="px-2 py-0.5 rounded bg-white hover:bg-slate-200 border border-slate-200 text-indigo-700 font-bold text-[11px] flex items-center gap-0.5 cursor-pointer"
            title="Callout Box"
          >
            <Quote className="w-3 h-3" />
            <span>Callout</span>
          </button>
          <button
            type="button"
            onClick={() =>
              insertMarkdownSnippet(
                '\n#### Exercise: (Bloom Level: K3 Apply)\n**Question:** \n\n*Solution:* \n'
              )
            }
            className="px-2 py-0.5 rounded bg-white hover:bg-slate-200 border border-slate-200 text-purple-700 font-bold text-[11px] flex items-center gap-0.5 cursor-pointer"
            title="Bloom Self-Assessment Exercise"
          >
            <CheckSquare className="w-3 h-3" />
            <span>Exercise</span>
          </button>
        </div>
      )}

      {/* Editor & Preview Workspace Container */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 overflow-hidden h-[620px]">
        {/* Left Half / Editor Area */}
        {(viewMode === 'edit' || viewMode === 'split') && (
          <div
            className={`flex flex-col h-full bg-slate-900 text-slate-100 ${
              viewMode === 'edit' ? 'col-span-full' : ''
            }`}
          >
            <div className="px-3 py-1.5 bg-slate-950/80 border-b border-slate-800 text-[10px] font-mono text-slate-400 flex items-center justify-between">
              <span>MARKDOWN SOURCE EDITOR</span>
              <span>{content.length} characters</span>
            </div>
            <textarea
              id="markdown-editor-textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full flex-1 p-4 bg-transparent text-slate-100 font-mono text-xs leading-relaxed resize-none focus:outline-none overflow-y-auto selection:bg-indigo-600 selection:text-white"
              placeholder="Write or edit instructional learning material in Markdown..."
              spellCheck={false}
            />
          </div>
        )}

        {/* Right Half / Rendered Live Preview Area */}
        {(viewMode === 'preview' || viewMode === 'split') && (
          <div
            className={`flex flex-col h-full bg-white overflow-hidden ${
              viewMode === 'preview' ? 'col-span-full' : ''
            }`}
          >
            <div className="px-3.5 py-1.5 bg-slate-50 border-b border-slate-100 text-[10px] font-mono text-slate-500 flex items-center justify-between">
              <span>LIVE DOCUMENT PREVIEW</span>
              <span className="text-emerald-700 font-bold">Compliant Formatting</span>
            </div>

            <div className="flex-1 p-6 overflow-y-auto prose prose-slate max-w-none text-xs leading-relaxed select-text space-y-4">
              <ReactMarkdown
                components={{
                  h1: ({ children }) => (
                    <h1 className="text-xl font-black text-slate-950 pb-2 border-b border-slate-200 mt-2 mb-3">
                      {children}
                    </h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-base font-black text-indigo-950 mt-5 mb-2 flex items-center gap-1.5">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-sm font-bold text-slate-900 mt-4 mb-1.5">
                      {children}
                    </h3>
                  ),
                  h4: ({ children }) => (
                    <h4 className="text-xs font-bold text-indigo-900 mt-3 mb-1 uppercase tracking-wider">
                      {children}
                    </h4>
                  ),
                  p: ({ children }) => (
                    <p className="text-slate-700 leading-relaxed text-xs my-2">
                      {children}
                    </p>
                  ),
                  ul: ({ children }) => (
                    <ul className="list-disc pl-5 my-2 space-y-1 text-slate-700 text-xs">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal pl-5 my-2 space-y-1 text-slate-700 text-xs">
                      {children}
                    </ol>
                  ),
                  blockquote: ({ children }) => (
                    <div className="p-3 my-3 bg-indigo-50/70 border-l-4 border-indigo-600 rounded-r-xl text-indigo-950 font-medium text-xs shadow-2xs">
                      {children}
                    </div>
                  ),
                  code: ({ className, children, ...props }) => {
                    const match = /language-(\w+)/.exec(className || '');
                    const isInline = !match && !String(children).includes('\n');
                    return isInline ? (
                      <code className="px-1.5 py-0.5 rounded bg-slate-100 text-indigo-700 font-mono text-[11px] font-bold border border-slate-200">
                        {children}
                      </code>
                    ) : (
                      <div className="my-3 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 text-slate-100 shadow-md">
                        <div className="px-3 py-1 bg-slate-900 border-b border-slate-800 text-[10px] font-mono text-slate-400 flex items-center justify-between">
                          <span>{match ? match[1].toUpperCase() : 'CODE WALKTHROUGH'}</span>
                          <button
                            type="button"
                            onClick={() => navigator.clipboard.writeText(String(children))}
                            className="hover:text-white transition-colors cursor-pointer"
                          >
                            Copy Snippet
                          </button>
                        </div>
                        <pre className="p-3 text-[11px] font-mono leading-relaxed overflow-x-auto text-emerald-400">
                          <code>{children}</code>
                        </pre>
                      </div>
                    );
                  },
                  table: ({ children }) => (
                    <div className="my-3 overflow-x-auto rounded-xl border border-slate-200 shadow-2xs">
                      <table className="w-full text-left text-xs border-collapse divide-y divide-slate-200">
                        {children}
                      </table>
                    </div>
                  ),
                  thead: ({ children }) => (
                    <thead className="bg-slate-100 font-bold text-slate-900 text-[11px]">
                      {children}
                    </thead>
                  ),
                  tbody: ({ children }) => (
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {children}
                    </tbody>
                  ),
                  tr: ({ children }) => (
                    <tr className="hover:bg-slate-50/80 transition-colors">
                      {children}
                    </tr>
                  ),
                  th: ({ children }) => (
                    <th className="px-3 py-2 text-slate-900 font-bold border-r border-slate-200 last:border-r-0">
                      {children}
                    </th>
                  ),
                  td: ({ children }) => (
                    <td className="px-3 py-2 text-slate-700 border-r border-slate-100 last:border-r-0">
                      {children}
                    </td>
                  ),
                }}
              >
                {content}
              </ReactMarkdown>
            </div>
          </div>
        )}
      </div>

      {/* Editor Footer Stats */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-500 font-mono flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <span>
            <strong className="text-slate-800">{wordCount}</strong> words
          </span>
          <span>
            <strong className="text-slate-800">~{readTimeMin} min</strong> instructional reading time
          </span>
          <span className="text-slate-400">
            Last modified: {new Date().toLocaleTimeString()}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold border border-indigo-200">
            NEURO AI Formatter
          </span>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  FileText,
  Search,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Maximize2,
  Download,
  BookOpen,
  Eye,
  CheckCircle2
} from 'lucide-react';

interface SyllabusPdfPreviewProps {
  fileName?: string;
  activeHighlightSection?: string | null;
  onSectionClick?: (section: string) => void;
}

export const SyllabusPdfPreview: React.FC<SyllabusPdfPreviewProps> = ({
  fileName = 'CS301_Data_Structures_AnnaUniv_R2024_Syllabus.pdf',
  activeHighlightSection,
  onSectionClick,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const totalPages = 4;

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handleZoomIn = () => {
    if (zoomLevel < 140) setZoomLevel(zoomLevel + 10);
  };

  const handleZoomOut = () => {
    if (zoomLevel > 80) setZoomLevel(zoomLevel - 10);
  };

  return (
    <div className="bg-slate-900/95 rounded-2xl border border-slate-800 shadow-md flex flex-col h-full overflow-hidden text-slate-200">
      {/* Top Document Toolbar */}
      <div className="p-3 bg-slate-950/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center border border-red-500/30">
            <FileText className="w-4 h-4" />
          </div>
          <div className="truncate max-w-[180px] sm:max-w-[240px]">
            <span className="font-bold text-white block truncate text-[11px]">{fileName}</span>
            <span className="text-[9px] text-slate-400 font-mono">Original Document • 2.4 MB</span>
          </div>
        </div>

        {/* Zoom & Page Navigation */}
        <div className="flex items-center gap-1.5 bg-slate-800/80 px-2 py-1 rounded-xl border border-slate-700 text-xs">
          <button
            type="button"
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="p-1 rounded hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
            title="Previous page"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-[11px] text-slate-300 px-1">
            {currentPage} / {totalPages}
          </span>
          <button
            type="button"
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="p-1 rounded hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
            title="Next page"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <div className="h-3 w-[1px] bg-slate-700 mx-1" />

          <button
            type="button"
            onClick={handleZoomOut}
            className="p-1 rounded hover:bg-slate-700 cursor-pointer"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-[10px] text-indigo-300">{zoomLevel}%</span>
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-1 rounded hover:bg-slate-700 cursor-pointer"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Document View Canvas */}
      <div className="flex-1 overflow-y-auto p-4 bg-slate-900 flex justify-center custom-scrollbar">
        <div
          className="bg-white text-slate-900 rounded-lg shadow-xl p-6 sm:p-8 w-full max-w-xl transition-all select-none space-y-6 text-xs font-serif leading-relaxed relative border border-slate-300"
          style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
        >
          {/* Watermark OCR anchor badge */}
          <div className="absolute right-4 top-4 px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-sans font-black text-[9px] border border-purple-300 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-purple-600" />
            <span>NEURO OCR Mapped</span>
          </div>

          {currentPage === 1 && (
            <div className="space-y-4">
              {/* University Letterhead Header */}
              <div className="text-center pb-3 border-b-2 border-slate-900 space-y-1">
                <h4 className="font-sans font-black text-xs uppercase tracking-widest text-slate-800">
                  Anna University Autonomous Curriculum
                </h4>
                <p className="font-sans text-[10px] text-slate-600 uppercase tracking-wider">
                  Faculty of Information and Communication Engineering • B.Tech Computer Science & Engineering
                </p>
                <p className="font-sans font-bold text-[9px] text-indigo-900">
                  CHOICE BASED CREDIT SYSTEM (CBCS) — REGULATIONS 2024
                </p>
              </div>

              {/* Course Title & L T P C Block */}
              <div
                onClick={() => onSectionClick?.('ltpc')}
                className={`p-3 rounded-lg border-2 transition-all cursor-pointer ${
                  activeHighlightSection === 'ltpc'
                    ? 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-500/20'
                    : 'border-dashed border-indigo-300/80 bg-indigo-50/20 hover:bg-indigo-50/40'
                }`}
              >
                <div className="flex items-center justify-between font-sans">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 text-white font-mono font-bold text-[10px]">
                      CS301
                    </span>
                    <strong className="text-xs font-black text-slate-900">DATA STRUCTURES</strong>
                  </div>
                  <div className="font-mono text-xs font-black text-indigo-900 flex items-center gap-1.5">
                    <span>L: 3</span>
                    <span>T: 0</span>
                    <span>P: 2</span>
                    <span className="px-1.5 py-0.2 rounded bg-indigo-600 text-white font-bold">C: 4</span>
                  </div>
                </div>
                <div className="font-sans text-[9px] text-slate-500 mt-1 flex justify-between">
                  <span>Theory Contact: 45 Hours • Lab: 30 Hours</span>
                  <span className="text-indigo-600 font-bold">Total: 75 Hours</span>
                </div>
              </div>

              {/* Course Objectives */}
              <div className="space-y-1">
                <span className="font-sans font-bold text-[10px] uppercase tracking-wider text-slate-700 block">
                  Course Objectives:
                </span>
                <ul className="list-disc pl-4 text-[10px] text-slate-700 space-y-0.5 leading-relaxed font-sans">
                  <li>To understand basic linear data structures including dynamic arrays, stacks, and queues.</li>
                  <li>To master non-linear hierarchical tree structures, BSTs, and self-balancing AVL trees.</li>
                  <li>To apply graph theory algorithms to shortest path routing and network spanning trees.</li>
                  <li>To analyze hash table collision mitigation and binary heap priority queues.</li>
                </ul>
              </div>

              {/* Course Outcomes (CO1 to CO6) Highlight Box */}
              <div
                onClick={() => onSectionClick?.('outcomes')}
                className={`p-3 rounded-lg border-2 transition-all cursor-pointer space-y-2 ${
                  activeHighlightSection === 'outcomes'
                    ? 'border-purple-500 bg-purple-50/70 ring-2 ring-purple-500/20'
                    : 'border-dashed border-purple-300/80 bg-purple-50/20 hover:bg-purple-50/40'
                }`}
              >
                <div className="flex items-center justify-between font-sans">
                  <span className="font-bold text-[10px] text-purple-900 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-purple-600" />
                    Course Outcomes (CO1 – CO6)
                  </span>
                  <span className="text-[9px] font-mono text-purple-700">Bloom’s Taxonomy Mapped</span>
                </div>

                <div className="font-sans text-[10px] space-y-1 text-slate-800">
                  <div className="p-1 rounded bg-white/80 flex items-start gap-1.5">
                    <strong className="text-purple-700 font-mono shrink-0">CO1:</strong>
                    <span>Analyze asymptotic time complexities and implement linear data structures. (K2)</span>
                  </div>
                  <div className="p-1 rounded bg-white/80 flex items-start gap-1.5">
                    <strong className="text-purple-700 font-mono shrink-0">CO2:</strong>
                    <span>Design and implement balanced binary search trees (AVL, B-Trees). (K3)</span>
                  </div>
                  <div className="p-1 rounded bg-white/80 flex items-start gap-1.5">
                    <strong className="text-purple-700 font-mono shrink-0">CO3:</strong>
                    <span>Construct graph algorithms for shortest path and spanning trees. (K4)</span>
                  </div>
                  <div className="p-1 rounded bg-white/80 flex items-start gap-1.5">
                    <strong className="text-purple-700 font-mono shrink-0">CO4:</strong>
                    <span>Evaluate collision resolution and implement min-max priority heaps. (K4)</span>
                  </div>
                </div>
              </div>

              {/* Unit 1 Preview */}
              <div
                onClick={() => onSectionClick?.('units')}
                className={`p-3 rounded-lg border-2 transition-all cursor-pointer space-y-1 ${
                  activeHighlightSection === 'units'
                    ? 'border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/20'
                    : 'border-dashed border-emerald-300/80 bg-emerald-50/20 hover:bg-emerald-50/40'
                }`}
              >
                <div className="flex items-center justify-between font-sans">
                  <strong className="text-[10px] font-black text-emerald-950 uppercase">
                    UNIT I — LINEAR DATA STRUCTURES
                  </strong>
                  <span className="font-mono text-[9px] font-bold text-emerald-700">9 Periods</span>
                </div>
                <p className="font-sans text-[9px] text-slate-600 leading-normal">
                  Abstract Data Types (ADTs) • Asymptotic Notation (Big-O, Omega, Theta) • Dynamic Arrays • Stack ADT • Infix to Postfix Conversion • Circular Queue • Singly, Doubly, Circular Linked Lists with Sentinels.
                </p>
              </div>
            </div>
          )}

          {currentPage === 2 && (
            <div className="space-y-4 font-sans">
              <div className="text-center pb-2 border-b border-slate-300">
                <span className="font-mono text-[10px] text-slate-400">CS301 Data Structures — Page 2 of 4</span>
              </div>

              {/* Unit 2 */}
              <div
                onClick={() => onSectionClick?.('units')}
                className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <strong className="text-[10px] font-black text-slate-900 uppercase">
                    UNIT II — NON-LINEAR DATA STRUCTURES (TREES)
                  </strong>
                  <span className="font-mono text-[9px] font-bold text-slate-600">10 Periods</span>
                </div>
                <p className="text-[9px] text-slate-600">
                  Tree Terminology • Binary Tree Traversals • Expression Trees • Binary Search Trees • AVL Tree Rotations (LL, RR, LR, RL) • B-Trees and B+ Trees Fundamentals.
                </p>
              </div>

              {/* Unit 3 */}
              <div
                onClick={() => onSectionClick?.('units')}
                className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <strong className="text-[10px] font-black text-slate-900 uppercase">
                    UNIT III — GRAPH ALGORITHMS
                  </strong>
                  <span className="font-mono text-[9px] font-bold text-slate-600">9 Periods</span>
                </div>
                <p className="text-[9px] text-slate-600">
                  Graph Representation (Adjacency Matrix, Adjacency List) • BFS & DFS • Topological Sort • Shortest Path (Dijkstra, Bellman-Ford) • Minimum Spanning Trees (Prim, Kruskal).
                </p>
              </div>

              {/* Unit 4 */}
              <div
                onClick={() => onSectionClick?.('units')}
                className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <strong className="text-[10px] font-black text-slate-900 uppercase">
                    UNIT IV — HASHING TECHNIQUES & HEAPS
                  </strong>
                  <span className="font-mono text-[9px] font-bold text-slate-600">8 Periods</span>
                </div>
                <p className="text-[9px] text-slate-600">
                  Hash Functions • Separate Chaining • Open Addressing (Linear, Quadratic, Double) • Binary Heap • Heapify • Heap Sort.
                </p>
              </div>
            </div>
          )}

          {currentPage === 3 && (
            <div className="space-y-4 font-sans">
              <div className="text-center pb-2 border-b border-slate-300">
                <span className="font-mono text-[10px] text-slate-400">CS301 Data Structures — Page 3 of 4</span>
              </div>

              {/* Unit 5 */}
              <div
                onClick={() => onSectionClick?.('units')}
                className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <strong className="text-[10px] font-black text-slate-900 uppercase">
                    UNIT V — ALGORITHM DESIGN PARADIGMS
                  </strong>
                  <span className="font-mono text-[9px] font-bold text-slate-600">9 Periods</span>
                </div>
                <p className="text-[9px] text-slate-600">
                  Divide & Conquer • Dynamic Programming (0/1 Knapsack, LCS) • Greedy Method • Backtracking (N-Queens) • P, NP, NP-Complete.
                </p>
              </div>

              {/* Laboratory Experiments Box */}
              <div
                onClick={() => onSectionClick?.('labs')}
                className={`p-3 rounded-lg border-2 transition-all cursor-pointer space-y-2 ${
                  activeHighlightSection === 'labs'
                    ? 'border-amber-500 bg-amber-50/70 ring-2 ring-amber-500/20'
                    : 'border-dashed border-amber-300/80 bg-amber-50/20 hover:bg-amber-50/40'
                }`}
              >
                <div className="flex items-center justify-between font-sans">
                  <strong className="text-[10px] font-bold text-amber-950 uppercase">
                    LIST OF LABORATORY EXPERIMENTS (30 PERIODS)
                  </strong>
                  <span className="text-[9px] font-mono text-amber-700">10 Experiments</span>
                </div>
                <ol className="list-decimal pl-4 text-[9px] text-slate-700 space-y-0.5">
                  <li>Array implementation of Stack and Infix to Postfix Shunting-Yard.</li>
                  <li>Circular Queue and Deque buffer operations.</li>
                  <li>Singly & Doubly Linked List with Polynomial Operations.</li>
                  <li>Binary Search Tree traversals and deletion balancing.</li>
                  <li>AVL Tree self-balancing rotation visualizer.</li>
                </ol>
              </div>
            </div>
          )}

          {currentPage === 4 && (
            <div className="space-y-4 font-sans">
              <div className="text-center pb-2 border-b border-slate-300">
                <span className="font-mono text-[10px] text-slate-400">CS301 Data Structures — Page 4 of 4</span>
              </div>

              {/* Textbooks and Reference Books Highlight Box */}
              <div
                onClick={() => onSectionClick?.('books')}
                className={`p-3 rounded-lg border-2 transition-all cursor-pointer space-y-2 ${
                  activeHighlightSection === 'books'
                    ? 'border-blue-500 bg-blue-50/70 ring-2 ring-blue-500/20'
                    : 'border-dashed border-blue-300/80 bg-blue-50/20 hover:bg-blue-50/40'
                }`}
              >
                <strong className="text-[10px] font-bold text-blue-950 uppercase block">
                  PRESCRIBED TEXTBOOKS & REFERENCES
                </strong>
                <div className="text-[9px] text-slate-700 space-y-1">
                  <p><strong>1.</strong> Mark Allen Weiss, &quot;Data Structures and Algorithm Analysis in C++&quot;, 4th Edition, Pearson, 2014.</p>
                  <p><strong>2.</strong> Thomas H. Cormen et al., &quot;Introduction to Algorithms (CLRS)&quot;, 3rd Edition, MIT Press, 2009.</p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-[9px] text-slate-600 text-center font-sans">
                Ratified by Board of Studies on 14 July 2024 • Academic Council Approval Ref: AC-2024-CSE-09
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Navigation Bar */}
      <div className="p-2.5 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <Eye className="w-3.5 h-3.5 text-indigo-400" />
          <span>Click any bordered region in the document to scroll to corresponding extracted field.</span>
        </span>
        <span className="font-mono text-slate-500">PDF OCR Engine v4.2</span>
      </div>
    </div>
  );
};

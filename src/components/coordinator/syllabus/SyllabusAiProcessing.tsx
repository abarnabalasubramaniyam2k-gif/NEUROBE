import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Clock,
  FileSearch,
  Cpu,
  Layers,
  FileCheck2,
  RefreshCw,
  ArrowRight,
  ShieldCheck,
  Check,
  AlertCircle
} from 'lucide-react';
import { ProcessingStatus, ProcessingStepItem } from '../syllabusTypes';

interface SyllabusAiProcessingProps {
  fileName: string;
  onComplete: () => void;
  onCancel: () => void;
}

export const SyllabusAiProcessing: React.FC<SyllabusAiProcessingProps> = ({
  fileName,
  onComplete,
  onCancel,
}) => {
  const [overallStatus, setOverallStatus] = useState<ProcessingStatus>('queued');
  const [progressPercent, setProgressPercent] = useState<number>(10);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  const [steps, setSteps] = useState<ProcessingStepItem[]>([
    {
      id: 'read_doc',
      name: 'Reading document',
      status: 'in_progress',
      detail: 'Extracting high-resolution OCR tokens, bounding boxes & text layout...',
      duration: '0.8s',
    },
    {
      id: 'detect_structure',
      name: 'Detecting structure',
      status: 'waiting',
      detail: 'Identifying L-T-P-C schemas, Unit 1–5 headers, and laboratory sections...',
      duration: '1.2s',
    },
    {
      id: 'extract_info',
      name: 'Extracting course information',
      status: 'waiting',
      detail: 'Parsing CO1–CO6 statements and inferring Bloom’s cognitive taxonomy levels...',
      duration: '1.4s',
    },
    {
      id: 'prep_review',
      name: 'Preparing review',
      status: 'waiting',
      detail: 'Compiling interactive split-screen verification payload and confidence scores...',
      duration: '0.6s',
    },
  ]);

  // Automated progression simulation
  useEffect(() => {
    // Step 0: Queued to Processing
    const t0 = setTimeout(() => {
      setOverallStatus('processing');
      setProgressPercent(25);
      setSteps((prev) =>
        prev.map((s, i) => (i === 0 ? { ...s, status: 'completed' } : i === 1 ? { ...s, status: 'in_progress' } : s))
      );
      setCurrentStepIndex(1);
    }, 900);

    // Step 1 -> Step 2
    const t1 = setTimeout(() => {
      setProgressPercent(55);
      setSteps((prev) =>
        prev.map((s, i) => (i === 1 ? { ...s, status: 'completed' } : i === 2 ? { ...s, status: 'in_progress' } : s))
      );
      setCurrentStepIndex(2);
    }, 2200);

    // Step 2 -> Step 3
    const t2 = setTimeout(() => {
      setProgressPercent(85);
      setSteps((prev) =>
        prev.map((s, i) => (i === 2 ? { ...s, status: 'completed' } : i === 3 ? { ...s, status: 'in_progress' } : s))
      );
      setCurrentStepIndex(3);
    }, 3800);

    // Step 3 -> Completed
    const t3 = setTimeout(() => {
      setProgressPercent(100);
      setOverallStatus('completed');
      setSteps((prev) => prev.map((s) => ({ ...s, status: 'completed' })));
    }, 4900);

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const handleSimulateFail = () => {
    setOverallStatus('failed');
    setSteps((prev) =>
      prev.map((s, i) => (i === currentStepIndex ? { ...s, status: 'failed', detail: 'Document token stream interrupted. Check network or file integrity.' } : s))
    );
  };

  const handleRetry = () => {
    setOverallStatus('processing');
    setProgressPercent(40);
    setSteps((prev) =>
      prev.map((s, i) =>
        i < 2 ? { ...s, status: 'completed' } : i === 2 ? { ...s, status: 'in_progress', detail: 'Retrying cognitive taxonomy inference...' } : { ...s, status: 'waiting' }
      )
    );
    setTimeout(() => {
      setProgressPercent(100);
      setOverallStatus('completed');
      setSteps((prev) => prev.map((s) => ({ ...s, status: 'completed' })));
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header Panel with Live Status Pills */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {/* Status Pills */}
            <span
              className={`px-3 py-0.5 rounded-full text-xs font-bold border flex items-center gap-1.5 ${
                overallStatus === 'completed'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : overallStatus === 'failed'
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : overallStatus === 'processing'
                  ? 'bg-purple-50 text-purple-700 border-purple-200 animate-pulse'
                  : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {overallStatus === 'completed' && <CheckCircle2 className="w-3.5 h-3.5" />}
              {overallStatus === 'failed' && <AlertCircle className="w-3.5 h-3.5" />}
              {overallStatus === 'processing' && <Sparkles className="w-3.5 h-3.5 text-purple-600 animate-spin" />}
              {overallStatus === 'queued' && <Clock className="w-3.5 h-3.5" />}
              <span>
                Status: {overallStatus.charAt(0).toUpperCase() + overallStatus.slice(1)}
              </span>
            </span>

            <span className="text-xs text-slate-400 font-mono">Source: {fileName}</span>
          </div>

          <h2 className="text-lg font-black text-slate-900">
            Step 2 — NEURO AI Cognitive Extraction Engine
          </h2>
          <p className="text-xs text-slate-500">
            Extracting L-T-P-C schemas, Unit-wise topics, lab experiments, and Bloom’s cognitive level justifications.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {overallStatus === 'failed' ? (
            <button
              type="button"
              onClick={handleRetry}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Extraction</span>
            </button>
          ) : overallStatus === 'completed' ? (
            <button
              type="button"
              onClick={onComplete}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer scale-105"
            >
              <span>Proceed to Split-Screen Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSimulateFail}
                className="px-2.5 py-1.5 rounded-lg text-slate-400 hover:text-slate-600 text-[11px] font-medium"
                title="Test simulated error"
              >
                Simulate Fail
              </button>
              <button
                type="button"
                onClick={onComplete}
                className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Skip to Review</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Processing Box */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-2xs space-y-6">
        {/* Progress Bar & percentage */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-700 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-purple-600" />
              NEURO AI Multi-Pass Parsing Pipeline
            </span>
            <span className="font-mono text-purple-700 font-black">{progressPercent}%</span>
          </div>

          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                overallStatus === 'failed'
                  ? 'bg-rose-500'
                  : overallStatus === 'completed'
                  ? 'bg-emerald-500'
                  : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 4 Extraction Steps List */}
        <div className="space-y-3">
          {steps.map((st, index) => {
            const isDone = st.status === 'completed';
            const isInProgress = st.status === 'in_progress';
            const isFailed = st.status === 'failed';
            const isWaiting = st.status === 'waiting';

            return (
              <div
                key={st.id}
                className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isInProgress
                    ? 'bg-purple-50/60 border-purple-300 ring-2 ring-purple-500/20 shadow-xs'
                    : isDone
                    ? 'bg-slate-50/70 border-emerald-200'
                    : isFailed
                    ? 'bg-rose-50/70 border-rose-200'
                    : 'bg-white border-slate-200/60 opacity-60'
                }`}
              >
                <div className="flex items-start sm:items-center gap-3">
                  {/* Step Icon */}
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                      isDone
                        ? 'bg-emerald-600 text-white'
                        : isFailed
                        ? 'bg-rose-600 text-white'
                        : isInProgress
                        ? 'bg-purple-600 text-white animate-pulse'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {isDone ? (
                      <Check className="w-4 h-4" />
                    ) : isFailed ? (
                      <AlertCircle className="w-4 h-4" />
                    ) : (
                      <span>0{index + 1}</span>
                    )}
                  </div>

                  {/* Step Title & Detail */}
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <strong className="text-xs font-bold text-slate-900">{st.name}</strong>
                      {isInProgress && (
                        <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-bold animate-pulse">
                          Processing
                        </span>
                      )}
                      {isDone && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          Extracted
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500">{st.detail}</p>
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <span className="text-[10px] font-mono text-slate-400">{st.duration}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Completion Message Box */}
        {overallStatus === 'completed' && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-emerald-950 animate-fadeIn">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <strong className="font-bold block">Document Structure Successfully Synthesized!</strong>
                <span className="text-emerald-800 text-[11px]">
                  Extracted 6 Course Outcomes, 5 Units (45 Hours), 10 Laboratory Practicals, and 5 Prescribed Books.
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onComplete}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shrink-0 flex items-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <span>Review Split-Screen UI</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

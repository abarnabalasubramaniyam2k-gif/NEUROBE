import React, { useState } from 'react';
import {
  X,
  Check,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Layers,
  HelpCircle,
  RotateCcw,
  Sliders,
  Award,
  BookOpen
} from 'lucide-react';
import { TopicPedagogyPlan, PedagogyRecommendation } from '../pedagogyTypes';

interface ReviewRecommendationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  pendingTopics: TopicPedagogyPlan[];
  onAcceptPedagogy: (topicId: string, recId: string) => void;
  onAcceptAllForTopic: (topicId: string) => void;
  onApproveAllPending: () => void;
}

export const ReviewRecommendationsModal: React.FC<ReviewRecommendationsModalProps> = ({
  isOpen,
  onClose,
  pendingTopics,
  onAcceptPedagogy,
  onAcceptAllForTopic,
  onApproveAllPending,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!isOpen) return null;

  const currentTopic = pendingTopics[currentIndex] || pendingTopics[0];

  const handleNext = () => {
    if (currentIndex < pendingTopics.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl z-10 border border-slate-200 overflow-hidden animate-scaleUp">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 block">
                NEURO AI Pedagogy Recommender • Batch Review
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white">
                Review Pedagogies ({currentIndex + 1} of {pendingTopics.length} Pending Topics)
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {pendingTopics.length === 0 ? (
            <div className="p-8 text-center space-y-3 bg-slate-50 rounded-2xl border border-slate-200">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h4 className="text-sm font-bold text-slate-900">All Topics Reviewed!</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Every topic has at least one approved pedagogy selected for classroom delivery.
              </p>
            </div>
          ) : (
            currentTopic && (
              <div className="space-y-4">
                {/* Topic Header Summary */}
                <div className="p-4 bg-indigo-50/70 rounded-2xl border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-indigo-900 text-white font-mono font-bold text-[10px]">
                        Unit {currentTopic.unit} • {currentTopic.topicCode}
                      </span>
                      <span className="text-xs font-mono text-indigo-700 font-bold">
                        {currentTopic.targetHours} Contact Hours
                      </span>
                    </div>
                    <h4 className="text-sm font-black text-indigo-950">{currentTopic.topicTitle}</h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAcceptAllForTopic(currentTopic.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer shrink-0 shadow-xs"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Accept All for Topic</span>
                  </button>
                </div>

                {/* 3 Recommendation Cards */}
                <div className="space-y-3">
                  {currentTopic.recommendations.map((rec) => {
                    const isAccepted = currentTopic.selectedPedagogyIds.includes(rec.id);
                    return (
                      <div
                        key={rec.id}
                        className={`p-4 rounded-2xl border transition-all ${
                          isAccepted
                            ? 'bg-emerald-50/40 border-emerald-300 ring-1 ring-emerald-400'
                            : 'bg-white border-slate-200 hover:border-slate-300 shadow-2xs'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-2 flex-1 min-w-0">
                            {/* Rank & Badges */}
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] font-black flex items-center justify-center font-mono">
                                #{rec.rank}
                              </span>
                              <h5 className="text-xs font-black text-slate-900">{rec.title}</h5>

                              {rec.isAiSuggested && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-black border border-amber-200">
                                  <Sparkles className="w-2.5 h-2.5 text-amber-600" />
                                  AI Suggested
                                </span>
                              )}

                              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold font-mono flex items-center gap-1">
                                <Clock className="w-3 h-3 text-slate-500" />
                                {rec.estimatedDuration}
                              </span>

                              {rec.bloomLevel && (
                                <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-800 text-[10px] font-bold font-mono border border-blue-200">
                                  {rec.bloomLevel}
                                </span>
                              )}
                            </div>

                            {/* Short Reason */}
                            <p className="text-xs text-slate-700 leading-relaxed font-medium">
                              {rec.shortReason}
                            </p>

                            {/* Topic Context */}
                            <div className="text-[11px] text-slate-500 bg-slate-50 p-2 rounded-xl border border-slate-150">
                              <span className="font-bold text-slate-700">Topic Context: </span>
                              <span>{rec.topicContext}</span>
                            </div>
                          </div>

                          {/* Toggle Action */}
                          <div className="shrink-0 pt-1">
                            <button
                              type="button"
                              onClick={() => onAcceptPedagogy(currentTopic.id, rec.id)}
                              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                                isAccepted
                                  ? 'bg-emerald-600 text-white shadow-xs'
                                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>{isAccepted ? 'Accepted' : 'Accept'}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )
          )}
        </div>

        {/* Footer Navigation */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={handlePrev}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 disabled:opacity-40 cursor-pointer flex items-center gap-1 hover:bg-slate-100"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              disabled={currentIndex >= pendingTopics.length - 1}
              onClick={handleNext}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 disabled:opacity-40 cursor-pointer flex items-center gap-1 hover:bg-slate-100"
            >
              <span>Next Topic</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onApproveAllPending();
                onClose();
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              Accept All Pending ({pendingTopics.length})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

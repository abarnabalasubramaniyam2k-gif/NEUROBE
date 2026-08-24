import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  Check,
  RotateCcw,
  Sliders,
  Search,
  Filter,
  Layers,
  Award,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  Tv,
  Users,
  Code2,
  Terminal,
  HelpCircle,
  Info,
  Flame,
  CheckCheck
} from 'lucide-react';
import { AssignedCourse, AcademicStepInfo } from '../types';
import {
  TopicPedagogyPlan,
  PedagogyRecommendation,
  INITIAL_TOPIC_PEDAGOGIES,
  AlternativePedagogy
} from '../pedagogyTypes';
import { PedagogyEditModal } from '../pedagogy/PedagogyEditModal';
import { ReviewRecommendationsModal } from '../pedagogy/ReviewRecommendationsModal';

interface StepProps {
  course: AssignedCourse;
  stepInfo: AcademicStepInfo;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const PedagogyStep: React.FC<StepProps> = ({
  course,
  stepInfo,
  onTriggerAiJob,
}) => {
  const [topicPlans, setTopicPlans] = useState<TopicPedagogyPlan[]>(INITIAL_TOPIC_PEDAGOGIES);
  const [activeFilter, setActiveFilter] = useState<'all' | 'needs_review' | 'reviewed'>('all');
  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isApprovedPlan, setIsApprovedPlan] = useState(false);

  // Modal States
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [editModalState, setEditModalState] = useState<{
    isOpen: boolean;
    mode: 'edit' | 'replace';
    topicId: string;
    topicCode: string;
    topicTitle: string;
    recommendation: PedagogyRecommendation | null;
  }>({
    isOpen: false,
    mode: 'edit',
    topicId: '',
    topicCode: '',
    topicTitle: '',
    recommendation: null,
  });

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // --- STATS COMPUTATION ---
  const totalTopics = topicPlans.length; // 22
  const reviewedTopics = useMemo(
    () => topicPlans.filter((t) => t.isReviewed && t.selectedPedagogyIds.length > 0).length,
    [topicPlans]
  );
  const needsReviewTopics = useMemo(
    () => topicPlans.filter((t) => !t.isReviewed || t.selectedPedagogyIds.length === 0).length,
    [topicPlans]
  );

  const pendingTopicsList = useMemo(
    () => topicPlans.filter((t) => !t.isReviewed || t.selectedPedagogyIds.length === 0),
    [topicPlans]
  );

  // --- ACTIONS ---

  // Toggle selection / acceptance of a pedagogy (Supports 1 or more approved pedagogies)
  const handleToggleAcceptPedagogy = (topicId: string, recId: string) => {
    setTopicPlans((prev) =>
      prev.map((tp) => {
        if (tp.id !== topicId) return tp;

        const isCurrentlySelected = tp.selectedPedagogyIds.includes(recId);
        const newSelected = isCurrentlySelected
          ? tp.selectedPedagogyIds.filter((id) => id !== recId)
          : [...tp.selectedPedagogyIds, recId];

        // Update recommendation status
        const updatedRecs = tp.recommendations.map((rec) => {
          if (rec.id === recId) {
            return {
              ...rec,
              status: isCurrentlySelected ? ('Pending' as const) : ('Accepted' as const),
            };
          }
          return rec;
        });

        const isNowReviewed = newSelected.length > 0;

        return {
          ...tp,
          isReviewed: isNowReviewed,
          selectedPedagogyIds: newSelected,
          recommendations: updatedRecs,
        };
      })
    );

    showToast('Updated active pedagogy selection for topic');
  };

  // Accept all 3 recommendations for a specific topic
  const handleAcceptAllForTopic = (topicId: string) => {
    setTopicPlans((prev) =>
      prev.map((tp) => {
        if (tp.id !== topicId) return tp;
        const allIds = tp.recommendations.map((r) => r.id);
        const updatedRecs = tp.recommendations.map((r) => ({
          ...r,
          status: 'Accepted' as const,
        }));
        return {
          ...tp,
          isReviewed: true,
          selectedPedagogyIds: allIds,
          recommendations: updatedRecs,
        };
      })
    );
    showToast('Accepted all recommended pedagogies for topic');
  };

  // Bulk Approve all Pending Topics (Review Wizard)
  const handleApproveAllPending = () => {
    setTopicPlans((prev) =>
      prev.map((tp) => {
        const topRecId = tp.recommendations[0]?.id;
        const newSelected = tp.selectedPedagogyIds.length > 0 ? tp.selectedPedagogyIds : topRecId ? [topRecId] : [];
        const updatedRecs = tp.recommendations.map((rec, i) => ({
          ...rec,
          status: newSelected.includes(rec.id) ? ('Accepted' as const) : rec.status,
        }));

        return {
          ...tp,
          isReviewed: true,
          selectedPedagogyIds: newSelected,
          recommendations: updatedRecs,
        };
      })
    );
    onTriggerAiJob?.(`Batch ratified pedagogy recommendations for ${course.code}`, 'Active Learning');
    showToast('All pending topic recommendations accepted & reviewed!');
  };

  // Open Edit Modal
  const handleOpenEdit = (topic: TopicPedagogyPlan, rec: PedagogyRecommendation) => {
    setEditModalState({
      isOpen: true,
      mode: 'edit',
      topicId: topic.id,
      topicCode: topic.topicCode,
      topicTitle: topic.topicTitle,
      recommendation: rec,
    });
  };

  // Open Replace Modal
  const handleOpenReplace = (topic: TopicPedagogyPlan, rec: PedagogyRecommendation) => {
    setEditModalState({
      isOpen: true,
      mode: 'replace',
      topicId: topic.id,
      topicCode: topic.topicCode,
      topicTitle: topic.topicTitle,
      recommendation: rec,
    });
  };

  // Save Edit
  const handleSaveEdit = (updatedFields: Partial<PedagogyRecommendation>) => {
    const { topicId, recommendation } = editModalState;
    if (!topicId || !recommendation) return;

    setTopicPlans((prev) =>
      prev.map((tp) => {
        if (tp.id !== topicId) return tp;

        const updatedRecs = tp.recommendations.map((rec) => {
          if (rec.id === recommendation.id) {
            return {
              ...rec,
              ...updatedFields,
              status: 'Modified' as const,
            };
          }
          return rec;
        });

        // Ensure this recommendation is selected
        const newSelected = Array.from(new Set([...tp.selectedPedagogyIds, recommendation.id]));

        return {
          ...tp,
          isReviewed: true,
          selectedPedagogyIds: newSelected,
          recommendations: updatedRecs,
        };
      })
    );
    showToast(`Updated and saved custom pedagogy: "${updatedFields.title}"`);
  };

  // Select Replacement from Library
  const handleSelectReplacement = (replacement: AlternativePedagogy) => {
    const { topicId, recommendation, topicTitle } = editModalState;
    if (!topicId || !recommendation) return;

    setTopicPlans((prev) =>
      prev.map((tp) => {
        if (tp.id !== topicId) return tp;

        const updatedRecs = tp.recommendations.map((rec) => {
          if (rec.id === recommendation.id) {
            return {
              ...rec,
              title: replacement.title,
              category: replacement.category,
              shortReason: `${replacement.description} Tailored for ${topicTitle}.`,
              estimatedDuration: replacement.defaultDuration,
              ictTool: replacement.ictTool,
              isAiSuggested: false,
              status: 'Accepted' as const,
            };
          }
          return rec;
        });

        const newSelected = Array.from(new Set([...tp.selectedPedagogyIds, recommendation.id]));

        return {
          ...tp,
          isReviewed: true,
          selectedPedagogyIds: newSelected,
          recommendations: updatedRecs,
        };
      })
    );
    showToast(`Replaced recommendation with "${replacement.title}"`);
  };

  // Final CTA: Approve Pedagogy Plan
  const handleApproveFullPedagogyPlan = () => {
    // If there are any pending topics without selection, auto-select their top recommendation
    setTopicPlans((prev) =>
      prev.map((tp) => {
        const topRecId = tp.recommendations[0]?.id;
        const newSelected =
          tp.selectedPedagogyIds.length > 0 ? tp.selectedPedagogyIds : topRecId ? [topRecId] : [];
        const updatedRecs = tp.recommendations.map((rec) => ({
          ...rec,
          status: newSelected.includes(rec.id) ? ('Accepted' as const) : rec.status,
        }));

        return {
          ...tp,
          isReviewed: true,
          selectedPedagogyIds: newSelected,
          recommendations: updatedRecs,
        };
      })
    );

    setIsApprovedPlan(true);
    onTriggerAiJob?.(`Approved and ratified course pedagogy plan for ${course.code}`, 'NBA Compliance');
    showToast('Course Pedagogy Plan approved and ratified for lesson delivery!');
  };

  // Filtered Topics
  const filteredTopics = useMemo(() => {
    return topicPlans.filter((t) => {
      // Unit filter
      if (selectedUnit !== 'all' && t.unit !== selectedUnit) return false;

      // Status filter
      if (activeFilter === 'needs_review' && (t.isReviewed && t.selectedPedagogyIds.length > 0)) {
        return false;
      }
      if (activeFilter === 'reviewed' && (!t.isReviewed || t.selectedPedagogyIds.length === 0)) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = t.topicTitle.toLowerCase().includes(q);
        const matchCode = t.topicCode.toLowerCase().includes(q);
        const matchRecs = t.recommendations.some(
          (r) =>
            r.title.toLowerCase().includes(q) ||
            r.shortReason.toLowerCase().includes(q) ||
            r.category.toLowerCase().includes(q)
        );
        return matchTitle || matchCode || matchRecs;
      }

      return true;
    });
  }, [topicPlans, selectedUnit, activeFilter, searchQuery]);

  return (
    <div className="space-y-6">
      {/* 1. HEADER WITH PRIMARY CTA: Review Recommendations */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-black text-slate-900 tracking-tight">
              Topic-by-Topic Pedagogy Recommender
            </h1>
            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 text-xs font-black border border-indigo-200 font-mono flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-700" />
              NEURO AI Recommender
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
              OBE Active Learning 4.0
            </span>
          </div>
          <p className="text-xs text-slate-500 max-w-3xl leading-relaxed">
            Review up to 3 AI-recommended pedagogical models tailored for each topic. Select one or more active learning methodologies (Problem-Based Learning, Live Coding, Collaborative Exercises) to build the instructional delivery plan.
          </p>
        </div>

        {/* Primary CTA: Review Recommendations */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsReviewModalOpen(true)}
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 hover:from-indigo-700 hover:to-purple-800 text-white font-black text-xs shadow-md transition-all cursor-pointer transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            <span>Review Recommendations</span>
            {needsReviewTopics > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-mono font-black text-[10px]">
                {needsReviewTopics}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* 2. OVERALL STATS BAR (Topics: 22, Reviewed: 18, Needs Review: 4) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Topics */}
        <div
          onClick={() => setActiveFilter('all')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            activeFilter === 'all'
              ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-slate-900'
              : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${activeFilter === 'all' ? 'text-slate-300' : 'text-slate-400'}`}>
              Total Topics
            </span>
            <BookOpen className={`w-4 h-4 ${activeFilter === 'all' ? 'text-indigo-300' : 'text-slate-400'}`} />
          </div>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black">{totalTopics}</span>
            <span className={`text-xs font-semibold ${activeFilter === 'all' ? 'text-slate-300' : 'text-slate-500'}`}>
              in Syllabus Catalog
            </span>
          </div>
        </div>

        {/* Reviewed Topics */}
        <div
          onClick={() => setActiveFilter('reviewed')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            activeFilter === 'reviewed'
              ? 'bg-emerald-900 text-white border-emerald-900 shadow-md ring-2 ring-emerald-600'
              : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${activeFilter === 'reviewed' ? 'text-emerald-200' : 'text-emerald-700'}`}>
              Reviewed Topics
            </span>
            <CheckCircle2 className={`w-4 h-4 ${activeFilter === 'reviewed' ? 'text-emerald-300' : 'text-emerald-600'}`} />
          </div>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{reviewedTopics}</span>
            <span className={`text-xs font-semibold ${activeFilter === 'reviewed' ? 'text-emerald-200' : 'text-slate-500'}`}>
              Approved Pedagogies Selected
            </span>
          </div>
        </div>

        {/* Needs Review Topics */}
        <div
          onClick={() => setActiveFilter('needs_review')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            activeFilter === 'needs_review'
              ? 'bg-amber-900 text-white border-amber-900 shadow-md ring-2 ring-amber-500'
              : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${activeFilter === 'needs_review' ? 'text-amber-200' : 'text-amber-700'}`}>
              Needs Review
            </span>
            <AlertCircle className={`w-4 h-4 ${activeFilter === 'needs_review' ? 'text-amber-300' : 'text-amber-600'}`} />
          </div>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-amber-600 dark:text-amber-400">{needsReviewTopics}</span>
            <span className={`text-xs font-semibold ${activeFilter === 'needs_review' ? 'text-amber-200' : 'text-slate-500'}`}>
              Action Required
            </span>
          </div>
        </div>
      </div>

      {/* 3. UNIT & STATUS FILTER BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
        {/* Unit Selector Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedUnit('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedUnit === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Units
          </button>
          {[1, 2, 3, 4, 5].map((u) => {
            const isSelected = selectedUnit === u;
            const count = topicPlans.filter((t) => t.unit === u).length;
            return (
              <button
                key={u}
                type="button"
                onClick={() => setSelectedUnit(u)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>Unit {u}</span>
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
            placeholder="Search topic or pedagogy model..."
            className="w-full text-xs pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800"
          />
        </div>
      </div>

      {/* 4. TOPIC-BY-TOPIC RECOMMENDATION CARDS CONTAINER */}
      <div className="space-y-6">
        {filteredTopics.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 shadow-2xs space-y-3">
            <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
            <h4 className="text-sm font-bold text-slate-800">No matching topics found</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your search query or reset the unit/status filters.
            </p>
          </div>
        ) : (
          filteredTopics.map((topicPlan) => {
            const hasSelection = topicPlan.selectedPedagogyIds.length > 0;
            const selectedCount = topicPlan.selectedPedagogyIds.length;

            return (
              <div
                key={topicPlan.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden transition-all"
              >
                {/* Topic Header Bar */}
                <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/30 text-indigo-200 font-mono font-black text-xs border border-indigo-400/30">
                        Unit {topicPlan.unit} • {topicPlan.topicCode}
                      </span>
                      <span className="text-xs text-slate-300 font-semibold font-mono">
                        {topicPlan.unitTitle} • {topicPlan.targetHours} Contact Hours
                      </span>

                      {hasSelection ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {selectedCount} Approved {selectedCount === 1 ? 'Pedagogy' : 'Pedagogies'}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-400/30">
                          <AlertCircle className="w-3.5 h-3.5" />
                          Needs Review
                        </span>
                      )}
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                      {topicPlan.topicTitle}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => handleAcceptAllForTopic(topicPlan.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer border border-white/20"
                      title="Accept all recommended pedagogies for this topic"
                    >
                      <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Accept All</span>
                    </button>
                  </div>
                </div>

                {/* 3 Up to Three NEURO AI Recommended Pedagogies */}
                <div className="p-4 sm:p-5">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {topicPlan.recommendations.map((rec) => {
                      const isSelected = topicPlan.selectedPedagogyIds.includes(rec.id);

                      return (
                        <div
                          key={rec.id}
                          className={`rounded-2xl border p-4.5 flex flex-col justify-between transition-all relative ${
                            isSelected
                              ? 'bg-emerald-50/40 border-emerald-300 ring-2 ring-emerald-500/80 shadow-xs'
                              : 'bg-slate-50/60 border-slate-200 hover:bg-white hover:border-slate-300 shadow-2xs'
                          }`}
                        >
                          {/* Top: Rank, Title, AI Suggested Badge & Duration */}
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center font-mono ${
                                    isSelected
                                      ? 'bg-emerald-600 text-white'
                                      : 'bg-slate-900 text-white'
                                  }`}
                                >
                                  {rec.rank}
                                </span>
                                <div>
                                  <h4 className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                                    {rec.title}
                                  </h4>
                                  <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider block">
                                    {rec.category}
                                  </span>
                                </div>
                              </div>

                              {/* AI Suggested Badge */}
                              {rec.isAiSuggested && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-black border border-amber-200 shrink-0">
                                  <Sparkles className="w-2.5 h-2.5 text-amber-600 animate-pulse" />
                                  AI Suggested
                                </span>
                              )}
                            </div>

                            {/* Short Reason */}
                            <p className="text-xs text-slate-700 leading-relaxed font-medium">
                              {rec.shortReason}
                            </p>

                            {/* Topic Context */}
                            <div className="p-2.5 rounded-xl bg-white/80 border border-slate-200/80 text-[11px] text-slate-600 space-y-1">
                              <div className="flex items-center gap-1 font-bold text-slate-800">
                                <Layers className="w-3 h-3 text-indigo-600" />
                                <span>Topic Context:</span>
                              </div>
                              <p className="leading-snug text-slate-500 font-normal">
                                {rec.topicContext}
                              </p>
                            </div>

                            {/* Duration and ICT Badge */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200/60 text-[11px]">
                              <span className="font-mono font-bold text-slate-700 flex items-center gap-1">
                                <Clock className="w-3 h-3 text-slate-400" />
                                Est. {rec.estimatedDuration}
                              </span>

                              {rec.ictTool && (
                                <span className="text-indigo-600 font-mono text-[10px] font-bold truncate max-w-[140px]" title={rec.ictTool}>
                                  {rec.ictTool}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Action Buttons: Accept, Replace, Edit */}
                          <div className="pt-4 mt-3 border-t border-slate-200/80 flex items-center justify-between gap-2">
                            {/* Accept / Selected Toggle */}
                            <button
                              type="button"
                              onClick={() => handleToggleAcceptPedagogy(topicPlan.id, rec.id)}
                              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-300'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>{isSelected ? 'Accepted' : 'Accept'}</span>
                            </button>

                            {/* Replace */}
                            <button
                              type="button"
                              onClick={() => handleOpenReplace(topicPlan, rec)}
                              className="px-2.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                              title="Replace with alternative active learning methodology"
                            >
                              <RotateCcw className="w-3 h-3 text-slate-500" />
                              <span className="hidden sm:inline">Replace</span>
                            </button>

                            {/* Edit */}
                            <button
                              type="button"
                              onClick={() => handleOpenEdit(topicPlan, rec)}
                              className="px-2.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                              title="Edit duration, reason or details"
                            >
                              <Sliders className="w-3 h-3 text-slate-500" />
                              <span className="hidden sm:inline">Edit</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 5. FOOTER WITH FINAL CTA: Approve Pedagogy Plan */}
      <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
          <span>
            Pedagogy Plan Status: <strong>{isApprovedPlan ? 'Approved & Ratified' : 'Draft Review'}</strong>
          </span>
          <span className="text-slate-300">•</span>
          <span>Approved Pedagogies: <strong>{reviewedTopics} of {totalTopics} Topics Covered</strong></span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => showToast('Pedagogy plan draft saved to syllabus workspace')}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
          >
            Save Draft
          </button>

          {/* Final CTA: Approve Pedagogy Plan */}
          <button
            type="button"
            onClick={handleApproveFullPedagogyPlan}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-black text-xs transition-all cursor-pointer shadow-md ${
              isApprovedPlan
                ? 'bg-emerald-600 text-white ring-2 ring-emerald-600 shadow-emerald-200'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            {isApprovedPlan ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Pedagogy Plan Approved</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Approve Pedagogy Plan</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 6. MODALS */}
      {isReviewModalOpen && (
        <ReviewRecommendationsModal
          isOpen={isReviewModalOpen}
          onClose={() => setIsReviewModalOpen(false)}
          pendingTopics={pendingTopicsList}
          onAcceptPedagogy={handleToggleAcceptPedagogy}
          onAcceptAllForTopic={handleAcceptAllForTopic}
          onApproveAllPending={handleApproveAllPending}
        />
      )}

      {editModalState.isOpen && (
        <PedagogyEditModal
          isOpen={editModalState.isOpen}
          onClose={() => setEditModalState((prev) => ({ ...prev, isOpen: false }))}
          topicTitle={editModalState.topicTitle}
          topicCode={editModalState.topicCode}
          recommendation={editModalState.recommendation}
          mode={editModalState.mode}
          onSaveEdit={handleSaveEdit}
          onSelectReplacement={handleSelectReplacement}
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

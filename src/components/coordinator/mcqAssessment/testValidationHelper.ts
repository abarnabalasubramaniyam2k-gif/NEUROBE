import { QuestionBankItem } from '../questionBank/questionBankTypes';
import { KnowledgeRatioConfig, QuestionValidationResult } from './mcqAssessmentTypes';

export function validateTestQuestionAvailability(
  questionBank: QuestionBankItem[],
  courseCode: string,
  totalQuestionsRequired: number,
  unitConstraints: number[],
  topicConstraints: string[],
  knowledgeRatio: KnowledgeRatioConfig
): QuestionValidationResult {
  // Only Approved questions are eligible for test reuse
  const approvedQuestions = questionBank.filter(
    (q) => (q.status === 'Approved' || q.isEligibleForTest) && (q.type === 'MCQ' || !q.type || q.type === 'Code Analysis')
  );

  // Filter by selected units (if any selected)
  const unitFilteredQuestions =
    unitConstraints.length > 0
      ? approvedQuestions.filter((q) => unitConstraints.includes(q.unit))
      : approvedQuestions;

  // Filter by selected topics (if specific topics specified)
  const topicFilteredQuestions =
    topicConstraints.length > 0
      ? unitFilteredQuestions.filter((q) =>
          topicConstraints.some((t) => q.topic.toLowerCase().includes(t.toLowerCase()) || t.toLowerCase().includes(q.topic.toLowerCase()))
        )
      : unitFilteredQuestions;

  const totalAvailable = topicFilteredQuestions.length;
  const isSufficient = totalAvailable >= totalQuestionsRequired;
  const deficitCount = Math.max(0, totalQuestionsRequired - totalAvailable);

  const unmetConstraints: QuestionValidationResult['unmetConstraints'] = [];

  // 1. Overall count check
  if (!isSufficient) {
    unmetConstraints.push({
      type: 'Overall',
      label: 'Total Eligible MCQ Pool Availability',
      required: totalQuestionsRequired,
      available: totalAvailable,
      deficit: deficitCount,
      remediationTip: `Question Bank needs ${deficitCount} more approved question(s) matching selected units and topics.`,
    });
  }

  // 2. Unit level breakdown
  if (unitConstraints.length > 0) {
    const perUnitTarget = Math.ceil(totalQuestionsRequired / unitConstraints.length);
    unitConstraints.forEach((u) => {
      const inUnit = topicFilteredQuestions.filter((q) => q.unit === u).length;
      if (inUnit < perUnitTarget) {
        unmetConstraints.push({
          type: 'Unit',
          label: `Unit ${u} Constraints`,
          required: perUnitTarget,
          available: inUnit,
          deficit: perUnitTarget - inUnit,
          remediationTip: `Unit ${u} has only ${inUnit} approved question(s), target is ${perUnitTarget}.`,
        });
      }
    });
  }

  // 3. Knowledge ratio breakdown
  const kLevels: Array<{ key: keyof KnowledgeRatioConfig; label: string; prefixes: string[] }> = [
    { key: 'k1k2RememberUnderstand', label: 'K1/K2 (Remember & Understand)', prefixes: ['K1', 'K2'] },
    { key: 'k3Apply', label: 'K3 (Apply)', prefixes: ['K3'] },
    { key: 'k4Analyze', label: 'K4 (Analyze)', prefixes: ['K4'] },
    { key: 'k5k6EvaluateCreate', label: 'K5/K6 (Evaluate & Create)', prefixes: ['K5', 'K6'] },
  ];

  kLevels.forEach((level) => {
    const pct = knowledgeRatio[level.key];
    if (pct > 0) {
      const requiredForLevel = Math.round((pct / 100) * totalQuestionsRequired);
      const availableForLevel = topicFilteredQuestions.filter((q) =>
        level.prefixes.some((p) => q.knowledgeLevel?.startsWith(p))
      ).length;

      if (availableForLevel < requiredForLevel) {
        unmetConstraints.push({
          type: 'KnowledgeLevel',
          label: `${level.label} Ratio (${pct}%)`,
          required: requiredForLevel,
          available: availableForLevel,
          deficit: requiredForLevel - availableForLevel,
          remediationTip: `Target requires ${requiredForLevel} questions, only ${availableForLevel} available.`,
        });
      }
    }
  });

  // Summary message using the exact required pattern
  const summaryMessage = isSufficient
    ? `${totalAvailable} eligible questions available, ${totalQuestionsRequired} required (Sufficient pool validated).`
    : `${totalAvailable} eligible questions available, ${totalQuestionsRequired} required.`;

  return {
    isSufficient,
    requiredCount: totalQuestionsRequired,
    availableCount: totalAvailable,
    deficitCount,
    summaryMessage,
    unmetConstraints,
  };
}

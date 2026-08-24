import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Plus,
  Layers,
  Globe,
  FileCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Search,
  Filter
} from 'lucide-react';
import { AssignedCourse, AcademicStepInfo } from '../types';
import {
  LearningMaterialDocument,
  MaterialGenerationConfig,
  MaterialVersion,
  INITIAL_LEARNING_MATERIALS,
  MATERIAL_TEMPLATES
} from '../learningMaterials/learningMaterialTypes';
import { INITIAL_UNITS_DATA } from '../topicTypes';
import { MaterialGenerationPanel } from '../learningMaterials/MaterialGenerationPanel';
import { TopicNavigationSidebar } from '../learningMaterials/TopicNavigationSidebar';
import { DocumentEditorCenter } from '../learningMaterials/DocumentEditorCenter';
import { MaterialMetadataSidebar } from '../learningMaterials/MaterialMetadataSidebar';
import { VersionHistoryModal } from '../learningMaterials/VersionHistoryModal';
import { ApprovePublishModal } from '../learningMaterials/ApprovePublishModal';
import { RegenerateVersionModal } from '../learningMaterials/RegenerateVersionModal';

interface MaterialsStepProps {
  course: AssignedCourse;
  stepInfo: AcademicStepInfo;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const MaterialsStep: React.FC<MaterialsStepProps> = ({
  course,
  stepInfo,
  onTriggerAiJob,
}) => {
  const [materials, setMaterials] = useState<LearningMaterialDocument[]>(INITIAL_LEARNING_MATERIALS);
  const [activeMaterialId, setActiveMaterialId] = useState<string>(INITIAL_LEARNING_MATERIALS[0].id);

  // View state: 'studio' (3-panel editor) vs 'generate_panel' (new topic synthesis)
  const [viewMode, setViewMode] = useState<'studio' | 'generate_panel'>('studio');
  const [generateInitialTopicId, setGenerateInitialTopicId] = useState<string | undefined>(undefined);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Modals state
  const [isVersionHistoryOpen, setIsVersionHistoryOpen] = useState<boolean>(false);
  const [isApprovePublishOpen, setIsApprovePublishOpen] = useState<boolean>(false);
  const [isRegenerateModalOpen, setIsRegenerateModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'info' | 'warn' } | null>(null);

  const showToast = (text: string, type: 'success' | 'info' | 'warn' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  const activeMaterial =
    materials.find((m) => m.id === activeMaterialId) || materials[0];

  // Helper to open generation panel for a specific topic
  const handleOpenGeneratePanel = (topicId?: string) => {
    setGenerateInitialTopicId(topicId);
    setViewMode('generate_panel');
  };

  // Trigger AI Synthesis for new material
  const handleSynthesizeMaterial = (config: MaterialGenerationConfig) => {
    setIsGenerating(true);
    onTriggerAiJob?.(
      `Synthesizing Course Material for Topic ${config.topicId} using template: ${config.template}`,
      'Learning Materials Generator'
    );

    setTimeout(() => {
      // Find topic details
      const flatTopics = INITIAL_UNITS_DATA.flatMap((u) => u.topics);
      const targetTopic = flatTopics.find((t) => t.id === config.topicId) || {
        id: config.topicId,
        code: '1.4',
        title: 'Queue ADT & Circular Buffer Storage Architecture',
        unit: 1,
        coCode: 'CO1',
        knowledgeLevel: 'K3 Apply',
        description: 'FIFO contract, circular wrap calculations, and lock-free thread queues.',
      };

      const templateObj = MATERIAL_TEMPLATES.find((t) => t.id === config.template);

      const generatedMarkdown = `# Unit ${targetTopic.unit}: Core Syllabus Handout
## ${targetTopic.code || '1.X'} ${targetTopic.title}

> **Course Outcome:** ${targetTopic.coCode || 'CO1'} | **Cognitive Bloom Level:** ${targetTopic.knowledgeLevel || 'K3 Apply'}  
> **Template Archetype:** ${templateObj?.title || 'Comprehensive Lecture Notes'}  
> **NEURO AI Synthesizer:** Verified with textbook syllabus alignment  

---

### 1. Conceptual Overview & System Invariants
${targetTopic.description || 'Detailed architectural model for dynamic storage structures.'}

#### Formal Invariant Contract:
- **Time Complexity:** $O(1)$ optimal amortized insertion and boundary removal.
- **Space Complexity:** $\\Theta(N)$ compact memory footprint with zero pointer fragmentation.

\`\`\`
   [Front Pointer] -> [ Node 1 ] -> [ Node 2 ] -> [ Node 3 ] <- [Rear Pointer]
\`\`\`

---

### 2. Modern C++ Production Implementation

\`\`\`cpp
#include <iostream>
#include <vector>
#include <stdexcept>

template <typename T>
class CircularQueueBuffer {
private:
    std::vector<T> buffer;
    size_t head = 0;
    size_t tail = 0;
    size_t capacity;
    size_t count = 0;

public:
    explicit CircularQueueBuffer(size_t cap) : capacity(cap), buffer(cap) {}

    bool enqueue(const T& item) {
        if (count == capacity) return false; // Overflow guard
        buffer[tail] = item;
        tail = (tail + 1) % capacity;        // Modular ring index
        count++;
        return true;
    }

    bool dequeue(T& outItem) {
        if (count == 0) return false;        // Underflow guard
        outItem = buffer[head];
        head = (head + 1) % capacity;
        count--;
        return true;
    }

    inline bool isEmpty() const { return count == 0; }
    inline size_t size() const { return count; }
};
\`\`\`

---

### 3. Self-Assessment & Analytical Checkpoints

#### Problem 1: Ring Buffer Wrap (Bloom Level: K3 Apply)
Given a circular queue of capacity \`8\` with \`head = 6\` and \`count = 5\`. Calculate the index of the \`tail\` pointer.
- **Solution:** $\\text{tail} = (\\text{head} + \\text{count}) \\pmod{\\text{capacity}} = (6 + 5) \\pmod 8 = 11 \\pmod 8 = \\mathbf{3}$.

#### Problem 2: Cache Performance Analysis (Bloom Level: K4 Analyze)
Compare circular array queues with doubly-linked list queues under high-throughput thread contention.
- Array queues offer contiguous cache line pre-fetching, avoiding dynamic heap malloc overhead.
`;

      const newMaterialId = `mat-${targetTopic.id.replace('top-', '')}-${Date.now().toString().slice(-4)}`;
      const newDoc: LearningMaterialDocument = {
        id: newMaterialId,
        topicId: targetTopic.id,
        topicCode: targetTopic.code || '1.X',
        topicTitle: targetTopic.title,
        unit: targetTopic.unit,
        coCode: targetTopic.coCode || 'CO1',
        knowledgeLevel: targetTopic.knowledgeLevel as any || 'K3 Apply',
        textbookRef: 'T1: Weiss (4th Ed) — Ch. 3',
        referenceBookRef: 'T2: CLRS (3rd Ed) — Ch. 10',
        pedagogy: 'Problem-Based Learning & Live Code Walkthrough',
        status: 'Draft',
        isAiGenerated: true,
        generatedAt: new Date().toISOString(),
        currentVersion: 'v1.0',
        contentMarkdown: generatedMarkdown,
        author: 'NEURO AI (Course Coordinator Draft)',
        tags: ['Queue', 'FIFO', 'Ring Buffer', 'Cache Locality'],
        estimatedReadTimeMinutes: 12,
        versions: [
          {
            versionNumber: 'v1.0',
            createdAt: new Date().toISOString(),
            createdBy: 'NEURO AI Engine',
            status: 'Draft',
            changelog: `Initial generation for Topic ${targetTopic.code}: ${targetTopic.title}`,
            contentMarkdown: generatedMarkdown,
            wordCount: generatedMarkdown.split(/\s+/).length,
            isAiGenerated: true,
            templateUsed: config.template,
          },
        ],
      };

      // If material for topic already exists, replace or add
      setMaterials((prev) => {
        const existingIdx = prev.findIndex((m) => m.topicId === targetTopic.id);
        if (existingIdx >= 0) {
          const updated = [...prev];
          updated[existingIdx] = newDoc;
          return updated;
        }
        return [newDoc, ...prev];
      });

      setActiveMaterialId(newMaterialId);
      setIsGenerating(false);
      setViewMode('studio');
      showToast(`Generated draft material for ${targetTopic.code} ${targetTopic.title}!`, 'success');
    }, 1200);
  };

  // Save content edits
  const handleSaveContent = (newMarkdown: string) => {
    if (!activeMaterial) return;
    setMaterials((prev) =>
      prev.map((m) => {
        if (m.id === activeMaterial.id) {
          const wordCount = newMarkdown.split(/\s+/).filter(Boolean).length;
          return {
            ...m,
            contentMarkdown: newMarkdown,
            estimatedReadTimeMinutes: Math.max(1, Math.ceil(wordCount / 180)),
          };
        }
        return m;
      })
    );
    showToast('Saved draft edits to current version.', 'info');
  };

  // Submit draft for review
  const handleSubmitForReview = () => {
    if (!activeMaterial) return;
    setMaterials((prev) =>
      prev.map((m) => {
        if (m.id === activeMaterial.id) {
          return { ...m, status: 'Under Review' };
        }
        return m;
      })
    );
    onTriggerAiJob?.(
      `Submitted ${activeMaterial.topicCode} (${activeMaterial.topicTitle}) for Coordinator Review`,
      'Curriculum Review Hub'
    );
    showToast(`Submitted ${activeMaterial.topicCode} for Academic Review!`, 'info');
  };

  // Approve / Publish Modal confirmation
  const handleConfirmApprove = (
    action: 'approve_internal' | 'approve_and_publish',
    approverName: string,
    notes: string
  ) => {
    if (!activeMaterial) return;
    const newStatus = action === 'approve_and_publish' ? 'Published' : 'Approved';

    setMaterials((prev) =>
      prev.map((m) => {
        if (m.id === activeMaterial.id) {
          return {
            ...m,
            status: newStatus,
            approver: approverName,
            approvedAt: new Date().toISOString(),
            publishedAt: action === 'approve_and_publish' ? new Date().toISOString() : undefined,
          };
        }
        return m;
      })
    );

    setIsApprovePublishOpen(false);
    onTriggerAiJob?.(
      `Coordinator ratified ${activeMaterial.topicCode} as ${newStatus}. Student-Visible: ${action === 'approve_and_publish'}`,
      'NBA Quality Assurance'
    );
    showToast(
      action === 'approve_and_publish'
        ? `Material Approved & Published live to Student LMS Portal!`
        : `Material Approved internally by ${approverName}.`,
      'success'
    );
  };

  // Regenerate as new version (never overwrite approved)
  const handleConfirmRegenerate = (
    config: MaterialGenerationConfig,
    nextVersionTag: string,
    changelog: string
  ) => {
    if (!activeMaterial) return;
    setIsGenerating(true);

    setTimeout(() => {
      const updatedMarkdown = `${activeMaterial.contentMarkdown}

---

### Additional Revision Notes & Advanced Invariants (${nextVersionTag})
- **Enhanced Proofs:** Derived closed-form recurrence relations for worst-case amortized bounds.
- **Edge Case Defenses:** Added strict bounds checking for concurrent memory corruption scenarios.
- **Instructional Focus:** Integrated active learning prompts with Bloom K3/K4 verification drills.
`;

      const newVersionObj: MaterialVersion = {
        versionNumber: nextVersionTag,
        createdAt: new Date().toISOString(),
        createdBy: 'NEURO AI + Coordinator',
        status: 'Draft',
        changelog: changelog || `Automated synthesis iteration ${nextVersionTag}`,
        contentMarkdown: updatedMarkdown,
        wordCount: updatedMarkdown.split(/\s+/).length,
        isAiGenerated: true,
        templateUsed: config.template,
      };

      setMaterials((prev) =>
        prev.map((m) => {
          if (m.id === activeMaterial.id) {
            return {
              ...m,
              currentVersion: nextVersionTag,
              status: 'Draft', // New generated version starts as Draft
              contentMarkdown: updatedMarkdown,
              generatedAt: new Date().toISOString(),
              versions: [...m.versions, newVersionObj],
            };
          }
          return m;
        })
      );

      setIsGenerating(false);
      setIsRegenerateModalOpen(false);
      showToast(`Synthesized ${nextVersionTag} Draft! Prior version preserved in history.`, 'success');
    }, 1000);
  };

  // Restore past version from history
  const handleRestoreVersion = (version: MaterialVersion) => {
    if (!activeMaterial) return;
    setMaterials((prev) =>
      prev.map((m) => {
        if (m.id === activeMaterial.id) {
          return {
            ...m,
            currentVersion: version.versionNumber,
            contentMarkdown: version.contentMarkdown,
            status: version.status,
          };
        }
        return m;
      })
    );
    setIsVersionHistoryOpen(false);
    showToast(`Restored version ${version.versionNumber} as active working baseline.`, 'info');
  };

  return (
    <div className="space-y-5">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom duration-300">
          <div
            className={`px-4 py-2.5 rounded-xl font-bold text-xs shadow-xl flex items-center gap-2 border ${
              toastMessage.type === 'success'
                ? 'bg-emerald-950 text-emerald-100 border-emerald-500'
                : 'bg-indigo-950 text-indigo-100 border-indigo-500'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage.text}</span>
          </div>
        </div>
      )}

      {/* Primary Header & Action Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              NEURO AI Learning Materials Studio
            </span>
            <span className="text-xs text-slate-400 font-mono">
              {course.code} • {course.title}
            </span>
          </div>
          <h2 className="text-lg font-black text-slate-900">
            Course Learning Materials & Digital Instructional Handouts
          </h2>
          <p className="text-xs text-slate-500">
            Curriculum-grounded document editor with versioning, syllabus metadata, and institutional LMS student-visibility controls.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          {viewMode === 'studio' ? (
            <button
              type="button"
              onClick={() => handleOpenGeneratePanel()}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-2 shadow-2xs transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
              <span>Generate Material with NEURO AI</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setViewMode('studio')}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 shadow-2xs transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Back to Document Studio</span>
            </button>
          )}
        </div>
      </div>

      {/* MAIN VIEW: Generation Panel OR 3-Panel Document Studio */}
      {viewMode === 'generate_panel' ? (
        <MaterialGenerationPanel
          course={course}
          initialTopicId={generateInitialTopicId}
          onGenerate={handleSynthesizeMaterial}
          onCancel={() => setViewMode('studio')}
          isGenerating={isGenerating}
        />
      ) : (
        /* PREMIUM 3-PANEL DOCUMENT EDITOR SCREEN */
        <div className="flex flex-col lg:flex-row gap-4 items-start">
          {/* Left Panel: Course / Topic Navigation Sidebar */}
          <TopicNavigationSidebar
            materials={materials}
            activeMaterialId={activeMaterialId}
            onSelectMaterial={(mat) => setActiveMaterialId(mat.id)}
            onOpenGenerateModal={(topicId) => handleOpenGeneratePanel(topicId)}
          />

          {/* Center Panel: Editable Generated Document Studio */}
          {activeMaterial ? (
            <DocumentEditorCenter
              material={activeMaterial}
              onSaveContent={handleSaveContent}
            />
          ) : (
            <div className="flex-1 min-h-[500px] bg-white rounded-2xl border border-slate-200 p-8 flex flex-col items-center justify-center text-center">
              <BookOpen className="w-12 h-12 text-slate-300 mb-3" />
              <h3 className="font-bold text-slate-800 text-sm">No Material Selected</h3>
              <p className="text-xs text-slate-500 max-w-sm mt-1 mb-4">
                Select a topic from the left sidebar or generate a new study handout with NEURO AI.
              </p>
              <button
                type="button"
                onClick={() => handleOpenGeneratePanel()}
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Material</span>
              </button>
            </div>
          )}

          {/* Right Panel: Material Metadata, Versioning & Actions */}
          {activeMaterial && (
            <MaterialMetadataSidebar
              material={activeMaterial}
              onOpenVersionHistory={() => setIsVersionHistoryOpen(true)}
              onOpenRegenerateModal={() => setIsRegenerateModalOpen(true)}
              onOpenApprovePublishModal={() => setIsApprovePublishOpen(true)}
              onSubmitForReview={handleSubmitForReview}
              onSaveDraft={() => handleSaveContent(activeMaterial.contentMarkdown)}
            />
          )}
        </div>
      )}

      {/* MODALS */}
      {/* Version History & Side-by-Side Comparison Modal */}
      {isVersionHistoryOpen && activeMaterial && (
        <VersionHistoryModal
          material={activeMaterial}
          onClose={() => setIsVersionHistoryOpen(false)}
          onRestoreVersion={handleRestoreVersion}
        />
      )}

      {/* Approve / Publish Modal */}
      {isApprovePublishOpen && activeMaterial && (
        <ApprovePublishModal
          material={activeMaterial}
          onClose={() => setIsApprovePublishOpen(false)}
          onConfirmApprove={handleConfirmApprove}
        />
      )}

      {/* Regenerate as New Version Modal */}
      {isRegenerateModalOpen && activeMaterial && (
        <RegenerateVersionModal
          material={activeMaterial}
          onClose={() => setIsRegenerateModalOpen(false)}
          onConfirmRegenerate={handleConfirmRegenerate}
          isGenerating={isGenerating}
        />
      )}
    </div>
  );
};

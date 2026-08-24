import { BloomKnowledgeLevel } from '../topicTypes';

export type MaterialStatus = 'Draft' | 'Under Review' | 'Approved' | 'Published' | 'Archived';

export type MaterialTemplateType =
  | 'comprehensive_lecture'
  | 'concept_deep_dive'
  | 'lab_practical_guide'
  | 'exam_revision_cheat_sheet'
  | 'interactive_tutorial';

export interface MaterialVersion {
  versionNumber: string; // e.g. 'v1.0', 'v1.1', 'v2.0'
  createdAt: string;
  createdBy: string;
  status: MaterialStatus;
  changelog: string;
  contentMarkdown: string;
  wordCount: number;
  isAiGenerated: boolean;
  templateUsed?: MaterialTemplateType;
}

export interface LearningMaterialDocument {
  id: string;
  topicId: string;
  topicCode: string;
  topicTitle: string;
  unit: number;
  coCode: string;
  knowledgeLevel: BloomKnowledgeLevel;
  textbookRef: string;
  referenceBookRef: string;
  pedagogy: string;
  status: MaterialStatus;
  isAiGenerated: boolean;
  generatedAt: string;
  currentVersion: string; // e.g. 'v2.0'
  contentMarkdown: string;
  author: string;
  approver?: string;
  approvedAt?: string;
  publishedAt?: string;
  tags: string[];
  versions: MaterialVersion[];
  estimatedReadTimeMinutes: number;
}

export interface MaterialGenerationConfig {
  topicId: string;
  template: MaterialTemplateType;
  narrativePrompt: string;
  includeExamples: boolean;
  includeExercises: boolean;
  codeLanguage: 'C++' | 'Python' | 'Java' | 'Pseudocode';
  targetAudience: 'Undergraduate Tier-1' | 'Diploma Fast-Track' | 'Advanced Honours';
}

export const MATERIAL_TEMPLATES: {
  id: MaterialTemplateType;
  title: string;
  description: string;
  badge: string;
}[] = [
  {
    id: 'comprehensive_lecture',
    title: 'Comprehensive Lecture Notes & Code Walkthrough',
    description: 'In-depth conceptual theory, architecture diagrams, runnable code drills, and complexity proofs.',
    badge: 'Standard Lecture',
  },
  {
    id: 'concept_deep_dive',
    title: 'Concept Deep Dive & Mathematical Proof',
    description: 'Rigorous mathematical invariants, recurrence relations, Big-O derivations, and theorem proofs.',
    badge: 'Advanced Theory',
  },
  {
    id: 'lab_practical_guide',
    title: 'Lab Practical Guide & Step-by-Step Drill',
    description: 'Hands-on coding exercises, input/output test specifications, debugging checkpoints, and memory profiling.',
    badge: 'Laboratory',
  },
  {
    id: 'exam_revision_cheat_sheet',
    title: 'Exam Revision & Key Formula Cheat Sheet',
    description: 'High-yield summary, memory formulas, comparative tables, common pitfalls, and quick recall flashpoints.',
    badge: 'High Yield',
  },
  {
    id: 'interactive_tutorial',
    title: 'Interactive Tutorial with Real-World Case Study',
    description: 'Scenario-driven engineering problem, industry application, think-pair-share prompts, and solution trace.',
    badge: 'Case Study',
  },
];

// Rich default mock learning materials across topics
export const INITIAL_LEARNING_MATERIALS: LearningMaterialDocument[] = [
  {
    id: 'mat-1-1',
    topicId: 'top-1-1',
    topicCode: '1.1',
    topicTitle: 'Abstract Data Types (ADTs) & Array Storage Architecture',
    unit: 1,
    coCode: 'CO1',
    knowledgeLevel: 'K2 Understand',
    textbookRef: 'T1: Weiss (4th Ed) — Ch. 3.1 & 3.2',
    referenceBookRef: 'R1: Gilberg & Forouzan — Ch. 2',
    pedagogy: 'Interactive Lecture & Visual Memory Modeling',
    status: 'Published',
    isAiGenerated: true,
    generatedAt: '2026-08-20T09:15:00.000Z',
    currentVersion: 'v2.0',
    author: 'Dr. Arun Kumar (Course Coordinator)',
    approver: 'Prof. R. Sundaram (Head of Academic Council)',
    approvedAt: '2026-08-21T14:30:00.000Z',
    publishedAt: '2026-08-21T15:00:00.000Z',
    tags: ['ADT', 'Memory Model', 'Row-Major', 'Column-Major', 'Cache Locality'],
    estimatedReadTimeMinutes: 14,
    contentMarkdown: `# Unit 1: Linear Data Structures
## 1.1 Abstract Data Types (ADTs) & Array Storage Architecture

> **Course Outcome:** CO1 — Understand and implement linear data structures with formal complexity bounds  
> **Cognitive Level:** K2 Understand / K3 Apply | **Prescribed Textbook:** Weiss Ch. 3.1–3.2  
> **Accreditation Standard:** NBA Tier-1 Criterion 2 compliant instructional handout  

---

### 1. Architectural Definition of an Abstract Data Type (ADT)
An **Abstract Data Type (ADT)** is a mathematical model for data types where a data type is defined by its behavior (semantics) from the point of view of a *user* of the data, specifically in terms of possible values, possible operations on data of this type, and the behavior of these operations.

\`\`\`
   +--------------------------------------------------------+
   |                  APPLICATION PROGRAM                   |
   |              (Interacts only with ADT API)             |
   +--------------------------------------------------------+
                              | (Public Method Invocations)
                              v
   +--------------------------------------------------------+
   |                   ABSTRACT DATA TYPE                   |
   |   Operations: insert(), delete(), search(), size()     |
   +--------------------------------------------------------+
                              | (Encapsulated Memory Layout)
                              v
   +--------------------------------------------------------+
   |                PHYSICAL DATA STRUCTURE                 |
   |       (Contiguous Array, Linked List, Heap RAM)        |
   +--------------------------------------------------------+
\`\`\`

#### Key Characteristics of ADTs:
1. **Encapsulation & Data Hiding:** Implementation details (such as whether memory is dynamically reallocated via pointers or static buffers) are completely concealed from the calling client.
2. **Interface Invariance:** The interface contract remains constant even if the underlying storage engine is refactored from an array to an unrolled linked list.
3. **Formal Axiomatic Contracts:** Operations guarantee time-complexity invariants (e.g. $O(1)$ indexed access for array ADTs).

---

### 2. Multi-Dimensional Array Memory Mapping Equations
In physical computer memory (DRAM), memory is structured as a contiguous, one-dimensional sequence of byte addresses. To store a multi-dimensional array $A[N_1][N_2]$, the programming language compiler maps multi-index tuples into a flat 1D byte offset.

#### 2.1 Row-Major Ordering (C, C++, Python NumPy default)
In row-major order, consecutive elements of the same row are stored contiguously in memory addresses:

$$\\text{Address}(A[i][j]) = \\text{BaseAddress} + (i \\times N_2 + j) \\times S$$

Where:
- $\\text{BaseAddress} =$ Starting memory address of array $A$ (e.g. \`0x7FFF0000\`)
- $i =$ Target row index ($0 \\le i < N_1$)
- $j =$ Target column index ($0 \\le j < N_2$)
- $N_2 =$ Number of columns per row
- $S =$ Element size in bytes (e.g., 4 bytes for \`int32_t\`, 8 bytes for \`double\`)

#### 2.2 Column-Major Ordering (FORTRAN, MATLAB, R)
In column-major order, consecutive elements of the same column are stored sequentially:

$$\\text{Address}(A[i][j]) = \\text{BaseAddress} + (j \\times N_1 + i) \\times S$$

---

### 3. C++ Modern Implementation: Cache-Conscious Matrix Vector

\`\`\`cpp
#include <iostream>
#include <vector>
#include <chrono>

template <typename T>
class DenseMatrix2D {
private:
    size_t rows;
    size_t cols;
    std::vector<T> data; // Contiguous row-major 1D flat storage

public:
    DenseMatrix2D(size_t r, size_t c, T defaultVal = T())
        : rows(r), cols(c), data(r * c, defaultVal) {}

    // Inline row-major element accessor
    inline T& at(size_t r, size_t c) {
        return data[r * cols + c];
    }

    inline const T& at(size_t r, size_t c) const {
        return data[r * cols + c];
    }

    // Cache-friendly row traversal: O(1) L1-Cache Miss Rate
    T computeRowSum() const {
        T sum = 0;
        for (size_t i = 0; i < rows; ++i) {
            for (size_t j = 0; j < cols; ++j) {
                sum += data[i * cols + j]; // Sequential spatial memory access
            }
        }
        return sum;
    }
};
\`\`\`

---

### 4. Pedagogical Checkpoint & Self-Assessment Exercises

#### Exercise 1: Address Computation (Bloom Level: K3 Apply)
Given an array \`float Table[10][20]\` starting at base address \`1000\` in decimal. Each float occupies \`4 bytes\`. Calculate:
1. The memory address of \`Table[4][7]\` assuming **Row-Major** layout.
2. The memory address of \`Table[4][7]\` assuming **Column-Major** layout.

*Solution Check:*
- **Row-Major:** $1000 + (4 \\times 20 + 7) \\times 4 = 1000 + (87 \\times 4) = 1000 + 348 = \\mathbf{1348}$
- **Column-Major:** $1000 + (7 \\times 10 + 4) \\times 4 = 1000 + (74 \\times 4) = 1000 + 296 = \\mathbf{1296}$

#### Exercise 2: Spatial Locality Pitfall Analysis (Bloom Level: K4 Analyze)
Why does column-wise iteration over a large $4096 \\times 4096$ C++ array execute up to **10x to 15x slower** than row-wise iteration on modern x86 CPU architectures?
- *Explanation:* Modern CPUs fetch memory into 64-byte L1/L2 cache lines. Row-major sequential reads exploit spatial locality, loading 16 consecutive 4-byte integers into cache simultaneously. Column-major strides in C++ jump across $4096 \\times 4 = 16\\text{ KB}$ boundaries, incurring a cache miss on almost every individual memory load.
`,
    versions: [
      {
        versionNumber: 'v1.0',
        createdAt: '2026-08-20T09:15:00.000Z',
        createdBy: 'NEURO AI Engine',
        status: 'Archived',
        changelog: 'Initial baseline draft generated from approved syllabus topic 1.1.',
        wordCount: 520,
        isAiGenerated: true,
        contentMarkdown: '# Unit 1: Linear Data Structures\n## 1.1 Abstract Data Types\nInitial preliminary draft covering basic ADT definitions and 1D arrays.',
      },
      {
        versionNumber: 'v2.0',
        createdAt: '2026-08-21T14:00:00.000Z',
        createdBy: 'Dr. Arun Kumar (Coordinator)',
        status: 'Published',
        changelog: 'Added formal row/column major math formulas, cache locality proofs, and C++ code examples.',
        wordCount: 840,
        isAiGenerated: true,
        contentMarkdown: '', // Synced with main
      },
    ],
  },
  {
    id: 'mat-1-2',
    topicId: 'top-1-2',
    topicCode: '1.2',
    topicTitle: 'Singly Linked Lists, Node Topologies & Boundary Traversal',
    unit: 1,
    coCode: 'CO1',
    knowledgeLevel: 'K3 Apply',
    textbookRef: 'T1: Weiss (4th Ed) — Ch. 3.3',
    referenceBookRef: 'R1: Gilberg & Forouzan — Ch. 3',
    pedagogy: 'Problem-Based Learning & Live Debugging',
    status: 'Approved',
    isAiGenerated: true,
    generatedAt: '2026-08-21T11:00:00.000Z',
    currentVersion: 'v1.1',
    author: 'Dr. Arun Kumar',
    approver: 'Dr. Arun Kumar',
    approvedAt: '2026-08-22T08:00:00.000Z',
    tags: ['Singly Linked List', 'Pointers', 'Sentinel Nodes', 'Dynamic Memory'],
    estimatedReadTimeMinutes: 12,
    contentMarkdown: `# Unit 1: Linear Data Structures
## 1.2 Singly Linked Lists, Node Topologies & Boundary Traversal

> **Course Outcome:** CO1 — Implement linear data structures with robust memory safety  
> **Bloom Taxonomy:** K3 Apply | **Textbook Reference:** Weiss Ch. 3.3  

---

### 1. Pointer Invariants & Sentinel Head Architecture
A Singly Linked List is a dynamic linear data structure composed of self-referential nodes. Each node encapsulates a data payload and a forwarding pointer (\`next\`) pointing to the successor node or \`nullptr\`.

\`\`\`
   +-------------+       +-------------+       +-------------+
   | Head Node   | ----> | Data: [10]  | ----> | Data: [25]  | ----> nullptr
   | (Sentinel)  |       | Next: *     |       | Next: *     |
   +-------------+       +-------------+       +-------------+
\`\`\`

### 2. Time Complexity Summary
| Operation | Head Insertion / Deletion | Tail Insertion (with tail pointer) | Arbitrary Search | Index At $(k)$ |
| :--- | :--- | :--- | :--- | :--- |
| **Array Vector** | $O(N)$ (Shift required) | $O(1)$ amortized | $O(N)$ / $O(\\log N)$ sorted | $O(1)$ Instant |
| **Singly Linked List** | $\\mathbf{O(1)}$ Instant | $\\mathbf{O(1)}$ Instant | $O(N)$ Sequential | $O(k)$ Sequential |

---

### 3. C++ Pointer-Safe Reversal Algorithm

\`\`\`cpp
struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nextTemp = curr->next; // Cache successor pointer
        curr->next = prev;               // Invert link direction
        prev = curr;                     // Advance predecessor window
        curr = nextTemp;                 // Advance cursor
    }
    return prev; // New head pointer
}
\`\`\`
`,
    versions: [
      {
        versionNumber: 'v1.0',
        createdAt: '2026-08-21T11:00:00.000Z',
        createdBy: 'NEURO AI Engine',
        status: 'Archived',
        changelog: 'Initial auto-generation from topic 1.2.',
        wordCount: 410,
        isAiGenerated: true,
        contentMarkdown: '',
      },
      {
        versionNumber: 'v1.1',
        createdAt: '2026-08-22T07:45:00.000Z',
        createdBy: 'Dr. Arun Kumar',
        status: 'Approved',
        changelog: 'Refined in-place reversal algorithm proof and ASCII node diagram.',
        wordCount: 620,
        isAiGenerated: true,
        contentMarkdown: '',
      },
    ],
  },
  {
    id: 'mat-1-3',
    topicId: 'top-1-3',
    topicCode: '1.3',
    topicTitle: 'Stack ADT: LIFO Principle, Array vs Pointer Representations',
    unit: 1,
    coCode: 'CO1',
    knowledgeLevel: 'K3 Apply',
    textbookRef: 'T1: Weiss (4th Ed) — Ch. 3.6',
    referenceBookRef: 'R1: Gilberg & Forouzan — Ch. 4',
    pedagogy: 'Live Coding & Shunting-Yard Simulation',
    status: 'Under Review',
    isAiGenerated: true,
    generatedAt: '2026-08-22T02:10:00.000Z',
    currentVersion: 'v1.0',
    author: 'Priya Selvam (Assistant Professor)',
    tags: ['Stack', 'LIFO', 'Postfix Evaluation', 'Parenthesis Balance'],
    estimatedReadTimeMinutes: 10,
    contentMarkdown: `# Unit 1: Linear Data Structures
## 1.3 Stack ADT: LIFO Principle & Applications

> **Course Outcome:** CO1 — Design and implement LIFO/FIFO storage models  
> **Status:** Under Review by Course Coordinator  

### 1. The LIFO Abstract Contract
A Stack guarantees that the most recently inserted item is the first element removed (\`Last-In, First-Out\`).

\`\`\`
      |           |
      | [ Data 3] | <--- Top of Stack (TOS)
      | [ Data 2] |
      | [ Data 1] |
      +-----------+
\`\`\`

#### Fundamental Methods:
- \`push(x)\`: $O(1)$
- \`pop()\`: $O(1)$
- \`top() / peek()\`: $O(1)$
- \`isEmpty()\`: $O(1)$

### 2. Shunting-Yard Infix to Postfix Algorithm
Dijkstra's Shunting-Yard algorithm processes operator precedence stacks to convert human-readable infix expressions ($A + B \\times C$) into postfix expressions ($A\\ B\\ C \\times +$) suitable for hardware execution engines.
`,
    versions: [
      {
        versionNumber: 'v1.0',
        createdAt: '2026-08-22T02:10:00.000Z',
        createdBy: 'Priya Selvam',
        status: 'Under Review',
        changelog: 'Generated Stack notes and submitted for coordinator review.',
        wordCount: 480,
        isAiGenerated: true,
        contentMarkdown: '',
      },
    ],
  },
  {
    id: 'mat-2-1',
    topicId: 'top-2-1',
    topicCode: '2.1',
    topicTitle: 'Binary Search Trees (BST): Insertion, Deletion, Predecessor/Successor Invariants',
    unit: 2,
    coCode: 'CO2',
    knowledgeLevel: 'K3 Apply',
    textbookRef: 'T1: Weiss (4th Ed) — Ch. 4.3',
    referenceBookRef: 'T2: CLRS (3rd Ed) — Ch. 12',
    pedagogy: 'Visual Animation & VisuAlgo Simulator',
    status: 'Published',
    isAiGenerated: true,
    generatedAt: '2026-08-19T10:00:00.000Z',
    currentVersion: 'v1.0',
    author: 'Dr. Arun Kumar',
    approver: 'Academic Board',
    approvedAt: '2026-08-20T11:00:00.000Z',
    publishedAt: '2026-08-20T11:30:00.000Z',
    tags: ['BST', 'Tree Invariant', 'In-order Traversal', 'Hibbard Deletion'],
    estimatedReadTimeMinutes: 15,
    contentMarkdown: `# Unit 2: Non-Linear Data Structures (Trees)
## 2.1 Binary Search Trees (BST) & Search Invariants

> **Course Outcome:** CO2 — Implement hierarchical tree search structures and balanced search models  
> **NBA SAR Criterion 2 Validated**

### 1. BST Invariant Property
For every node $X$ in a Binary Search Tree:
1. Every key in the **left subtree** of $X$ is strictly smaller than $X.key$
2. Every key in the **right subtree** of $X$ is strictly greater than $X.key$

\`\`\`
             ( 50 )
            /      \\
        ( 30 )    ( 70 )
        /    \\    /    \\
      (20)  (40)(60)  (80)
\`\`\`

### 2. Hibbard Three-Case Deletion
- **Case 0 (Leaf Node):** Unlink node and reclaim memory ($O(1)$ pointer update).
- **Case 1 (Single Child):** Bypass target node by connecting parent directly to child.
- **Case 2 (Two Children):** Replace target node key with its **In-Order Successor** (minimum element in the right subtree), then delete the successor node.
`,
    versions: [
      {
        versionNumber: 'v1.0',
        createdAt: '2026-08-19T10:00:00.000Z',
        createdBy: 'Dr. Arun Kumar',
        status: 'Published',
        changelog: 'Official Unit 2 BST core study notes.',
        wordCount: 710,
        isAiGenerated: true,
        contentMarkdown: '',
      },
    ],
  },
  {
    id: 'mat-3-1',
    topicId: 'top-3-1',
    topicCode: '3.1',
    topicTitle: 'Graph Representations (Adjacency Matrix vs List) & BFS/DFS Traversal',
    unit: 3,
    coCode: 'CO3',
    knowledgeLevel: 'K3 Apply',
    textbookRef: 'T1: Weiss (4th Ed) — Ch. 9.1',
    referenceBookRef: 'T2: CLRS (3rd Ed) — Ch. 22',
    pedagogy: 'Problem-Based Learning & Network Tracing',
    status: 'Draft',
    isAiGenerated: true,
    generatedAt: '2026-08-22T04:30:00.000Z',
    currentVersion: 'v1.0',
    author: 'Dr. Arun Kumar',
    tags: ['Graph', 'BFS', 'DFS', 'Adjacency List', 'Topological Sort'],
    estimatedReadTimeMinutes: 11,
    contentMarkdown: `# Unit 3: Graph Structures & Network Algorithms
## 3.1 Graph Representations & Traversal Dynamics

> **Course Outcome:** CO3 — Analyze and implement graph traversal and shortest-path graph algorithms  
> **Status:** Coordinator Working Draft  

### 1. Comparative Storage Architecture
| Representation | Space Complexity | Edge Existence Query $(u, v)$ | Iterate All Neighbors of $u$ |
| :--- | :--- | :--- | :--- |
| **Adjacency Matrix** | $\\Theta(V^2)$ | $\\Theta(1)$ Instant | $\\Theta(V)$ |
| **Adjacency List** | $\\Theta(V + E)$ | $O(\\text{deg}(u))$ | $\\Theta(\\text{deg}(u))$ Optimal |

\`\`\`cpp
// Efficient Adjacency List using C++ STL
#include <vector>
using Graph = std::vector<std::vector<int>>;

void addEdge(Graph& adj, int u, int v) {
    adj[u].push_back(v);
    adj[v].push_back(u); // For undirected graph
}
\`\`\`
`,
    versions: [
      {
        versionNumber: 'v1.0',
        createdAt: '2026-08-22T04:30:00.000Z',
        createdBy: 'NEURO AI Engine',
        status: 'Draft',
        changelog: 'Initial auto-generated graph materials draft.',
        wordCount: 390,
        isAiGenerated: true,
        contentMarkdown: '',
      },
    ],
  },
];

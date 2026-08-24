import { QuestionBankItem } from './questionBankTypes';

export const INITIAL_QUESTION_BANK_DATA: QuestionBankItem[] = [
  {
    id: 'qb_001',
    qNo: 'Q101',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    unit: 2,
    unitTitle: 'Unit 2: Non-Linear Data Structures (Trees & AVL)',
    topic: 'AVL Tree Rotations & Height Balance Factor',
    coCode: 'CO2',
    knowledgeLevel: 'K4 Analyze',
    type: 'MCQ',
    marks: 2,
    questionText:
      'In an AVL tree, after inserting an element into the left subtree of the right child of a node resulting in a balance factor of -2, which composite rotation is mathematically mandatory to restore the AVL invariant?',
    options: [
      { key: 'A', text: 'Single Left-Left (LL) Rotation', isCorrect: false, distractorRationale: 'LL rotation is applied when balance factor is +2 and insertion is in left-left child.' },
      { key: 'B', text: 'Right-Left (RL) Double Rotation', isCorrect: true, distractorRationale: 'Correct: Insertion in right child’s left subtree causes a Right-Left zig-zag imbalance requiring RL rotation.' },
      { key: 'C', text: 'Left-Right (LR) Double Rotation', isCorrect: false, distractorRationale: 'LR rotation is for insertion in left child’s right subtree when balance factor is +2.' },
      { key: 'D', text: 'Single Right-Right (RR) Rotation', isCorrect: false, distractorRationale: 'RR rotation is for simple straight-line right-right chain imbalance.' }
    ],
    correctAnswer: 'B',
    explanation:
      'When an insertion occurs in the left subtree of the right child of an unbalanced node (Node BF = -2, Right Child BF = +1), a zig-zag configuration is created. To restore the strict height balance property (|h_L - h_R| <= 1), an RL rotation is executed: first a Right Rotation on the right child, followed by a Left Rotation on the root node.',
    source: 'NEURO AI Synthesizer (Gemini 2.5)',
    status: 'Approved',
    version: 'v1.1',
    aiConfidence: 97,
    aiSuggested: true,
    modelSignature: 'NEURO-Taxonomy-v4.2-Flash',
    createdAt: '2026-02-18 10:24 AM',
    lastModified: '2026-02-22 03:15 PM',
    reviewedBy: 'Dr. Sivakumar Ramasamy',
    reviewerNotes: 'Verified against Mark Allen Weiss textbook section 4.4. Accurate distractor formulation.',
    approvedBy: 'Arun Kumar (Course Coordinator)',
    approvedAt: '2026-02-22 04:00 PM',
    isEligibleForTest: true,
    timesUsedInAssessments: 3
  },
  {
    id: 'qb_002',
    qNo: 'Q102',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    unit: 1,
    unitTitle: 'Unit 1: Linear Data Structures (Stacks & Queues)',
    topic: 'Infix to Postfix Conversion & Operator Precedence',
    coCode: 'CO1',
    knowledgeLevel: 'K3 Apply',
    type: 'MCQ',
    marks: 2,
    questionText:
      'What is the resulting postfix expression when converting the infix expression `A + B * (C - D) / E` using an operator stack with standard arithmetic precedence and associativity?',
    options: [
      { key: 'A', text: 'A B C D - * E / +', isCorrect: true, distractorRationale: 'Correct standard postfix form following BODMAS.' },
      { key: 'B', text: 'A B + C D - * E /', isCorrect: false, distractorRationale: 'Incorrectly gives addition higher precedence than multiplication.' },
      { key: 'C', text: '+ A / * B - C D E', isCorrect: false, distractorRationale: 'This is the prefix representation, not postfix.' },
      { key: 'D', text: 'A B C * D - E / +', isCorrect: false, distractorRationale: 'Misplaces parenthesis boundary around (C - D).' }
    ],
    correctAnswer: 'A',
    explanation:
      'Following standard stack parsing: (C - D) evaluates first to `C D -`. Next, `B * (C - D)` yields `B C D - *`. Division with E gives `B C D - * E /`. Finally, addition with A produces `A B C D - * E / +`.',
    source: 'NEURO AI Synthesizer (Gemini 2.5)',
    status: 'Approved',
    version: 'v1.0',
    aiConfidence: 99,
    aiSuggested: true,
    modelSignature: 'NEURO-Taxonomy-v4.2-Flash',
    createdAt: '2026-02-19 11:10 AM',
    lastModified: '2026-02-20 09:30 AM',
    reviewedBy: 'Priya Selvam',
    reviewerNotes: 'Verified step-by-step operand/operator stack trace.',
    approvedBy: 'Arun Kumar (Course Coordinator)',
    approvedAt: '2026-02-21 02:00 PM',
    isEligibleForTest: true,
    timesUsedInAssessments: 2
  },
  {
    id: 'qb_003',
    qNo: 'Q103',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    unit: 3,
    unitTitle: 'Unit 3: Priority Queues & Disjoint Sets',
    topic: 'Binary Min-Heap Sinking (Heapify) Operation',
    coCode: 'CO3',
    knowledgeLevel: 'K4 Analyze',
    type: 'Code Analysis',
    marks: 8,
    questionText:
      'Analyze the following C++ percolate-down (min-heapify) routine. Identify the potential array indexing bug on line 7 when handling a node with only a single left child, and provide the corrected loop condition with time complexity analysis.',
    codeSnippet: `void percolateDown(int hole) {
    int child;
    int tmp = array[hole];
    for (; hole * 2 <= currentSize; hole = child) {
        child = hole * 2;
        if (child != currentSize && array[child + 1] < array[child])
            child++; // Select smaller child
        if (array[child] < tmp)
            array[hole] = array[child];
        else
            break;
    }
    array[hole] = tmp;
}`,
    explanation:
      'The code correctly checks `child != currentSize` before accessing `child + 1` preventing buffer overflow when only one left child exists. However, students must analyze the boundary condition `hole * 2 <= currentSize` and prove the maximum loop iterations is bounded by floor(log2(N)), demonstrating O(log N) worst-case time complexity.',
    rubricHint:
      '3 marks for boundary analysis of single-child case; 3 marks for proving loop termination invariant; 2 marks for O(log N) height-based complexity derivation.',
    source: 'Manual Entry - Dr. Arun Kumar',
    status: 'Approved',
    version: 'v2.0',
    aiConfidence: 94,
    aiSuggested: false,
    createdAt: '2026-02-15 02:00 PM',
    lastModified: '2026-02-24 11:45 AM',
    reviewedBy: 'Prof. Karthik Natarajan',
    reviewerNotes: 'Excellent analytical code comprehension question for CIA 1 Part-B.',
    approvedBy: 'Arun Kumar (Course Coordinator)',
    approvedAt: '2026-02-24 05:00 PM',
    isEligibleForTest: true,
    timesUsedInAssessments: 1
  },
  {
    id: 'qb_004',
    qNo: 'Q104',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    unit: 2,
    unitTitle: 'Unit 2: Non-Linear Data Structures (Trees & AVL)',
    topic: 'Binary Search Tree Deletion Algorithms',
    coCode: 'CO2',
    knowledgeLevel: 'K3 Apply',
    type: 'Descriptive',
    marks: 10,
    questionText:
      'Consider an initially empty BST into which the sequence [45, 12, 67, 8, 34, 56, 89, 23, 78, 91] is inserted. Draw the resulting BST. Subsequently, illustrate the exact step-by-step tree structure when key 45 is deleted using its in-order successor.',
    explanation:
      '1. Step 1: Sequential insertion yields root=45, left subtree rooted at 12 with children (8, 34->23), right subtree rooted at 67 with children (56, 89->78, 91).\n2. Step 2: To delete root 45 (which has two children), locate its in-order successor (minimum node in right subtree), which is 56.\n3. Step 3: Copy key 56 to root position, and recursively delete node 56 from the right subtree. Final root becomes 56 with BST ordering preserved.',
    rubricHint:
      '4 marks for accurate initial BST diagram; 3 marks for correctly identifying in-order successor (56); 3 marks for drawing final restructured BST.',
    source: 'NEURO AI Synthesizer (Gemini 2.5)',
    status: 'Reviewed',
    version: 'v1.0',
    aiConfidence: 95,
    aiSuggested: true,
    modelSignature: 'NEURO-Taxonomy-v4.2-Flash',
    createdAt: '2026-02-23 09:15 AM',
    lastModified: '2026-02-24 02:20 PM',
    reviewedBy: 'Priya Selvam',
    reviewerNotes: 'Checked graph diagram and successor replacement logic. Ready for coordinator final approval.',
    isEligibleForTest: false, // Not eligible until Approved
    timesUsedInAssessments: 0
  },
  {
    id: 'qb_005',
    qNo: 'Q105',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    unit: 4,
    unitTitle: 'Unit 4: Graph Algorithms & Minimum Spanning Trees',
    topic: 'Dijkstra Shortest Path vs Negative Edge Weights',
    coCode: 'CO4',
    knowledgeLevel: 'K5 Evaluate',
    type: 'MCQ',
    marks: 2,
    questionText:
      'Why does Dijkstra’s greedy single-source shortest path algorithm fail to guarantee correctness on directed graphs containing negative-weight edges, whereas the Bellman-Ford algorithm succeeds?',
    options: [
      { key: 'A', text: 'Dijkstra uses an adjacency list while Bellman-Ford requires an adjacency matrix.', isCorrect: false, distractorRationale: 'Data structure representation does not alter algorithmic correctness.' },
      { key: 'B', text: 'Dijkstra assumes that once a vertex distance is finalized into the visited set S, its shortest path cannot be reduced by visiting subsequent vertices.', isCorrect: true, distractorRationale: 'Correct: The greedy invariant dist[u] <= dist[v] fails when negative edges can retroactively reduce path weights.' },
      { key: 'C', text: 'Bellman-Ford operates in O(V log V) time whereas Dijkstra requires O(V * E).', isCorrect: false, distractorRationale: 'Reverses the relative time complexities (Dijkstra is faster, O((V+E)log V)).' },
      { key: 'D', text: 'Negative edges cause Dijkstra’s priority queue to encounter an infinite loop.', isCorrect: false, distractorRationale: 'Dijkstra does not enter an infinite loop unless unvisited checks are omitted; it terminates with wrong answers.' }
    ],
    correctAnswer: 'B',
    explanation:
      'Dijkstra’s algorithm relies on the greedy choice property that adding an edge to the shortest known path can only increase or keep constant the total path weight. A negative weight edge violates this monotonicity, meaning a previously settled vertex might actually be reachable via a cheaper path through an unexplored negative edge.',
    source: 'NEURO AI Synthesizer (Gemini 2.5)',
    status: 'Generated',
    version: 'v1.0',
    aiConfidence: 96,
    aiSuggested: true,
    modelSignature: 'NEURO-Taxonomy-v4.2-Flash',
    createdAt: '2026-02-25 08:30 AM',
    lastModified: '2026-02-25 08:30 AM',
    isEligibleForTest: false,
    timesUsedInAssessments: 0
  },
  {
    id: 'qb_006',
    qNo: 'Q106',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    unit: 4,
    unitTitle: 'Unit 4: Graph Algorithms & Minimum Spanning Trees',
    topic: 'Kruskal vs Prim Algorithm Complexity Analysis',
    coCode: 'CO4',
    knowledgeLevel: 'K4 Analyze',
    type: 'Short Answer',
    marks: 4,
    questionText:
      'Compare the asymptotic time complexities of Prim’s algorithm (using a Binary Fibonacci Heap) versus Kruskal’s algorithm (using Disjoint Set Union by Rank with Path Compression) for a dense graph with |E| = Theta(|V|^2). Which algorithm is asymptotically superior?',
    explanation:
      'For dense graphs where |E| approx |V|^2:\n- Prim with Fibonacci Heap runs in O(|E| + |V| log |V|) = O(|V|^2).\n- Kruskal runs in O(|E| log |E|) = O(|V|^2 log |V|^2) = O(|V|^2 log |V|).\nTherefore, Prim’s algorithm is asymptotically faster by a factor of log |V| on dense graphs.',
    rubricHint:
      '2 marks for stating both complexity formulas correctly; 2 marks for analytical comparison on dense graph condition.',
    source: 'NEURO AI Synthesizer (Gemini 2.5)',
    status: 'Reviewed',
    version: 'v1.2',
    aiConfidence: 93,
    aiSuggested: true,
    modelSignature: 'NEURO-Taxonomy-v4.2-Flash',
    createdAt: '2026-02-20 03:00 PM',
    lastModified: '2026-02-24 10:15 AM',
    reviewedBy: 'Dr. Sivakumar Ramasamy',
    reviewerNotes: 'Accurate asymptotic notation. Added note regarding sparse vs dense edge bounds.',
    isEligibleForTest: false,
    timesUsedInAssessments: 0
  },
  {
    id: 'qb_007',
    qNo: 'Q107',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    unit: 5,
    unitTitle: 'Unit 5: Advanced Search Trees, B-Trees & Hashing',
    topic: 'B-Tree Insertion & Node Splitting Mechanism',
    coCode: 'CO5',
    knowledgeLevel: 'K3 Apply',
    type: 'Descriptive',
    marks: 12,
    questionText:
      'Construct a B-Tree of order M=4 (Maximum 3 keys and 4 children per node) by sequentially inserting keys: [10, 20, 30, 40, 50, 60, 70, 80, 90]. Clearly show every intermediate node split and the promotion of the median key to parent nodes.',
    explanation:
      '1. Insert 10, 20, 30: Node is full [10, 20, 30].\n2. Insert 40: Overflow occurs. Split node into Left=[10], Median promoted=20 (or 30 depending on convention), Right=[30, 40].\n3. Continue insertion up to 90 demonstrating non-leaf root split when root exceeds 3 keys.',
    rubricHint:
      '4 marks for initial 4-node split; 4 marks for intermediate 2-level expansion; 4 marks for final valid B-Tree of order 4 meeting all degree invariants.',
    source: 'Manual Entry - Dr. Arun Kumar',
    status: 'Approved',
    version: 'v1.0',
    aiConfidence: 98,
    aiSuggested: false,
    createdAt: '2026-02-10 10:00 AM',
    lastModified: '2026-02-18 04:00 PM',
    reviewedBy: 'Prof. Karthik Natarajan',
    approvedBy: 'Arun Kumar (Course Coordinator)',
    approvedAt: '2026-02-19 11:00 AM',
    isEligibleForTest: true,
    timesUsedInAssessments: 4
  },
  {
    id: 'qb_008',
    qNo: 'Q108',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    unit: 5,
    unitTitle: 'Unit 5: Advanced Search Trees, B-Trees & Hashing',
    topic: 'Separate Chaining vs Open Addressing Quadratic Probing',
    coCode: 'CO5',
    knowledgeLevel: 'K2 Understand',
    type: 'MCQ',
    marks: 2,
    questionText:
      'When resolving hash collisions using Quadratic Probing with hash function `h(k, i) = (h\'(k) + c1*i + c2*i^2) mod M`, what mathematical condition on table size M is mandatory to guarantee that a new element can always be inserted if the table is less than half full?',
    options: [
      { key: 'A', text: 'M must be an exact power of 2 (e.g., 64, 128, 256)', isCorrect: false, distractorRationale: 'Power of 2 causes secondary clustering and limits probe sequence coverage.' },
      { key: 'B', text: 'M must be a prime number of the form 4k + 3', isCorrect: true, distractorRationale: 'Correct: By quadratic residue theorem, if M is prime and load factor lambda < 0.5, first floor(M/2) probes are distinct.' },
      { key: 'C', text: 'M must be divisible by 3 and 5 simultaneously', isCorrect: false, distractorRationale: 'Composite numbers severely degrade probe sequence diversity.' },
      { key: 'D', text: 'Load factor lambda must be strictly greater than 1.0', isCorrect: false, distractorRationale: 'In open addressing, lambda cannot exceed 1.0.' }
    ],
    correctAnswer: 'B',
    explanation:
      'According to the Quadratic Residue Theorem in hashing theory (Weiss Section 5.4), if table size M is a prime number and the table is at least half empty (lambda < 0.5), then the first ceil(M/2) probe locations are strictly pairwise distinct, guaranteeing successful insertion without infinite cycle traps.',
    source: 'NEURO AI Synthesizer (Gemini 2.5)',
    status: 'Approved',
    version: 'v1.0',
    aiConfidence: 96,
    aiSuggested: true,
    modelSignature: 'NEURO-Taxonomy-v4.2-Flash',
    createdAt: '2026-02-21 04:30 PM',
    lastModified: '2026-02-22 10:00 AM',
    reviewedBy: 'Priya Selvam',
    approvedBy: 'Arun Kumar (Course Coordinator)',
    approvedAt: '2026-02-22 01:15 PM',
    isEligibleForTest: true,
    timesUsedInAssessments: 2
  },
  {
    id: 'qb_009',
    qNo: 'Q109',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    unit: 1,
    unitTitle: 'Unit 1: Linear Data Structures (Stacks & Queues)',
    topic: 'Circular Queue Wrap-Around Indexing Formulas',
    coCode: 'CO1',
    knowledgeLevel: 'K1 Remember',
    type: 'MCQ',
    marks: 1,
    questionText:
      'In a fixed-size array-based Circular Queue of capacity N, what is the exact index expression used to advance the `rear` pointer during an `enqueue` operation?',
    options: [
      { key: 'A', text: 'rear = (rear + 1) % N', isCorrect: true, distractorRationale: 'Correct modular arithmetic wrap-around.' },
      { key: 'B', text: 'rear = (rear % N) + 1', isCorrect: false, distractorRationale: 'Produces index N on wrap-around causing out-of-bounds error.' },
      { key: 'C', text: 'rear = rear + (1 % N)', isCorrect: false, distractorRationale: 'Does not wrap index back to 0 when rear reaches N-1.' },
      { key: 'D', text: 'rear = (front + rear) % N', isCorrect: false, distractorRationale: 'Incorrectly couples front pointer into rear progression.' }
    ],
    correctAnswer: 'A',
    explanation:
      'Circular queue indexing leverages the modulo operator: `rear = (rear + 1) % N`. When `rear` is at `N-1`, `(N-1 + 1) % N = 0`, successfully wrapping back to the beginning of the memory buffer.',
    source: 'Manual Entry - Priya Selvam',
    status: 'Approved',
    version: 'v1.0',
    aiConfidence: 100,
    aiSuggested: false,
    createdAt: '2026-02-12 09:00 AM',
    lastModified: '2026-02-14 02:00 PM',
    approvedBy: 'Arun Kumar (Course Coordinator)',
    approvedAt: '2026-02-15 11:30 AM',
    isEligibleForTest: true,
    timesUsedInAssessments: 5
  },
  {
    id: 'qb_010',
    qNo: 'Q110',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    unit: 3,
    unitTitle: 'Unit 3: Priority Queues & Disjoint Sets',
    topic: 'Disjoint Set Union by Rank with Path Compression',
    coCode: 'CO3',
    knowledgeLevel: 'K6 Create',
    type: 'Numerical Problem',
    marks: 16,
    questionText:
      'Formulate and prove why a sequence of M arbitrary Union and Find operations on N elements using both Union-by-Rank and Path Compression heuristics runs in O(M * alpha(N)) time, where alpha(N) is the inverse Ackermann function. Provide a concrete trace showing how path compression flattens a tree of depth 4 in a single Find pass.',
    explanation:
      'Detailed mathematical derivation following Tarjan’s rank-grouping lemma and potential function Phi. Shows inverse Ackermann function bounds <= 4 for all practical universe sizes (N <= 10^80).',
    rubricHint:
      '4 marks for defining inverse Ackermann function alpha(N); 6 marks for Tarjan potential function argument; 6 marks for tree flattening trace.',
    source: 'NEURO AI Synthesizer (Gemini 2.5)',
    status: 'Draft',
    version: 'v0.9',
    aiConfidence: 89,
    aiSuggested: true,
    modelSignature: 'NEURO-Taxonomy-v4.2-Flash',
    createdAt: '2026-02-26 01:20 PM',
    lastModified: '2026-02-26 01:20 PM',
    reviewerNotes: 'Draft generated by AI for advanced honors elective section. Pending faculty peer review.',
    isEligibleForTest: false,
    timesUsedInAssessments: 0
  },
  {
    id: 'qb_011',
    qNo: 'Q111',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    unit: 1,
    unitTitle: 'Unit 1: Linear Data Structures (Stacks & Queues)',
    topic: 'Doubly Linked List Node Deletion Invariants',
    coCode: 'CO1',
    knowledgeLevel: 'K2 Understand',
    type: 'MCQ',
    marks: 2,
    questionText:
      'When deleting an interior node `p` from a standard non-circular Doubly Linked List with pointers `prev` and `next`, what is the exact sequence of two pointer reassignments required?',
    options: [
      { key: 'A', text: 'p->prev->next = p->next; p->next->prev = p->prev;', isCorrect: true, distractorRationale: 'Correct pointer bypass linking preceding and succeeding nodes.' },
      { key: 'B', text: 'p->next->prev = p; p->prev->next = p;', isCorrect: false, distractorRationale: 'Causes cyclical self-reference pointing back to deleted node p.' },
      { key: 'C', text: 'p->next = p->prev; p->prev = p->next;', isCorrect: false, distractorRationale: 'Corrupts internal pointers of node p without updating neighbors.' },
      { key: 'D', text: 'free(p); p->prev->next = p->next;', isCorrect: false, distractorRationale: 'Calling free() first causes use-after-free dangling memory dereference.' }
    ],
    correctAnswer: 'A',
    explanation:
      'To cleanly splice out node `p`, its predecessor node’s `next` pointer must be updated to point to `p->next`, and its successor node’s `prev` pointer must be updated to point to `p->prev`. Freeing `p` must occur only after these pointers are safely bridged.',
    source: 'Manual Entry - Dr. Arun Kumar',
    status: 'Approved',
    version: 'v1.0',
    aiConfidence: 100,
    aiSuggested: false,
    createdAt: '2026-02-14 10:00 AM',
    lastModified: '2026-02-16 03:00 PM',
    approvedBy: 'Arun Kumar (Course Coordinator)',
    approvedAt: '2026-02-16 04:00 PM',
    isEligibleForTest: true,
    timesUsedInAssessments: 3
  },
  {
    id: 'qb_012',
    qNo: 'Q112',
    courseCode: 'CS301',
    courseTitle: 'Data Structures',
    unit: 2,
    unitTitle: 'Unit 2: Non-Linear Data Structures (Trees & AVL)',
    topic: 'Legacy Threaded Binary Tree Traversal',
    coCode: 'CO2',
    knowledgeLevel: 'K2 Understand',
    type: 'MCQ',
    marks: 2,
    questionText:
      'In a right in-order threaded binary tree, what does a null right pointer of a leaf node get replaced with to enable stackless tree traversal?',
    options: [
      { key: 'A', text: 'Pointer to the in-order predecessor node', isCorrect: false, distractorRationale: 'Left thread points to predecessor, right thread points to successor.' },
      { key: 'B', text: 'Pointer to the in-order successor node', isCorrect: true, distractorRationale: 'Correct: Right thread points directly to in-order successor.' },
      { key: 'C', text: 'Pointer to the root of the entire tree', isCorrect: false, distractorRationale: 'Threads do not unconditionally jump to root.' },
      { key: 'D', text: 'Pointer to the leftmost child of the opposite subtree', isCorrect: false, distractorRationale: 'Incorrect topology.' }
    ],
    correctAnswer: 'B',
    explanation:
      'Threaded binary trees replace null pointers with threads pointing to in-order predecessor (left thread) or in-order successor (right thread), enabling O(N) time and O(1) auxiliary space in-order traversal.',
    source: 'Regulation R2021 Legacy Question Bank',
    status: 'Retired',
    version: 'v1.0',
    aiConfidence: 85,
    aiSuggested: false,
    createdAt: '2024-08-10 10:00 AM',
    lastModified: '2026-01-15 11:00 AM',
    reviewedBy: 'Dr. Arun Kumar',
    reviewerNotes: 'Retired in R2024 syllabus revision in favor of AVL and Red-Black tree focus.',
    isEligibleForTest: false,
    timesUsedInAssessments: 6
  }
];

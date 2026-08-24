export interface CourseOutcomeExtracted {
  id: string;
  code: string; // CO1, CO2, etc.
  statement: string;
  bloomsLevel: string; // 'K1 Remember' | 'K2 Understand' | 'K3 Apply' | 'K4 Analyze' | 'K5 Evaluate' | 'K6 Create'
  aiInferred: boolean;
  confidence: number; // e.g. 91
  reason: string;
  isAccepted: boolean;
}

export interface UnitExtracted {
  unitNum: number;
  title: string;
  hours: number;
  coCode: string;
  topics: string[];
}

export interface LabExperimentExtracted {
  expNo: number;
  title: string;
  mappedCo: string;
  hours: number;
}

export interface BookExtracted {
  id: string;
  title: string;
  authors: string;
  edition: string;
  publisher: string;
  year: string;
}

export interface SyllabusExtractionData {
  courseCode: string;
  courseTitle: string;
  ltpc: {
    l: number;
    t: number;
    p: number;
    c: number;
  };
  theoryHours: number;
  labHours: number;
  totalContactHours: number;
  courseOutcomes: CourseOutcomeExtracted[];
  units: UnitExtracted[];
  labExperiments: LabExperimentExtracted[];
  textbooks: BookExtracted[];
  referenceBooks: BookExtracted[];
}

export type ProcessingStatus = 'queued' | 'processing' | 'completed' | 'failed';

export interface ProcessingStepItem {
  id: 'read_doc' | 'detect_structure' | 'extract_info' | 'prep_review';
  name: string;
  status: 'waiting' | 'in_progress' | 'completed' | 'failed';
  detail: string;
  duration?: string;
}

export const INITIAL_EXTRACTED_SYLLABUS: SyllabusExtractionData = {
  courseCode: 'CS301',
  courseTitle: 'Data Structures',
  ltpc: {
    l: 3,
    t: 0,
    p: 2,
    c: 4,
  },
  theoryHours: 45,
  labHours: 30,
  totalContactHours: 75,
  courseOutcomes: [
    {
      id: 'co1',
      code: 'CO1',
      statement: 'Analyze asymptotic time and space complexities and implement linear data structures including dynamic arrays, stacks, and circular queues.',
      bloomsLevel: 'K2 Understand',
      aiInferred: true,
      confidence: 94,
      reason: 'Keywords "analyze asymptotic complexity and implement linear structures" match Bloom’s Level K2/K3 foundational procedural understanding.',
      isAccepted: true,
    },
    {
      id: 'co2',
      code: 'CO2',
      statement: 'Design and implement balanced binary search trees (AVL trees, B-Trees) to optimize lookup, insertion, and deletion operations.',
      bloomsLevel: 'K3 Apply',
      aiInferred: true,
      confidence: 91,
      reason: 'Action verbs "Design and implement balanced AVL trees" match Bloom’s Level K3 (Apply) with height-invariant rotations and algorithmic transformations.',
      isAccepted: false,
    },
    {
      id: 'co3',
      code: 'CO3',
      statement: 'Construct graph algorithms for traversal, single-source shortest path (Dijkstra, Bellman-Ford), and minimum spanning trees (Prim, Kruskal).',
      bloomsLevel: 'K4 Analyze',
      aiInferred: true,
      confidence: 93,
      reason: 'Action verbs "Construct graph traversals and compute shortest path algorithms" indicate Bloom’s Level K4 (Analyze) graph decomposition.',
      isAccepted: true,
    },
    {
      id: 'co4',
      code: 'CO4',
      statement: 'Evaluate collision resolution strategies in hash tables and implement priority queues using min-max binary heap data structures.',
      bloomsLevel: 'K4 Analyze',
      aiInferred: true,
      confidence: 89,
      reason: 'Keywords "Evaluate collision resolution (open addressing vs separate chaining)" indicate comparative structural analysis under K4 Analyze.',
      isAccepted: false,
    },
    {
      id: 'co5',
      code: 'CO5',
      statement: 'Formulate algorithmic solutions for complex computational problems using Divide-and-Conquer, Dynamic Programming, and Greedy design paradigms.',
      bloomsLevel: 'K5 Evaluate',
      aiInferred: true,
      confidence: 92,
      reason: 'Action verb "Formulate algorithmic solutions using DP & Greedy" maps to higher-order K5 Evaluate with multi-paradigm decision trade-offs.',
      isAccepted: true,
    },
    {
      id: 'co6',
      code: 'CO6',
      statement: 'Synthesize verified software modules integrating abstract data types to solve real-world engineering and data processing challenges.',
      bloomsLevel: 'K6 Create',
      aiInferred: true,
      confidence: 95,
      reason: 'Action verb "Synthesize verified software modules for real-world engineering" represents highest cognitive tier K6 (Create).',
      isAccepted: true,
    },
  ],
  units: [
    {
      unitNum: 1,
      title: 'Linear Data Structures — Arrays, Stacks, Queues & Linked Lists',
      hours: 9,
      coCode: 'CO1',
      topics: [
        'Abstract Data Types (ADTs) and Asymptotic Notation (Big-O, Omega, Theta)',
        'Dynamic Array Allocation and Amortized Resizing Analysis',
        'Stack ADT: Array & Linked Representations, Infix to Postfix Conversion',
        'Queue ADT: Circular Queue, Deque, Priority Queue Basics',
        'Singly, Doubly, and Circular Linked Lists with Sentinel Nodes',
      ],
    },
    {
      unitNum: 2,
      title: 'Non-Linear Data Structures — Trees & Balanced Search Structures',
      hours: 10,
      coCode: 'CO2',
      topics: [
        'Tree Terminology, Binary Trees, Binary Tree Traversals (Inorder, Preorder, Postorder)',
        'Expression Trees and Huffman Coding Trees',
        'Binary Search Trees (BST): Insertion, Deletion, Search Operations',
        'Balanced Trees: AVL Tree Rotations (LL, RR, LR, RL), Height Invariants',
        'B-Trees and B+ Trees Fundamentals for Indexing',
      ],
    },
    {
      unitNum: 3,
      title: 'Graph Structures & Fundamental Network Algorithms',
      hours: 9,
      coCode: 'CO3',
      topics: [
        'Graph Representation: Adjacency Matrix, Adjacency List, Adjacency Multilist',
        'Graph Traversals: Breadth First Search (BFS) & Depth First Search (DFS)',
        'Topological Sort and Strongly Connected Components (Tarjan / Kosaraju)',
        'Single Source Shortest Path: Dijkstra’s Algorithm, Bellman-Ford',
        'Minimum Spanning Trees (MST): Prim’s and Kruskal’s Greedy Algorithms',
      ],
    },
    {
      unitNum: 4,
      title: 'Hashing Techniques & Priority Queues',
      hours: 8,
      coCode: 'CO4',
      topics: [
        'Hash Functions: Division, Multiplication, Mid-Square, Universal Hashing',
        'Collision Resolution: Separate Chaining, Open Addressing (Linear, Quadratic, Double)',
        'Rehashing and Extendible Hashing for Secondary Storage',
        'Priority Queues: Binary Heap (Min-Heap, Max-Heap), Heapify, Heap Sort',
        'Binomial Queues and Fibonacci Heap Overviews',
      ],
    },
    {
      unitNum: 5,
      title: 'Algorithm Design Paradigms & Advanced Sorting',
      hours: 9,
      coCode: 'CO5',
      topics: [
        'Divide and Conquer: Merge Sort, Quick Sort (Median of Three)',
        'Dynamic Programming: 0/1 Knapsack, Longest Common Subsequence (LCS)',
        'Greedy Method: Activity Selection, Fractional Knapsack',
        'Backtracking & Branch and Bound Fundamentals (N-Queens, TSP Overview)',
        'Introduction to P, NP, and NP-Complete Classification',
      ],
    },
  ],
  labExperiments: [
    { expNo: 1, title: 'Array implementation of Stack and Infix to Postfix Shunting-Yard Evaluator', mappedCo: 'CO1', hours: 3 },
    { expNo: 2, title: 'Circular Queue and Double-Ended Queue (Deque) buffer management', mappedCo: 'CO1', hours: 3 },
    { expNo: 3, title: 'Singly and Doubly Linked List with Polynomial Arithmetic Operations', mappedCo: 'CO1', hours: 3 },
    { expNo: 4, title: 'Binary Search Tree (BST) recursive traversals and node deletion balancing', mappedCo: 'CO2', hours: 3 },
    { expNo: 5, title: 'AVL Tree Self-Balancing visualizer with Single & Double Rotation mechanics', mappedCo: 'CO2', hours: 3 },
    { expNo: 6, title: 'Breadth First Search (BFS) and Depth First Search (DFS) graph visualizer', mappedCo: 'CO3', hours: 3 },
    { expNo: 7, title: 'Dijkstra’s Shortest Path routing simulation for campus transport network', mappedCo: 'CO3', hours: 3 },
    { expNo: 8, title: 'Minimum Spanning Tree construction using Kruskal’s and Prim’s greedy approaches', mappedCo: 'CO3', hours: 3 },
    { expNo: 9, title: 'Open Addressing and Separate Chaining Hash Map with rehashing threshold', mappedCo: 'CO4', hours: 3 },
    { expNo: 10, title: 'Dynamic Programming 0/1 Knapsack & 8-Queens recursive backtracking solver', mappedCo: 'CO5', hours: 3 },
  ],
  textbooks: [
    {
      id: 'tb1',
      title: 'Data Structures and Algorithm Analysis in C++',
      authors: 'Mark Allen Weiss',
      edition: '4th Edition',
      publisher: 'Pearson Education',
      year: '2014',
    },
    {
      id: 'tb2',
      title: 'Introduction to Algorithms (CLRS)',
      authors: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein',
      edition: '3rd Edition',
      publisher: 'MIT Press',
      year: '2009',
    },
  ],
  referenceBooks: [
    {
      id: 'rb1',
      title: 'Data Structures: A Pseudocode Approach with C',
      authors: 'Richard F. Gilberg, Behrouz A. Forouzan',
      edition: '2nd Edition',
      publisher: 'Cengage Learning',
      year: '2005',
    },
    {
      id: 'rb2',
      title: 'Fundamentals of Data Structures in C++',
      authors: 'Ellis Horowitz, Sartaj Sahni, Dinesh Mehta',
      edition: '2nd Edition',
      publisher: 'Universities Press',
      year: '2007',
    },
    {
      id: 'rb3',
      title: 'Algorithm Design: Foundations, Analysis, and Internet Examples',
      authors: 'Michael T. Goodrich, Roberto Tamassia',
      edition: '1st Edition',
      publisher: 'John Wiley & Sons',
      year: '2006',
    },
  ],
};

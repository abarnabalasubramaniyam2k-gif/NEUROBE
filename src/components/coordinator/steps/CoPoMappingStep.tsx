import React, { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Save,
  Send,
  RotateCcw,
  Sliders,
  FileCheck,
  Info,
  Check,
  Award,
  Layers,
  ChevronRight,
  TrendingUp,
  FileSpreadsheet,
  Download
} from 'lucide-react';
import { AssignedCourse, AcademicStepInfo } from '../types';
import {
  ProgramOutcomeDef,
  CourseOutcomeDef,
  CoPoMappingItem,
  PO_VERSION_INFO,
  PO_DEFINITIONS_2025_V1
} from '../copoTypes';
import { INITIAL_EXTRACTED_SYLLABUS } from '../syllabusTypes';
import { CoPoMatrixTable } from '../copo/CoPoMatrixTable';
import { CoPoRationaleDrawer } from '../copo/CoPoRationaleDrawer';
import { CoPoAiGenerateModal } from '../copo/CoPoAiGenerateModal';

interface CoPoMappingStepProps {
  course: AssignedCourse;
  stepInfo: AcademicStepInfo;
  onTriggerAiJob?: (title: string, module: string) => void;
}

// Convert extracted syllabus COs into CourseOutcomeDefs
const APPROVED_SYLLABUS_COS: CourseOutcomeDef[] = INITIAL_EXTRACTED_SYLLABUS.courseOutcomes.map((co) => ({
  code: co.code,
  statement: co.statement,
  bloomsLevel: co.bloomsLevel,
  status: 'Approved',
  targetAttainment: 75,
  weightage: 20,
}));

// Baseline high-fidelity matrix mappings with evidence-backed academic rationales for CS301 Data Structures
const INITIAL_MAPPING_ITEMS: CoPoMappingItem[] = [
  // CO1: Linear Data Structures & Complexity
  {
    coCode: 'CO1',
    poCode: 'PO1',
    level: 3,
    status: 'Approved',
    confidence: 96,
    rationale: 'Mathematical asymptotic notations (Big-O, Omega, Theta) and linear ADT formal structures directly apply foundational mathematics and computer science fundamentals.',
    justification: 'Directly evaluated in CIA-1 Unit 1 Theory and Asymptotic Recurrence problems.'
  },
  {
    coCode: 'CO1',
    poCode: 'PO2',
    level: 3,
    status: 'Approved',
    confidence: 94,
    rationale: 'Systematic analysis of stack frame limits, circular queue boundary conditions, and amortized array resizing bounds for memory optimization.',
    justification: 'Assessed through analytical runtime profiling of dynamic memory allocations.'
  },
  {
    coCode: 'CO1',
    poCode: 'PO3',
    level: 2,
    status: 'AI Suggested',
    confidence: 88,
    rationale: 'NEURO AI inferred: Designing custom dynamic array structures and linked lists meets architectural requirements for memory-constrained embedded systems.',
    justification: 'Lab practical assignment on custom memory pool allocators.'
  },
  {
    coCode: 'CO1',
    poCode: 'PO4',
    level: 1,
    status: 'AI Suggested',
    confidence: 82,
    rationale: 'Empirical execution time benchmarking across variable input sequences (best-case vs worst-case linear scans).',
    justification: 'Experimental runtime benchmarking in Lab Exp 1.'
  },
  {
    coCode: 'CO1',
    poCode: 'PO5',
    level: 2,
    status: 'Approved',
    confidence: 89,
    rationale: 'Uses Valgrind memory profilers and GCC debugging utilities to detect buffer overflows and pointer leaks in C++ ADTs.',
    justification: 'Linux CLI profiling tools utilized in laboratory verification.'
  },
  {
    coCode: 'CO1',
    poCode: 'PO6',
    level: 0,
    status: 'Approved',
    confidence: 99,
    rationale: 'Foundational algorithmic theory without direct societal safety implications.',
    justification: 'Pure computational theory.'
  },
  {
    coCode: 'CO1',
    poCode: 'PO7',
    level: 0,
    status: 'Approved',
    confidence: 99,
    rationale: 'No direct environmental factor in elementary linear data structure formulations.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO1',
    poCode: 'PO8',
    level: 0,
    status: 'Approved',
    confidence: 99,
    rationale: 'Standard mathematical logic without specific ethical dilemmas.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO1',
    poCode: 'PO9',
    level: 0,
    status: 'Approved',
    confidence: 96,
    rationale: 'Individual analytical homework exercises and single-author algorithmic tracing.',
    justification: 'Individual assessment.'
  },
  {
    coCode: 'CO1',
    poCode: 'PO10',
    level: 1,
    status: 'Approved',
    confidence: 86,
    rationale: 'Technical documentation of abstract data type signatures and mathematical complexity proofs.',
    justification: 'Written laboratory observation records.'
  },
  {
    coCode: 'CO1',
    poCode: 'PO11',
    level: 0,
    status: 'Approved',
    confidence: 98,
    rationale: 'No project management or financial planning scope.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO1',
    poCode: 'PO12',
    level: 2,
    status: 'Approved',
    confidence: 91,
    rationale: 'Mastery of fundamental memory structures forms the indispensable prerequisite for lifelong learning across all modern software frameworks.',
    justification: 'Foundational prerequisite across advanced curriculum.'
  },
  {
    coCode: 'CO1',
    poCode: 'PSO1',
    level: 3,
    status: 'Approved',
    confidence: 97,
    rationale: 'Essential for low-level operating system memory buffers, CPU process queues, and kernel ring buffers.',
    justification: 'Direct architectural link to OS concurrency and memory structures.'
  },
  {
    coCode: 'CO1',
    poCode: 'PSO2',
    level: 1,
    status: 'AI Suggested',
    confidence: 83,
    rationale: 'Linear tensors and vector storage buffers serve as the base representation in neural model weight matrices.',
    justification: 'Supports data pipeline construction.'
  },

  // CO2: Balanced Search Trees (AVL, B-Trees)
  {
    coCode: 'CO2',
    poCode: 'PO1',
    level: 3,
    status: 'Approved',
    confidence: 96,
    rationale: 'Applies discrete tree theory, height-invariant mathematical proofs, and balance factors (LL, RR, LR, RL rotations).',
    justification: 'Theory examination Section B proofs.'
  },
  {
    coCode: 'CO2',
    poCode: 'PO2',
    level: 3,
    status: 'Approved',
    confidence: 95,
    rationale: 'Analyzes worst-case tree degeneration in skew trees and formulates logarithmic worst-case bounds.',
    justification: 'CIA-1 analytical problem solving.'
  },
  {
    coCode: 'CO2',
    poCode: 'PO3',
    level: 3,
    status: 'Approved',
    confidence: 93,
    rationale: 'Designs self-balancing AVL trees and multi-way B-Trees to optimize external database disk page indexing.',
    justification: 'Lab Course Project: Mini In-Memory Indexed Key-Value Store.'
  },
  {
    coCode: 'CO2',
    poCode: 'PO4',
    level: 2,
    status: 'AI Suggested',
    confidence: 87,
    rationale: 'NEURO AI inferred: Empirical depth-variance testing under heavy random and sequential insertion workloads.',
    justification: 'Automated test suite benchmarking tree rotations.'
  },
  {
    coCode: 'CO2',
    poCode: 'PO5',
    level: 2,
    status: 'Approved',
    confidence: 89,
    rationale: 'Visual tree graph rendering engines and AST profiling tools.',
    justification: 'Interactive Graphviz tree visualization tools.'
  },
  {
    coCode: 'CO2',
    poCode: 'PO6',
    level: 0,
    status: 'Approved',
    confidence: 99,
    rationale: 'No direct societal domain.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO2',
    poCode: 'PO7',
    level: 0,
    status: 'Approved',
    confidence: 99,
    rationale: 'No direct ecological domain.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO2',
    poCode: 'PO8',
    level: 0,
    status: 'Approved',
    confidence: 99,
    rationale: 'Standard logic.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO2',
    poCode: 'PO9',
    level: 1,
    status: 'Approved',
    confidence: 84,
    rationale: 'Pair-programming for complex B-Tree split and merge node logic.',
    justification: 'Lab pair assignment.'
  },
  {
    coCode: 'CO2',
    poCode: 'PO10',
    level: 1,
    status: 'Approved',
    confidence: 85,
    rationale: 'Diagrammatic documentation of tree rotation state transitions.',
    justification: 'Step-by-step rotation state diagrams in report.'
  },
  {
    coCode: 'CO2',
    poCode: 'PO11',
    level: 0,
    status: 'Approved',
    confidence: 98,
    rationale: 'No financial scope.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO2',
    poCode: 'PO12',
    level: 2,
    status: 'Approved',
    confidence: 90,
    rationale: 'B-Tree concepts are directly transferable to modern LSM-trees and cloud NoSQL engines.',
    justification: 'Applied across distributed database architectures.'
  },
  {
    coCode: 'CO2',
    poCode: 'PSO1',
    level: 3,
    status: 'Approved',
    confidence: 96,
    rationale: 'Core index structure for Linux ext4 file system inodes and database table B+ Tree clustering.',
    justification: 'Direct systems storage engine mapping.'
  },
  {
    coCode: 'CO2',
    poCode: 'PSO2',
    level: 2,
    status: 'Approved',
    confidence: 88,
    rationale: 'Decision trees (CART, ID3) and hierarchical spatial partition trees (k-d trees) in machine learning.',
    justification: 'Spatial search in AI clustering.'
  },

  // CO3: Graph Algorithms & Minimum Spanning Trees
  {
    coCode: 'CO3',
    poCode: 'PO1',
    level: 3,
    status: 'Approved',
    confidence: 95,
    rationale: 'Graph theory mathematics (Eulerian paths, topological DAG ordering, adjacency matrix eigenvalues).',
    justification: 'Discrete mathematics integration in CIA-2.'
  },
  {
    coCode: 'CO3',
    poCode: 'PO2',
    level: 3,
    status: 'Approved',
    confidence: 97,
    rationale: 'Analyzes cyclic dependencies, single-source shortest path relaxation (Dijkstra, Bellman-Ford), and greedy cut properties.',
    justification: 'Complex graph bottleneck analysis.'
  },
  {
    coCode: 'CO3',
    poCode: 'PO3',
    level: 3,
    status: 'AI Suggested',
    confidence: 94,
    rationale: 'NEURO AI inferred: Designs city road network navigation routing systems and fiber-optic minimum spanning tree topologies.',
    justification: 'Capstone laboratory network layout optimization.'
  },
  {
    coCode: 'CO3',
    poCode: 'PO4',
    level: 2,
    status: 'AI Suggested',
    confidence: 88,
    rationale: 'Investigates heuristic A* search speedups vs exhaustive Dijkstra exploring real geospatial OpenStreetMap datasets.',
    justification: 'Empirical geospatial benchmark experiments.'
  },
  {
    coCode: 'CO3',
    poCode: 'PO5',
    level: 2,
    status: 'Approved',
    confidence: 87,
    rationale: 'Utilizes network analysis toolkits (NetworkX, Boost Graph Library) for large graph simulations.',
    justification: 'Automated graph generation tools.'
  },
  {
    coCode: 'CO3',
    poCode: 'PO6',
    level: 1,
    status: 'AI Suggested',
    confidence: 79,
    rationale: 'NEURO AI inferred: Emergency vehicle dispatch routing and disaster evacuation graph connectivity analysis directly affect public safety.',
    justification: 'Public safety routing case study.'
  },
  {
    coCode: 'CO3',
    poCode: 'PO7',
    level: 1,
    status: 'AI Suggested',
    confidence: 81,
    rationale: 'NEURO AI inferred: Minimum Spanning Trees reduce electrical grid cable consumption and datacenter cooling network paths.',
    justification: 'Green infrastructure routing optimizations.'
  },
  {
    coCode: 'CO3',
    poCode: 'PO8',
    level: 0,
    status: 'Approved',
    confidence: 99,
    rationale: 'Standard logic.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO3',
    poCode: 'PO9',
    level: 2,
    status: 'AI Suggested',
    confidence: 86,
    rationale: 'Team-based collaborative development of distributed routing protocols.',
    justification: 'Multi-student lab project.'
  },
  {
    coCode: 'CO3',
    poCode: 'PO10',
    level: 1,
    status: 'Approved',
    confidence: 85,
    rationale: 'Clear technical presentations of network flow models and algorithmic traces.',
    justification: 'Team lab viva presentation.'
  },
  {
    coCode: 'CO3',
    poCode: 'PO11',
    level: 1,
    status: 'AI Suggested',
    confidence: 78,
    rationale: 'Cost-optimization trade-offs in fiber cable deployment using Kruskal algorithm.',
    justification: 'Infrastructure budgeting case study.'
  },
  {
    coCode: 'CO3',
    poCode: 'PO12',
    level: 3,
    status: 'Approved',
    confidence: 93,
    rationale: 'Graph Neural Networks (GNNs) and knowledge graph reasoning remain the forefront of modern computing.',
    justification: 'Foundation for AI knowledge graphs.'
  },
  {
    coCode: 'CO3',
    poCode: 'PSO1',
    level: 3,
    status: 'Approved',
    confidence: 96,
    rationale: 'Core for internet routing protocols (OSPF, BGP) and deadlock detection graphs in OS kernels.',
    justification: 'Direct systems protocol dependency.'
  },
  {
    coCode: 'CO3',
    poCode: 'PSO2',
    level: 3,
    status: 'AI Suggested',
    confidence: 95,
    rationale: 'NEURO AI inferred: Knowledge Graphs, Semantic web reasoning, and PageRank search algorithms rely directly on graph ADTs.',
    justification: 'Direct link to intelligent search systems.'
  },

  // CO4: Hash Tables & Priority Queues
  {
    coCode: 'CO4',
    poCode: 'PO1',
    level: 2,
    status: 'Approved',
    confidence: 91,
    rationale: 'Universal hashing mathematics, prime modulo arithmetic, and probabilistic collision bounds.',
    justification: 'Mathematical hashing proofs in Unit 4.'
  },
  {
    coCode: 'CO4',
    poCode: 'PO2',
    level: 3,
    status: 'Approved',
    confidence: 94,
    rationale: 'Analyzes clustering effects in open addressing (linear vs quadratic vs double hashing) and heap height bounds.',
    justification: 'Collision rate analysis under high load factors.'
  },
  {
    coCode: 'CO4',
    poCode: 'PO3',
    level: 3,
    status: 'Approved',
    confidence: 92,
    rationale: 'Designs fast O(1) hash map caches and real-time CPU task scheduling priority queues.',
    justification: 'Lab Exp 7: LRU Cache implementation with Hash Table and Doubly Linked List.'
  },
  {
    coCode: 'CO4',
    poCode: 'PO4',
    level: 2,
    status: 'Approved',
    confidence: 86,
    rationale: 'Evaluates hash distribution uniformity using chi-squared statistical variance tests across different hash functions.',
    justification: 'Empirical hash distribution experiments.'
  },
  {
    coCode: 'CO4',
    poCode: 'PO5',
    level: 1,
    status: 'Approved',
    confidence: 84,
    rationale: 'Standard profilers and benchmarking harnesses.',
    justification: 'C++ STL benchmark suite.'
  },
  {
    coCode: 'CO4',
    poCode: 'PO6',
    level: 0,
    status: 'Approved',
    confidence: 99,
    rationale: 'No societal impact.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO4',
    poCode: 'PO7',
    level: 0,
    status: 'Approved',
    confidence: 99,
    rationale: 'No direct ecological impact.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO4',
    poCode: 'PO8',
    level: 1,
    status: 'AI Suggested',
    confidence: 83,
    rationale: 'Cryptographic hash collision vulnerabilities (MD5/SHA) and password salting security ethics.',
    justification: 'Data protection and integrity awareness.'
  },
  {
    coCode: 'CO4',
    poCode: 'PO9',
    level: 0,
    status: 'Approved',
    confidence: 95,
    rationale: 'Individual implementation.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO4',
    poCode: 'PO10',
    level: 1,
    status: 'Approved',
    confidence: 84,
    rationale: 'Written documentation on heap re-balancing algorithms (sift-up, sift-down).',
    justification: 'Lab reports.'
  },
  {
    coCode: 'CO4',
    poCode: 'PO11',
    level: 0,
    status: 'Approved',
    confidence: 98,
    rationale: 'Not applicable.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO4',
    poCode: 'PO12',
    level: 2,
    status: 'Approved',
    confidence: 89,
    rationale: 'Consistent hashing is pivotal for distributed sharding in cloud systems (Cassandra, DynamoDB).',
    justification: 'Universal cloud database indexing.'
  },
  {
    coCode: 'CO4',
    poCode: 'PSO1',
    level: 3,
    status: 'Approved',
    confidence: 95,
    rationale: 'Essential for OS event-driven reactor loops, timer heaps, and thread scheduler priority queues.',
    justification: 'Direct kernel scheduler foundation.'
  },
  {
    coCode: 'CO4',
    poCode: 'PSO2',
    level: 2,
    status: 'Approved',
    confidence: 87,
    rationale: 'Feature hashing and nearest neighbor search via Locality Sensitive Hashing (LSH) in AI.',
    justification: 'Vector index hashing.'
  },

  // CO5: Algorithmic Paradigms (DP, Greedy, Divide & Conquer)
  {
    coCode: 'CO5',
    poCode: 'PO1',
    level: 3,
    status: 'Approved',
    confidence: 96,
    rationale: 'Mathematical recurrence formulations, optimal substructure lemmas, and overlapping subproblem proofs.',
    justification: 'Theoretical algorithm proofs in End-Semester Exam.'
  },
  {
    coCode: 'CO5',
    poCode: 'PO2',
    level: 3,
    status: 'Approved',
    confidence: 98,
    rationale: 'Rigorous analytical comparison between greedy choices and multi-stage dynamic programming state spaces.',
    justification: 'Formulates optimal tabular state models.'
  },
  {
    coCode: 'CO5',
    poCode: 'PO3',
    level: 3,
    status: 'Approved',
    confidence: 94,
    rationale: 'Synthesizes algorithmic solutions for complex computational bottlenecks (0/1 Knapsack, Bellman-Ford, Sequence Alignment).',
    justification: 'Designs working dynamic programming pipelines.'
  },
  {
    coCode: 'CO5',
    poCode: 'PO4',
    level: 2,
    status: 'Approved',
    confidence: 87,
    rationale: 'Investigates empirical memory-time trade-offs between top-down memoization and bottom-up iterative tabulation.',
    justification: 'Systematic space-time complexity study.'
  },
  {
    coCode: 'CO5',
    poCode: 'PO5',
    level: 2,
    status: 'Approved',
    confidence: 86,
    rationale: 'Leverages automated testing suites and algorithmic benchmark harness tools.',
    justification: 'LeetCode/HackerRank style automated verification.'
  },
  {
    coCode: 'CO5',
    poCode: 'PO6',
    level: 0,
    status: 'Approved',
    confidence: 99,
    rationale: 'Standard algorithmic logic.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO5',
    poCode: 'PO7',
    level: 1,
    status: 'AI Suggested',
    confidence: 82,
    rationale: 'NEURO AI inferred: Algorithmic optimization of server workload scheduling cuts cloud datacenter carbon emissions.',
    justification: 'Green computing computational efficiency.'
  },
  {
    coCode: 'CO5',
    poCode: 'PO8',
    level: 0,
    status: 'Approved',
    confidence: 99,
    rationale: 'Standard logic.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO5',
    poCode: 'PO9',
    level: 1,
    status: 'Approved',
    confidence: 83,
    rationale: 'Collaborative algorithmic problem-solving hackathons.',
    justification: 'Competitive programming teamwork.'
  },
  {
    coCode: 'CO5',
    poCode: 'PO10',
    level: 1,
    status: 'Approved',
    confidence: 86,
    rationale: 'Formal state-transition tabular documentation and proof clarity.',
    justification: 'Clear proof write-ups.'
  },
  {
    coCode: 'CO5',
    poCode: 'PO11',
    level: 0,
    status: 'Approved',
    confidence: 98,
    rationale: 'Not applicable.',
    justification: 'Not applicable.'
  },
  {
    coCode: 'CO5',
    poCode: 'PO12',
    level: 3,
    status: 'Approved',
    confidence: 92,
    rationale: 'Dynamic programming and greedy heuristics remain fundamental across bioinformatics, finance, and quantum heuristics.',
    justification: 'Long-term algorithmic foundation.'
  },
  {
    coCode: 'CO5',
    poCode: 'PSO1',
    level: 3,
    status: 'Approved',
    confidence: 96,
    rationale: 'Core for compiler code optimization, register allocation, and SQL query optimizers.',
    justification: 'Direct compiler system software mapping.'
  },
  {
    coCode: 'CO5',
    poCode: 'PSO2',
    level: 3,
    status: 'AI Suggested',
    confidence: 94,
    rationale: 'NEURO AI inferred: Markov Decision Processes (MDP), Viterbi decoding, and Reinforcement Learning are built directly upon dynamic programming.',
    justification: 'Direct bridge to AI learning policies.'
  },

  // CO6: Verified Software Modules & Integration
  {
    coCode: 'CO6',
    poCode: 'PO1',
    level: 2,
    status: 'Approved',
    confidence: 91,
    rationale: 'Engineering rigor in typing, invariant assertion contracts, and algorithmic synthesis.',
    justification: 'Software contracts and unit testing.'
  },
  {
    coCode: 'CO6',
    poCode: 'PO2',
    level: 3,
    status: 'Approved',
    confidence: 95,
    rationale: 'Comprehensive edge-case and boundary analysis across composite data structure workflows.',
    justification: 'Stress testing and automated fault injection.'
  },
  {
    coCode: 'CO6',
    poCode: 'PO3',
    level: 3,
    status: 'Approved',
    confidence: 96,
    rationale: 'Synthesizes modular, maintainable, and verified software components solving realistic data processing tasks.',
    justification: 'Capstone Course Mini-Project.'
  },
  {
    coCode: 'CO6',
    poCode: 'PO4',
    level: 2,
    status: 'Approved',
    confidence: 88,
    rationale: 'Empirical profiling of integrated data pipelines under concurrent read/write loads.',
    justification: 'System throughput testing.'
  },
  {
    coCode: 'CO6',
    poCode: 'PO5',
    level: 3,
    status: 'Approved',
    confidence: 94,
    rationale: 'Employs Git version control, CI/CD automated test pipelines, and Google Test frameworks.',
    justification: 'Industry standard developer toolchain.'
  },
  {
    coCode: 'CO6',
    poCode: 'PO6',
    level: 1,
    status: 'Approved',
    confidence: 80,
    rationale: 'Robust software prevents system crashes in public utility and banking backends.',
    justification: 'Software reliability standards.'
  },
  {
    coCode: 'CO6',
    poCode: 'PO7',
    level: 1,
    status: 'Approved',
    confidence: 81,
    rationale: 'Efficient software architecture reduces datacenter compute energy demands.',
    justification: 'Efficient code energy footprints.'
  },
  {
    coCode: 'CO6',
    poCode: 'PO8',
    level: 2,
    status: 'Approved',
    confidence: 88,
    rationale: 'Adherence to software licensing, open-source compliance, code attribution, and academic integrity.',
    justification: 'Code origin and license auditing in project submissions.'
  },
  {
    coCode: 'CO6',
    poCode: 'PO9',
    level: 3,
    status: 'Approved',
    confidence: 93,
    rationale: 'Team collaboration in mini-project code review, pull request reviews, and scrum sprints.',
    justification: 'Agile team project workflow.'
  },
  {
    coCode: 'CO6',
    poCode: 'PO10',
    level: 2,
    status: 'Approved',
    confidence: 89,
    rationale: 'Production of comprehensive API specifications, README documentation, and project architecture demos.',
    justification: 'Final project defense and documentation.'
  },
  {
    coCode: 'CO6',
    poCode: 'PO11',
    level: 2,
    status: 'Approved',
    confidence: 85,
    rationale: 'Project timeline estimation, milestone tracking, and sprint task division.',
    justification: 'Project sprint tracking.'
  },
  {
    coCode: 'CO6',
    poCode: 'PO12',
    level: 3,
    status: 'Approved',
    confidence: 95,
    rationale: 'Modern software engineering principles provide long-term adaptability to new languages and paradigms.',
    justification: 'Transferable software craftsmanship.'
  },
  {
    coCode: 'CO6',
    poCode: 'PSO1',
    level: 3,
    status: 'Approved',
    confidence: 97,
    rationale: 'Design and deployment of end-to-end system utilities and concurrent services.',
    justification: 'Systems engineering capstone.'
  },
  {
    coCode: 'CO6',
    poCode: 'PSO2',
    level: 2,
    status: 'Approved',
    confidence: 89,
    rationale: 'Integration of data structures into machine learning inference runtimes and dataset loaders.',
    justification: 'ML pipeline data feeding engines.'
  },
];

export const CoPoMappingStep: React.FC<CoPoMappingStepProps> = ({
  course,
  stepInfo,
  onTriggerAiJob,
}) => {
  const [courseOutcomes, setCourseOutcomes] = useState<CourseOutcomeDef[]>(APPROVED_SYLLABUS_COS);
  const [programOutcomes] = useState<ProgramOutcomeDef[]>(PO_DEFINITIONS_2025_V1);
  const [matrixCells, setMatrixCells] = useState<CoPoMappingItem[]>(INITIAL_MAPPING_ITEMS);
  const [selectedCellCoord, setSelectedCellCoord] = useState<{ coCode: string; poCode: string } | null>({
    coCode: 'CO1',
    poCode: 'PO1',
  });
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isRegeneratingCell, setIsRegeneratingCell] = useState(false);
  const [feedbackToast, setFeedbackToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Derive currently selected cell, CO and PO definitions safely
  const selectedCell = selectedCellCoord
    ? matrixCells.find(
        (c) => c.coCode === selectedCellCoord.coCode && c.poCode === selectedCellCoord.poCode
      ) || {
        coCode: selectedCellCoord.coCode,
        poCode: selectedCellCoord.poCode,
        level: 0,
        status: 'Draft',
        confidence: 85,
        rationale: 'No correlation identified between this Course Outcome and Program Outcome.',
      }
    : null;

  const currentCo = selectedCellCoord
    ? courseOutcomes.find((co) => co.code === selectedCellCoord.coCode)
    : undefined;

  const currentPo = selectedCellCoord
    ? programOutcomes.find((po) => po.code === selectedCellCoord.poCode)
    : undefined;

  // Metrics summary
  const totalCells = matrixCells.length;
  const aiSuggestedCount = matrixCells.filter((c) => c.status === 'AI Suggested').length;
  const approvedCount = matrixCells.filter((c) => c.status === 'Approved').length;
  const editedCount = matrixCells.filter((c) => c.status === 'Edited').length;
  const nonZeroCount = matrixCells.filter((c) => c.level > 0).length;

  const showToast = (msg: string, type: 'success' | 'info' = 'success') => {
    setFeedbackToast({ message: msg, type });
    setTimeout(() => {
      setFeedbackToast(null);
    }, 4000);
  };

  // Handlers for Drawer Interactions
  const handleSelectCell = (coCode: string, poCode: string) => {
    setSelectedCellCoord({ coCode, poCode });
    setIsDrawerOpen(true);
  };

  const handleQuickCycleCell = (coCode: string, poCode: string, e: React.MouseEvent) => {
    e.preventDefault();
    setMatrixCells((prev) =>
      prev.map((c) => {
        if (c.coCode === coCode && c.poCode === poCode) {
          const nextLevel = ((c.level + 1) % 4) as number;
          return {
            ...c,
            level: nextLevel,
            status: 'Edited',
            lastUpdated: new Date().toISOString(),
          };
        }
        return c;
      })
    );
  };

  const handleAcceptSuggestion = (coCode: string, poCode: string) => {
    setMatrixCells((prev) =>
      prev.map((c) => {
        if (c.coCode === coCode && c.poCode === poCode) {
          return {
            ...c,
            status: 'Approved',
            lastUpdated: new Date().toISOString(),
          };
        }
        return c;
      })
    );
    showToast(`Accepted mapping correlation for ${coCode} ↔ ${poCode}`);
    setIsDrawerOpen(false);
  };

  const handleEditCell = (
    coCode: string,
    poCode: string,
    newLevel: number,
    newRationale: string,
    newJustification: string
  ) => {
    setMatrixCells((prev) =>
      prev.map((c) => {
        if (c.coCode === coCode && c.poCode === poCode) {
          return {
            ...c,
            level: newLevel,
            rationale: newRationale,
            justification: newJustification,
            status: 'Edited',
            lastUpdated: new Date().toISOString(),
          };
        }
        return c;
      })
    );
    showToast(`Updated ${coCode} ↔ ${poCode} (Level ${newLevel})`);
  };

  const handleRejectSuggestion = (coCode: string, poCode: string) => {
    setMatrixCells((prev) =>
      prev.map((c) => {
        if (c.coCode === coCode && c.poCode === poCode) {
          return {
            ...c,
            level: 0,
            status: 'Rejected',
            rationale: `Rejected by Course Coordinator Arun Kumar: Determined no direct curricular articulation exists.`,
            lastUpdated: new Date().toISOString(),
          };
        }
        return c;
      })
    );
    showToast(`Rejected mapping for ${coCode} ↔ ${poCode}`, 'info');
    setIsDrawerOpen(false);
  };

  const handleRegenerateSuggestion = (coCode: string, poCode: string) => {
    setIsRegeneratingCell(true);
    onTriggerAiJob?.(`Regenerating AI Rationale for ${coCode} ↔ ${poCode}`, 'CO-PO Articulation');

    setTimeout(() => {
      setMatrixCells((prev) =>
        prev.map((c) => {
          if (c.coCode === coCode && c.poCode === poCode) {
            const coObj = courseOutcomes.find((co) => co.code === coCode);
            const poObj = programOutcomes.find((po) => po.code === poCode);
            return {
              ...c,
              confidence: Math.floor(Math.random() * 6) + 93, // 93-98%
              status: 'AI Suggested',
              rationale: `NEURO AI synthesized: Rigorous cognitive alignment between ${coCode} ("${coObj?.statement.slice(0, 45)}...") and Graduate Attribute ${poCode} (${poObj?.name}). Emphasizes ${coObj?.bloomsLevel} cognitive depth applied to engineering practice.`,
              lastUpdated: new Date().toISOString(),
            };
          }
          return c;
        })
      );
      setIsRegeneratingCell(false);
      showToast(`Regenerated NEURO AI suggestion for ${coCode} ↔ ${poCode}`);
    }, 900);
  };

  // Full Batch AI Generation
  const handleApplyGeneratedMatrix = () => {
    onTriggerAiJob?.(
      `Autonomous CO-PO Matrix Synthesis for ${course.code}`,
      'Curriculum Governance'
    );
    // Mark pending suggestions and update confidence
    setMatrixCells((prev) =>
      prev.map((c) => {
        if (c.level > 0 && c.status !== 'Approved') {
          return {
            ...c,
            status: 'AI Suggested',
            confidence: Math.max(c.confidence, 92),
          };
        }
        return c;
      })
    );
    showToast('Applied NEURO AI Articulation Matrix across all COs and POs');
  };

  const handleSaveDraft = () => {
    onTriggerAiJob?.(`Saved CO-PO Mapping Draft for ${course.code}`, 'Persistence');
    showToast('CO–PO Mapping draft saved successfully to institutional repository');
  };

  const handleSubmitApprove = () => {
    setMatrixCells((prev) =>
      prev.map((c) => ({
        ...c,
        status: 'Approved',
      }))
    );
    setIsSubmitted(true);
    onTriggerAiJob?.(`Ratified & Approved CO-PO Mapping for ${course.code}`, 'NBA Governance');
    showToast('CO–PO Mapping ratified and approved for NBA Tier-1 Compliance!');
  };

  return (
    <div className="space-y-6">
      {/* 1. MANDATED HEADER: CO–PO Mapping | PO Version: PO 2025 v1 | CTA: Generate Mapping with NEURO AI */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-black text-slate-900 tracking-tight">
              CO–PO Mapping
            </h1>
            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 text-xs font-black border border-indigo-200 font-mono flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-700" />
              PO Version: {PO_VERSION_INFO.version}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-bold">
              Regulation R2024
            </span>
          </div>
          <p className="text-xs text-slate-500 max-w-2xl leading-relaxed">
            Direct cognitive articulation between approved Course Outcomes (CO1–CO{courseOutcomes.length}) and Washington Accord Graduate Attributes ({PO_VERSION_INFO.totalPOs} POs + {PO_VERSION_INFO.totalPSOs} PSOs). Click any cell to inspect or calibrate the AI rationale.
          </p>
        </div>

        {/* Primary CTA: Generate Mapping with NEURO AI */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsAiModalOpen(true)}
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 hover:from-indigo-700 hover:to-purple-800 text-white font-black text-xs shadow-md transition-all cursor-pointer transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            <span>Generate Mapping with NEURO AI</span>
          </button>
        </div>
      </div>

      {/* 2. SUMMARY METRICS BAR */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Approved Syllabus COs
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-slate-900">{courseOutcomes.length} COs</span>
            <span className="text-xs text-emerald-600 font-bold">100% Ingested</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Active Articulations
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-indigo-700">{nonZeroCount}</span>
            <span className="text-xs text-slate-500 font-medium">of {totalCells} cells</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            AI Suggestions
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-amber-600">{aiSuggestedCount}</span>
            <span className="text-xs text-amber-700 font-bold">Pending Review</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Approved & Ratified
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-emerald-600">{approvedCount}</span>
            <span className="text-xs text-slate-500 font-medium">Institutional Ready</span>
          </div>
        </div>
      </div>

      {/* 3. MAIN CO-PO INTERACTIVE MATRIX TABLE */}
      <CoPoMatrixTable
        courseOutcomes={courseOutcomes}
        programOutcomes={programOutcomes}
        matrixCells={matrixCells}
        selectedCell={selectedCell}
        onSelectCell={handleSelectCell}
        onQuickCycleCell={handleQuickCycleCell}
      />

      {/* 4. COURSE OUTCOMES REFERENCE ACCORDION / DRAWER TRIGGER HINT */}
      <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-indigo-950">
        <div className="flex items-center gap-2.5">
          <Info className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>
            <strong>Interactive Tip:</strong> Click any cell to inspect its graduate attribute statement, Bloom’s taxonomy evidence, and NEURO AI rationale. Right-click to quickly cycle correlation weights (0 → 1 → 2 → 3).
          </span>
        </div>
        <button
          type="button"
          onClick={() => handleSelectCell('CO1', 'PO1')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-indigo-700 font-bold border border-indigo-200 hover:bg-indigo-100/60 transition-colors shrink-0 cursor-pointer shadow-2xs"
        >
          <span>Open Inspector Drawer</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 5. FOOTER: Save Draft | Submit / Approve Mapping */}
      <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
          <span>Course Coordinator: <strong>Arun Kumar</strong></span>
          <span className="text-slate-300">•</span>
          <span>Target Framework: <strong>{PO_VERSION_INFO.version}</strong></span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4 text-slate-600" />
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            onClick={handleSubmitApprove}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer shadow-md ${
              isSubmitted
                ? 'bg-emerald-600 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            {isSubmitted ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Mapping Approved & Locked</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 text-indigo-200" />
                <span>Submit / Approve Mapping</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 6. RIGHT-SIDE RATIONALE DRAWER */}
      <CoPoRationaleDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        selectedCell={selectedCell}
        courseOutcome={currentCo}
        programOutcome={currentPo}
        onAccept={handleAcceptSuggestion}
        onEdit={handleEditCell}
        onReject={handleRejectSuggestion}
        onRegenerate={handleRegenerateSuggestion}
        isRegenerating={isRegeneratingCell}
      />

      {/* 7. AI GENERATE MODAL */}
      <CoPoAiGenerateModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        onApplyGeneratedMatrix={handleApplyGeneratedMatrix}
        coCount={courseOutcomes.length}
        poCount={programOutcomes.length}
      />

      {/* 8. TOAST NOTIFICATION */}
      {feedbackToast && (
        <div className="fixed bottom-6 right-6 z-50 animate-slideUp">
          <div
            className={`px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold flex items-center gap-2.5 ${
              feedbackToast.type === 'success'
                ? 'bg-slate-900 text-white border-slate-700'
                : 'bg-indigo-900 text-white border-indigo-700'
            }`}
          >
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{feedbackToast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Comprehensive TCS (Ninja, Digital, Prime, NQT, MR, HR)
 * & Wipro (NLTH/Elite, Turbo, Digital, Scenario, HR) Interview Question Bank
 */

export const COMPANY_PREP_GUIDES = {
  TCS: {
    id: 'TCS',
    name: 'Tata Consultancy Services (TCS)',
    shortName: 'TCS',
    tracks: [
      { name: 'TCS Ninja', package: '₹3.36 – ₹3.6 LPA', focus: 'C/Java/Python basics, SQL, OOPs, Core CS & HR' },
      { name: 'TCS Digital', package: '₹7.0 – ₹7.5 LPA', focus: 'DSA, Full-Stack Web/Cloud, DBMS, Scenario Coding & MR' },
      { name: 'TCS Prime', package: '₹9.0 – ₹11.5 LPA', focus: 'Hard DSA, System Design, Microservices, AI/Cloud & Leadership' },
    ],
    rounds: [
      'Round 1: TCS NQT (Foundation Aptitude + Advanced Coding)',
      'Round 2: Technical Interview (TR) — Coding, OOPs, DBMS, OS, CN & Projects',
      'Round 3: Managerial Round (MR) — Scenario Decision Making, Team Dynamics & Pressure Handling',
      'Round 4: HR Interview — Career Goals, Tata Values, Flexibility & Relocation'
    ],
    proTips: [
      'Be ready to write clean dry-run code (Prime, Palindrome, Anagram, SQL Joins) on paper/whiteboard.',
      'Mention projects honestly—TCS TR/MR panels ask deep follow-ups on your exact module contribution.',
      'Highlight adaptability, continuous learning (TCS iEvolve/Wings), and Tata Group ethics in HR.'
    ]
  },
  Wipro: {
    id: 'Wipro',
    name: 'Wipro Limited (Elite / Turbo / Digital)',
    shortName: 'Wipro',
    tracks: [
      { name: 'Wipro Elite (NLTH)', package: '₹3.5 – ₹4.0 LPA', focus: 'Core Programming, OOPs, SQL Queries, OS/CN & Communication' },
      { name: 'Wipro Turbo', package: '₹5.5 – ₹6.5 LPA', focus: 'DSA Problem Solving, System Fundamentals, Web/API Stack & Cloud' },
      { name: 'Wipro Digital / Lead', package: '₹12.0 – ₹28.0+ LPA', focus: 'React/Node/Java Microservices, AWS/Azure, Security & Architecture' },
    ],
    rounds: [
      'Round 1: Online Assessment (Aptitude, Essay Writing + Coding Challenges)',
      'Round 2: Technical & Business Discussion — CS Core, Code Tracing, Project Schema & Scenario Round',
      'Round 3: HR Interview — Spirit of Wipro, Upskilling Mindset, Relocation & Shift Readiness'
    ],
    proTips: [
      'Know the 5 Habits of Spirit of Wipro (Being Respectful, Being Responsive, Always Communicating, Demonstrating Stewardship, Building Trust).',
      'Wipro panels frequently test SQL aggregations (`GROUP BY` + `HAVING`), exception handling, and Abstract vs Interface.',
      'Explain your project database ER schema and how you handled blockers clearly.'
    ]
  }
};

export const TCS_INTERVIEW_QUESTIONS = [
  // ========================
  // TCS TECHNICAL ROUND (TR)
  // ========================
  {
    id: 'tcs_tr_1',
    company: 'TCS',
    round: 'Technical',
    track: 'TCS Ninja / Digital / Prime',
    category: 'TCS Technical (OOPs)',
    difficulty: 'Medium',
    topic: 'OOPs Four Pillars & Real-World Implementation',
    question: 'Explain the four pillars of Object-Oriented Programming (Encapsulation, Abstraction, Inheritance, and Polymorphism) with real-world software examples. What is the difference between compile-time and runtime polymorphism?',
    contextAnchor: 'TCS TR Frequently Asked #1',
    tips: [
      'Map each pillar to a concrete class/method example rather than only reciting textbook definitions',
      'Contrast Method Overloading (compile-time/static binding) vs Method Overriding (runtime/dynamic dispatch)',
      'Explain how encapsulation protects object invariants using access modifiers'
    ],
    keywords: ['encapsulation', 'abstraction', 'inheritance', 'polymorphism', 'overloading', 'overriding', 'private', 'getters', 'interface', 'virtual', 'dynamic', 'compile-time', 'runtime', 'oops'],
    idealAnswer: `The four pillars of OOP organize complex software into maintainable models:
1. Encapsulation binds data (fields) and methods together while hiding internal state via private access modifiers and controlled getters/setters (e.g., a BankAccount balance cannot be directly mutated without validation inside deposit()/withdraw()).
2. Abstraction exposes only essential behavior while hiding implementation complexity using interfaces or abstract classes (e.g., a PaymentGateway interface with pay(amount) hides Stripe vs Razorpay SDK details).
3. Inheritance allows a child class to reuse and extend properties/methods of a parent class ("is-a" relationship, e.g., SavingsAccount extends BankAccount).
4. Polymorphism enables one interface to take multiple forms:
   - Compile-time (Static) Polymorphism: Achieved via Method Overloading (same method name, different parameter signatures resolved at compile time).
   - Runtime (Dynamic) Polymorphism: Achieved via Method Overriding where a subclass provides its own implementation of a parent method resolved via vtable/dynamic dispatch at runtime.`
  },
  {
    id: 'tcs_tr_2',
    company: 'TCS',
    round: 'Technical',
    track: 'TCS Ninja / Digital / Prime',
    category: 'TCS Technical (Java / C++ / Memory)',
    difficulty: 'Medium',
    topic: 'JDK vs JRE vs JVM, == vs .equals() & Memory',
    question: 'Explain the difference between JDK, JRE, and JVM. Also compare == vs .equals(), and explain the difference between Stack memory and Heap memory.',
    contextAnchor: 'TCS Core Java / C++ Round',
    tips: [
      'Clarify containment: JDK = JRE + Dev Tools; JRE = JVM + Core Class Libraries',
      'Explain reference comparison (==) vs content/value comparison (.equals() + hashCode contract)',
      'Mention Stack (frames, primitives, LIFO, thread-local) vs Heap (objects, shared, garbage collected)'
    ],
    keywords: ['jdk', 'jre', 'jvm', 'bytecode', 'equals', 'reference', 'heap', 'stack', 'garbage', 'collection', 'compiler', 'hashcode', 'memory', 'lifo'],
    idealAnswer: `Architecture Hierarchy:
- JVM (Java Virtual Machine): Abstract runtime engine that executes compiled .class bytecode and handles garbage collection, making Java platform-independent.
- JRE (Java Runtime Environment): Contains the JVM plus core runtime libraries (rt.jar/modules) required to run Java apps.
- JDK (Java Development Kit): Full developer toolkit containing the JRE plus javac compiler, debugger, and profiling utilities.

== vs .equals():
- == compares primitive values directly, or for objects compares memory addresses (whether two references point to the exact same object on the heap).
- .equals() compares logical object content (must be overridden alongside hashCode() to uphold collection invariants in HashMap/HashSet).

Stack vs Heap Memory:
- Stack stores method call frames, local primitives, and object references in LIFO order; it is fast and thread-private.
- Heap stores actual dynamically allocated objects shared across threads, managed automatically by the Garbage Collector.`
  },
  {
    id: 'tcs_tr_3',
    company: 'TCS',
    round: 'Technical',
    track: 'TCS Ninja / Digital',
    category: 'TCS Technical (Strings & Keywords)',
    difficulty: 'Medium',
    topic: 'final vs finally vs finalize & String Immutability',
    question: 'Why are Strings immutable in Java/JS, and what is the difference between String, StringBuilder, and StringBuffer? Additionally, differentiate between final, finally, and finalize.',
    contextAnchor: 'TCS NQT / Ninja Technical',
    tips: [
      'Explain String Pool caching, security (DB URLs/classloading), and thread-safety benefits of immutability',
      'Contrast StringBuilder (mutable, fast, non-synchronized) with StringBuffer (mutable, thread-safe)',
      'Clarify final (keyword), finally (exception cleanup block), and finalize (deprecated GC hook)'
    ],
    keywords: ['immutable', 'string', 'stringbuilder', 'stringbuffer', 'pool', 'synchronized', 'thread-safe', 'final', 'finally', 'finalize', 'garbage', 'exception'],
    idealAnswer: `String Immutability & Variants:
Strings are immutable so the JVM can safely share literals in the String Intern Pool, cache hashCodes for fast HashMap lookups, prevent accidental mutation in security-sensitive parameters (credentials, file paths), and guarantee thread safety.
- String: Immutable; every concatenation allocates a new String object.
- StringBuilder: Mutable and fast for single-threaded loops/string building; not synchronized.
- StringBuffer: Mutable and thread-safe because its methods are synchronized (slightly slower due to lock overhead).

final vs finally vs finalize:
- final: Keyword restricting modification—final variable is constant, final method cannot be overridden, final class cannot be inherited.
- finally: Exception handling block tied to try-catch that always executes (closing files/DB connections) whether an exception occurred or not.
- finalize(): Protected Object method formerly invoked by Garbage Collector before reclaiming an object (deprecated in Java 9+ in favor of try-with-resources/Cleaner).`
  },
  {
    id: 'tcs_tr_4',
    company: 'TCS',
    round: 'Technical',
    track: 'TCS Ninja / Digital / Prime',
    category: 'TCS Technical (DBMS & SQL)',
    difficulty: 'Medium',
    topic: 'Database Normalization (1NF, 2NF, 3NF, BCNF) & ACID',
    question: 'What is Database Normalization? Explain 1NF, 2NF, 3NF, and BCNF with examples, and describe why ACID properties are critical for enterprise banking transactions.',
    contextAnchor: 'TCS DBMS & SQL Deep-Dive',
    tips: [
      'Explain how normalization eliminates insertion, update, and deletion anomalies',
      'Give exact rule for each normal form (Atomic -> No Partial Dep -> No Transitive Dep -> Determinant is Superkey)',
      'Break down Atomicity, Consistency, Isolation, Durability with a bank transfer scenario'
    ],
    keywords: ['normalization', '1nf', '2nf', '3nf', 'bcnf', 'atomic', 'partial', 'transitive', 'dependency', 'anomaly', 'acid', 'atomicity', 'consistency', 'isolation', 'durability'],
    idealAnswer: `Database Normalization systematically structures relational tables to eliminate data redundancy and update/insert/delete anomalies:
- 1NF (First Normal Form): Every column holds atomic (indivisible) values with no repeating groups/arrays.
- 2NF: Satisfies 1NF AND every non-prime attribute is fully functionally dependent on the entire composite primary key (no partial dependency).
- 3NF: Satisfies 2NF AND there are zero transitive dependencies (non-key attributes cannot depend on another non-key attribute).
- BCNF (Boyce-Codd NF): Stricter 3NF where for every functional dependency X -> Y, X must be a superkey.

ACID Properties (e.g., ₹5,000 UPI Transfer):
- Atomicity: Both debit and credit succeed together, or both roll back completely (all-or-nothing).
- Consistency: Total ledger balance and schema constraints remain valid before and after the transaction.
- Isolation: Concurrent transactions do not read uncommitted dirty writes (via MVCC/locks).
- Durability: Once committed, changes survive power loss via Write-Ahead Logging (WAL).`
  },
  {
    id: 'tcs_tr_5',
    company: 'TCS',
    round: 'Technical',
    track: 'TCS Ninja / Digital / Prime',
    category: 'TCS Technical (SQL Queries)',
    difficulty: 'Medium',
    topic: 'DELETE vs TRUNCATE vs DROP & 2nd Highest Salary SQL',
    question: 'What is the difference between DELETE, TRUNCATE, and DROP in SQL? Also write and explain an SQL query to find the 2nd highest salary (or Nth highest salary) from an Employees table.',
    contextAnchor: 'TCS Most Repeated SQL Question',
    tips: [
      'Compare DML vs DDL, WHERE clause support, rollback capability, and identity counter reset',
      'Provide clean standard SQL using MAX() subquery or DENSE_RANK() window function',
      'Compare INNER JOIN vs LEFT JOIN behavior for unmatched rows'
    ],
    keywords: ['delete', 'truncate', 'drop', 'dml', 'ddl', 'rollback', 'where', 'dense_rank', 'subquery', 'max', 'salary', 'join', 'limit', 'offset'],
    idealAnswer: `DELETE vs TRUNCATE vs DROP:
- DELETE (DML): Removes specific rows using a WHERE clause, logs each row deletion in the transaction log, fires triggers, and can be rolled back.
- TRUNCATE (DDL): Removes all rows at once by deallocating data pages (very fast, cannot use WHERE, resets auto-increment identity).
- DROP (DDL): Completely destroys the table structure, indexes, constraints, and data from the schema.

2nd Highest Salary SQL Query:
Option 1 (Standard Subquery):
SELECT MAX(salary) AS SecondHighestSalary FROM Employees WHERE salary < (SELECT MAX(salary) FROM Employees);

Option 2 (Window Function for any Nth highest handling ties):
SELECT DISTINCT salary FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM Employees
) t WHERE rnk = 2;`
  },
  {
    id: 'tcs_tr_6',
    company: 'TCS',
    round: 'Technical',
    track: 'TCS Digital / Prime',
    category: 'TCS Technical (DSA & Coding)',
    difficulty: 'Hard',
    topic: 'QuickSort vs MergeSort, Stack/Queue & Hashing',
    question: 'Compare QuickSort and MergeSort in terms of time complexity, space complexity, stability, and when you would choose one over the other. Also explain how HashMap handles hash collisions.',
    contextAnchor: 'TCS Digital & Prime DSA',
    tips: [
      'QuickSort: O(n log n) avg, O(n^2) worst, in-place O(log n) stack; MergeSort: guaranteed O(n log n), stable, O(n) extra space',
      'Explain Chaining (LinkedList/Red-Black Tree buckets in Java 8+) vs Open Addressing (Linear/Quadratic probing)',
      'Mention load factor (0.75) triggering rehashing'
    ],
    keywords: ['quicksort', 'mergesort', 'complexity', 'o(n log n)', 'stable', 'in-place', 'pivot', 'hashmap', 'collision', 'chaining', 'probing', 'tree', 'load factor'],
    idealAnswer: `QuickSort vs MergeSort:
- QuickSort uses divide-and-conquer partitioning around a pivot: O(n log n) average time, O(n^2) worst case (mitigated with randomized/median-of-three pivot), O(log n) in-place stack space, unstable. Preferred for in-memory arrays due to CPU cache locality.
- MergeSort divides and merges sorted halves: guaranteed O(n log n) worst-case time, stable, requires O(n) auxiliary space. Preferred for linked lists and external disk sorting.

HashMap Collision Resolution:
When two distinct keys map to the same bucket index:
1. Separate Chaining: Each bucket stores a linked list of entries. Since Java 8, once a bucket exceeds TREEIFY_THRESHOLD (8 entries), it converts into a balanced Red-Black Tree reducing lookup worst-case from O(n) to O(log n).
2. Open Addressing: Probes alternative slots (linear, quadratic, double hashing). When size exceeds capacity * load factor (0.75), HashMap resizes (2x) and rehashes entries.`
  },
  {
    id: 'tcs_tr_7',
    company: 'TCS',
    round: 'Technical',
    track: 'TCS Ninja / Digital',
    category: 'TCS Technical (Coding Problems)',
    difficulty: 'Medium',
    topic: 'Core Coding Logic: Reverse Linked List, Palindrome & Prime',
    question: 'How would you optimize checking whether a number is Prime, checking if a string is a Palindrome (ignoring spaces/case), and reversing a Singly Linked List in O(1) extra space?',
    contextAnchor: 'TCS NQT Live Whiteboard Coding',
    tips: [
      'Prime check: iterate only up to sqrt(n) (or 6k +/- 1 optimization)',
      'Palindrome: Two-pointer approach (left, right) skipping non-alphanumeric chars in O(n) time, O(1) space',
      'Linked List reversal: 3 pointers (prev = null, curr = head, next) in single iterative pass'
    ],
    keywords: ['prime', 'sqrt', 'palindrome', 'two-pointer', 'linked list', 'prev', 'curr', 'next', 'o(1)', 'o(n)', 'iteration', 'complexity'],
    idealAnswer: `1. Optimized Prime Check: Return false for n <= 1; check divisibility by 2 and 3; loop i from 5 to Math.sqrt(n) stepping by 6 (testing i and i + 2). Complexity: O(sqrt(n)) time, O(1) space.
2. Two-Pointer Palindrome: Place pointers at start and end of string, normalize case/alphanumeric characters, compare characters moving inward. Complexity: O(n) time, O(1) extra space without allocating reversed copies.
3. Iterative Linked List Reversal (O(1) space): Maintain prev = null and curr = head. Inside while (curr !== null): save next = curr.next; point curr.next = prev; advance prev = curr; advance curr = next. Finally return prev as new head.`
  },
  {
    id: 'tcs_tr_8',
    company: 'TCS',
    round: 'Technical',
    track: 'TCS Ninja / Digital / Prime',
    category: 'TCS Technical (OS & Networks)',
    difficulty: 'Medium',
    topic: 'Process vs Thread, Paging, OSI Model & TCP vs UDP',
    question: 'Differentiate between a Process and a Thread, explain Virtual Memory & Paging, and compare TCP vs UDP across the 7 layers of the OSI model.',
    contextAnchor: 'TCS CS Fundamentals Round',
    tips: [
      'Processes have isolated address spaces (heavyweight context switch); threads share heap/code within a process',
      'Explain page tables, TLB, and page faults for virtual memory',
      'TCP (connection-oriented, 3-way handshake, reliable, ordered) vs UDP (connectionless, low-latency streaming/DNS)'
    ],
    keywords: ['process', 'thread', 'memory', 'paging', 'virtual', 'osi', 'tcp', 'udp', 'handshake', 'layers', 'context', 'switch', 'socket'],
    idealAnswer: `Process vs Thread:
- A Process is an independent executing program with its own isolated virtual address space, file descriptors, and PCB; IPC is needed to share data.
- A Thread is the smallest unit of CPU scheduling inside a process; sibling threads share heap, code, and global variables while keeping their own Stack and Program Counter, enabling fast context switches.

Virtual Memory & Paging:
Virtual memory maps contiguous logical addresses to fragmented physical RAM frames via fixed-size Pages and Page Tables (accelerated by TLB hardware cache), allowing execution of programs larger than physical RAM using swap disk on page faults.

OSI 7 Layers & TCP vs UDP:
Physical -> Data Link -> Network (IP) -> Transport (TCP/UDP) -> Session -> Presentation -> Application (HTTP/DNS).
- TCP (Layer 4): Connection-oriented (SYN/SYN-ACK/ACK 3-way handshake), guaranteed ordered delivery, flow/congestion control (HTTP, Banking, Email).
- UDP (Layer 4): Connectionless, zero handshake overhead, minimal header, prioritizes speed over retransmission (Video calls, Gaming, DNS).`
  },
  {
    id: 'tcs_tr_9',
    company: 'TCS',
    round: 'Technical',
    track: 'TCS Digital / Prime',
    category: 'TCS Digital / Prime (Modern Web & Cloud)',
    difficulty: 'Hard',
    topic: 'REST APIs, Microservices, Docker & Cloud Deployment',
    question: 'For a TCS Digital / Prime project, explain RESTful API statelessness, HTTP status codes (200, 201, 400, 401, 403, 500), and how Docker containers differ from Virtual Machines.',
    contextAnchor: 'TCS Digital / Prime Enterprise Stack',
    tips: [
      'Explain why REST statelessness enables horizontal load balancing without sticky sessions',
      'Distinguish 401 Unauthorized (unauthenticated/missing token) from 403 Forbidden (authenticated but lacks permission)',
      'Contrast Docker (shares host OS kernel via namespaces/cgroups, lightweight MBs) vs VM (full guest OS + hypervisor, GBs)'
    ],
    keywords: ['rest', 'stateless', 'http', '401', '403', 'docker', 'container', 'vm', 'virtual machine', 'kernel', 'microservices', 'cloud', 'idempotent'],
    idealAnswer: `REST Statelessness & Status Codes:
Stateless REST APIs ensure every HTTP request carries complete authentication (JWT/Bearer) and parameters so any backend instance behind a load balancer can serve it without server-side session affinity. Key status codes: 200 OK, 201 Created (POST resource created), 400 Bad Request (validation failure), 401 Unauthorized (invalid/missing credentials), 403 Forbidden (valid login but insufficient role/RBAC permission), 500 Internal Server Error.

Docker Containers vs Virtual Machines:
- Virtual Machines virtualize hardware via a Hypervisor, booting an entire heavy Guest OS (gigabytes, minutes to boot).
- Docker Containers isolate processes at the OS level using Linux namespaces and cgroups while sharing the host OS kernel—starting in milliseconds with minimal footprint and guaranteeing "builds once, runs everywhere" parity from laptop to AWS/Azure/GCP.`
  },
  {
    id: 'tcs_tr_10',
    company: 'TCS',
    round: 'Technical',
    track: 'TCS Digital / Prime',
    category: 'TCS Digital / Prime (SDLC & Cloud)',
    difficulty: 'Medium',
    topic: 'SDLC vs Agile Scrum & CI/CD Best Practices',
    question: 'Compare Waterfall and Agile Scrum methodologies, explain key Scrum ceremonies (Sprint Planning, Daily Standup, Retrospective), and describe how CI/CD reduces production risk.',
    contextAnchor: 'TCS Enterprise Delivery Practices',
    tips: [
      'Explain fixed sequential phases (Waterfall) vs iterative 2-week value increments (Agile Scrum)',
      'Mention Sprint Backlog, Velocity, Story Points, and Definition of Done',
      'Highlight automated unit/integration tests and zero-downtime canary deployments in CI/CD'
    ],
    keywords: ['agile', 'scrum', 'waterfall', 'sprint', 'retrospective', 'standup', 'sdlc', 'cicd', 'devops', 'kanban', 'backlog', 'deployment'],
    idealAnswer: `Waterfall follows a strict linear sequence (Requirements -> Design -> Build -> Test -> Deploy), making late requirement changes costly. Agile Scrum breaks delivery into iterative 2-week Sprints delivering potentially shippable software with continuous client feedback.

Key Scrum Ceremonies:
- Sprint Planning: Prioritizes backlog stories into sprint scope based on team velocity.
- Daily Standup (15 min): Syncs yesterday's progress, today's plan, and blockers.
- Sprint Review & Retrospective: Demos completed features to stakeholders and identifies process improvements.

CI/CD Automation automatically lints, builds, runs regression suites on every PR (CI), and promotes verified artifacts to staging/production with instant rollback safety (CD).`
  },

  // ========================
  // TCS MANAGERIAL ROUND (MR)
  // ========================
  {
    id: 'tcs_mr_1',
    company: 'TCS',
    round: 'Managerial (MR)',
    track: 'TCS Digital / Prime / Ninja',
    category: 'TCS Managerial Round (MR)',
    difficulty: 'Hard',
    topic: 'Project Ownership, Architecture & Conflict Resolution',
    question: 'Walk me through your primary project architecture in detail. If a client suddenly requests a critical feature change 48 hours before go-live, or you disagree with a senior teammate on technical design, how do you handle it?',
    contextAnchor: 'TCS Managerial Round Assessment',
    tips: [
      'Use STAR structure: clarify scope impact, quantify risk, and propose phased or safe alternatives instead of blind refusal',
      'Focus disagreements strictly on benchmarks, maintainability, and latency metrics—never ego',
      'Show ownership of testing, rollback plan, and transparent manager communication'
    ],
    keywords: ['architecture', 'stakeholder', 'client', 'deadline', 'conflict', 'tradeoff', 'star', 'situation', 'action', 'result', 'testing', 'risk', 'rollback'],
    idealAnswer: `Situation & Ownership: When managing late scope changes or design disagreements in a delivery sprint, I avoid reactive ad-hoc patches that destabilize production.
Action: First, I perform a rapid impact analysis—identifying database migrations, API contract changes, and regression test coverage needed. Second, I present clear data to my manager and client: Option A (minimal safe MVP behind a feature flag for the 48-hour deadline) vs Option B (full feature deferred 5 days after thorough QA). For team technical disagreements, I organize a 20-minute whiteboarding session with measurable benchmarks (latency, maintainability, effort) so the team aligns objectively.
Result: Stakeholders appreciate transparent risk visibility, production stability stays intact, and team trust grows.`
  },
  {
    id: 'tcs_mr_2',
    company: 'TCS',
    round: 'Managerial (MR)',
    track: 'TCS Ninja / Digital / Prime',
    category: 'TCS Managerial Round (MR)',
    difficulty: 'Medium',
    topic: 'Production Debugging Under Pressure & Learning New Tech',
    question: 'Tell me about a time a critical bug appeared right before demo/submission, or when you had to quickly learn an unfamiliar technology stack to meet a deadline.',
    contextAnchor: 'TCS MR Problem Solving & Adaptability',
    tips: [
      'Describe systematic debugging (logs, reproducing minimally, bisecting root cause vs guesswork)',
      'Show self-driven learning strategy (official docs -> minimal prototype -> peer review -> integration)',
      'Quantify what you delivered on time'
    ],
    keywords: ['bug', 'debugging', 'logs', 'root cause', 'deadline', 'learn', 'stack', 'prototype', 'deliver', 'pressure', 'testing', 'result'],
    idealAnswer: `Situation: During final integration testing 24 hours before project evaluation, our API authentication started throwing intermittent 401 errors while our team needed to integrate Redis caching—a tool none of us had used in production.
Task: Isolate the root cause immediately and deliver working session caching within one day.
Action: Instead of guessing, I enabled structured request logging, reproduced the token expiry race condition locally, and added an atomic lock refresh. Simultaneously, I studied Redis official documentation for 2 hours, built a small standalone connection test script, verified TTL eviction behavior, and integrated it with graceful fallback.
Result: We resolved the 401 failure within 3 hours, reduced repeated auth DB queries by 65%, and completed the demo ahead of schedule with zero errors.`
  },

  // ========================
  // TCS HR ROUND
  // ========================
  {
    id: 'tcs_hr_1',
    company: 'TCS',
    round: 'HR',
    track: 'TCS Ninja / Digital / Prime',
    category: 'TCS HR Round',
    difficulty: 'Medium',
    topic: 'Tell Me About Yourself & Why TCS?',
    question: 'Tell me about yourself beyond your resume, and explain why you want to start or grow your career specifically at Tata Consultancy Services (TCS). Where do you see yourself in 5 years?',
    contextAnchor: 'TCS HR Interview Essential',
    tips: [
      'Use Present-Past-Future formula (current degree/role -> key projects & achievements -> why TCS aligns next)',
      'Reference real TCS strengths: Tata Group integrity/values, global enterprise scale across 55+ countries, TCS iEvolve/Wings upskilling',
      'Show long-term commitment: grow into a Solution Architect / Tech Lead delivering client impact'
    ],
    keywords: ['tcs', 'tata', 'values', 'integrity', 'learning', 'global', 'projects', 'career', 'skills', 'growth', 'architect', 'lead', 'myself'],
    idealAnswer: `Introduction (Present-Past-Future): I am a results-driven software developer with strong foundations in full-stack development, DBMS, and problem-solving. Over my recent academic and practical projects, I built scalable web applications using React, Node.js, Java, and SQL, focusing cleanly on performance and testing.

Why TCS: TCS stands out for combining Fortune-500 global transformation scale with the timeless integrity and employee-first ethics of the Tata Group. With continuous learning ecosystems like TCS iEvolve and Wings programs, plus exposure to cloud, AI, and enterprise banking/retail domains (like TCS BaNCS), TCS gives engineers an unmatched platform to learn across industries while building stable long-term impact.

5-Year Vision: Over the next 5 years, I aim to evolve from a dependable full-stack contributor into a Technical Lead / Cloud Solutions Architect mentoring juniors and owning end-to-end client architectures at TCS.`
  },
  {
    id: 'tcs_hr_2',
    company: 'TCS',
    round: 'HR',
    track: 'TCS Ninja / Digital / Prime',
    category: 'TCS HR Round',
    difficulty: 'Medium',
    topic: 'Strengths, Weaknesses, Relocation & Shift Flexibility',
    question: 'What are your greatest strengths and one genuine area of improvement? Are you comfortable with relocation anywhere in India, working in rotational shifts, and TCS service agreement terms?',
    contextAnchor: 'TCS HR Readiness & Policy Check',
    tips: [
      'Back strengths with concrete proof; frame weakness honestly alongside active steps you take to improve it',
      'Give a clear, confident affirmative answer on relocation, shifts, and adaptability if client projects require it',
      'Avoid cliché fake weaknesses like "I work too hard"'
    ],
    keywords: ['strength', 'weakness', 'improve', 'relocation', 'shifts', 'flexible', 'agreement', 'adaptable', 'team', 'communication'],
    idealAnswer: `Strengths & Improvement: My core strength is calm analytical ownership—breaking ambiguous technical problems into clean checklists and collaborating smoothly with teammates. An authentic area I actively improve is spending excessive time perfecting UI micro-details early on; I now counter this by setting strict time-boxed milestones and shipping core functionality before visual polish.

Relocation & Shift Readiness: Yes, I am completely flexible with relocating to any TCS campus/city across India and adapting to project schedules or global client time zones when business delivery requires it. I view multi-location exposure early in my career as a great opportunity to grow professionally and work with diverse engineering teams.`
  }
];

export const WIPRO_INTERVIEW_QUESTIONS = [
  // ==========================
  // WIPRO TECHNICAL ROUND (TR)
  // ==========================
  {
    id: 'wipro_tr_1',
    company: 'Wipro',
    round: 'Technical',
    track: 'Wipro Elite / Turbo / Digital',
    category: 'Wipro Technical (OOPs & Java)',
    difficulty: 'Medium',
    topic: 'Abstract Class vs Interface, Static & Method Overriding',
    question: 'Compare an Abstract Class and an Interface in Java/OOP. Can you override a static or private method? Also explain how exception handling keywords (try, catch, finally, throw, throws) work together.',
    contextAnchor: 'Wipro Elite & Turbo Most Asked #1',
    tips: [
      'Abstract class supports partial abstraction, constructors, and state fields ("is-a"); Interface enforces contracts & multiple inheritance ("can-do")',
      'Static methods are class-bound (method hiding, not runtime overriding); private methods are invisible to subclasses',
      'Contrast throw (explicitly raises instance) vs throws (declares checked exceptions in method signature)'
    ],
    keywords: ['abstract', 'interface', 'multiple', 'inheritance', 'static', 'private', 'override', 'overriding', 'exception', 'try', 'catch', 'finally', 'throw', 'throws'],
    idealAnswer: `Abstract Class vs Interface:
- Abstract Class can hold both abstract and concrete methods, instance variables, and constructors; a class can extend only one abstract class (ideal for shared base implementation).
- Interface defines a pure behavioral contract (with Java 8+ default/static methods), supports multiple inheritance (a class can implement multiple interfaces), and cannot maintain mutable instance state.

Static & Private Methods: Neither can be overridden at runtime. Re-declaring a static method in a child class is Method Hiding resolved by reference type at compile time; private methods are scoped strictly inside their declaring class.

Exception Handling Flow: try wraps risky code; catch handles specific exceptions cleanly; finally always executes resource cleanup; throw explicitly triggers an exception object inside a method; throws declares checked exceptions a caller must handle.`
  },
  {
    id: 'wipro_tr_2',
    company: 'Wipro',
    round: 'Technical',
    track: 'Wipro Elite / Turbo',
    category: 'Wipro Technical (C / Core Programming)',
    difficulty: 'Medium',
    topic: 'Call by Value vs Reference, Recursion vs Iteration & Memory Leaks',
    question: 'Explain Call by Value vs Call by Reference, Recursion vs Iteration (including stack overflow risks), and what causes memory leaks in C/C++, Java, or JavaScript.',
    contextAnchor: 'Wipro NLTH / Elite Core Coding',
    tips: [
      'Clarify that Java is strictly Pass-by-Value (passing copy of object reference), while C++ supports true pass-by-reference (&)',
      'Explain call stack frame overhead of recursion vs O(1) space in iteration unless tail-call optimized',
      'Name real memory leak sources: unfreed malloc (C/C++), unclosed streams/static collections (Java), orphaned timers/detached DOM nodes (JS)'
    ],
    keywords: ['call by value', 'call by reference', 'pointer', 'recursion', 'iteration', 'stack overflow', 'memory leak', 'garbage', 'closure', 'malloc', 'free'],
    idealAnswer: `Call by Value vs Call by Reference:
- Call by Value passes a copy of the variable; modifying the parameter inside the function does not mutate the caller's original variable (Java always passes object references by value—you can mutate object fields, not reassign the caller's pointer).
- Call by Reference (C++ pointers/&) aliases the caller's exact memory address so modifications persist directly.

Recursion vs Iteration:
Recursion solves problems via self-calling base cases—expressive for trees/graphs/DFS, but each call consumes Stack memory, risking StackOverflowError on deep inputs. Iteration uses loops with O(1) stack overhead.

Memory Leaks: Occur when unused memory stays unreachable to deallocation: forgotten free()/delete in C/C++, dangling static caches or unclosed DB connections in Java, and lingering setInterval/event listeners/detached DOM closures in JavaScript.`
  },
  {
    id: 'wipro_tr_3',
    company: 'Wipro',
    round: 'Technical',
    track: 'Wipro Elite / Turbo / Digital',
    category: 'Wipro Technical (DBMS & SQL)',
    difficulty: 'Medium',
    topic: 'WHERE vs HAVING, Keys (PK/UK/FK) & Views/Stored Procedures',
    question: 'What is the difference between WHERE and HAVING clauses in SQL? Differentiate Primary Key, Unique Key, and Foreign Key, and explain when you would use a View or Stored Procedure.',
    contextAnchor: 'Wipro DBMS & SQL Essential',
    tips: [
      'WHERE filters individual rows BEFORE GROUP BY; HAVING filters grouped aggregates AFTER GROUP BY',
      'Primary Key: zero NULLs, 1 per table; Unique Key: allows 1+ NULLs (SQL standard), multiple per table; Foreign Key enforces referential integrity',
      'Views act as saved virtual security/abstraction queries; Stored Procedures precompile multi-step DB logic'
    ],
    keywords: ['where', 'having', 'group by', 'aggregate', 'primary key', 'unique key', 'foreign key', 'null', 'view', 'stored procedure', 'index', 'sql'],
    idealAnswer: `WHERE vs HAVING:
- WHERE filters raw table rows BEFORE any grouping/aggregation happens and cannot reference aggregate functions like SUM() or COUNT().
- HAVING filters aggregated groups AFTER GROUP BY (e.g., SELECT dept, COUNT(*) FROM Employees GROUP BY dept HAVING COUNT(*) > 5).

SQL Keys Comparison:
- Primary Key: Uniquely identifies each row, implicitly NOT NULL, maximum one per table (often creates a clustered index).
- Unique Key: Enforces column uniqueness across rows, allows NULL values, and a table can define multiple unique keys (e.g., email and phone).
- Foreign Key: References a Primary/Unique Key in another table to guarantee referential integrity (preventing orphan records).

Views & Stored Procedures: A View is a virtual table backed by a saved SELECT query (ideal for hiding sensitive columns via RBAC). A Stored Procedure is precompiled SQL/procedural logic stored inside the database for reusable atomic workflows.`
  },
  {
    id: 'wipro_tr_4',
    company: 'Wipro',
    round: 'Technical',
    track: 'Wipro Turbo / Digital',
    category: 'Wipro Technical (DSA & Coding)',
    difficulty: 'Hard',
    topic: 'Array Two-Sum / Deduplication & Graph BFS vs DFS',
    question: 'Explain how to solve the Two-Sum problem and remove duplicates from a sorted/unsorted array in O(n) time. Also differentiate between BFS and DFS traversals with real use cases.',
    contextAnchor: 'Wipro Turbo DSA Assessment',
    tips: [
      'Two-Sum: Use HashMap/Set storing complement (target - num) to drop O(n^2) brute force to O(n)',
      'Sorted array deduplication uses Two Pointers in O(1) space; unsorted array uses HashSet in O(n)',
      'BFS uses Queue (shortest unweighted path, social network hops); DFS uses Stack/Recursion (cycle detection, maze/topological sort)'
    ],
    keywords: ['two sum', 'hashmap', 'hashset', 'deduplicate', 'two pointers', 'o(n)', 'bfs', 'dfs', 'queue', 'stack', 'graph', 'shortest path'],
    idealAnswer: `Array Optimization Patterns (O(n)):
- Two-Sum: Iterate once maintaining a HashMap<value, index>. For each element x, compute complement = target - x; if complement exists in the map, return [map.get(complement), i]; otherwise store x -> i. Time: O(n), Space: O(n).
- Removing Duplicates: For a sorted array, use slow/fast Two Pointers in-place achieving O(n) time and O(1) space. For unsorted inputs, stream elements through a HashSet maintaining insertion order.

BFS vs DFS Traversals:
- BFS (Breadth-First Search): Explores neighbors level-by-level using a FIFO Queue. Guarantees the shortest path in unweighted graphs and powers peer-degree networking (e.g., LinkedIn 2nd-degree connections).
- DFS (Depth-First Search): Explores branches deeply before backtracking using Stack/Recursion. Ideal for cycle detection, connected components, topological sorting, and dependency resolution.`
  },
  {
    id: 'wipro_tr_5',
    company: 'Wipro',
    round: 'Technical',
    track: 'Wipro Elite / Turbo / Digital',
    category: 'Wipro Technical (OS & Networking)',
    difficulty: 'Medium',
    topic: 'Deadlock 4 Coffman Conditions, CPU Scheduling & Networking Security',
    question: 'Explain the 4 necessary Coffman conditions for Deadlock and how to prevent them. Compare FCFS, SJF, and Round Robin CPU scheduling, plus IPv4 vs IPv6 and SQL Injection/CORS prevention.',
    contextAnchor: 'Wipro OS, Networking & Security',
    tips: [
      'Name all 4 conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait',
      'Break Circular Wait cleanly via global lock ordering hierarchy',
      'Round Robin time quantum prevents starvation; IPv6 solves 32-bit exhaustion with 128-bit addressing'
    ],
    keywords: ['deadlock', 'mutual exclusion', 'hold and wait', 'preemption', 'circular wait', 'round robin', 'fcfs', 'sjf', 'ipv4', 'ipv6', 'cors', 'sql injection'],
    idealAnswer: `Deadlock & Coffman Conditions:
A deadlock happens only when all four conditions hold simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. In production services, we reliably prevent deadlocks by breaking Circular Wait—enforcing a strict global resource lock acquisition order (always lock ID smaller -> larger) and adding lock timeouts.

CPU Scheduling:
- FCFS: Non-preemptive FIFO queue (simple, suffers from Convoy Effect).
- SJF: Runs shortest burst next (optimal average wait time, risks starvation of long tasks).
- Round Robin: Preemptive time quantum allocation giving fair responsiveness for interactive time-sharing OSes.

Networking & AppSec:
- IPv4 (32-bit, ~4.3B addresses, requires NAT) vs IPv6 (128-bit hexadecimal, built-in IPsec, massive address space).
- Prevent SQL Injection with parameterized prepared statements (never string concatenation) and enforce strict CORS origin allowlists on APIs.`
  },
  {
    id: 'wipro_tr_6',
    company: 'Wipro',
    round: 'Technical',
    track: 'Wipro Turbo / Digital',
    category: 'Wipro Digital / Turbo (Full-Stack & Cloud)',
    difficulty: 'Hard',
    topic: 'Node.js Event Loop, React Hooks, JWT vs Sessions & Microservices',
    question: 'Explain how the Node.js Event Loop achieves non-blocking I/O on a single thread. Compare JWT vs Session cookies for enterprise auth, and explain CI/CD + Docker/Kubernetes scaling.',
    contextAnchor: 'Wipro Digital Modern Stack Round',
    tips: [
      'Mention Call Stack -> Node/libuv C++ Thread Pool -> Microtask Queue (Promises) vs Macrotask Queue (Timers/I/O)',
      'JWT: stateless, signed HMAC/RSA token (careful with revocation/HttpOnly); Session: stateful Redis store, instant revocation',
      'Explain Kubernetes HPA scaling stateless pods based on CPU/custom latency metrics'
    ],
    keywords: ['event loop', 'libuv', 'non-blocking', 'microtask', 'jwt', 'session', 'cookie', 'httponly', 'react', 'hooks', 'kubernetes', 'hpa', 'docker'],
    idealAnswer: `Node.js Non-Blocking Event Loop:
JavaScript executes synchronously on a single Call Stack, while asynchronous I/O (network, file reads, DB queries) is delegated to the OS kernel or libuv C++ worker thread pool. Completed callbacks enqueue into phase queues, and the Event Loop prioritizes the Microtask Queue (process.nextTick, Promise callbacks) completely before advancing to Timer/Poll phases—allowing Node.js to handle tens of thousands of concurrent connections efficiently.

JWT vs Session Auth:
- Stateful Sessions store a random session ID inside Redis with an HttpOnly cookie on the client—supporting instant revocation/logout anywhere.
- JWTs are self-contained cryptographically signed tokens enabling stateless microservice verification without DB hits per request (best kept short-lived alongside refresh tokens stored in HttpOnly SameSite cookies).`
  },

  // ==========================
  // WIPRO SCENARIO & PROJECT
  // ==========================
  {
    id: 'wipro_mr_1',
    company: 'Wipro',
    round: 'Project / Scenario',
    track: 'Wipro Elite / Turbo / Digital',
    category: 'Wipro Project & Scenario Round',
    difficulty: 'Hard',
    topic: 'Project Database Schema, Trade-Offs & Urgent Client Scope Change',
    question: 'Walk me through your project database design and API endpoints. Why did you choose SQL vs NoSQL here, and how would you adapt if the client changed core business rules mid-sprint?',
    contextAnchor: 'Wipro Business & Project Discussion',
    tips: [
      'Justify SQL (ACID transactions, structured joins) vs MongoDB/NoSQL (flexible schema, rapid iteration)',
      'Explain concrete schema entities, primary/foreign keys, or indexes you added',
      'Show calm Agile adaptation when requirements evolve'
    ],
    keywords: ['schema', 'sql', 'nosql', 'mongodb', 'postgresql', 'endpoints', 'client', 'tradeoff', 'sprint', 'indexes', 'project', 'architecture'],
    idealAnswer: `Architecture Justification: In my project, I chose a normalized relational model (PostgreSQL/MySQL) for transactional core entities (Users, Orders, Payments) where foreign keys and ACID guarantees prevent inconsistent state, while leveraging MongoDB or Redis where flexible documents or fast key-value caching sped up reads.

Schema & APIs: Key collections/tables were indexed on high-cardinality filter columns (email, userId, createdAt), eliminating full table scans and keeping p95 endpoints under 120ms behind input validation middleware.

Adapting to Mid-Sprint Changes: If client requirements shift mid-sprint, I freeze non-critical nice-to-have stories, align with the product lead on acceptance criteria, isolate schema changes using backward-compatible migrations, and ship behind feature flags with automated smoke tests.`
  },

  // ========================
  // WIPRO HR ROUND
  // ========================
  {
    id: 'wipro_hr_1',
    company: 'Wipro',
    round: 'HR',
    track: 'Wipro Elite / Turbo / Digital',
    category: 'Wipro HR Round',
    difficulty: 'Medium',
    topic: 'Why Wipro? (Spirit of Wipro) & Handling Failure',
    question: 'Why do you want to join Wipro? What resonates with you about the "Spirit of Wipro", and describe a setback or constructive feedback you turned into measurable growth.',
    contextAnchor: 'Wipro HR Values & Culture Fit',
    tips: [
      'Demonstrate awareness of Wipro values: Respect, Responsiveness, Stewardship, Trust & Azim Premji social impact',
      'Own a real mistake openly without blaming teammates, focusing cleanly on the lesson and prevention system built afterward',
      'Express enthusiasm for cross-technology upskilling (Java, Cloud, AI, Full Stack)'
    ],
    keywords: ['wipro', 'spirit', 'respect', 'trust', 'stewardship', 'failure', 'feedback', 'learn', 'growth', 'upskill', 'values'],
    idealAnswer: `Why Wipro & Spirit of Wipro: Wipro combines global digital engineering leadership (cloud modernization, FullStride Cloud, Wipro AI) with deep ethical stewardship championed by the Azim Premji Foundation. The "Spirit of Wipro" principles—especially Demonstrating Stewardship, Always Communicating, and Building Trust—mirror how I want to operate with clients and engineering teams from day one.

Overcoming Feedback: Early in a team project, I merged helper code without sufficient edge-case unit tests, which caused an integration bug later. Rather than getting defensive after code review feedback, I owned the fix, wrote Jest regression coverage for null/empty states, and set up a pre-push test checklist—we had zero regressions in subsequent milestones.`
  },
  {
    id: 'wipro_hr_2',
    company: 'Wipro',
    round: 'HR',
    track: 'Wipro Elite / Turbo / Digital',
    category: 'Wipro HR Round',
    difficulty: 'Medium',
    topic: 'Upskilling on Unfamiliar Tech, Relocation & Bond Flexibility',
    question: 'If Wipro assigns you to a new technology domain or project location different from your primary stack (e.g., Cloud, SAP, QA Automation, or Java Spring), how will you respond? Are you open to relocation and shift flexibility?',
    contextAnchor: 'Wipro HR Onboarding & Mobility',
    tips: [
      'Emphasize fundamentals-first adaptability: core programming, debugging, and data modeling transfer rapidly across languages',
      'Show positive willingness to learn assigned enterprise domains during Wipro onboarding training',
      'Confirm readiness for relocation and flexible work arrangements clearly'
    ],
    keywords: ['upskill', 'learn', 'technology', 'domain', 'relocation', 'flexible', 'onboarding', 'training', 'java', 'cloud', 'fundamentals'],
    idealAnswer: `I welcome working across different domains and technology stacks because strong computer science fundamentals—clean modular logic, databases, debugging, and security—transfer rapidly regardless of framework. During initial Wipro training and onboarding, I would proactively dive into official documentation, hands-on labs, and mentor code reviews so I become productive quickly in Java/Spring, Cloud DevOps, or QA Automation. Yes, I am completely comfortable with relocating across Wipro campuses and supporting flexible shift requirements tailored to client delivery.`
  }
];

export const ALL_COMPANY_QUESTIONS = [
  ...TCS_INTERVIEW_QUESTIONS,
  ...WIPRO_INTERVIEW_QUESTIONS
];

/**
 * Helper to query TCS and/or Wipro interview questions cleanly
 */
export function getCompanyQuestions(company = 'all', round = 'all') {
  const compLower = String(company || 'all').toLowerCase().trim();
  const roundLower = String(round || 'all').toLowerCase().trim();

  let list = ALL_COMPANY_QUESTIONS;

  if (compLower === 'tcs' || compLower.includes('tata')) {
    list = TCS_INTERVIEW_QUESTIONS;
  } else if (compLower === 'wipro') {
    list = WIPRO_INTERVIEW_QUESTIONS;
  }

  if (roundLower && roundLower !== 'all') {
    list = list.filter((q) => {
      const qRound = q.round.toLowerCase();
      const qCat = q.category.toLowerCase();
      if (roundLower === 'technical' || roundLower === 'tr') return qRound.includes('technical');
      if (roundLower === 'mr' || roundLower.includes('managerial') || roundLower.includes('project') || roundLower.includes('scenario')) {
        return qRound.includes('mr') || qRound.includes('managerial') || qRound.includes('project') || qRound.includes('scenario');
      }
      if (roundLower === 'hr') return qRound === 'hr';
      if (roundLower.includes('dsa') || roundLower.includes('coding')) return qCat.includes('dsa') || qCat.includes('coding');
      if (roundLower.includes('dbms') || roundLower.includes('sql')) return qCat.includes('dbms') || qCat.includes('sql');
      return qRound.includes(roundLower) || qCat.includes(roundLower);
    });
  }

  return list;
}

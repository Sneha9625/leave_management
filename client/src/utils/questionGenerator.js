const courseQuestions = {
  "Data Structures & Algorithms": {
    easy: [
      {
        question: "What is the time complexity of accessing an element in an array by index?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n\xB2)"],
        correctAnswer: 0
      },
      {
        question: "Which data structure uses LIFO (Last In First Out) principle?",
        options: ["Queue", "Stack", "Array", "Linked List"],
        correctAnswer: 1
      },
      {
        question: "What is the worst-case time complexity of binary search?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctAnswer: 1
      },
      {
        question: "Which sorting algorithm has the best average-case time complexity?",
        options: ["Bubble Sort", "Selection Sort", "Merge Sort", "Insertion Sort"],
        correctAnswer: 2
      },
      {
        question: "What is the space complexity of a recursive function with depth n?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n\xB2)"],
        correctAnswer: 2
      },
      {
        question: "In a binary tree, what is the maximum number of nodes at level L?",
        options: ["L", "2^L", "L\xB2", "2L"],
        correctAnswer: 1
      },
      {
        question: "Which data structure is best for implementing a priority queue?",
        options: ["Array", "Linked List", "Heap", "Stack"],
        correctAnswer: 2
      },
      {
        question: "What is the time complexity of inserting an element at the beginning of a linked list?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        correctAnswer: 0
      },
      {
        question: "Which algorithm technique is used in merge sort?",
        options: ["Greedy", "Dynamic Programming", "Divide and Conquer", "Backtracking"],
        correctAnswer: 2
      },
      {
        question: "What is the minimum number of queues needed to implement a stack?",
        options: ["1", "2", "3", "4"],
        correctAnswer: 1
      }
    ],
    hard: [
      {
        question: "What is the time complexity of finding the kth largest element using a min-heap?",
        options: ["O(k)", "O(n)", "O(n log k)", "O(k log n)"],
        correctAnswer: 2
      },
      {
        question: "In a Red-Black tree, what is the maximum height in terms of the number of nodes?",
        options: ["log n", "2 log n", "n", "log(log n)"],
        correctAnswer: 1
      },
      {
        question: "Which data structure provides O(1) time complexity for insert, delete, and search operations?",
        options: ["Array", "Hash Table (amortized)", "Binary Search Tree", "Linked List"],
        correctAnswer: 1
      },
      {
        question: "What is the time complexity of the Floyd-Warshall algorithm?",
        options: ["O(n\xB2)", "O(n\xB3)", "O(n log n)", "O(n\xB2 log n)"],
        correctAnswer: 1
      },
      {
        question: "In dynamic programming, what principle allows us to avoid recalculating subproblems?",
        options: ["Greedy choice", "Memoization", "Recursion", "Iteration"],
        correctAnswer: 1
      },
      {
        question: "What is the space complexity of the Knapsack problem using dynamic programming?",
        options: ["O(n)", "O(W)", "O(nW)", "O(n\xB2)"],
        correctAnswer: 2,
        codeSnippet: "dp[i][w] = max(dp[i-1][w], dp[i-1][w-wt[i]] + val[i])"
      },
      {
        question: "Which algorithm is used to find strongly connected components in a directed graph?",
        options: ["BFS", "DFS", "Kosaraju's Algorithm", "Dijkstra"],
        correctAnswer: 2
      },
      {
        question: "What is the amortized time complexity of a dynamic array resize operation?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctAnswer: 0
      },
      {
        question: "In a Trie, what is the time complexity of searching for a word of length L?",
        options: ["O(1)", "O(L)", "O(log L)", "O(n)"],
        correctAnswer: 1
      },
      {
        question: "What is the time complexity of Tarjan's algorithm for finding articulation points?",
        options: ["O(V)", "O(E)", "O(V + E)", "O(V\xB2)"],
        correctAnswer: 2
      }
    ]
  },
  "Database Management Systems": {
    easy: [
      {
        question: "What does SQL stand for?",
        options: [
          "Structured Query Language",
          "Simple Query Language",
          "Standard Query Language",
          "System Query Language"
        ],
        correctAnswer: 0
      },
      {
        question: "Which SQL command is used to retrieve data from a database?",
        options: ["GET", "SELECT", "RETRIEVE", "FETCH"],
        correctAnswer: 1
      },
      {
        question: "What is a primary key?",
        options: [
          "A key that is always numeric",
          "A unique identifier for a table row",
          "A foreign key reference",
          "An index on a table"
        ],
        correctAnswer: 1
      },
      {
        question: "Which normal form eliminates partial dependencies?",
        options: ["1NF", "2NF", "3NF", "BCNF"],
        correctAnswer: 1
      },
      {
        question: "What does ACID stand for in database transactions?",
        options: [
          "Atomicity, Consistency, Isolation, Durability",
          "Access, Control, Integrity, Data",
          "Atomicity, Control, Isolation, Data",
          "Access, Consistency, Integrity, Durability"
        ],
        correctAnswer: 0
      },
      {
        question: "Which JOIN returns all records from both tables?",
        options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"],
        correctAnswer: 3
      },
      {
        question: "What is an index in a database?",
        options: [
          "A table row number",
          "A data structure that improves query speed",
          "A foreign key",
          "A table constraint"
        ],
        correctAnswer: 1
      },
      {
        question: "Which command is used to modify existing data in a table?",
        options: ["MODIFY", "CHANGE", "UPDATE", "ALTER"],
        correctAnswer: 2
      },
      {
        question: "What is a foreign key?",
        options: [
          "A primary key in another table",
          "A key used to link two tables together",
          "An encrypted key",
          "A backup key"
        ],
        correctAnswer: 1
      },
      {
        question: "Which SQL clause is used to filter results?",
        options: ["FILTER", "WHERE", "HAVING", "SELECT"],
        correctAnswer: 1
      }
    ],
    hard: [
      {
        question: "What is the main difference between HAVING and WHERE clauses?",
        options: [
          "HAVING filters after grouping, WHERE filters before",
          "They are identical",
          "HAVING is faster",
          "WHERE can use aggregate functions"
        ],
        correctAnswer: 0
      },
      {
        question: "In a B+ tree index, where are the actual data pointers stored?",
        options: ["Root nodes", "Internal nodes", "Leaf nodes", "All nodes"],
        correctAnswer: 2
      },
      {
        question: "What is the purpose of the MVCC (Multi-Version Concurrency Control)?",
        options: [
          "To compress data",
          "To handle concurrent transactions without locking",
          "To replicate databases",
          "To encrypt data"
        ],
        correctAnswer: 1
      },
      {
        question: "Which isolation level allows dirty reads?",
        options: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"],
        correctAnswer: 0
      },
      {
        question: "What is the purpose of the two-phase locking protocol?",
        options: [
          "To improve performance",
          "To ensure serializability",
          "To reduce storage",
          "To backup data"
        ],
        correctAnswer: 1
      },
      {
        question: "In query optimization, what is the cost-based approach?",
        options: [
          "Choosing the cheapest hardware",
          "Estimating execution costs and selecting the lowest",
          "Using the first available index",
          "Always using full table scans"
        ],
        correctAnswer: 1
      },
      {
        question: "What is a deadlock in database systems?",
        options: [
          "When a table is locked permanently",
          "When two transactions wait for each other indefinitely",
          "When the database crashes",
          "When a query takes too long"
        ],
        correctAnswer: 1
      },
      {
        question: "Which technique is used to recover from a database failure?",
        options: ["Indexing", "Normalization", "Logging and checkpointing", "Partitioning"],
        correctAnswer: 2
      },
      {
        question: "What is a materialized view?",
        options: [
          "A virtual table",
          "A stored result of a query that can be refreshed",
          "An encrypted view",
          "A temporary table"
        ],
        correctAnswer: 1
      },
      {
        question: "In distributed databases, what does the CAP theorem state?",
        options: [
          "You can have all three: Consistency, Availability, Partition tolerance",
          "You can only achieve two of three: Consistency, Availability, Partition tolerance",
          "Consistency is always the priority",
          "Availability is impossible in distributed systems"
        ],
        correctAnswer: 1
      }
    ]
  }
};
function generateMCQQuestions(course, count) {
  const questions = courseQuestions[course] || courseQuestions["Data Structures & Algorithms"];
  const difficulty = count === 10 ? "easy" : "hard";
  const pool = questions[difficulty];
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, pool.length));
}
function generateCodingQuestion(course) {
  const codingProblems = {
    "Data Structures & Algorithms": {
      title: "Two Sum Problem",
      description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.",
      examples: [
        {
          input: "nums = [2,7,11,15], target = 9",
          output: "[0,1]",
          explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
        },
        {
          input: "nums = [3,2,4], target = 6",
          output: "[1,2]"
        }
      ],
      constraints: [
        "2 <= nums.length <= 10^4",
        "-10^9 <= nums[i] <= 10^9",
        "-10^9 <= target <= 10^9",
        "Only one valid answer exists."
      ],
      starterCode: `function twoSum(nums, target) {
    // Write your code here
    
}`,
      testCases: [
        { input: "[2,7,11,15], 9", expected: "[0,1]" },
        { input: "[3,2,4], 6", expected: "[1,2]" },
        { input: "[3,3], 6", expected: "[0,1]" }
      ],
      difficulty: "Easy",
      language: "javascript"
    },
    "Database Management Systems": {
      title: "Find Duplicate Emails",
      description: "Write a function that simulates finding duplicate emails from a person table. Given an array of objects representing people with their email addresses, return an array of duplicate email addresses. Each email that appears more than once should be included in the result exactly once.",
      examples: [
        {
          input: '[{email: "a@b.com"}, {email: "c@d.com"}, {email: "a@b.com"}]',
          output: '["a@b.com"]',
          explanation: "a@b.com appears twice in the table."
        }
      ],
      constraints: [
        "1 <= people.length <= 1000",
        "Each email is a valid email address",
        "Return results in any order"
      ],
      starterCode: `function findDuplicateEmails(people) {
    // Write your code here
    
}`,
      testCases: [
        { input: '[{email: "a@b.com"}, {email: "c@d.com"}, {email: "a@b.com"}]', expected: '["a@b.com"]' }
      ],
      difficulty: "Easy",
      language: "javascript"
    }
  };
  return codingProblems[course] || codingProblems["Data Structures & Algorithms"];
}
export {
  generateCodingQuestion,
  generateMCQQuestions
};

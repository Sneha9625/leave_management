const mockMCQQuestions = [
  {
    id: "MCQ001",
    question: "What is the time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n\xB2)", "O(1)"],
    correctAnswer: 1,
    difficulty: "medium",
    topic: "Search Algorithms",
    course: "Data Structures & Algorithms",
    createdBy: "Dr. Smith",
    createdDate: "2026-01-01"
  },
  {
    id: "MCQ002",
    question: "Which data structure uses LIFO principle?",
    options: ["Queue", "Stack", "Array", "Tree"],
    correctAnswer: 1,
    difficulty: "easy",
    topic: "Data Structures",
    course: "Data Structures & Algorithms",
    createdBy: "Dr. Smith",
    createdDate: "2026-01-02"
  },
  {
    id: "MCQ003",
    question: "What is normalization in databases?",
    options: [
      "Data encryption",
      "Organizing data to reduce redundancy",
      "Creating indexes",
      "Database backup"
    ],
    correctAnswer: 1,
    difficulty: "medium",
    topic: "Normalization",
    course: "Database Management Systems",
    createdBy: "Dr. Johnson",
    createdDate: "2026-01-03"
  }
];
const mockCodingQuestions = [
  {
    id: "CODE001",
    title: "Reverse a String",
    description: "Write a function that reverses a given string.",
    difficulty: "easy",
    course: "Data Structures & Algorithms",
    testCases: [
      { input: "hello", output: "olleh" },
      { input: "world", output: "dlrow" }
    ],
    starterCode: "function reverseString(str) {\n  // Your code here\n}",
    createdBy: "Dr. Smith",
    createdDate: "2026-01-04"
  }
];
const mockLeaveRequests = [
  {
    id: "LR001",
    studentId: "CS2024001",
    studentName: "Alex Johnson",
    reason: "Medical Emergency",
    startDate: "2026-01-15",
    endDate: "2026-01-17",
    duration: 3,
    course: "Data Structures & Algorithms",
    description: "I need to undergo a minor surgical procedure and require 3 days for recovery. I have already reviewed the lecture materials for this period.",
    status: "test-required",
    submittedDate: "2026-01-08",
    testProgress: {
      currentRound: 1,
      totalRounds: 3,
      scores: []
    },
    adminNotes: "Medical documentation verified. Test assessment approved."
  },
  {
    id: "LR002",
    studentId: "CS2024002",
    studentName: "Sarah Williams",
    reason: "Family Wedding",
    startDate: "2026-01-20",
    endDate: "2026-01-22",
    duration: 3,
    course: "Database Management Systems",
    description: "Attending my sister's wedding in another city. Will study course materials during travel.",
    status: "pending",
    submittedDate: "2026-01-09",
    testProgress: {
      currentRound: 0,
      totalRounds: 3,
      scores: []
    }
  },
  {
    id: "LR003",
    studentId: "CS2024003",
    studentName: "Michael Chen",
    reason: "Technical Conference",
    startDate: "2026-01-25",
    endDate: "2026-01-27",
    duration: 3,
    course: "Machine Learning",
    description: "Selected to present research paper at International AI Conference. This aligns with my course project.",
    status: "approved",
    submittedDate: "2026-01-05",
    testProgress: {
      currentRound: 3,
      totalRounds: 3,
      scores: [85, 92, 88]
    },
    adminNotes: "Excellent test performance. Conference attendance approved as it contributes to learning."
  },
  {
    id: "LR004",
    studentId: "CS2024004",
    studentName: "Emma Davis",
    reason: "Personal Illness",
    startDate: "2026-01-18",
    endDate: "2026-01-19",
    duration: 2,
    course: "Operating Systems",
    description: "Severe flu symptoms. Doctor advised rest for 2 days.",
    status: "rejected",
    submittedDate: "2026-01-10",
    testProgress: {
      currentRound: 1,
      totalRounds: 3,
      scores: [55]
    },
    adminNotes: "Failed to meet minimum test score requirement (70%). Request rejected."
  }
];
export {
  mockCodingQuestions,
  mockLeaveRequests,
  mockMCQQuestions
};

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { User, MCQQuestion, CodingQuestion, LeaveRequest, Notification } = require('../models');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/leave_management';

// Sample data
const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
    department: 'Administration'
  },
  {
    name: 'Dr. Faculty Member',
    email: 'faculty@example.com',
    password: 'faculty123',
    role: 'faculty',
    department: 'Computer Science'
  },
  {
    name: 'John Student',
    email: 'john@example.com',
    password: 'student123',
    role: 'student',
    rollNo: 'STU001',
    studentId: 'STU001',
    department: 'Computer Science',
    semester: 5
  },
  {
    name: 'Jane Student',
    email: 'jane@example.com',
    password: 'student123',
    role: 'student',
    rollNo: 'STU002',
    studentId: 'STU002',
    department: 'Information Technology',
    semester: 3
  },
  {
    name: 'Bob Student',
    email: 'bob@example.com',
    password: 'student123',
    role: 'student',
    rollNo: 'STU003',
    studentId: 'STU003',
    department: 'Computer Science',
    semester: 7
  }
];

const mcqQuestions = [
  {
    question: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
    correctAnswer: 1,
    difficulty: 'easy',
    topic: 'Algorithms',
    course: 'Data Structures'
  },
  {
    question: 'Which data structure uses LIFO principle?',
    options: ['Queue', 'Stack', 'Linked List', 'Tree'],
    correctAnswer: 1,
    difficulty: 'easy',
    topic: 'Data Structures',
    course: 'Data Structures'
  },
  {
    question: 'What is the space complexity of merge sort?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctAnswer: 2,
    difficulty: 'medium',
    topic: 'Algorithms',
    course: 'Data Structures'
  },
  {
    question: 'Which traversal visits the root node first?',
    options: ['Inorder', 'Preorder', 'Postorder', 'Level order'],
    correctAnswer: 1,
    difficulty: 'easy',
    topic: 'Trees',
    course: 'Data Structures'
  },
  {
    question: 'What is the worst case time complexity of Quick Sort?',
    options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
    correctAnswer: 2,
    difficulty: 'medium',
    topic: 'Algorithms',
    course: 'Data Structures'
  },
  {
    question: 'Which protocol is used for secure web browsing?',
    options: ['HTTP', 'FTP', 'HTTPS', 'SMTP'],
    correctAnswer: 2,
    difficulty: 'easy',
    topic: 'Networking',
    course: 'Computer Networks'
  },
  {
    question: 'What layer does IP operate on in the OSI model?',
    options: ['Data Link', 'Network', 'Transport', 'Application'],
    correctAnswer: 1,
    difficulty: 'medium',
    topic: 'OSI Model',
    course: 'Computer Networks'
  },
  {
    question: 'What is the size of IPv4 address?',
    options: ['16 bits', '32 bits', '64 bits', '128 bits'],
    correctAnswer: 1,
    difficulty: 'easy',
    topic: 'IP Addressing',
    course: 'Computer Networks'
  },
  {
    question: 'Which SQL keyword is used to retrieve data?',
    options: ['GET', 'SELECT', 'FETCH', 'RETRIEVE'],
    correctAnswer: 1,
    difficulty: 'easy',
    topic: 'SQL Basics',
    course: 'Database Management'
  },
  {
    question: 'What is a primary key?',
    options: ['A duplicate column', 'A unique identifier', 'A foreign reference', 'An index'],
    correctAnswer: 1,
    difficulty: 'easy',
    topic: 'Database Design',
    course: 'Database Management'
  },
  {
    question: 'What is normalization in databases?',
    options: ['Adding redundancy', 'Removing redundancy', 'Encrypting data', 'Compressing data'],
    correctAnswer: 1,
    difficulty: 'medium',
    topic: 'Database Design',
    course: 'Database Management'
  },
  {
    question: 'What is polymorphism in OOP?',
    options: ['Single inheritance', 'Multiple behaviors for same interface', 'Data hiding', 'Code reuse'],
    correctAnswer: 1,
    difficulty: 'medium',
    topic: 'OOP Concepts',
    course: 'Object Oriented Programming'
  },
  {
    question: 'What is encapsulation?',
    options: ['Inheritance', 'Data hiding', 'Polymorphism', 'Abstraction'],
    correctAnswer: 1,
    difficulty: 'easy',
    topic: 'OOP Concepts',
    course: 'Object Oriented Programming'
  },
  {
    question: 'What keyword is used to inherit a class in Java?',
    options: ['implements', 'inherits', 'extends', 'derives'],
    correctAnswer: 2,
    difficulty: 'easy',
    topic: 'Inheritance',
    course: 'Object Oriented Programming'
  },
  {
    question: 'What is the purpose of an abstract class?',
    options: ['To create objects directly', 'To provide a blueprint', 'To hide implementation', 'To prevent inheritance'],
    correctAnswer: 1,
    difficulty: 'medium',
    topic: 'OOP Concepts',
    course: 'Object Oriented Programming'
  }
];

const codingQuestions = [
  {
    title: 'Two Sum',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers that add up to target. You may assume that each input would have exactly one solution.',
    difficulty: 'easy',
    course: 'Data Structures',
    starterCode: `function twoSum(nums, target) {
  // Write your code here
  
}`,
    testCases: [
      { input: '[2,7,11,15], 9', output: '[0,1]' },
      { input: '[3,2,4], 6', output: '[1,2]' },
      { input: '[3,3], 6', output: '[0,1]' }
    ],
    constraints: '2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9'
  },
  {
    title: 'Reverse String',
    description: 'Write a function that reverses a string. The input string is given as an array of characters.',
    difficulty: 'easy',
    course: 'Data Structures',
    starterCode: `function reverseString(s) {
  // Write your code here
  
}`,
    testCases: [
      { input: '["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
      { input: '["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]' }
    ],
    constraints: '1 <= s.length <= 10^5'
  },
  {
    title: 'Palindrome Check',
    description: 'Given a string s, return true if it is a palindrome, or false otherwise. Consider only alphanumeric characters and ignore cases.',
    difficulty: 'easy',
    course: 'Data Structures',
    starterCode: `function isPalindrome(s) {
  // Write your code here
  
}`,
    testCases: [
      { input: '"A man, a plan, a canal: Panama"', output: 'true' },
      { input: '"race a car"', output: 'false' },
      { input: '" "', output: 'true' }
    ]
  },
  {
    title: 'Find Maximum',
    description: 'Write a function to find the maximum element in an array of integers.',
    difficulty: 'easy',
    course: 'Object Oriented Programming',
    starterCode: `function findMax(arr) {
  // Write your code here
  
}`,
    testCases: [
      { input: '[1, 5, 3, 9, 2]', output: '9' },
      { input: '[-1, -5, -3]', output: '-1' },
      { input: '[42]', output: '42' }
    ]
  },
  {
    title: 'Binary Search',
    description: 'Implement binary search algorithm. Given a sorted array and a target value, return the index if the target is found. If not, return -1.',
    difficulty: 'medium',
    course: 'Data Structures',
    starterCode: `function binarySearch(nums, target) {
  // Write your code here
  
}`,
    testCases: [
      { input: '[-1,0,3,5,9,12], 9', output: '4' },
      { input: '[-1,0,3,5,9,12], 2', output: '-1' },
      { input: '[5], 5', output: '0' }
    ]
  },
  {
    title: 'FizzBuzz',
    description: 'Write a program that prints numbers from 1 to n. For multiples of 3 print "Fizz", for multiples of 5 print "Buzz", for multiples of both print "FizzBuzz".',
    difficulty: 'easy',
    course: 'Object Oriented Programming',
    starterCode: `function fizzBuzz(n) {
  // Write your code here
  
}`,
    testCases: [
      { input: '3', output: '["1","2","Fizz"]' },
      { input: '5', output: '["1","2","Fizz","4","Buzz"]' },
      { input: '15', output: '["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]' }
    ]
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    console.log('Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      MCQQuestion.deleteMany({}),
      CodingQuestion.deleteMany({}),
      LeaveRequest.deleteMany({}),
      Notification.deleteMany({})
    ]);

    // Create users
    console.log('Creating users...');
    const createdUsers = await User.create(users);
    console.log(`Created ${createdUsers.length} users`);

    // Get faculty user for question creation
    const faculty = createdUsers.find(u => u.role === 'faculty');

    // Create MCQ questions
    console.log('Creating MCQ questions...');
    const mcqData = mcqQuestions.map(q => ({
      ...q,
      createdBy: faculty._id,
      createdByName: faculty.name
    }));
    const createdMCQs = await MCQQuestion.create(mcqData);
    console.log(`Created ${createdMCQs.length} MCQ questions`);

    // Create coding questions
    console.log('Creating coding questions...');
    const codingData = codingQuestions.map(q => ({
      ...q,
      createdBy: faculty._id,
      createdByName: faculty.name
    }));
    const createdCoding = await CodingQuestion.create(codingData);
    console.log(`Created ${createdCoding.length} coding questions`);

    // Create sample leave requests
    console.log('Creating sample leave requests...');
    const students = createdUsers.filter(u => u.role === 'student');
    
    const leaveRequests = [
      {
        student: students[0]._id,
        studentId: students[0].studentId,
        studentName: students[0].name,
        reason: 'medical',
        course: 'Data Structures',
        description: 'I have a medical appointment scheduled.',
        startDate: new Date('2026-01-15'),
        endDate: new Date('2026-01-17'),
        duration: 3,
        status: 'pending'
      },
      {
        student: students[1]._id,
        studentId: students[1].studentId,
        studentName: students[1].name,
        reason: 'family',
        course: 'Computer Networks',
        description: 'Family function at hometown.',
        startDate: new Date('2026-01-20'),
        endDate: new Date('2026-01-22'),
        duration: 3,
        status: 'test-required'
      },
      {
        student: students[2]._id,
        studentId: students[2].studentId,
        studentName: students[2].name,
        reason: 'academic',
        course: 'Database Management',
        description: 'Attending a technical workshop.',
        startDate: new Date('2026-01-25'),
        endDate: new Date('2026-01-25'),
        duration: 1,
        status: 'approved'
      }
    ];

    const createdRequests = await LeaveRequest.create(leaveRequests);
    console.log(`Created ${createdRequests.length} leave requests`);

    // Create sample notifications
    console.log('Creating sample notifications...');
    const notifications = students.map(student => ({
      user: student._id,
      title: 'Welcome to Leave Management System',
      message: 'Your account has been created successfully. You can now apply for leaves.',
      type: 'info'
    }));

    await Notification.create(notifications);
    console.log(`Created ${notifications.length} notifications`);

    console.log('\n========================================');
    console.log('Database seeded successfully!');
    console.log('========================================');
    console.log('\nTest Accounts:');
    console.log('----------------------------------------');
    console.log('Admin:   admin@example.com / admin123');
    console.log('Faculty: faculty@example.com / faculty123');
    console.log('Student: john@example.com / student123');
    console.log('Student: jane@example.com / student123');
    console.log('Student: bob@example.com / student123');
    console.log('----------------------------------------\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

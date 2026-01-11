const mongoose = require('mongoose');

const testSessionSchema = new mongoose.Schema({
  leaveRequest: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LeaveRequest',
    required: true
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  course: {
    type: String,
    required: true
  },
  mcqQuestions: [{
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MCQQuestion'
    },
    selectedAnswer: {
      type: Number,
      default: null
    },
    isCorrect: {
      type: Boolean,
      default: null
    }
  }],
  codingQuestions: [{
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CodingQuestion'
    },
    submittedCode: {
      type: String,
      default: ''
    },
    testCasesPassed: {
      type: Number,
      default: 0
    },
    totalTestCases: {
      type: Number,
      default: 0
    },
    score: {
      type: Number,
      default: 0
    }
  }],
  status: {
    type: String,
    enum: ['not-started', 'in-progress', 'completed', 'expired'],
    default: 'not-started'
  },
  startTime: Date,
  endTime: Date,
  duration: {
    type: Number,
    default: 60 // minutes
  },
  mcqScore: {
    type: Number,
    default: 0
  },
  codingScore: {
    type: Number,
    default: 0
  },
  totalScore: {
    type: Number,
    default: 0
  },
  passed: {
    type: Boolean,
    default: false
  },
  passingScore: {
    type: Number,
    default: 70
  }
}, {
  timestamps: true
});

// Indexes
testSessionSchema.index({ student: 1, leaveRequest: 1 });
testSessionSchema.index({ status: 1 });

// Calculate scores and pass status
testSessionSchema.methods.calculateScores = function() {
  // Calculate MCQ score
  const mcqTotal = this.mcqQuestions.length;
  const mcqCorrect = this.mcqQuestions.filter(q => q.isCorrect).length;
  this.mcqScore = mcqTotal > 0 ? Math.round((mcqCorrect / mcqTotal) * 100) : 0;

  // Calculate coding score (average of all coding question scores)
  if (this.codingQuestions.length > 0) {
    const totalCodingScore = this.codingQuestions.reduce((sum, q) => sum + q.score, 0);
    this.codingScore = Math.round(totalCodingScore / this.codingQuestions.length);
  } else {
    this.codingScore = 0;
  }

  // Calculate total score (weighted average: 50% MCQ, 50% Coding)
  if (this.codingQuestions.length > 0) {
    this.totalScore = Math.round((this.mcqScore * 0.5) + (this.codingScore * 0.5));
  } else {
    this.totalScore = this.mcqScore;
  }

  // Determine if passed
  this.passed = this.totalScore >= this.passingScore;

  return {
    mcqScore: this.mcqScore,
    codingScore: this.codingScore,
    totalScore: this.totalScore,
    passed: this.passed
  };
};

module.exports = mongoose.model('TestSession', testSessionSchema);

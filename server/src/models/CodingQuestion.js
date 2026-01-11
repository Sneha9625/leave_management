const mongoose = require('mongoose');

const testCaseSchema = new mongoose.Schema({
  input: {
    type: String,
    required: true
  },
  output: {
    type: String,
    required: true
  },
  isHidden: {
    type: Boolean,
    default: false
  }
}, { _id: false });

const codingQuestionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  course: {
    type: String,
    required: [true, 'Course is required'],
    trim: true
  },
  starterCode: {
    type: String,
    default: '// Write your code here\n'
  },
  solutionCode: {
    type: String,
    default: ''
  },
  testCases: {
    type: [testCaseSchema],
    validate: {
      validator: function(v) {
        return v.length >= 1;
      },
      message: 'At least one test case is required'
    }
  },
  constraints: {
    type: String,
    trim: true
  },
  hints: [{
    type: String
  }],
  language: {
    type: String,
    enum: ['javascript', 'python', 'java', 'cpp'],
    default: 'javascript'
  },
  timeLimit: {
    type: Number,
    default: 2000 // milliseconds
  },
  memoryLimit: {
    type: Number,
    default: 256 // MB
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdByName: {
    type: String,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes
codingQuestionSchema.index({ course: 1, difficulty: 1 });
codingQuestionSchema.index({ createdBy: 1 });

// Virtual for createdDate (formatted)
codingQuestionSchema.virtual('createdDate').get(function() {
  return this.createdAt.toISOString().split('T')[0];
});

codingQuestionSchema.set('toJSON', { virtuals: true });
codingQuestionSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('CodingQuestion', codingQuestionSchema);

const mongoose = require('mongoose');

const mcqQuestionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Question text is required'],
    trim: true
  },
  options: {
    type: [String],
    required: true,
    validate: {
      validator: function(v) {
        return v.length === 4;
      },
      message: 'MCQ must have exactly 4 options'
    }
  },
  correctAnswer: {
    type: Number,
    required: [true, 'Correct answer index is required'],
    min: 0,
    max: 3
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  topic: {
    type: String,
    required: [true, 'Topic is required'],
    trim: true
  },
  course: {
    type: String,
    required: [true, 'Course is required'],
    trim: true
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
mcqQuestionSchema.index({ course: 1, difficulty: 1 });
mcqQuestionSchema.index({ topic: 1 });
mcqQuestionSchema.index({ createdBy: 1 });

// Virtual for createdDate (formatted)
mcqQuestionSchema.virtual('createdDate').get(function() {
  return this.createdAt.toISOString().split('T')[0];
});

mcqQuestionSchema.set('toJSON', { virtuals: true });
mcqQuestionSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('MCQQuestion', mcqQuestionSchema);

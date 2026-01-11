const mongoose = require('mongoose');

const testProgressSchema = new mongoose.Schema({
  currentRound: {
    type: Number,
    default: 1
  },
  totalRounds: {
    type: Number,
    default: 1
  },
  scores: [{
    type: Number
  }],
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
  testAttempts: {
    type: Number,
    default: 0
  },
  lastAttemptDate: Date
}, { _id: false });

const leaveRequestSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  studentId: {
    type: String,
    required: true
  },
  studentName: {
    type: String,
    required: true
  },
  reason: {
    type: String,
    required: [true, 'Reason is required'],
    enum: ['medical', 'family', 'personal', 'academic', 'emergency', 'other']
  },
  course: {
    type: String,
    required: [true, 'Course is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required']
  },
  duration: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'test-required', 'approved', 'rejected', 'in-progress'],
    default: 'pending'
  },
  submittedDate: {
    type: Date,
    default: Date.now
  },
  adminNotes: {
    type: String,
    trim: true
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewedDate: Date,
  testProgress: {
    type: testProgressSchema,
    default: () => ({})
  },
  attachments: [{
    filename: String,
    path: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Indexes for faster queries
leaveRequestSchema.index({ student: 1, status: 1 });
leaveRequestSchema.index({ status: 1 });
leaveRequestSchema.index({ submittedDate: -1 });
leaveRequestSchema.index({ course: 1 });

// Validate dates
leaveRequestSchema.pre('save', function(next) {
  if (this.startDate > this.endDate) {
    const error = new Error('Start date must be before end date');
    error.statusCode = 400;
    return next(error);
  }
  
  // Calculate duration
  const diffTime = Math.abs(this.endDate - this.startDate);
  this.duration = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  
  next();
});

// Virtual for formatted dates
leaveRequestSchema.virtual('formattedStartDate').get(function() {
  return this.startDate.toISOString().split('T')[0];
});

leaveRequestSchema.virtual('formattedEndDate').get(function() {
  return this.endDate.toISOString().split('T')[0];
});

// Include virtuals in JSON output
leaveRequestSchema.set('toJSON', { virtuals: true });
leaveRequestSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('LeaveRequest', leaveRequestSchema);

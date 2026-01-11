const express = require('express');
const { body, query, param } = require('express-validator');
const { LeaveRequest, TestSession, MCQQuestion, CodingQuestion, Notification } = require('../models');
const { auth, authorize, validate } = require('../middleware');

const router = express.Router();

// All routes require authentication as student
router.use(auth);
router.use(authorize('student'));

/**
 * @route   GET /api/student/leave-requests
 * @desc    Get all leave requests for the authenticated student
 * @access  Private (Student)
 */
router.get('/leave-requests', [
  query('status')
    .optional()
    .isIn(['pending', 'test-required', 'approved', 'rejected', 'in-progress'])
    .withMessage('Invalid status'),
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50'),
  validate
], async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const filter = { student: req.user._id };
    if (status) {
      filter.status = status;
    }

    const total = await LeaveRequest.countDocuments(filter);
    const requests = await LeaveRequest.find(filter)
      .sort({ submittedDate: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: requests,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/student/leave-requests/:id
 * @desc    Get a specific leave request
 * @access  Private (Student)
 */
router.get('/leave-requests/:id', [
  param('id').isMongoId().withMessage('Invalid request ID'),
  validate
], async (req, res, next) => {
  try {
    const request = await LeaveRequest.findOne({
      _id: req.params.id,
      student: req.user._id
    });

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found'
      });
    }

    res.json({
      success: true,
      data: request
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/student/leave-requests
 * @desc    Create a new leave request
 * @access  Private (Student)
 */
router.post('/leave-requests', [
  body('reason')
    .trim()
    .notEmpty().withMessage('Reason is required')
    .isIn(['medical', 'family', 'personal', 'academic', 'emergency', 'other'])
    .withMessage('Invalid reason type'),
  body('course')
    .trim()
    .notEmpty().withMessage('Course is required'),
  body('description')
    .trim()
    .notEmpty().withMessage('Description is required')
    .isLength({ max: 1000 }).withMessage('Description cannot exceed 1000 characters'),
  body('startDate')
    .notEmpty().withMessage('Start date is required')
    .isISO8601().withMessage('Invalid start date format'),
  body('endDate')
    .notEmpty().withMessage('End date is required')
    .isISO8601().withMessage('Invalid end date format'),
  validate
], async (req, res, next) => {
  try {
    const { reason, course, description, startDate, endDate } = req.body;

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start > end) {
      return res.status(400).json({
        success: false,
        message: 'Start date must be before or equal to end date'
      });
    }

    // Calculate duration in days
    const duration = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;

    // Create leave request
    const leaveRequest = new LeaveRequest({
      student: req.user._id,
      studentId: req.user.studentId || req.user.rollNo,
      studentName: req.user.name,
      reason,
      course,
      description,
      startDate: start,
      endDate: end,
      duration,
      status: 'pending'
    });

    await leaveRequest.save();

    // Create notification for student
    await Notification.create({
      user: req.user._id,
      title: 'Leave Request Submitted',
      message: `Your leave request for ${course} has been submitted and is pending review.`,
      type: 'info',
      relatedEntity: {
        entityType: 'leave-request',
        entityId: leaveRequest._id
      }
    });

    res.status(201).json({
      success: true,
      message: 'Leave request submitted successfully',
      data: leaveRequest
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/student/tests/:requestId
 * @desc    Get test session for a leave request
 * @access  Private (Student)
 */
router.get('/tests/:requestId', [
  param('requestId').isMongoId().withMessage('Invalid request ID'),
  validate
], async (req, res, next) => {
  try {
    // Find the leave request
    const leaveRequest = await LeaveRequest.findOne({
      _id: req.params.requestId,
      student: req.user._id
    });

    if (!leaveRequest) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found'
      });
    }

    if (leaveRequest.status !== 'test-required' && leaveRequest.status !== 'in-progress') {
      return res.status(400).json({
        success: false,
        message: 'No test required for this leave request'
      });
    }

    // Check for existing test session
    let testSession = await TestSession.findOne({
      leaveRequest: leaveRequest._id,
      student: req.user._id,
      status: { $in: ['not-started', 'in-progress'] }
    }).populate('mcqQuestions.question', '-correctAnswer')
      .populate('codingQuestions.question');

    // Create new test session if none exists
    if (!testSession) {
      // Get questions for the course
      const mcqQuestions = await MCQQuestion.aggregate([
        { $match: { course: leaveRequest.course, isActive: true } },
        { $sample: { size: 10 } }
      ]);

      const codingQuestions = await CodingQuestion.aggregate([
        { $match: { course: leaveRequest.course, isActive: true } },
        { $sample: { size: 2 } }
      ]);

      if (mcqQuestions.length === 0 && codingQuestions.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'No questions available for this course. Please contact admin.'
        });
      }

      testSession = new TestSession({
        leaveRequest: leaveRequest._id,
        student: req.user._id,
        course: leaveRequest.course,
        mcqQuestions: mcqQuestions.map(q => ({
          question: q._id,
          selectedAnswer: null,
          isCorrect: null
        })),
        codingQuestions: codingQuestions.map(q => ({
          question: q._id,
          submittedCode: q.starterCode || '',
          testCasesPassed: 0,
          totalTestCases: q.testCases.length,
          score: 0
        })),
        duration: 60
      });

      await testSession.save();

      // Populate for response
      testSession = await TestSession.findById(testSession._id)
        .populate('mcqQuestions.question', '-correctAnswer')
        .populate('codingQuestions.question');
    }

    res.json({
      success: true,
      data: testSession
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/student/tests/:sessionId/start
 * @desc    Start a test session
 * @access  Private (Student)
 */
router.post('/tests/:sessionId/start', [
  param('sessionId').isMongoId().withMessage('Invalid session ID'),
  validate
], async (req, res, next) => {
  try {
    const testSession = await TestSession.findOne({
      _id: req.params.sessionId,
      student: req.user._id
    });

    if (!testSession) {
      return res.status(404).json({
        success: false,
        message: 'Test session not found'
      });
    }

    if (testSession.status === 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Test has already been completed'
      });
    }

    if (testSession.status === 'expired') {
      return res.status(400).json({
        success: false,
        message: 'Test session has expired'
      });
    }

    if (testSession.status === 'not-started') {
      testSession.status = 'in-progress';
      testSession.startTime = new Date();
      testSession.endTime = new Date(Date.now() + testSession.duration * 60000);
      await testSession.save();

      // Update leave request status
      await LeaveRequest.findByIdAndUpdate(testSession.leaveRequest, {
        status: 'in-progress'
      });
    }

    res.json({
      success: true,
      message: 'Test started',
      data: {
        startTime: testSession.startTime,
        endTime: testSession.endTime,
        duration: testSession.duration
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/student/tests/submit
 * @desc    Submit test answers
 * @access  Private (Student)
 */
router.post('/tests/submit', [
  body('sessionId')
    .isMongoId().withMessage('Invalid session ID'),
  body('mcqAnswers')
    .optional()
    .isArray().withMessage('MCQ answers must be an array'),
  body('codingAnswers')
    .optional()
    .isArray().withMessage('Coding answers must be an array'),
  validate
], async (req, res, next) => {
  try {
    const { sessionId, mcqAnswers = [], codingAnswers = [] } = req.body;

    const testSession = await TestSession.findOne({
      _id: sessionId,
      student: req.user._id,
      status: 'in-progress'
    }).populate('mcqQuestions.question')
      .populate('codingQuestions.question');

    if (!testSession) {
      return res.status(404).json({
        success: false,
        message: 'Active test session not found'
      });
    }

    // Check if time expired
    if (new Date() > testSession.endTime) {
      testSession.status = 'expired';
      await testSession.save();
      return res.status(400).json({
        success: false,
        message: 'Test time has expired'
      });
    }

    // Process MCQ answers
    for (const answer of mcqAnswers) {
      const mcqIndex = testSession.mcqQuestions.findIndex(
        q => q.question._id.toString() === answer.questionId
      );
      if (mcqIndex !== -1) {
        testSession.mcqQuestions[mcqIndex].selectedAnswer = answer.answer;
        testSession.mcqQuestions[mcqIndex].isCorrect = 
          answer.answer === testSession.mcqQuestions[mcqIndex].question.correctAnswer;
      }
    }

    // Process coding answers
    for (const answer of codingAnswers) {
      const codingIndex = testSession.codingQuestions.findIndex(
        q => q.question._id.toString() === answer.questionId
      );
      if (codingIndex !== -1) {
        testSession.codingQuestions[codingIndex].submittedCode = answer.code;
        
        // Simple evaluation - in production, use a proper code execution service
        // For now, we'll use a simplified scoring based on code submission
        const question = testSession.codingQuestions[codingIndex].question;
        const totalTestCases = question.testCases.length;
        
        // Simulate test case passing (in production, execute code against test cases)
        const passedTestCases = answer.testCasesPassed !== undefined 
          ? answer.testCasesPassed 
          : Math.floor(totalTestCases * 0.7); // Default 70% pass rate for demo
        
        testSession.codingQuestions[codingIndex].testCasesPassed = passedTestCases;
        testSession.codingQuestions[codingIndex].totalTestCases = totalTestCases;
        testSession.codingQuestions[codingIndex].score = 
          totalTestCases > 0 ? Math.round((passedTestCases / totalTestCases) * 100) : 0;
      }
    }

    // Calculate scores
    testSession.status = 'completed';
    testSession.endTime = new Date();
    const scores = testSession.calculateScores();
    await testSession.save();

    // Update leave request
    const leaveRequest = await LeaveRequest.findById(testSession.leaveRequest);
    leaveRequest.testProgress = {
      currentRound: (leaveRequest.testProgress?.currentRound || 0) + 1,
      totalRounds: leaveRequest.testProgress?.totalRounds || 1,
      scores: [...(leaveRequest.testProgress?.scores || []), scores.totalScore],
      mcqScore: scores.mcqScore,
      codingScore: scores.codingScore,
      totalScore: scores.totalScore,
      testAttempts: (leaveRequest.testProgress?.testAttempts || 0) + 1,
      lastAttemptDate: new Date()
    };

    // Update status based on score (70% passing threshold)
    if (scores.passed) {
      leaveRequest.status = 'approved';
    } else {
      leaveRequest.status = 'rejected';
    }

    await leaveRequest.save();

    // Create notification
    await Notification.create({
      user: req.user._id,
      title: scores.passed ? 'Test Passed!' : 'Test Result',
      message: scores.passed 
        ? `Congratulations! You passed the test with ${scores.totalScore}%. Your leave request has been approved.`
        : `You scored ${scores.totalScore}%. The passing score is 70%. Your leave request has been rejected.`,
      type: scores.passed ? 'success' : 'warning',
      relatedEntity: {
        entityType: 'leave-request',
        entityId: leaveRequest._id
      }
    });

    res.json({
      success: true,
      message: scores.passed ? 'Test passed! Leave approved.' : 'Test completed.',
      data: {
        mcqScore: scores.mcqScore,
        codingScore: scores.codingScore,
        totalScore: scores.totalScore,
        passed: scores.passed,
        leaveStatus: leaveRequest.status
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/student/dashboard
 * @desc    Get student dashboard data
 * @access  Private (Student)
 */
router.get('/dashboard', async (req, res, next) => {
  try {
    const [
      totalRequests,
      pendingRequests,
      approvedRequests,
      rejectedRequests,
      recentRequests
    ] = await Promise.all([
      LeaveRequest.countDocuments({ student: req.user._id }),
      LeaveRequest.countDocuments({ student: req.user._id, status: 'pending' }),
      LeaveRequest.countDocuments({ student: req.user._id, status: 'approved' }),
      LeaveRequest.countDocuments({ student: req.user._id, status: 'rejected' }),
      LeaveRequest.find({ student: req.user._id })
        .sort({ submittedDate: -1 })
        .limit(5)
    ]);

    res.json({
      success: true,
      data: {
        stats: {
          total: totalRequests,
          pending: pendingRequests,
          approved: approvedRequests,
          rejected: rejectedRequests
        },
        recentRequests
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

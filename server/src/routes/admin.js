const express = require('express');
const { body, query, param } = require('express-validator');
const { LeaveRequest, User, Notification, TestSession, MCQQuestion, CodingQuestion } = require('../models');
const { auth, authorize, validate } = require('../middleware');

const router = express.Router();

// All routes require authentication as admin
router.use(auth);
router.use(authorize('admin'));

/**
 * @route   GET /api/admin/leave-requests
 * @desc    Get all leave requests with filtering
 * @access  Private (Admin)
 */
router.get('/leave-requests', [
  query('status')
    .optional()
    .isIn(['pending', 'test-required', 'approved', 'rejected', 'in-progress'])
    .withMessage('Invalid status'),
  query('search')
    .optional()
    .trim(),
  query('course')
    .optional()
    .trim(),
  query('startDate')
    .optional()
    .isISO8601().withMessage('Invalid start date'),
  query('endDate')
    .optional()
    .isISO8601().withMessage('Invalid end date'),
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('sortBy')
    .optional()
    .isIn(['submittedDate', 'startDate', 'endDate', 'status', 'studentName'])
    .withMessage('Invalid sort field'),
  query('sortOrder')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('Sort order must be asc or desc'),
  validate
], async (req, res, next) => {
  try {
    const { 
      status, 
      search, 
      course,
      startDate,
      endDate,
      page = 1, 
      limit = 20,
      sortBy = 'submittedDate',
      sortOrder = 'desc'
    } = req.query;

    // Build filter
    const filter = {};
    
    if (status) {
      filter.status = status;
    }

    if (course) {
      filter.course = { $regex: course, $options: 'i' };
    }

    if (startDate) {
      filter.startDate = { $gte: new Date(startDate) };
    }

    if (endDate) {
      filter.endDate = { ...filter.endDate, $lte: new Date(endDate) };
    }

    if (search) {
      filter.$or = [
        { studentName: { $regex: search, $options: 'i' } },
        { studentId: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { course: { $regex: search, $options: 'i' } }
      ];
    }

    // Build sort
    const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    const total = await LeaveRequest.countDocuments(filter);
    const requests = await LeaveRequest.find(filter)
      .populate('student', 'name email department semester rollNo')
      .populate('reviewedBy', 'name')
      .sort(sort)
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
 * @route   GET /api/admin/leave-requests/:id
 * @desc    Get a specific leave request details
 * @access  Private (Admin)
 */
router.get('/leave-requests/:id', [
  param('id').isMongoId().withMessage('Invalid request ID'),
  validate
], async (req, res, next) => {
  try {
    const request = await LeaveRequest.findById(req.params.id)
      .populate('student', 'name email department semester rollNo profileImage')
      .populate('reviewedBy', 'name');

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found'
      });
    }

    // Get test sessions for this request
    const testSessions = await TestSession.find({ leaveRequest: request._id })
      .select('status mcqScore codingScore totalScore passed createdAt');

    res.json({
      success: true,
      data: {
        ...request.toJSON(),
        testSessions
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   PUT /api/admin/leave-requests/:id/status
 * @desc    Update leave request status
 * @access  Private (Admin)
 */
router.put('/leave-requests/:id/status', [
  param('id').isMongoId().withMessage('Invalid request ID'),
  body('status')
    .isIn(['pending', 'test-required', 'approved', 'rejected'])
    .withMessage('Invalid status'),
  body('adminNotes')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Admin notes cannot exceed 500 characters'),
  validate
], async (req, res, next) => {
  try {
    const { status, adminNotes } = req.body;

    const request = await LeaveRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found'
      });
    }

    // Update request
    request.status = status;
    request.reviewedBy = req.user._id;
    request.reviewedDate = new Date();
    
    if (adminNotes) {
      request.adminNotes = adminNotes;
    }

    await request.save();

    // Create notification for student
    let notificationTitle, notificationMessage, notificationType;
    
    switch (status) {
      case 'approved':
        notificationTitle = 'Leave Request Approved';
        notificationMessage = `Your leave request for ${request.course} has been approved.`;
        notificationType = 'success';
        break;
      case 'rejected':
        notificationTitle = 'Leave Request Rejected';
        notificationMessage = `Your leave request for ${request.course} has been rejected.${adminNotes ? ` Reason: ${adminNotes}` : ''}`;
        notificationType = 'error';
        break;
      case 'test-required':
        notificationTitle = 'Test Required';
        notificationMessage = `You need to pass a test to get your leave request for ${request.course} approved.`;
        notificationType = 'test-assigned';
        break;
      default:
        notificationTitle = 'Leave Request Updated';
        notificationMessage = `Your leave request status has been updated to ${status}.`;
        notificationType = 'info';
    }

    await Notification.create({
      user: request.student,
      title: notificationTitle,
      message: notificationMessage,
      type: notificationType,
      relatedEntity: {
        entityType: 'leave-request',
        entityId: request._id
      }
    });

    res.json({
      success: true,
      message: 'Leave request status updated',
      data: request
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/admin/dashboard
 * @desc    Get admin dashboard statistics
 * @access  Private (Admin)
 */
router.get('/dashboard', async (req, res, next) => {
  try {
    const [
      totalRequests,
      pendingRequests,
      testRequiredRequests,
      approvedRequests,
      rejectedRequests,
      totalStudents,
      recentRequests,
      statusDistribution,
      courseDistribution
    ] = await Promise.all([
      LeaveRequest.countDocuments(),
      LeaveRequest.countDocuments({ status: 'pending' }),
      LeaveRequest.countDocuments({ status: 'test-required' }),
      LeaveRequest.countDocuments({ status: 'approved' }),
      LeaveRequest.countDocuments({ status: 'rejected' }),
      User.countDocuments({ role: 'student' }),
      LeaveRequest.find()
        .populate('student', 'name rollNo department')
        .sort({ submittedDate: -1 })
        .limit(10),
      LeaveRequest.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ]),
      LeaveRequest.aggregate([
        { $group: { _id: '$course', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 }
      ])
    ]);

    res.json({
      success: true,
      data: {
        stats: {
          totalRequests,
          pendingRequests,
          testRequiredRequests,
          approvedRequests,
          rejectedRequests,
          totalStudents
        },
        recentRequests,
        charts: {
          statusDistribution: statusDistribution.reduce((acc, item) => {
            acc[item._id] = item.count;
            return acc;
          }, {}),
          courseDistribution
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/admin/students
 * @desc    Get all students
 * @access  Private (Admin)
 */
router.get('/students', [
  query('search')
    .optional()
    .trim(),
  query('department')
    .optional()
    .trim(),
  query('page')
    .optional()
    .isInt({ min: 1 }),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }),
  validate
], async (req, res, next) => {
  try {
    const { search, department, page = 1, limit = 20 } = req.query;

    const filter = { role: 'student' };

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { rollNo: { $regex: search, $options: 'i' } }
      ];
    }

    if (department) {
      filter.department = department;
    }

    const total = await User.countDocuments(filter);
    const students = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: students,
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
 * @route   PUT /api/admin/students/:id/status
 * @desc    Activate/Deactivate a student account
 * @access  Private (Admin)
 */
router.put('/students/:id/status', [
  param('id').isMongoId().withMessage('Invalid student ID'),
  body('isActive').isBoolean().withMessage('isActive must be a boolean'),
  validate
], async (req, res, next) => {
  try {
    const { isActive } = req.body;

    const student = await User.findOneAndUpdate(
      { _id: req.params.id, role: 'student' },
      { isActive },
      { new: true }
    );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    res.json({
      success: true,
      message: `Student account ${isActive ? 'activated' : 'deactivated'}`,
      data: student
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/admin/analytics
 * @desc    Get analytics data
 * @access  Private (Admin)
 */
router.get('/analytics', async (req, res, next) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [
      requestsByDate,
      approvalRate,
      testPassRate,
      departmentStats
    ] = await Promise.all([
      // Requests per day for last 30 days
      LeaveRequest.aggregate([
        { $match: { submittedDate: { $gte: thirtyDaysAgo } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$submittedDate' } },
            count: { $sum: 1 }
          }
        },
        { $sort: { _id: 1 } }
      ]),
      // Approval rate
      LeaveRequest.aggregate([
        { $match: { status: { $in: ['approved', 'rejected'] } } },
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            approved: { $sum: { $cond: [{ $eq: ['$status', 'approved'] }, 1, 0] } }
          }
        }
      ]),
      // Test pass rate
      TestSession.aggregate([
        { $match: { status: 'completed' } },
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            passed: { $sum: { $cond: ['$passed', 1, 0] } }
          }
        }
      ]),
      // Stats by department
      LeaveRequest.aggregate([
        {
          $lookup: {
            from: 'users',
            localField: 'student',
            foreignField: '_id',
            as: 'studentInfo'
          }
        },
        { $unwind: '$studentInfo' },
        {
          $group: {
            _id: '$studentInfo.department',
            total: { $sum: 1 },
            approved: { $sum: { $cond: [{ $eq: ['$status', 'approved'] }, 1, 0] } },
            rejected: { $sum: { $cond: [{ $eq: ['$status', 'rejected'] }, 1, 0] } }
          }
        }
      ])
    ]);

    res.json({
      success: true,
      data: {
        requestsByDate,
        approvalRate: approvalRate[0] ? {
          total: approvalRate[0].total,
          approved: approvalRate[0].approved,
          rate: ((approvalRate[0].approved / approvalRate[0].total) * 100).toFixed(2)
        } : { total: 0, approved: 0, rate: 0 },
        testPassRate: testPassRate[0] ? {
          total: testPassRate[0].total,
          passed: testPassRate[0].passed,
          rate: ((testPassRate[0].passed / testPassRate[0].total) * 100).toFixed(2)
        } : { total: 0, passed: 0, rate: 0 },
        departmentStats
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

const express = require('express');
const { body, query, param } = require('express-validator');
const { MCQQuestion, CodingQuestion } = require('../models');
const { auth, authorize, validate } = require('../middleware');

const router = express.Router();

// All routes require authentication as faculty or admin
router.use(auth);
router.use(authorize('faculty', 'admin'));

// ==================== MCQ Questions ====================

/**
 * @route   GET /api/questions/mcq
 * @desc    Get all MCQ questions with filtering
 * @access  Private (Faculty, Admin)
 */
router.get('/mcq', [
  query('course')
    .optional()
    .trim(),
  query('difficulty')
    .optional()
    .isIn(['easy', 'medium', 'hard']),
  query('topic')
    .optional()
    .trim(),
  query('search')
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
    const { course, difficulty, topic, search, page = 1, limit = 20 } = req.query;

    const filter = { isActive: true };

    if (course) {
      filter.course = { $regex: course, $options: 'i' };
    }

    if (difficulty) {
      filter.difficulty = difficulty;
    }

    if (topic) {
      filter.topic = { $regex: topic, $options: 'i' };
    }

    if (search) {
      filter.$or = [
        { question: { $regex: search, $options: 'i' } },
        { topic: { $regex: search, $options: 'i' } }
      ];
    }

    const total = await MCQQuestion.countDocuments(filter);
    const questions = await MCQQuestion.find(filter)
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: questions,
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
 * @route   GET /api/questions/mcq/:id
 * @desc    Get a specific MCQ question
 * @access  Private (Faculty, Admin)
 */
router.get('/mcq/:id', [
  param('id').isMongoId().withMessage('Invalid question ID'),
  validate
], async (req, res, next) => {
  try {
    const question = await MCQQuestion.findById(req.params.id)
      .populate('createdBy', 'name');

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.json({
      success: true,
      data: question
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/questions/mcq
 * @desc    Create a new MCQ question
 * @access  Private (Faculty, Admin)
 */
router.post('/mcq', [
  body('question')
    .trim()
    .notEmpty().withMessage('Question text is required')
    .isLength({ max: 1000 }).withMessage('Question cannot exceed 1000 characters'),
  body('options')
    .isArray({ min: 4, max: 4 }).withMessage('Exactly 4 options are required'),
  body('options.*')
    .trim()
    .notEmpty().withMessage('All options must have content'),
  body('correctAnswer')
    .isInt({ min: 0, max: 3 }).withMessage('Correct answer must be 0, 1, 2, or 3'),
  body('difficulty')
    .isIn(['easy', 'medium', 'hard']).withMessage('Invalid difficulty level'),
  body('topic')
    .trim()
    .notEmpty().withMessage('Topic is required'),
  body('course')
    .trim()
    .notEmpty().withMessage('Course is required'),
  validate
], async (req, res, next) => {
  try {
    const { question, options, correctAnswer, difficulty, topic, course } = req.body;

    const mcqQuestion = new MCQQuestion({
      question,
      options,
      correctAnswer,
      difficulty,
      topic,
      course,
      createdBy: req.user._id,
      createdByName: req.user.name
    });

    await mcqQuestion.save();

    res.status(201).json({
      success: true,
      message: 'MCQ question created successfully',
      data: mcqQuestion
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   PUT /api/questions/mcq/:id
 * @desc    Update an MCQ question
 * @access  Private (Faculty, Admin)
 */
router.put('/mcq/:id', [
  param('id').isMongoId().withMessage('Invalid question ID'),
  body('question')
    .optional()
    .trim()
    .isLength({ max: 1000 }),
  body('options')
    .optional()
    .isArray({ min: 4, max: 4 }),
  body('correctAnswer')
    .optional()
    .isInt({ min: 0, max: 3 }),
  body('difficulty')
    .optional()
    .isIn(['easy', 'medium', 'hard']),
  body('topic')
    .optional()
    .trim(),
  body('course')
    .optional()
    .trim(),
  validate
], async (req, res, next) => {
  try {
    const allowedUpdates = ['question', 'options', 'correctAnswer', 'difficulty', 'topic', 'course'];
    const updates = {};

    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const question = await MCQQuestion.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.json({
      success: true,
      message: 'Question updated successfully',
      data: question
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   DELETE /api/questions/mcq/:id
 * @desc    Delete (soft) an MCQ question
 * @access  Private (Faculty, Admin)
 */
router.delete('/mcq/:id', [
  param('id').isMongoId().withMessage('Invalid question ID'),
  validate
], async (req, res, next) => {
  try {
    const question = await MCQQuestion.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.json({
      success: true,
      message: 'Question deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// ==================== Coding Questions ====================

/**
 * @route   GET /api/questions/coding
 * @desc    Get all coding questions with filtering
 * @access  Private (Faculty, Admin)
 */
router.get('/coding', [
  query('course')
    .optional()
    .trim(),
  query('difficulty')
    .optional()
    .isIn(['easy', 'medium', 'hard']),
  query('search')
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
    const { course, difficulty, search, page = 1, limit = 20 } = req.query;

    const filter = { isActive: true };

    if (course) {
      filter.course = { $regex: course, $options: 'i' };
    }

    if (difficulty) {
      filter.difficulty = difficulty;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const total = await CodingQuestion.countDocuments(filter);
    const questions = await CodingQuestion.find(filter)
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: questions,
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
 * @route   GET /api/questions/coding/:id
 * @desc    Get a specific coding question
 * @access  Private (Faculty, Admin)
 */
router.get('/coding/:id', [
  param('id').isMongoId().withMessage('Invalid question ID'),
  validate
], async (req, res, next) => {
  try {
    const question = await CodingQuestion.findById(req.params.id)
      .populate('createdBy', 'name');

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.json({
      success: true,
      data: question
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/questions/coding
 * @desc    Create a new coding question
 * @access  Private (Faculty, Admin)
 */
router.post('/coding', [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
  body('description')
    .trim()
    .notEmpty().withMessage('Description is required'),
  body('difficulty')
    .isIn(['easy', 'medium', 'hard']).withMessage('Invalid difficulty level'),
  body('course')
    .trim()
    .notEmpty().withMessage('Course is required'),
  body('starterCode')
    .optional()
    .trim(),
  body('testCases')
    .isArray({ min: 1 }).withMessage('At least one test case is required'),
  body('testCases.*.input')
    .notEmpty().withMessage('Test case input is required'),
  body('testCases.*.output')
    .notEmpty().withMessage('Test case output is required'),
  body('constraints')
    .optional()
    .trim(),
  body('hints')
    .optional()
    .isArray(),
  body('language')
    .optional()
    .isIn(['javascript', 'python', 'java', 'cpp']),
  validate
], async (req, res, next) => {
  try {
    const { 
      title, 
      description, 
      difficulty, 
      course, 
      starterCode, 
      testCases, 
      constraints, 
      hints,
      language 
    } = req.body;

    const codingQuestion = new CodingQuestion({
      title,
      description,
      difficulty,
      course,
      starterCode: starterCode || '// Write your code here\n',
      testCases,
      constraints,
      hints,
      language: language || 'javascript',
      createdBy: req.user._id,
      createdByName: req.user.name
    });

    await codingQuestion.save();

    res.status(201).json({
      success: true,
      message: 'Coding question created successfully',
      data: codingQuestion
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   PUT /api/questions/coding/:id
 * @desc    Update a coding question
 * @access  Private (Faculty, Admin)
 */
router.put('/coding/:id', [
  param('id').isMongoId().withMessage('Invalid question ID'),
  body('title')
    .optional()
    .trim()
    .isLength({ max: 200 }),
  body('description')
    .optional()
    .trim(),
  body('difficulty')
    .optional()
    .isIn(['easy', 'medium', 'hard']),
  body('course')
    .optional()
    .trim(),
  body('testCases')
    .optional()
    .isArray({ min: 1 }),
  validate
], async (req, res, next) => {
  try {
    const allowedUpdates = [
      'title', 'description', 'difficulty', 'course', 
      'starterCode', 'testCases', 'constraints', 'hints', 'language'
    ];
    const updates = {};

    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const question = await CodingQuestion.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.json({
      success: true,
      message: 'Question updated successfully',
      data: question
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   DELETE /api/questions/coding/:id
 * @desc    Delete (soft) a coding question
 * @access  Private (Faculty, Admin)
 */
router.delete('/coding/:id', [
  param('id').isMongoId().withMessage('Invalid question ID'),
  validate
], async (req, res, next) => {
  try {
    const question = await CodingQuestion.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.json({
      success: true,
      message: 'Question deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// ==================== Question Bank Stats ====================

/**
 * @route   GET /api/questions/stats
 * @desc    Get question bank statistics
 * @access  Private (Faculty, Admin)
 */
router.get('/stats', async (req, res, next) => {
  try {
    const [
      mcqTotal,
      mcqByDifficulty,
      mcqByCourse,
      codingTotal,
      codingByDifficulty,
      codingByCourse
    ] = await Promise.all([
      MCQQuestion.countDocuments({ isActive: true }),
      MCQQuestion.aggregate([
        { $match: { isActive: true } },
        { $group: { _id: '$difficulty', count: { $sum: 1 } } }
      ]),
      MCQQuestion.aggregate([
        { $match: { isActive: true } },
        { $group: { _id: '$course', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      CodingQuestion.countDocuments({ isActive: true }),
      CodingQuestion.aggregate([
        { $match: { isActive: true } },
        { $group: { _id: '$difficulty', count: { $sum: 1 } } }
      ]),
      CodingQuestion.aggregate([
        { $match: { isActive: true } },
        { $group: { _id: '$course', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ])
    ]);

    res.json({
      success: true,
      data: {
        mcq: {
          total: mcqTotal,
          byDifficulty: mcqByDifficulty.reduce((acc, item) => {
            acc[item._id] = item.count;
            return acc;
          }, {}),
          byCourse: mcqByCourse
        },
        coding: {
          total: codingTotal,
          byDifficulty: codingByDifficulty.reduce((acc, item) => {
            acc[item._id] = item.count;
            return acc;
          }, {}),
          byCourse: codingByCourse
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

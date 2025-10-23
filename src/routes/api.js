const express = require('express');
const router = express.Router();
const TeacherController = require('../controllers/teacherController');
const {
  validateRegister,
  validateCommonStudents,
  validateSuspend,
  validateRetrieveForNotifications
} = require('../middleware/validation');

// POST /api/register
router.post('/register', validateRegister, TeacherController.register);

// GET /api/commonstudents
router.get('/commonstudents', validateCommonStudents, TeacherController.getCommonStudents);

// POST /api/suspend
router.post('/suspend', validateSuspend, TeacherController.suspend);

// POST /api/retrievefornotifications
router.post('/retrievefornotifications', validateRetrieveForNotifications, TeacherController.retrieveForNotifications);

module.exports = router;

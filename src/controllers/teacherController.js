const TeacherService = require('../services/teacherService');

class TeacherController {
  // POST /api/register
  static async register(req, res, next) {
    try {
      const { teacher, students } = req.body;
      await TeacherService.registerStudents(teacher, students);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  // GET /api/commonstudents
  static async getCommonStudents(req, res, next) {
    try {
      const teacher = req.query.teacher;
      const teachers = Array.isArray(teacher) ? teacher : [teacher];

      const students = await TeacherService.getCommonStudents(teachers);
      res.status(200).json({ students });
    } catch (error) {
      next(error);
    }
  }

  // POST /api/suspend students
  static async suspend(req, res, next) {
    try {
      const { student } = req.body;
      await TeacherService.suspendStudent(student);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  // POST /api/retrievefornotifications
  static async retrieveForNotifications(req, res, next) {
    try {
      const { teacher, notification } = req.body;
      const recipients = await TeacherService.retrieveForNotifications(teacher, notification);
      res.status(200).json({ recipients });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = TeacherController;

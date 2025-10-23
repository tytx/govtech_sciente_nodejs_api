const TeacherModel = require('../models/teacherModel');
const StudentModel = require('../models/studentModel');
const TeacherStudentModel = require('../models/teacherStudentModel');
const { extractMentions } = require('../utils/extractMentions');

class TeacherService {
  static async registerStudents(teacherEmail, studentEmails) {
    try {
      const teacherId = await TeacherModel.getOrCreateId(teacherEmail);

      const studentIds = [];
      for (const studentEmail of studentEmails) {
        const studentId = await StudentModel.getOrCreateId(studentEmail);
        studentIds.push(studentId);
      }
      
      await TeacherStudentModel.registerStudents(teacherId, studentIds);

      return { success: true };
    } catch (error) {
      throw error;
    }
  }

  static async getCommonStudents(teacherEmails) {
    try {
      const teacherIds = [];
      for (const email of teacherEmails) {
        const teacher = await TeacherModel.findByEmail(email);
        if (teacher) {
          teacherIds.push(teacher.id);
        } else {
          return [];
        }
      }

      const students = await StudentModel.getCommonStudents(teacherIds);
      return students;
    } catch (error) {
      throw error;
    }
  }

  static async suspendStudent(studentEmail) {
    try {
      const student = await StudentModel.findByEmail(studentEmail);
      if (!student) {
        const error = new Error('Student not found');
        error.statusCode = 404;
        throw error;
      }

      await StudentModel.suspend(studentEmail);
      return { success: true };
    } catch (error) {
      throw error;
    }
  }

  static async retrieveForNotifications(teacherEmail, notificationText) {
    try {

      const teacher = await TeacherModel.findByEmail(teacherEmail);

      let recipients = [];


      if (teacher) {
        const registeredStudents = await StudentModel.getStudentsByTeacher(teacher.id);
        recipients.push(...registeredStudents);
      }


      const mentionedEmails = extractMentions(notificationText);

      for (const email of mentionedEmails) {
        const isSuspended = await StudentModel.isSuspended(email);
        if (!isSuspended) {
          recipients.push(email);
        }
      }
      return [...new Set(recipients)];
    } catch (error) {
      throw error;
    }
  }
}

module.exports = TeacherService;

const { pool } = require('../config/database');

class TeacherStudentModel {
  static async registerStudents(teacherId, studentIds) {
    if (studentIds.length === 0) return;

    const values = studentIds.map(studentId => `(${teacherId}, ${studentId})`).join(',');
    const query = `
      INSERT INTO teacher_student (teacher_id, student_id)
      VALUES ${values}
      ON DUPLICATE KEY UPDATE teacher_id = teacher_id
    `;

    await pool.query(query);
  }

  static async exists(teacherId, studentId) {
    const [rows] = await pool.query(
      'SELECT * FROM teacher_student WHERE teacher_id = ? AND student_id = ?',
      [teacherId, studentId]
    );
    return rows.length > 0;
  }
}

module.exports = TeacherStudentModel;

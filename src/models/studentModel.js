const { pool } = require('../config/database');

class StudentModel {
  static async findByEmail(email) {
    const [rows] = await pool.query(
      'SELECT * FROM students WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  static async create(email) {
    const [result] = await pool.query(
      'INSERT INTO students (email) VALUES (?) ON DUPLICATE KEY UPDATE email = email',
      [email]
    );

    return await this.findByEmail(email);
  }

  static async getOrCreateId(email) {
    const student = await this.create(email);
    return student.id;
  }

  static async suspend(email) {
    const [result] = await pool.query(
      'UPDATE students SET is_suspended = TRUE WHERE email = ?',
      [email]
    );
    return result.affectedRows > 0;
  }

  static async getCommonStudents(teacherIds) {
    if (teacherIds.length === 0) return [];

    const placeholders = teacherIds.map(() => '?').join(',');
    const query = `
      SELECT s.email
      FROM students s
      INNER JOIN teacher_student ts ON s.id = ts.student_id
      WHERE ts.teacher_id IN (${placeholders})
      GROUP BY s.id, s.email
      HAVING COUNT(DISTINCT ts.teacher_id) = ?
      ORDER BY s.email
    `;

    const [rows] = await pool.query(query, [...teacherIds, teacherIds.length]);
    return rows.map(row => row.email);
  }

  static async getStudentsByTeacher(teacherId) {
    const [rows] = await pool.query(
      `SELECT s.email
       FROM students s
       INNER JOIN teacher_student ts ON s.id = ts.student_id
       WHERE ts.teacher_id = ? AND s.is_suspended = FALSE
       ORDER BY s.email`,
      [teacherId]
    );
    return rows.map(row => row.email);
  }

  static async isSuspended(email) {
    const student = await this.findByEmail(email);
    return student ? student.is_suspended : false;
  }
}

module.exports = StudentModel;

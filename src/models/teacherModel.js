const { pool } = require('../config/database');

class TeacherModel {
static async findByEmail(email) {
    const [rows] = await pool.query(
      'SELECT * FROM teachers WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  static async create(email) {
    const [result] = await pool.query(
      'INSERT INTO teachers (email) VALUES (?) ON DUPLICATE KEY UPDATE email = email',
      [email]
    );

    return await this.findByEmail(email);
  }

   static async getOrCreateId(email) {
    const teacher = await this.create(email);
    return teacher.id;
  }
}

module.exports = TeacherModel;

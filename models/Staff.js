const db = require('../config/database');

class Staff {
  static async findByUserId(userId) {
    const staff = await db.query(
      'SELECT * FROM staff WHERE userId = ?',
      [userId]
    );
    return staff[0] || null;
  }

  static async findById(id) {
    const staff = await db.query('SELECT * FROM staff WHERE id = ?', [id]);
    return staff[0] || null;
  }

  static async findAll() {
    const staff = await db.query('SELECT * FROM staff ORDER BY createdAt DESC');
    return staff;
  }

  static async create(staffData) {
    const { userId, role, department, activeCases, status, joinDate } = staffData;

    const result = await db.query(
      `INSERT INTO staff (userId, role, department, activeCases, status, joinDate)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        userId, role, department, activeCases || 0,
        status || 'Active', joinDate || new Date()
      ]
    );

    return await this.findById(result.insertId);
  }

  static async update(id, updates) {
    const fields = [];
    const values = [];

    Object.keys(updates).forEach(key => {
      if (key !== 'id' && key !== 'userId') {
        fields.push(`${key} = ?`);
        values.push(updates[key]);
      }
    });

    if (fields.length === 0) return await this.findById(id);

    values.push(id);
    await db.query(
      `UPDATE staff SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return await this.findById(id);
  }

  static async incrementActiveCases(id) {
    await db.query(
      'UPDATE staff SET activeCases = activeCases + 1 WHERE id = ?',
      [id]
    );
  }

  static async decrementActiveCases(id) {
    await db.query(
      'UPDATE staff SET activeCases = GREATEST(activeCases - 1, 0) WHERE id = ?',
      [id]
    );
  }
}

module.exports = Staff;

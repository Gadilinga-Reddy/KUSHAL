const db = require('../config/database');

class Task {
  static async findAll(filters = {}) {
    let sql = 'SELECT * FROM tasks WHERE 1=1';
    const params = [];

    if (filters.assignedTo) {
      sql += ' AND assignedTo = ?';
      params.push(filters.assignedTo);
    }

    if (filters.status && filters.status !== 'all') {
      sql += ' AND status = ?';
      params.push(filters.status);
    }

    sql += ' ORDER BY dueDate ASC';
    const tasks = await db.query(sql, params);
    return tasks;
  }

  static async findById(id) {
    const tasks = await db.query('SELECT * FROM tasks WHERE id = ?', [id]);
    return tasks[0] || null;
  }

  static async create(taskData) {
    const {
      type, description, assignedTo, assignedBy,
      assignedDate, dueDate, status, priority,
      relatedTo, notes, progressNotes, estimatedCompletion
    } = taskData;

    const result = await db.query(
      `INSERT INTO tasks (type, description, assignedTo, assignedBy, assignedDate, dueDate, status, priority, relatedTo, notes, progressNotes, estimatedCompletion)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        type, description, assignedTo, assignedBy,
        assignedDate || new Date(), dueDate, status || 'pending',
        priority || 'Medium', relatedTo || null, notes || null,
        progressNotes || null, estimatedCompletion || null
      ]
    );

    return await this.findById(result.insertId);
  }

  static async update(id, updates) {
    const fields = [];
    const values = [];

    Object.keys(updates).forEach(key => {
      if (key !== 'id') {
        fields.push(`${key} = ?`);
        values.push(updates[key]);
      }
    });

    if (fields.length === 0) return await this.findById(id);

    values.push(id);
    await db.query(
      `UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return await this.findById(id);
  }

  static async delete(id) {
    const [result] = await db.query('DELETE FROM tasks WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Task;

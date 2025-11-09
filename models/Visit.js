const db = require('../config/database');

class Visit {
  static async findAll(filters = {}) {
    let sql = 'SELECT * FROM visits WHERE 1=1';
    const params = [];

    if (filters.parentId) {
      sql += ' AND parentId = ?';
      params.push(filters.parentId);
    }

    if (filters.assignedStaff) {
      sql += ' AND assignedStaff = ?';
      params.push(filters.assignedStaff);
    }

    if (filters.status && filters.status !== 'all') {
      sql += ' AND status = ?';
      params.push(filters.status);
    }

    sql += ' ORDER BY scheduledDate DESC';
    const visits = await db.query(sql, params);
    return visits.map(v => ({
      ...v,
      rescheduleRequest: v.rescheduleRequest ? JSON.parse(v.rescheduleRequest) : null
    }));
  }

  static async findById(id) {
    const visits = await db.query('SELECT * FROM visits WHERE id = ?', [id]);
    if (visits.length === 0) return null;
    const visit = visits[0];
    return {
      ...visit,
      rescheduleRequest: visit.rescheduleRequest ? JSON.parse(visit.rescheduleRequest) : null
    };
  }

  static async create(visitData) {
    const {
      parentId, childId, assignedStaff, visitType,
      scheduledDate, purpose, status, report, reportAvailable
    } = visitData;

    const result = await db.query(
      `INSERT INTO visits (parentId, childId, assignedStaff, visitType, scheduledDate, purpose, status, report, reportAvailable)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        parentId, childId || null, assignedStaff, visitType,
        scheduledDate, purpose, status || 'scheduled',
        report || null, reportAvailable || false
      ]
    );

    return await this.findById(result.insertId);
  }

  static async update(id, updates) {
    const fields = [];
    const values = [];

    Object.keys(updates).forEach(key => {
      if (key !== 'id') {
        if (key === 'rescheduleRequest' && typeof updates[key] === 'object') {
          fields.push(`${key} = ?`);
          values.push(JSON.stringify(updates[key]));
        } else {
          fields.push(`${key} = ?`);
          values.push(updates[key]);
        }
      }
    });

    if (fields.length === 0) return await this.findById(id);

    values.push(id);
    await db.query(
      `UPDATE visits SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return await this.findById(id);
  }

  static async delete(id) {
    const [result] = await db.query('DELETE FROM visits WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Visit;

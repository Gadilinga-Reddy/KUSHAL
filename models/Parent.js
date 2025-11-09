const db = require('../config/database');

class Parent {
  static async findByUserId(userId) {
    const parents = await db.query(
      'SELECT * FROM parents WHERE userId = ?',
      [userId]
    );
    if (parents.length === 0) return null;
    const parent = parents[0];
    return {
      ...parent,
      familyInfo: parent.familyInfo ? JSON.parse(parent.familyInfo) : null
    };
  }

  static async findById(id) {
    const parents = await db.query('SELECT * FROM parents WHERE id = ?', [id]);
    if (parents.length === 0) return null;
    const parent = parents[0];
    return {
      ...parent,
      familyInfo: parent.familyInfo ? JSON.parse(parent.familyInfo) : null
    };
  }

  static async findAll(filters = {}) {
    let sql = 'SELECT * FROM parents WHERE 1=1';
    const params = [];

    if (filters.status && filters.status !== 'all') {
      sql += ' AND status = ?';
      params.push(filters.status);
    }

    sql += ' ORDER BY createdAt DESC';
    const parents = await db.query(sql, params);
    return parents.map(p => ({
      ...p,
      familyInfo: p.familyInfo ? JSON.parse(p.familyInfo) : null
    }));
  }

  static async create(parentData) {
    const {
      userId, address, occupation, maritalStatus, spouseName,
      numberOfChildren, annualIncome, homeType, appliedFor,
      applicationDate, status, assignedStaff, familyInfo
    } = parentData;

    const familyInfoJson = familyInfo ? JSON.stringify(familyInfo) : null;

    const result = await db.query(
      `INSERT INTO parents (userId, address, occupation, maritalStatus, spouseName,
       numberOfChildren, annualIncome, homeType, appliedFor, applicationDate,
       status, assignedStaff, familyInfo)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId, address || null, occupation || null, maritalStatus || null,
        spouseName || null, numberOfChildren || 0, annualIncome || null,
        homeType || null, appliedFor || null, applicationDate || new Date(),
        status || 'pending', assignedStaff || null, familyInfoJson
      ]
    );

    return await this.findById(result.insertId);
  }

  static async update(id, updates) {
    const fields = [];
    const values = [];

    Object.keys(updates).forEach(key => {
      if (key !== 'id' && key !== 'userId') {
        if (key === 'familyInfo' && typeof updates[key] === 'object') {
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
      `UPDATE parents SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return await this.findById(id);
  }

  static async delete(id) {
    const result = await db.query('DELETE FROM parents WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Parent;

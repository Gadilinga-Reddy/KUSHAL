const db = require('../config/database');

class Child {
  static async findAll(filters = {}) {
    let sql = 'SELECT * FROM children WHERE 1=1';
    const params = [];

    if (filters.status && filters.status !== 'all') {
      sql += ' AND status = ?';
      params.push(filters.status);
    }

    if (filters.search) {
      sql += ' AND (name LIKE ? OR background LIKE ?)';
      const searchTerm = `%${filters.search}%`;
      params.push(searchTerm, searchTerm);
    }

    sql += ' ORDER BY createdAt DESC';

    const children = await db.query(sql, params);
    
    // Calculate age for each child
    return children.map(child => ({
      ...child,
      age: this.calculateAge(child.dateOfBirth),
      specialNeeds: child.specialNeeds ? JSON.parse(child.specialNeeds) : []
    }));
  }

  static async findById(id) {
    const children = await db.query(
      'SELECT * FROM children WHERE id = ?',
      [id]
    );
    
    if (children.length === 0) return null;
    
    const child = children[0];
    return {
      ...child,
      age: this.calculateAge(child.dateOfBirth),
      specialNeeds: child.specialNeeds ? JSON.parse(child.specialNeeds) : []
    };
  }

  static async create(childData) {
    const {
      name, dateOfBirth, gender, background, specialNeeds,
      status, progress, joinedDate, adoptedDate, adoptedBy, photo
    } = childData;

    const specialNeedsJson = specialNeeds ? JSON.stringify(specialNeeds) : null;

    const result = await db.query(
      `INSERT INTO children (name, dateOfBirth, gender, background, specialNeeds, 
       status, progress, joinedDate, adoptedDate, adoptedBy, photo) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name, dateOfBirth, gender, background || null, specialNeedsJson,
        status || 'available', progress || 'Not Started',
        joinedDate || new Date(), adoptedDate || null, adoptedBy || null, photo || null
      ]
    );

    return await this.findById(result.insertId);
  }

  static async update(id, updates) {
    const fields = [];
    const values = [];

    Object.keys(updates).forEach(key => {
      if (key !== 'id' && key !== 'age') {
        if (key === 'specialNeeds' && Array.isArray(updates[key])) {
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
      `UPDATE children SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return await this.findById(id);
  }

  static async delete(id) {
    const result = await db.query('DELETE FROM children WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }

  static calculateAge(dateOfBirth) {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }
}

module.exports = Child;

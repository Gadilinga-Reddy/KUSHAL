const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async findByEmail(email) {
    const users = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return users[0] || null;
  }

  static async findById(id) {
    const users = await db.query(
      'SELECT id, name, email, phone, type, caringsId, isVerified, status, createdAt, updatedAt FROM users WHERE id = ?',
      [id]
    );
    return users[0] || null;
  }

  static async create(userData) {
    const { name, email, password, phone, type, caringsId } = userData;
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const result = await db.query(
      `INSERT INTO users (name, email, password, phone, type, caringsId, status) 
       VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
      [name, email, hashedPassword, phone || null, type, caringsId || null]
    );
    
    return await this.findById(result.insertId);
  }

  static async update(id, updates) {
    const fields = [];
    const values = [];
    
    Object.keys(updates).forEach(key => {
      if (key !== 'id' && key !== 'password') {
        fields.push(`${key} = ?`);
        values.push(updates[key]);
      }
    });
    
    if (fields.length === 0) return await this.findById(id);
    
    values.push(id);
    await db.query(
      `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    
    return await this.findById(id);
  }

  static async updatePassword(id, newPassword) {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await db.query(
      'UPDATE users SET password = ? WHERE id = ?',
      [hashedPassword, id]
    );
  }

  async comparePassword(candidatePassword) {
    const users = await db.query(
      'SELECT password FROM users WHERE id = ?',
      [this.id]
    );
    
    if (!users[0]) return false;
    return await bcrypt.compare(candidatePassword, users[0].password);
  }
}

module.exports = User;

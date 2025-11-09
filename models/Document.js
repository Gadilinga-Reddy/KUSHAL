const db = require('../config/database');

class Document {
  static async findAll(filters = {}) {
    let sql = 'SELECT * FROM documents WHERE 1=1';
    const params = [];

    if (filters.parentId) {
      sql += ' AND parentId = ?';
      params.push(filters.parentId);
    }

    if (filters.status && filters.status !== 'all') {
      sql += ' AND status = ?';
      params.push(filters.status);
    }

    sql += ' ORDER BY createdAt DESC';
    const documents = await db.query(sql, params);
    return documents;
  }

  static async findById(id) {
    const documents = await db.query(
      'SELECT * FROM documents WHERE id = ?',
      [id]
    );
    return documents[0] || null;
  }

  static async create(documentData) {
    const {
      parentId, documentType, filePath, fileName,
      fileType, fileSize, submittedDate, status
    } = documentData;

    const result = await db.query(
      `INSERT INTO documents (parentId, documentType, filePath, fileName, fileType, fileSize, submittedDate, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        parentId, documentType, filePath, fileName,
        fileType || null, fileSize || null,
        submittedDate || new Date(), status || 'pending'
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
      `UPDATE documents SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return await this.findById(id);
  }

  static async delete(id) {
    const [result] = await db.query('DELETE FROM documents WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Document;

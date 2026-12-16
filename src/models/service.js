const pool = require('../config/database');

module.exports = {
  async create({ nom_service }) {
    const [result] = await pool.query('INSERT INTO service (nom_service) VALUES (?)', [nom_service]);
    return result.insertId;
  },

  async findAll() {
    const [rows] = await pool.query('SELECT * FROM service');
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM service WHERE id_service = ?', [id]);
    return rows[0];
  },

  async update(id, { nom_service }) {
    const [result] = await pool.query('UPDATE service SET nom_service = ? WHERE id_service = ?', [nom_service, id]);
    return result.affectedRows > 0;
  },

  async remove(id) {
    const [result] = await pool.query('DELETE FROM service WHERE id_service = ?', [id]);
    return result.affectedRows > 0;
  }
};

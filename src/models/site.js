const pool = require('../config/database');

module.exports = {
  async create({ ville_site, service_site }) {
    const [result] = await pool.query('INSERT INTO site (ville_site, service_site) VALUES (?, ?)', [ville_site, service_site]);
    return result.insertId;
  },

  async findAll() {
    const [rows] = await pool.query('SELECT * FROM site');
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM site WHERE id_site = ?', [id]);
    return rows[0];
  },

  async update(id, { ville_site, service_site }) {
    const [result] = await pool.query('UPDATE site SET ville_site = ?, service_site = ? WHERE id_site = ?', [ville_site, service_site, id]);
    return result.affectedRows > 0;
  },

  async remove(id) {
    const [result] = await pool.query('DELETE FROM site WHERE id_site = ?', [id]);
    return result.affectedRows > 0;
  }
};

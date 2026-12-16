const pool = require('../config/database');
const bcrypt = require('bcryptjs');

// Le mot de passe haché n'est jamais renvoyé par l'API
const COLUMNS = 'id_employer, nom_employer, prenom_employer, telephone_fixe_employer, telephone_port_employer, email_employer, role_employer, service_employer, site_employer';

const values = async (data) => [
  data.nom_employer, data.prenom_employer, data.telephone_fixe_employer, data.telephone_port_employer,
  data.email_employer, await bcrypt.hash(data.password_employer, 10), data.role_employer, data.service_employer, data.site_employer
];

module.exports = {
  async create(data) {
    const [result] = await pool.query(
      'INSERT INTO employer (nom_employer, prenom_employer, telephone_fixe_employer, telephone_port_employer, email_employer, password_employer, role_employer, service_employer, site_employer) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      await values(data)
    );
    return result.insertId;
  },

  async findAll() {
    const [rows] = await pool.query(`SELECT ${COLUMNS} FROM employer`);
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query(`SELECT ${COLUMNS} FROM employer WHERE id_employer = ?`, [id]);
    return rows[0];
  },

  // Seule lecture qui contient le mot de passe haché, pour la connexion
  async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM employer WHERE email_employer = ?', [email]);
    return rows[0];
  },

  async update(id, data) {
    const [result] = await pool.query(
      'UPDATE employer SET nom_employer = ?, prenom_employer = ?, telephone_fixe_employer = ?, telephone_port_employer = ?, email_employer = ?, password_employer = ?, role_employer = ?, service_employer = ?, site_employer = ? WHERE id_employer = ?',
      [...await values(data), id]
    );
    return result.affectedRows > 0;
  },

  async remove(id) {
    const [result] = await pool.query('DELETE FROM employer WHERE id_employer = ?', [id]);
    return result.affectedRows > 0;
  }
};

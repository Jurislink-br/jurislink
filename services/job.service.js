import { pool } from '../config/database.js';

export const JobService = {
  async create(data, userId) {
    const { title, description, city } = data;

    const result = await pool.query(
      `INSERT INTO jobs (title, description, city, created_by)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [title, description, city, userId]
    );

    return result.rows[0];
  },

  async list(city) {
    const result = await pool.query(
      `SELECT * FROM jobs WHERE city=$1`,
      [city]
    );

    return result.rows;
  }
};
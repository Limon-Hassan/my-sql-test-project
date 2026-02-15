import mysql from 'mysql2/promise';

let pool;

export default async function connectDB() {
  try {
    if (!pool) {
      pool = mysql.createPool({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
      });

      const connection = await pool.getConnection();
      console.log('MySQL Database Connected Successfully');
      connection.release();
    }

    return pool;
  } catch (error) {
    console.error(' MySQL Connection Failed:', error.message);
    throw error;
  }
}

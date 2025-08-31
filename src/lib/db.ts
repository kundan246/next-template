import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'mysql-83f007b-dlaptop984-98e3.i.aivencloud.com',
  port: 21819,
  user: 'avnadmin',
  password: 'AVNS_lwH6gdms-geMsl_rD0M',
  database: 'defaultdb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default pool;

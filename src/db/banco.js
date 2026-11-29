const mysql = require('mysql2/promise')
let url = `http://localhost:${process.env.DB_PORT}`

const conexao = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.SENHA_DB,
  database: process.env.DB_NAME,
  charset: 'utf8mb4',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

module.exports = conexao

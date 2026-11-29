require('dotenv').config()
const express = require('express')

const app = express()
const PORT = 3000

const rotasTarefas = require('./routes/tarefas')

app.use(express.json())
app.use('/tarefas', rotasTarefas)

app.listen(PORT, () => {
  console.log(`Servidor da porta http://localhost:${PORT}`)
})

app.get('/health', (req, res) => {
  res.json({ resposta: 'Servidor rodando' })
})

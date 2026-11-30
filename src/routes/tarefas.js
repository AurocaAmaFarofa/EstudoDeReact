const express = require('express')
const router = express.Router()
const conexao = require('../db/banco')

router.get('/', (req, res) => {
  res.send('Tarefas')
})

router.get('/lista-tarefas', async (req, res) => {
  try {
    const [tarefas] = await conexao.query(`SELECT * FROM tarefas`)
    res.json(tarefas)
  } catch (error) {
    console.error(error)
    res.status(500).json({ erro: 'Não foi possivel pegar as tarefas.' })
  }
})

router.delete('/:id', async (req, res) => {
  const id = req.params.id

  try {
    const [resposta] = await conexao.query('DELETE FROM tarefas WHERE id = ?', [
      id,
    ])

    if (resposta.affectedRows === 0) {
      return res.status(404).json({ erro: 'Tarefa não encontrada.' })
    }

    res.sendStatus(204)
  } catch (error) {
    console.error(error)
    res.status(500).json({ erro: 'Não foi possivel excluir a tarefa.' })
  }
})

router.post('/adicionar', async (req, res) => {
  const { nome, tempo, descricao } = req.body

  if (!nome) {
    return res.status(400).json({ erro: 'Tarefa não contém nome.' })
  }

  if (!tempo) {
    return res.status(400).json({ erro: 'Tarefa não contém tempo.' })
  }

  try {
    const sql = `
      INSERT INTO tarefas (nome, descricao, tempo)
      VALUES (?, ?, ?)
    `

    const [resposta] = await conexao.query(sql, [nome, descricao, tempo])

    res.status(201).json({ mensagem: 'Tarefa adicionada.', resposta })
  } catch (error) {
    console.error(error)
    res.status(500).json({ erro: 'Não foi possivel adicionar a tarefa.' })
  }
})

module.exports = router

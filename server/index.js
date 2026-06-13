import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import pool from './db.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

function toRecord(row) {
  const dados = typeof row.dados === 'string' ? JSON.parse(row.dados) : row.dados
  return {
    ...dados,
    id: row.id,
    createdAt: row.created_at,
  }
}

// Criar cadastro
app.post('/api/submissions', async (req, res) => {
  try {
    const data = req.body
    const id = genId()
    await pool.execute(
      `INSERT INTO submissions (id, nome_completo, email, telefone, nome_cao, dados)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        id,
        data.nomeCompleto || null,
        data.email || null,
        data.telefone || null,
        data.nomeCao || null,
        JSON.stringify(data),
      ]
    )
    res.status(201).json({ id })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erro ao salvar cadastro' })
  }
})

// Listar todos
app.get('/api/submissions', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, created_at, dados FROM submissions ORDER BY created_at DESC'
    )
    res.json(rows.map(toRecord))
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erro ao buscar cadastros' })
  }
})

// Buscar um
app.get('/api/submissions/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, created_at, dados FROM submissions WHERE id = ?',
      [req.params.id]
    )
    if (rows.length === 0) return res.status(404).json({ error: 'Cadastro não encontrado' })
    res.json(toRecord(rows[0]))
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erro ao buscar cadastro' })
  }
})

// Excluir
app.delete('/api/submissions/:id', async (req, res) => {
  try {
    const [result] = await pool.execute(
      'DELETE FROM submissions WHERE id = ?',
      [req.params.id]
    )
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Cadastro não encontrado' })
    res.status(204).end()
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erro ao excluir cadastro' })
  }
})

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`)
})

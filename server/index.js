const express = require('express')
const path = require('path')
const fs = require('fs')
const cors = require('cors')
const multer = require('multer')
const crypto = require('crypto')
const initDB = require('./db')
const bcrypt = require('bcryptjs')
const { v4: uuidv4 } = require('uuid')

async function start() {
  const db = await initDB()

  const app = express()
  const PORT = process.env.PORT || 4000

  app.use(cors())
  app.use(express.json())

  // Uploads dir
  const uploadsDir = path.join(__dirname, 'uploads')
  if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true })
  app.use('/uploads', express.static(uploadsDir))

  // Public site content
  app.get('/api/content', (req, res) => {
    const siteRows = db.all('SELECT key, value FROM site')
    const site = {}
    siteRows.forEach(r => { site[r.key] = r.value })
    const skills = db.all('SELECT id, name, description, percent FROM skills')
    const works = db.all('SELECT id, title, description, image_path, tags FROM works').map(normalizeWorkRow)
    res.json({ site, skills, works })
  })

  app.get('/api/skills', (req, res) => {
    res.json(db.all('SELECT id, name, description, percent FROM skills'))
  })

  app.get('/api/works', (req, res) => {
    res.json(db.all('SELECT id, title, description, image_path, tags FROM works').map(normalizeWorkRow))
  })

  app.get('/api/projects', (req, res) => {
    res.json(db.all('SELECT id, title, description, image_path, tags FROM works').map(normalizeWorkRow))
  })

  // Simple in-memory token store
  const tokens = new Map()

  function generateToken() { return uuidv4() }

  function authMiddleware(req, res, next) {
    const auth = req.headers.authorization
    if (!auth) return res.status(401).json({ error: 'Unauthorized' })
    const token = auth.replace('Bearer ', '')
    const record = tokens.get(token)
    if (!record) return res.status(401).json({ error: 'Invalid token' })
    if (record.expires < Date.now()) { tokens.delete(token); return res.status(401).json({ error: 'Token expired' }) }
    req.admin = { id: record.id }
    next()
  }

  // Multer setup
  const storage = multer.diskStorage({
    destination: function (req, file, cb) { cb(null, uploadsDir) },
    filename: function (req, file, cb) {
      const ext = path.extname(file.originalname)
      const name = crypto.randomBytes(8).toString('hex') + ext
      cb(null, name)
    }
  })
  const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } })

  const parseTags = (value) => {
    if (!value) return []
    if (Array.isArray(value)) return value
    try {
      return JSON.parse(value)
    } catch {
      return String(value).split(',').map(tag => tag.trim()).filter(Boolean)
    }
  }

  const normalizeWorkRow = (row) => ({
    ...row,
    tags: parseTags(row.tags),
  })

  // Admin login
  app.post('/api/admin/login', async (req, res) => {
    const { password } = req.body
    const admin = db.get('SELECT id, password_hash FROM admin LIMIT 1')
    if (!admin) return res.status(500).json({ error: 'Admin not configured' })
    const ok = bcrypt.compareSync(password || '', admin.password_hash)
    if (!ok) return res.status(401).json({ error: 'Invalid password' })
    const token = generateToken()
    tokens.set(token, { id: admin.id, expires: Date.now() + 1000 * 60 * 60 })
    res.json({ token })
  })

  // Get content
  app.get('/api/admin/content', authMiddleware, (req, res) => {
    const siteRows = db.all('SELECT key, value FROM site')
    const site = {}
    siteRows.forEach(r => { site[r.key] = r.value })
    const skills = db.all('SELECT id, name, description, percent FROM skills')
    const works = db.all('SELECT id, title, description, image_path, tags FROM works').map(normalizeWorkRow)
    res.json({ site, skills, works })
  })

  // Update site
  app.post('/api/admin/content', authMiddleware, (req, res) => {
    const data = req.body || {}
    for (const k of Object.keys(data)) {
      db.run('INSERT OR REPLACE INTO site (key, value) VALUES ( ?, ? )', [k, data[k]])
    }
    res.json({ ok: true })
  })

  // Skills
  app.get('/api/admin/skills', authMiddleware, (req, res) => res.json(db.all('SELECT id, name, description, percent FROM skills')))
  app.post('/api/admin/skills', authMiddleware, (req, res) => {
    const s = req.body
    if (!s) return res.status(400).json({ error: 'Invalid body' })
    if (s.id) { db.run('UPDATE skills SET name = ?, description = ?, percent = ? WHERE id = ?', [s.name, s.description, s.percent, s.id]); return res.json({ ok: true }) }
    const id = db.insert('INSERT INTO skills (name, description, percent) VALUES (?, ?, ?)', [s.name, s.description, s.percent])
    res.json({ id })
  })
  app.delete('/api/admin/skills/:id', authMiddleware, (req, res) => { db.run('DELETE FROM skills WHERE id = ?', [req.params.id]); res.json({ ok: true }) })

  // Works
  app.get('/api/admin/works', authMiddleware, (req, res) => res.json(db.all('SELECT id, title, description, image_path, tags FROM works').map(normalizeWorkRow)))
  app.post('/api/admin/works', authMiddleware, (req, res) => {
    const p = req.body
    if (!p) return res.status(400).json({ error: 'Invalid body' })
    const tags = Array.isArray(p.tags) ? JSON.stringify(p.tags) : (typeof p.tags === 'string' ? p.tags : '[]')
    if (p.id) {
      db.run('UPDATE works SET title = ?, description = ?, image_path = ?, tags = ? WHERE id = ?', [p.title, p.description, p.image_path, tags, p.id])
      return res.json({ ok: true })
    }
    const id = db.insert('INSERT INTO works (title, description, image_path, tags) VALUES (?, ?, ?, ?)', [p.title, p.description, p.image_path, tags])
    res.json({ id })
  })
  app.delete('/api/admin/works/:id', authMiddleware, (req, res) => { db.run('DELETE FROM works WHERE id = ?', [req.params.id]); res.json({ ok: true }) })

  // Backward compatible admin project endpoints
  app.get('/api/admin/projects', authMiddleware, (req, res) => res.json(db.all('SELECT id, title, description, image_path, tags FROM works').map(normalizeWorkRow)))
  app.post('/api/admin/projects', authMiddleware, (req, res) => {
    const p = req.body
    if (!p) return res.status(400).json({ error: 'Invalid body' })
    const tags = Array.isArray(p.tags) ? JSON.stringify(p.tags) : (typeof p.tags === 'string' ? p.tags : '[]')
    if (p.id) {
      db.run('UPDATE works SET title = ?, description = ?, image_path = ?, tags = ? WHERE id = ?', [p.title, p.description, p.image_path, tags, p.id])
      return res.json({ ok: true })
    }
    const id = db.insert('INSERT INTO works (title, description, image_path, tags) VALUES (?, ?, ?, ?)', [p.title, p.description, p.image_path, tags])
    res.json({ id })
  })
  app.delete('/api/admin/projects/:id', authMiddleware, (req, res) => { db.run('DELETE FROM works WHERE id = ?', [req.params.id]); res.json({ ok: true }) })

  // Upload
  app.post('/api/admin/upload', authMiddleware, upload.single('file'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file' })
    const url = '/uploads/' + req.file.filename
    res.json({ url })
  })

  const server = app.listen(PORT, () => console.log(`Admin API server running on http://localhost:${PORT}`))

  server.on('error', err => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Stop the conflicting process or set PORT to a free port.`)
      process.exit(1)
    }
    console.error(err)
    process.exit(1)
  })
}

start().catch(err => { console.error(err); process.exit(1) })

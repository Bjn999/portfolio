const initSqlJs = require('sql.js')
const path = require('path')
const fs = require('fs')

const dataDir = path.join(__dirname, 'data')
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true })
const dbPath = path.join(dataDir, 'database.db')

async function initDB() {
  const SQL = await initSqlJs()
  let db
  if (fs.existsSync(dbPath)) {
    const buf = fs.readFileSync(dbPath)
    db = new SQL.Database(new Uint8Array(buf))
  } else {
    db = new SQL.Database()
  }

  function save() {
    const data = db.export()
    const buffer = Buffer.from(data)
    fs.writeFileSync(dbPath, buffer)
  }

  function all(sql, params = []) {
    const stmt = db.prepare(sql)
    stmt.bind(params)
    const rows = []
    while (stmt.step()) rows.push(stmt.getAsObject())
    stmt.free()
    return rows
  }

  function get(sql, params = []) {
    const stmt = db.prepare(sql)
    stmt.bind(params)
    let row = null
    if (stmt.step()) row = stmt.getAsObject()
    stmt.free()
    return row
  }

  function run(sql, params = []) {
    db.run(sql, params)
    save()
  }

  function insert(sql, params = []) {
    db.run(sql, params)
    const res = db.exec('SELECT last_insert_rowid() AS id')
    save()
    if (res && res[0] && res[0].values && res[0].values[0]) return res[0].values[0][0]
    return null
  }

  // Initialize schema if missing and migrate old project table
  const tables = db.exec("SELECT name FROM sqlite_master WHERE type='table'")
  const projectsTable = get("SELECT name FROM sqlite_master WHERE type='table' AND name='projects'")
  const worksTable = get("SELECT name FROM sqlite_master WHERE type='table' AND name='works'")

  if (!tables || tables.length === 0 || tables[0].values.length === 0) {
    db.run(`
      CREATE TABLE IF NOT EXISTS admin (
        id INTEGER PRIMARY KEY,
        password_hash TEXT,
        slug TEXT
      );
      CREATE TABLE IF NOT EXISTS site (
        key TEXT PRIMARY KEY,
        value TEXT
      );
      CREATE TABLE IF NOT EXISTS skills (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        description TEXT,
        percent INTEGER
      );
      CREATE TABLE IF NOT EXISTS works (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        description TEXT,
        image_path TEXT,
        tags TEXT
      );
    `)
    save()
  } else {
    if (projectsTable && !worksTable) {
      db.run(`
        CREATE TABLE IF NOT EXISTS works (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT,
          description TEXT,
          image_path TEXT,
          tags TEXT
        );
      `)
      db.run(`INSERT INTO works (id, title, description, image_path, tags)
              SELECT id, title, description, image_path, '[]' FROM projects`)
      db.run('DROP TABLE projects')
      save()
    }

    if (worksTable) {
      const cols = db.exec("PRAGMA table_info(works)")
      const hasTags = cols && cols[0] && cols[0].values && cols[0].values.some(c => c[1] === 'tags')
      if (!hasTags) {
        db.run('ALTER TABLE works ADD COLUMN tags TEXT')
        save()
      }
    }
  }

  // Seed admin if missing
  const adminRow = get('SELECT id FROM admin LIMIT 1')
  if (!adminRow) {
    const bcrypt = require('bcryptjs')
    const { v4: uuidv4 } = require('uuid')
    const defaultPassword = 'admin123'
    const hash = bcrypt.hashSync(defaultPassword, 10)
    const slug = 'admin-' + uuidv4().slice(0, 8)
    insert('INSERT INTO admin (password_hash, slug) VALUES (?, ?)', [hash, slug])
    console.log('Seeded admin with default password:', defaultPassword)
    console.log('Admin URL slug:', slug)
  }

  return { all, get, run, insert, save }
}

module.exports = initDB

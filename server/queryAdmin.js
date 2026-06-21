const initDB = require('./db')

async function run() {
  const db = await initDB()
  const admin = db.get('SELECT id, password_hash, slug FROM admin LIMIT 1')
  console.log('Admin row:', admin)
  process.exit(0)
}

run().catch(err => { console.error(err); process.exit(1) })

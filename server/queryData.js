const initDB = require('./db')

async function run() {
  const db = await initDB()
  const site = db.all('SELECT key, value FROM site')
  const skills = db.all('SELECT id, name, description, percent FROM skills')
  const works = db.all('SELECT id, title, description, image_path, tags FROM works')
  console.log('site:', site)
  console.log('skills:', skills)
  console.log('works:', works)
  process.exit(0)
}

run().catch(err => { console.error(err); process.exit(1) })

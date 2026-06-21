const initDB = require('./db')

async function run() {
  const db = await initDB()

  // Insert site hero content
  db.run('INSERT OR REPLACE INTO site (key, value) VALUES (?, ?)', ['hero_name', 'Ali Ahmed Bajhnoon'])
  db.run('INSERT OR REPLACE INTO site (key, value) VALUES (?, ?)', ['hero_description', "I'm a web developer focused on building scalable applications, clean user experiences, and reliable systems."])
  db.run('INSERT OR REPLACE INTO site (key, value) VALUES (?, ?)', ['hero_tagline', 'Web Developer • UI Lover • Accessible Design'])
  db.run('INSERT OR REPLACE INTO site (key, value) VALUES (?, ?)', ['hero_cv_link', 'https://example.com/resume.pdf'])
  db.run('INSERT OR REPLACE INTO site (key, value) VALUES (?, ?)', ['hero_public_title', "Hi! I'm a full-stack designer turned developer."])
  db.run('INSERT OR REPLACE INTO site (key, value) VALUES (?, ?)', ['hero_public_description', 'Focused on modern web interfaces, intuitive motion, and delightful content.'])
  db.run('INSERT OR REPLACE INTO site (key, value) VALUES (?, ?)', ['about_description', "I'm Ali Ahmed Bajhnoon, a web developer who builds clean, maintainable applications and delivers strong backend support for modern business requirements."])
  db.run('INSERT OR REPLACE INTO site (key, value) VALUES (?, ?)', ['focus_description', 'Full-stack web development with strong backend integration\nDatabase-driven applications and efficient data handling\nMobile experiences with Flutter and cross-platform tools'])

  // Insert skills
  const skills = [
    ['Laravel', 'Building robust backend systems, REST APIs, and MVC applications.', 90],
    ['SQL', 'Designing schemas, writing optimized queries, and managing relational data.', 85],
    ['Flutter', 'Creating cross-platform mobile interfaces with responsive layouts.', 75],
    ['Python', 'Developing scripts, automation, and backend services with clear logic.', 80]
  ]
  for (const s of skills) {
    db.run('INSERT INTO skills (name, description, percent) VALUES (?, ?, ?)', s)
  }

  // Insert work Bjn-Quiz
  db.run('INSERT INTO works (title, description, image_path, tags) VALUES (?, ?, ?, ?)', ['Bjn-Quiz', 'An interactive quiz platform featuring question management, scoring, and clean user flow.', '', JSON.stringify(['Laravel', 'SQL', 'PHP'])])

  console.log('Seeded content: hero, skills, work')
  process.exit(0)
}

run().catch(err => { console.error(err); process.exit(1) })

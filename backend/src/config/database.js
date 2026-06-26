const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = process.env.DATABASE_PATH || path.resolve(__dirname, '../../database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to SQLite database:', err.message);
  } else {
    console.log('Connected to SQLite database at:', dbPath);
  }
});

// Helper wrappers for async/await queries
const dbRun = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
};

const dbGet = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

const dbAll = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

// Initialize schemas and default data
const initDb = async () => {
  try {
    // Create Users table
    await dbRun(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create Profile table
    await dbRun(`
      CREATE TABLE IF NOT EXISTS profiles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT DEFAULT 'Dinesh K',
        title TEXT DEFAULT 'Full Stack Developer',
        bio TEXT DEFAULT 'I can create stunning websites for your company.',
        resume_url TEXT DEFAULT '',
        github_url TEXT DEFAULT '',
        linkedin_url TEXT DEFAULT '',
        twitter_url TEXT DEFAULT '',
        email_contact TEXT DEFAULT ''
      )
    `);

    // Create Blogs table
    await dbRun(`
      CREATE TABLE IF NOT EXISTS blogs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        tags TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        user_id INTEGER,
        FOREIGN KEY(user_id) REFERENCES users(id)
      )
    `);

    // Create Projects table
    await dbRun(`
      CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        tags TEXT,
        image_url TEXT,
        demo_url TEXT,
        repo_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        user_id INTEGER,
        FOREIGN KEY(user_id) REFERENCES users(id)
      )
    `);

    // Create Messages table
    await dbRun(`
      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        is_read INTEGER DEFAULT 0
      )
    `);

    // Seed default Profile
    const profileCount = await dbGet('SELECT COUNT(*) as count FROM profiles');
    if (profileCount.count === 0) {
      await dbRun(`
        INSERT INTO profiles (name, title, bio, github_url, linkedin_url, twitter_url, email_contact)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `, [
        'Dinesh K',
        'Full Stack Developer & Blog Writer',
        'I am a passionate software developer specializing in building modern web applications, optimizing user experiences, and writing clean, maintainable code.',
        'https://github.com',
        'https://linkedin.com',
        'https://twitter.com',
        'dinesh.k@example.com'
      ]);
      console.log('Seeded default profile data.');
    }

    // Seed default Blogs
    const blogCount = await dbGet('SELECT COUNT(*) as count FROM blogs');
    if (blogCount.count === 0) {
      await dbRun(`
        INSERT INTO blogs (title, content, tags)
        VALUES (?, ?, ?)
      `, [
        'Getting Started with React and TypeScript',
        '### Introduction\n\nReact combined with TypeScript is the industry standard for modern web application frontend development. It brings powerful type safety, auto-completion, and code documentation features right into your editor.\n\n### Why Use TypeScript with React?\n\n1. **Early Bug Detection**: Find errors during compile-time rather than runtime.\n2. **Self-Documenting Code**: Explicit interfaces tell you exactly what props a component expects.\n3. **Better Refactoring**: Safely rename variables or restructure interfaces across the whole app.\n\n### Quick Example\n\nHere\'s a simple typed React functional component:\n\n```tsx\nimport React from \'react\';\n\ninterface GreetingProps {\n  name: string;\n  role?: string;\n}\n\nexport const Greeting: React.FC<GreetingProps> = ({ name, role = "User" }) => {\n  return (\n    <div>\n      <h1>Hello, {name}!</h1>\n      <p>Role: {role}</p>\n    </div>\n  );\n};\n```\n\nGive it a try in your next project!',
        'React,TypeScript,Frontend'
      ]);
      await dbRun(`
        INSERT INTO blogs (title, content, tags)
        VALUES (?, ?, ?)
      `, [
        'Mastering Node.js and SQLite for Fast Prototyping',
        '### The Power of SQLite\n\nWhen starting a new SaaS or personal project, setting up PostgreSQL or MySQL can sometimes feel like overkill. That\'s where **SQLite** comes in. It is a serverless, zero-configuration SQL database engine, fully contained in a single disk file.\n\n### Setting Up with Express\n\nPairing SQLite with Node.js and Express is straightforward. By using the `sqlite3` npm library, you can establish connections and query database tables in less than 50 lines of code.\n\n### Best Practices\n\n- **Wrap in Promises**: SQLite callback-based API can lead to callback-hell. Build promise-based helpers (`dbGet`, `dbRun`, `dbAll`) to make your controllers clean using `async/await`.\n- **Enable Foreign Keys**: Always run `PRAGMA foreign_keys = ON;` on your connection to enforce database constraints.',
        'NodeJS,Express,Backend,SQLite'
      ]);
      console.log('Seeded default blog posts.');
    }

    // Seed default Projects
    const projectCount = await dbGet('SELECT COUNT(*) as count FROM projects');
    if (projectCount.count === 0) {
      await dbRun(`
        INSERT INTO projects (title, description, tags, repo_url, demo_url)
        VALUES (?, ?, ?, ?, ?)
      `, [
        'E-Commerce Storefront',
        'A comprehensive online storefront incorporating user shopping carts, dynamic search, product filtering, checkout flows, and Stripe integration.',
        'React,Express,SQLite,CSS Grid',
        'https://github.com',
        'https://demo.com'
      ]);
      await dbRun(`
        INSERT INTO projects (title, description, tags, repo_url, demo_url)
        VALUES (?, ?, ?, ?, ?)
      `, [
        'Dynamic Weather Forecast Application',
        'Allows users to search for cities worldwide, viewing current conditions, visual charts representing hourly temperatures, and 7-day extended forecasts.',
        'React,OpenWeatherAPI,Chart.js',
        'https://github.com',
        'https://demo.com'
      ]);
      console.log('Seeded default projects.');
    }

    console.log('Database initialization complete.');
  } catch (err) {
    console.error('Error during database initialization:', err);
  }
};

module.exports = {
  db,
  dbRun,
  dbGet,
  dbAll,
  initDb
};

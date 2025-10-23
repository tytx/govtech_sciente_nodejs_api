const fs = require('fs').promises;
const path = require('path');
const { pool } = require('./database');

const seedData = async () => {
  try {
    const seedFilePath = path.join(__dirname, 'seeds', 'sample_data.sql');
    const seedSQL = await fs.readFile(seedFilePath, 'utf8');
    
    const statements = seedSQL
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));

    for (const statement of statements) {
      await pool.query(statement);
    }

    console.log('Database seeding completed successfully!');

  } catch (error) {
    console.error('Seeding failed:', error.message);
    throw error;
  }
};

module.exports = { seedData };

require('dotenv').config();
const app = require('./app');
const { testConnection } = require('./config/database');
const { seedData } = require('./config/seed');

const PORT = process.env.PORT || 3000;

// Startup sequence: test connection -> seed data -> start server
const startServer = async () => {
  try {
    console.log('Starting server initialization...\n');

    // Test database connection
    console.log('Testing database connection...');
    await testConnection();

    // Seed initial data (optional - only if SEED_DATA=true in .env)
    if (process.env.SEED_DATA === 'true') {
      console.log('\nSeeding initial data...');
      await seedData();
    }

    // Start the server
    app.listen(PORT, () => {
      console.log('\nServer started successfully!');
      console.log(`Server is running on port ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
      console.log(`API base URL: http://localhost:${PORT}/api\n`);
    });

  } catch (error) {
    console.error('\nFailed to start server:', error.message);
    process.exit(1);
  }
};

// Start the server
startServer();

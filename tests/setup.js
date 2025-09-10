// Test setup file
import { connectDB, disconnectDB } from '../src/mongoose/connection.js';

// Global test setup
beforeAll(async () => {
  // Connect to test database
  process.env.NODE_ENV = 'test';
  process.env.MONGODB_URI = 'mongodb://localhost/expresscommerce_test';
  await connectDB();
});

// Global test teardown
afterAll(async () => {
  // Disconnect from test database
  await disconnectDB();
});

// Clean up after each test
afterEach(async () => {
  // Clean up test data if needed
  // This can be implemented based on specific test requirements
});

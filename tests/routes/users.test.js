import request from 'supertest';
import express from 'express';
import userroutes from '../../src/routes/users.js';

const app = express();
app.use(express.json());
app.use('/', userroutes);

describe('User Routes', () => {
  describe('POST /api/user/register', () => {
    it('should register a new user with valid data', async () => {
      const userData = {
        username: 'testuser',
        nickname: 'Test User',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/user/register')
        .send(userData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('User registered successfully');
      expect(response.body.user.username).toBe(userData.username);
      expect(response.body.user.password).toBeUndefined();
    });

    it('should return validation error for invalid data', async () => {
      const userData = {
        username: 'ab', // Too short
        nickname: 'Test User',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/user/register')
        .send(userData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Validation failed');
    });

    it('should return error for missing required fields', async () => {
      const userData = {
        username: 'testuser2'
        // Missing nickname and password
      };

      const response = await request(app)
        .post('/api/user/register')
        .send(userData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/user/auth/check', () => {
    it('should return unauthenticated for non-logged in user', async () => {
      const response = await request(app)
        .get('/api/user/auth/check')
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('User is not authenticated');
    });
  });
});

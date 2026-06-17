import { expect } from 'chai';
import request from 'supertest';
import app from '../app.js';

describe('Authentication Validator & API Tests', () => {
  
  describe('POST /api/auth/register - Input Validation', () => {
    it('should return 400 if name is missing', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'test@example.com',
          password: 'Password123!'
        });
      
      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal('fail');
      expect(res.body.message).to.contain('Name must be between 2 and 50 characters long.');
    });

    it('should return 400 if email is invalid', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'John Doe',
          email: 'invalid-email',
          password: 'Password123!'
        });
      
      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal('fail');
      expect(res.body.message).to.contain('Please provide a valid email address.');
    });

    it('should return 400 if password is less than 8 characters', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'John Doe',
          email: 'john@example.com',
          password: 'short'
        });
      
      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal('fail');
      expect(res.body.message).to.contain('Password must be at least 8 characters long.');
    });
  });

  describe('POST /api/auth/login - Credentials Check', () => {
    it('should return 400 if email is missing', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          password: 'Password123!'
        });
      
      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal('fail');
      expect(res.body.message).to.contain('Please provide both email and password.');
    });

    it('should return 400 if password is missing', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'john@example.com'
        });
      
      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal('fail');
      expect(res.body.message).to.contain('Please provide both email and password.');
    });
  });

});

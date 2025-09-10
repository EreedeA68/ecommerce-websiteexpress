import request from 'supertest';
import express from 'express';
import productroutes from '../../src/routes/products.js';

const app = express();
app.use(express.json());
app.use('/', productroutes);

describe('Product Routes', () => {
  describe('GET /api/products', () => {
    it('should return products with pagination', async () => {
      const response = await request(app)
        .get('/api/products')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body).toHaveProperty('products');
      expect(response.body).toHaveProperty('total');
      expect(response.body).toHaveProperty('page');
      expect(response.body).toHaveProperty('pages');
    });

    it('should return products with search query', async () => {
      const response = await request(app)
        .get('/api/products?search=test')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body).toHaveProperty('products');
    });

    it('should return products with category filter', async () => {
      const response = await request(app)
        .get('/api/products?category=electronics')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body).toHaveProperty('products');
    });

    it('should return products with pagination parameters', async () => {
      const response = await request(app)
        .get('/api/products?page=1&limit=5')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.page).toBe(1);
      expect(response.body.products.length).toBeLessThanOrEqual(5);
    });
  });

  describe('GET /api/products/:slug', () => {
    it('should return 404 for non-existent product', async () => {
      const response = await request(app)
        .get('/api/products/non-existent-slug')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Product not found');
    });
  });

  describe('GET /api/products/category/:category', () => {
    it('should return products for valid category', async () => {
      const response = await request(app)
        .get('/api/products/category/electronics')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body).toHaveProperty('products');
      expect(response.body).toHaveProperty('category');
    });
  });
});

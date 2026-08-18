const request = require('supertest');
const app = require('../src/app');
const db = require('../src/config/db');

jest.mock('../src/config/db');

describe('Products API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should list all products', async () => {
    db.query.mockResolvedValueOnce({
      rows: [
        { id: 1, name: 'Sorvete de Chocolate 2L', price: 22.5, stock: 30 },
        { id: 2, name: 'Picolé de Morango', price: 3.5, stock: 100 },
        { id: 3, name: 'Açaí 1L', price: 30.0, stock: 20 },
        { id: 4, name: 'Casquinha Biscoito', price: 1.5, stock: 200 }
      ]
    });
    const res = await request(app).get('/api/products');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body.length).toBeGreaterThanOrEqual(4);
  });

  it('should get a specific product', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 1, name: 'Sorvete de Chocolate 2L', price: 22.5, stock: 30 }]
    });
    const res = await request(app).get('/api/products/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('name', 'Sorvete de Chocolate 2L');
  });

  it('should create a new product', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 5, name: 'Sorvete de Flocos 2L', price: 23.0, stock: 15 }]
    });
    const res = await request(app).post('/api/products').send({
      name: 'Sorvete de Flocos 2L',
      price: 23.0,
      stock: 15
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('name', 'Sorvete de Flocos 2L');
    expect(res.body).toHaveProperty('id');
  });

  it('should return 400 for invalid data', async () => {
    const res = await request(app).post('/api/products').send({
      name: 'Sorvete'
    });
    expect(res.statusCode).toEqual(400);
  });

  it('should update a product', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 2, name: 'Picolé de Uva', price: 3.5, stock: 90 }]
    });
    const res = await request(app).put('/api/products/2').send({
      name: 'Picolé de Uva',
      price: 3.5,
      stock: 90
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('name', 'Picolé de Uva');
    expect(res.body).toHaveProperty('stock', 90);
  });

  it('should delete a product', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 3, name: 'Açaí 1L', price: 30.0, stock: 20 }]
    });
    const res = await request(app).delete('/api/products/3');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('id', 3);
  });

  it('should return 404 for a non-existent product', async () => {
    db.query.mockResolvedValueOnce({ rows: [] });
    const res = await request(app).get('/api/products/999');
    expect(res.statusCode).toEqual(404);
  });
});

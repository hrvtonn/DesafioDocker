const request = require('supertest');
const app = require('../src/app');
const db = require('../src/db');

jest.mock('../src/db', () => ({
  query: jest.fn()
}));

describe('Products API', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should list all products', async () => {
    db.query.mockResolvedValueOnce({ rows: [
      { id: 1, name: 'Arroz 5kg', price: 25.5, stock: 100 },
      { id: 2, name: 'Feijão 1kg', price: 8.9, stock: 50 },
      { id: 3, name: 'Macarrão 500g', price: 4.5, stock: 200 },
      { id: 4, name: 'Óleo de Soja 900ml', price: 7.2, stock: 80 }
    ] });
    const res = await request(app).get('/api/products');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body.length).toBeGreaterThanOrEqual(4);
  });

  it('should get a specific product', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ id: 1, name: 'Arroz 5kg', price: 25.5, stock: 100 }] });
    const res = await request(app).get('/api/products/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('name', 'Arroz 5kg');
  });

  it('should create a new product', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ id: 5, name: 'Café 500g', price: 15.5, stock: 40 }] });
    const res = await request(app).post('/api/products').send({
      name: 'Café 500g',
      price: 15.5,
      stock: 40
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('name', 'Café 500g');
    expect(res.body).toHaveProperty('id');
  });

  it('should return 400 for invalid data', async () => {
    const res = await request(app).post('/api/products').send({
      name: 'Pão'
    });
    expect(res.statusCode).toEqual(400);
  });

  it('should update a product', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ id: 2, name: 'Feijão Preto 1kg', price: 9.5, stock: 60 }] });
    const res = await request(app).put('/api/products/2').send({
      name: 'Feijão Preto 1kg',
      price: 9.5,
      stock: 60
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('name', 'Feijão Preto 1kg');
    expect(res.body).toHaveProperty('stock', 60);
  });

  it('should delete a product', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ id: 3, name: 'Macarrão 500g', price: 4.5, stock: 200 }] });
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

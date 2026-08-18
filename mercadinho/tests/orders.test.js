const request = require('supertest');
const app = require('../src/app');
const db = require('../src/db');

jest.mock('../src/db', () => ({
  query: jest.fn()
}));

describe('Orders API', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should list all orders', async () => {
    db.query.mockResolvedValueOnce({ rows: [
      { id: 1, clientId: 1, productId: 1, quantity: 2, status: 'Concluído', date: '2026-08-01' },
      { id: 2, clientId: 2, productId: 3, quantity: 5, status: 'Em andamento', date: '2026-08-05' }
    ] });
    const res = await request(app).get('/api/orders');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body.length).toBeGreaterThanOrEqual(2);
  });

  it('should get a specific order', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ id: 1, clientId: 1, productId: 1, quantity: 2, status: 'Concluído', date: '2026-08-01' }] });
    const res = await request(app).get('/api/orders/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('clientId', 1);
  });

  it('should create a new order', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ id: 3, clientId: 1, productId: 2, quantity: 1, status: 'Pendente', date: '2026-08-09' }] });
    const res = await request(app).post('/api/orders').send({
      clientId: 1,
      productId: 2,
      quantity: 1
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('status', 'Pendente');
    expect(res.body).toHaveProperty('id');
  });

  it('should return 400 for invalid data', async () => {
    const res = await request(app).post('/api/orders').send({
      clientId: 1
    });
    expect(res.statusCode).toEqual(400);
  });

  it('should update an order status', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ id: 2, clientId: 2, productId: 3, quantity: 5, status: 'Concluído', date: '2026-08-05' }] });
    const res = await request(app).put('/api/orders/2').send({
      status: 'Concluído'
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('status', 'Concluído');
  });

  it('should delete an order', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ id: 1, clientId: 1, productId: 1, quantity: 2, status: 'Concluído', date: '2026-08-01' }] });
    const res = await request(app).delete('/api/orders/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('id', 1);
  });

  it('should return 404 for a non-existent order', async () => {
    db.query.mockResolvedValueOnce({ rows: [] });
    const res = await request(app).get('/api/orders/999');
    expect(res.statusCode).toEqual(404);
  });
});

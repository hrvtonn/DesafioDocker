const request = require('supertest');
const app = require('../src/app');
const db = require('../src/config/db');

jest.mock('../src/config/db');

describe('Orders API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should list all orders', async () => {
    db.query.mockResolvedValueOnce({
      rows: [
        { id: 1, client_id: 1, products: [1, 4], total: '24.00', status: 'completed' },
        { id: 2, client_id: 2, products: [2, 2, 2], total: '10.50', status: 'pending' }
      ]
    });
    const res = await request(app).get('/api/orders');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body.length).toBeGreaterThanOrEqual(2);
  });

  it('should get a specific order', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 1, client_id: 1, products: [1, 4], total: '24.00', status: 'completed' }]
    });
    const res = await request(app).get('/api/orders/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('clientId', 1);
  });

  it('should create a new order', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 3, client_id: 2, products: [3], total: '30.00', status: 'pending' }]
    });
    const res = await request(app)
      .post('/api/orders')
      .send({
        clientId: 2,
        products: [3],
        total: 30.0,
        status: 'pending'
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('status', 'pending');
    expect(res.body).toHaveProperty('id');
  });

  it('should return 400 for invalid data', async () => {
    const res = await request(app).post('/api/orders').send({
      clientId: 1
    });
    expect(res.statusCode).toEqual(400);
  });

  it('should update an order status', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 2, client_id: 2, products: [2, 2, 2], total: '10.50', status: 'completed' }]
    });
    const res = await request(app).patch('/api/orders/2/status').send({
      status: 'completed'
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('status', 'completed');
  });

  it('should delete an order', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 1, client_id: 1, products: [1, 4], total: '24.00', status: 'completed' }]
    });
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

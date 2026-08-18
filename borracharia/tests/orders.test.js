const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/db');

jest.mock('../src/db', () => ({
  query: jest.fn()
}));

describe('Orders API', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should list all orders', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 1 }] });
    const res = await request(app).get('/api/orders');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
  });

  it('should get a specific order', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 1, client_id: 1, service_id: 1, status: 'Concluído' }] });
    const res = await request(app).get('/api/orders/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('client_id', 1);
  });

  it('should create a new order', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 3, client_id: 1, service_id: 2, status: 'Pendente' }] });
    const res = await request(app).post('/api/orders').send({
      clientId: 1,
      serviceId: 2
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body).toHaveProperty('status', 'Pendente');
  });

  it('should update an order status', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 2, client_id: 2, service_id: 3, status: 'Concluído' }] });
    const res = await request(app).put('/api/orders/2').send({
      status: 'Concluído'
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('status', 'Concluído');
  });

  it('should delete an order', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 1, client_id: 1, service_id: 1, status: 'Concluído' }] });
    const res = await request(app).delete('/api/orders/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('id', 1);
  });
});

const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/db');

jest.mock('../src/db', () => ({
  query: jest.fn()
}));

describe('Borracharia API', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should list all services', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }] });
    const res = await request(app).get('/api/services');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body.length).toBeGreaterThanOrEqual(4);
  });

  it('should get a specific service', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 1, name: 'Troca de Pneu', price: 50.0 }] });
    const res = await request(app).get('/api/services/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('name', 'Troca de Pneu');
  });

  it('should create a new service', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 5, name: 'Revisão de Freios', price: 150.0 }] });
    const res = await request(app).post('/api/services').send({
      name: 'Revisão de Freios',
      price: 150.0
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('name', 'Revisão de Freios');
    expect(res.body).toHaveProperty('id');
  });

  it('should return 400 for invalid data', async () => {
    const res = await request(app).post('/api/services').send({
      name: 'Pintura'
    });
    expect(res.statusCode).toEqual(400);
  });

  it('should delete a service', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 2, name: 'Alinhamento', price: 80.0 }] });
    const res = await request(app).delete('/api/services/2');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('id', 2);
  });

  it('should return 404 for a non-existent service', async () => {
    pool.query.mockResolvedValueOnce({ rows: [] });
    const res = await request(app).get('/api/services/999');
    expect(res.statusCode).toEqual(404);
  });
});

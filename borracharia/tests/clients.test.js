const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/db');

jest.mock('../src/db', () => ({
  query: jest.fn()
}));

describe('Clients API', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should list all clients', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 1 }, { id: 2 }] });
    const res = await request(app).get('/api/clients');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
  });

  it('should get a specific client', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 1, name: 'João Silva', phone: '11999999999' }] });
    const res = await request(app).get('/api/clients/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('name', 'João Silva');
  });

  it('should create a new client', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 3, name: 'Carlos Oliveira', phone: '11777777777' }] });
    const res = await request(app).post('/api/clients').send({
      name: 'Carlos Oliveira',
      phone: '11777777777'
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body).toHaveProperty('name', 'Carlos Oliveira');
  });

  it('should update a client', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 2, name: 'Maria Souza Silva', phone: '11888888888' }] });
    const res = await request(app).put('/api/clients/2').send({
      name: 'Maria Souza Silva',
      phone: '11888888888'
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('name', 'Maria Souza Silva');
  });

  it('should return 400 when creating client with invalid data', async () => {
    const res = await request(app).post('/api/clients').send({
      name: 'Teste'
    });
    expect(res.statusCode).toEqual(400);
  });

  it('should delete a client', async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 1, name: 'João Silva', phone: '11999999999' }] });
    const res = await request(app).delete('/api/clients/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('id', 1);
  });
});

const request = require('supertest');
const app = require('../src/app');
const db = require('../src/config/db');

jest.mock('../src/config/db');

describe('Clients API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should list all clients', async () => {
    db.query.mockResolvedValueOnce({
      rows: [
        { id: 1, name: 'João Silva', email: 'joao@example.com' },
        { id: 2, name: 'Maria Souza', email: 'maria@example.com' }
      ]
    });
    const res = await request(app).get('/api/clients');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body.length).toBeGreaterThanOrEqual(2);
  });

  it('should get a specific client', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 1, name: 'João Silva', email: 'joao@example.com' }]
    });
    const res = await request(app).get('/api/clients/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('name', 'João Silva');
  });

  it('should create a new client', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 3, name: 'Carlos Santos', email: 'carlos@example.com' }]
    });
    const res = await request(app).post('/api/clients').send({
      name: 'Carlos Santos',
      email: 'carlos@example.com'
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('name', 'Carlos Santos');
    expect(res.body).toHaveProperty('id');
  });

  it('should return 400 for invalid data', async () => {
    const res = await request(app).post('/api/clients').send({
      name: 'Teste'
    });
    expect(res.statusCode).toEqual(400);
  });

  it('should update a client', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 2, name: 'Maria Souza Silva', email: 'maria.souza@example.com' }]
    });
    const res = await request(app).put('/api/clients/2').send({
      name: 'Maria Souza Silva',
      email: 'maria.souza@example.com'
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('name', 'Maria Souza Silva');
  });

  it('should delete a client', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 2, name: 'Maria Souza', email: 'maria.souza@example.com' }]
    });
    const res = await request(app).delete('/api/clients/2');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('id', 2);
  });

  it('should return 404 for a non-existent client', async () => {
    db.query.mockResolvedValueOnce({ rows: [] });
    const res = await request(app).get('/api/clients/999');
    expect(res.statusCode).toEqual(404);
  });
});

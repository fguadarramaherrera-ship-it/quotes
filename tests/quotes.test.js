import request from 'supertest';
import app from '../index.js';

describe('Quotes API', () => {
    it('GET /quotes must get 200', async () => {
        const res = await request(app).get('/quotes?limit=2');
        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty('data');
    });

    it('POST /quotes most create quote', async () => {
        const res = await request(app)
            .post('/quotes')
            .send({ detail: 'Prueba', author: 'Tester' });
        expect(res.status).toBe(201);
        expect(res.body).toHaveProperty('_id');
    });
});

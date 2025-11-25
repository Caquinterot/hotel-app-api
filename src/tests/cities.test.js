import request from 'supertest';
import app from '../app.js';
import { sequelize, User } from '../models/index.js';

describe('Cities Endpoints', () => {
	let token;
	let cityId;

	beforeAll(async () => {
		await sequelize.sync({ force: true });

		// Create user for auth
		const userRes = await request(app).post('/api/users').send({
			firstName: 'Admin',
			lastName: 'User',
			email: 'admin@example.com',
			password: 'admin123',
			gender: 'male',
		});

		const loginRes = await request(app)
			.post('/api/users/login')
			.send({ email: 'admin@example.com', password: 'admin123' });
		token = loginRes.body.token;
	});

	afterAll(async () => {
		await sequelize.close();
	});

	it('GET /api/cities - Get all cities (public)', async () => {
		const res = await request(app).get('/api/cities');
		expect(res.status).toBe(200);
		expect(Array.isArray(res.body)).toBe(true);
	});

	it('POST /api/cities - Create a new city (auth required)', async () => {
		const res = await request(app)
			.post('/api/cities')
			.set('Authorization', `Bearer ${token}`)
			.send({
				name: 'Paris',
				country: 'France',
				countryId: 'FR',
			});
		expect(res.status).toBe(201);
		expect(res.body).toHaveProperty('name', 'Paris');
		cityId = res.body.id;
	});

	it('PUT /api/cities/:id - Update city (auth required)', async () => {
		const res = await request(app)
			.put(`/api/cities/${cityId}`)
			.set('Authorization', `Bearer ${token}`)
			.send({
				country: 'France Updated',
			});
		expect(res.status).toBe(200);
		expect(res.body.country).toContain('France');
	});

	it('DELETE /api/cities/:id - Delete city (auth required)', async () => {
		const res = await request(app)
			.delete(`/api/cities/${cityId}`)
			.set('Authorization', `Bearer ${token}`);
		expect(res.status).toBe(204);
	});
});

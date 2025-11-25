import request from 'supertest';
import app from '../app.js';
import { sequelize, User } from '../models/index.js';

describe('Users Endpoints', () => {
	beforeAll(async () => {
		await sequelize.sync({ force: true });
	});

	afterAll(async () => {
		await sequelize.close();
	});

	it('POST /api/users - Register a new user', async () => {
		const res = await request(app).post('/api/users').send({
			firstName: 'John',
			lastName: 'Doe',
			email: 'john@example.com',
			password: 'password123',
			gender: 'male',
		});
		expect(res.status).toBe(201);
		expect(res.body).toHaveProperty('id');
		expect(res.body).toHaveProperty('email', 'john@example.com');
	});

	it('POST /api/users/login - Login user', async () => {
		await request(app).post('/api/users').send({
			firstName: 'Jane',
			lastName: 'Doe',
			email: 'jane@example.com',
			password: 'pass123',
			gender: 'female',
		});

		const res = await request(app).post('/api/users/login').send({
			email: 'jane@example.com',
			password: 'pass123',
		});
		expect(res.status).toBe(200);
		expect(res.body).toHaveProperty('token');
	});

	it('GET /api/users - Get all users (requires auth)', async () => {
		const loginRes = await request(app).post('/api/users/login').send({
			email: 'jane@example.com',
			password: 'pass123',
		});

		const token = loginRes.body.token;

		const res = await request(app)
			.get('/api/users')
			.set('Authorization', `Bearer ${token}`);
		expect(res.status).toBe(200);
		expect(Array.isArray(res.body)).toBe(true);
	});

	it('GET /api/users without token - should fail', async () => {
		const res = await request(app).get('/api/users');
		expect(res.status).toBe(401);
	});
});

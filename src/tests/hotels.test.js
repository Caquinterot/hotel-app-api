import request from 'supertest';
import app from '../app.js';
import { sequelize, User, City, Hotel, Review } from '../models/index.js';

describe('Hotels Endpoints', () => {
	let token;
	let cityId;
	let hotelId;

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

		// Create city
		const cityRes = await request(app)
			.post('/api/cities')
			.set('Authorization', `Bearer ${token}`)
			.send({
				name: 'Mexico City',
				country: 'Mexico',
				countryId: 'MX',
			});
		cityId = cityRes.body.id;
	});

	afterAll(async () => {
		await sequelize.close();
	});

	it('POST /api/hotels - Create a new hotel (auth required)', async () => {
		const res = await request(app)
			.post('/api/hotels')
			.set('Authorization', `Bearer ${token}`)
			.send({
				name: 'Hilton Resort',
				description: 'Luxury resort',
				price: 250,
				address: '123 Main St',
				lat: 19.4326,
				lon: -99.1332,
				cityId: cityId,
			});
		expect(res.status).toBe(201);
		expect(res.body).toHaveProperty('name', 'Hilton Resort');
		hotelId = res.body.id;
	});

	it('GET /api/hotels - List all hotels with average rating', async () => {
		const res = await request(app).get('/api/hotels');
		expect(res.status).toBe(200);
		expect(Array.isArray(res.body)).toBe(true);
		expect(res.body[0]).toHaveProperty('average');
	});

	it('GET /api/hotels?cityId=X - Filter hotels by city', async () => {
		const res = await request(app).get(`/api/hotels?cityId=${cityId}`);
		expect(res.status).toBe(200);
		expect(res.body.length).toBeGreaterThan(0);
	});

	it('GET /api/hotels/:id - Get hotel by id', async () => {
		const res = await request(app).get(`/api/hotels/${hotelId}`);
		expect(res.status).toBe(200);
		expect(res.body).toHaveProperty('id', hotelId);
		expect(res.body).toHaveProperty('average');
	});

	it('PUT /api/hotels/:id - Update hotel (auth required)', async () => {
		const res = await request(app)
			.put(`/api/hotels/${hotelId}`)
			.set('Authorization', `Bearer ${token}`)
			.send({ price: 300 });
		expect(res.status).toBe(200);
		expect(res.body.price).toBe(300);
	});

	it('DELETE /api/hotels/:id - Delete hotel (auth required)', async () => {
		const res = await request(app)
			.delete(`/api/hotels/${hotelId}`)
			.set('Authorization', `Bearer ${token}`);
		expect(res.status).toBe(204);
	});
});

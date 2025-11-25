import request from 'supertest';
import app from '../app.js';
import { sequelize, User, Hotel, City } from '../models/index.js';

describe('Reviews Endpoints', () => {
	let token;
	let userId;
	let hotelId;
	let reviewId;

	beforeAll(async () => {
		await sequelize.sync({ force: true });

		// Create user
		const userRes = await request(app).post('/api/users').send({
			firstName: 'Reviewer',
			lastName: 'User',
			email: 'reviewer@example.com',
			password: 'reviewer123',
			gender: 'female',
		});
		userId = userRes.body.id;

		const loginRes = await request(app)
			.post('/api/users/login')
			.send({ email: 'reviewer@example.com', password: 'reviewer123' });
		token = loginRes.body.token;

		// Create city and hotel
		const cityRes = await request(app)
			.post('/api/cities')
			.set('Authorization', `Bearer ${token}`)
			.send({
				name: 'Barcelona',
				country: 'Spain',
				countryId: 'ES',
			});

		const hotelRes = await request(app)
			.post('/api/hotels')
			.set('Authorization', `Bearer ${token}`)
			.send({
				name: 'Barcelona Luxury',
				description: 'Beautiful hotel',
				price: 200,
				address: 'Paseo de Gracia',
				lat: 41.3851,
				lon: 2.1734,
				cityId: cityRes.body.id,
			});
		hotelId = hotelRes.body.id;
	});

	afterAll(async () => {
		await sequelize.close();
	});

	it('POST /api/reviews - Create a new review (auth required)', async () => {
		const res = await request(app)
			.post('/api/reviews')
			.set('Authorization', `Bearer ${token}`)
			.send({
				rating: 5,
				comment: 'Excellent hotel!',
				hotelId: hotelId,
			});
		expect(res.status).toBe(201);
		expect(res.body).toHaveProperty('userId', userId);
		expect(res.body).toHaveProperty('rating', 5);
		reviewId = res.body.id;
	});

	it('GET /api/reviews - Get all reviews', async () => {
		const res = await request(app).get('/api/reviews');
		expect(res.status).toBe(200);
		expect(Array.isArray(res.body)).toBe(true);
	});

	it('GET /api/reviews?hotelId=X - Filter reviews by hotel', async () => {
		const res = await request(app).get(`/api/reviews?hotelId=${hotelId}`);
		expect(res.status).toBe(200);
		expect(res.body.length).toBeGreaterThan(0);
	});

	it('GET /api/reviews?hotelId=X&offset=0&perPage=5 - Test pagination', async () => {
		const res = await request(app).get(
			`/api/reviews?hotelId=${hotelId}&offset=0&perPage=5`,
		);
		expect(res.status).toBe(200);
		expect(res.body.length).toBeLessThanOrEqual(5);
	});

	it('PUT /api/reviews/:id - Update review rating and comment', async () => {
		const res = await request(app)
			.put(`/api/reviews/${reviewId}`)
			.set('Authorization', `Bearer ${token}`)
			.send({
				rating: 4,
				comment: 'Very good hotel',
			});
		expect(res.status).toBe(200);
		expect(res.body.rating).toBe(4);
	});

	it('DELETE /api/reviews/:id - Delete review', async () => {
		const res = await request(app)
			.delete(`/api/reviews/${reviewId}`)
			.set('Authorization', `Bearer ${token}`);
		expect(res.status).toBe(204);
	});
});

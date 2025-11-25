import request from 'supertest';
import app from '../app.js';
import { sequelize, User, Hotel, City } from '../models/index.js';

describe('Bookings Endpoints', () => {
	let token;
	let userId;
	let hotelId;
	let bookingId;

	beforeAll(async () => {
		await sequelize.sync({ force: true });

		// Create user
		const userRes = await request(app).post('/api/users').send({
			firstName: 'Guest',
			lastName: 'User',
			email: 'guest@example.com',
			password: 'guest123',
			gender: 'male',
		});
		userId = userRes.body.id;

		const loginRes = await request(app)
			.post('/api/users/login')
			.send({ email: 'guest@example.com', password: 'guest123' });
		token = loginRes.body.token;

		// Create city and hotel
		const cityRes = await request(app)
			.post('/api/cities')
			.set('Authorization', `Bearer ${token}`)
			.send({
				name: 'New York',
				country: 'USA',
				countryId: 'US',
			});

		const hotelRes = await request(app)
			.post('/api/hotels')
			.set('Authorization', `Bearer ${token}`)
			.send({
				name: 'Plaza Hotel',
				description: 'Iconic hotel',
				price: 350,
				address: '5th Ave',
				lat: 40.7581,
				lon: -73.9855,
				cityId: cityRes.body.id,
			});
		hotelId = hotelRes.body.id;
	});

	afterAll(async () => {
		await sequelize.close();
	});

	it('POST /api/bookings - Create a new booking (auth required)', async () => {
		const res = await request(app)
			.post('/api/bookings')
			.set('Authorization', `Bearer ${token}`)
			.send({
				checkIn: '2025-12-01',
				checkOut: '2025-12-05',
				hotelId: hotelId,
			});
		expect(res.status).toBe(201);
		expect(res.body).toHaveProperty('userId', userId);
		bookingId = res.body.id;
	});

	it('GET /api/bookings - Get bookings for logged user', async () => {
		const res = await request(app)
			.get('/api/bookings')
			.set('Authorization', `Bearer ${token}`);
		expect(res.status).toBe(200);
		expect(Array.isArray(res.body)).toBe(true);
		expect(res.body.length).toBeGreaterThan(0);
	});

	it('PUT /api/bookings/:id - Update booking dates', async () => {
		const res = await request(app)
			.put(`/api/bookings/${bookingId}`)
			.set('Authorization', `Bearer ${token}`)
			.send({
				checkIn: '2025-12-02',
				checkOut: '2025-12-06',
			});
		expect(res.status).toBe(200);
		expect(res.body.checkIn).toContain('2025-12-02');
	});

	it('DELETE /api/bookings/:id - Delete booking', async () => {
		const res = await request(app)
			.delete(`/api/bookings/${bookingId}`)
			.set('Authorization', `Bearer ${token}`);
		expect(res.status).toBe(204);
	});
});

# Hotel App Backend

Backend para una aplicación de hoteles con endpoints para usuarios, ciudades, hoteles, reservas y reseñas.

## Características

- ✅ Autenticación con JWT
- ✅ 25 endpoints (usuarios, ciudades, hoteles, reservas, reseñas, imágenes)
- ✅ Filtrado de hoteles por ciudad y nombre
- ✅ Cálculo de promedio de ratings por hotel
- ✅ Paginación en reviews
- ✅ Tests con Jest y Supertest
- ✅ ORM: Sequelize con PostgreSQL

## Instalación

### Requisitos previos
- Node.js v18+
- PostgreSQL instalado y corriendo

### Pasos

1. **Clonar o descargar el proyecto**
```bash
cd Hotel_app
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
Copiar `.env.example` a `.env` y actualizar los valores:
```bash
cp .env.example .env
```

Editar `.env`:
```
DATABASE_URL=postgresql://usuario:contraseña@localhost:5432/hotel_db
JWT_SECRET=tu_secreto_muy_seguro
NODE_ENV=development
PORT=5000
```

4. **Crear la base de datos en PostgreSQL**
```sql
CREATE DATABASE hotel_db;
```

5. **Ejecutar el servidor en modo desarrollo**
```bash
npm run dev
```

El servidor escuchará en `http://localhost:5000`

## Endpoints

### Usuarios (Users)
| Método | Ruta | Autenticación | Descripción |
|--------|------|---|---|
| POST | `/api/users` | No | Registrar nuevo usuario |
| POST | `/api/users/login` | No | Login y obtener token JWT |
| GET | `/api/users` | Sí | Obtener todos los usuarios |
| PUT | `/api/users/:id` | Sí | Actualizar usuario |
| DELETE | `/api/users/:id` | Sí | Eliminar usuario |

### Ciudades (Cities)
| Método | Ruta | Autenticación | Descripción |
|--------|------|---|---|
| GET | `/api/cities` | No | Obtener todas las ciudades |
| POST | `/api/cities` | Sí | Crear nueva ciudad |
| PUT | `/api/cities/:id` | Sí | Actualizar ciudad |
| DELETE | `/api/cities/:id` | Sí | Eliminar ciudad |

### Hoteles (Hotels)
| Método | Ruta | Autenticación | Descripción |
|--------|------|---|---|
| GET | `/api/hotels` | No | Obtener hoteles (con filtros opcionales y average rating) |
| GET | `/api/hotels/:id` | No | Obtener hotel específico con average |
| POST | `/api/hotels` | Sí | Crear nuevo hotel |
| PUT | `/api/hotels/:id` | Sí | Actualizar hotel |
| DELETE | `/api/hotels/:id` | Sí | Eliminar hotel |

**Queries para filtrado:**
- `/api/hotels?cityId=1` - Filtrar por ciudad
- `/api/hotels?name=Hilton` - Filtrar por nombre
- `/api/hotels?cityId=1&name=Four%20Seasons` - Combinar filtros

### Reservas (Bookings)
| Método | Ruta | Autenticación | Descripción |
|--------|------|---|---|
| GET | `/api/bookings` | Sí | Obtener reservas del usuario logueado |
| POST | `/api/bookings` | Sí | Crear reserva (userId automático) |
| PUT | `/api/bookings/:id` | Sí | Actualizar checkIn/checkOut |
| DELETE | `/api/bookings/:id` | Sí | Eliminar reserva |

### Reseñas (Reviews)
| Método | Ruta | Autenticación | Descripción |
|--------|------|---|---|
| GET | `/api/reviews` | No | Obtener reviews con paginación |
| POST | `/api/reviews` | Sí | Crear review (userId automático) |
| PUT | `/api/reviews/:id` | Sí | Actualizar rating/comment |
| DELETE | `/api/reviews/:id` | Sí | Eliminar review |

**Queries para reviews:**
- `/api/reviews?hotelId=1` - Filtrar por hotel
- `/api/reviews?offset=0&perPage=10` - Paginación

### Imágenes (Images)
| Método | Ruta | Autenticación | Descripción |
|--------|------|---|---|
| GET | `/api/images` | Sí | Obtener todas las imágenes |
| POST | `/api/images` | Sí | Subir imagen |
| DELETE | `/api/images/:id` | Sí | Eliminar imagen |

## Modelos de Datos

### User
```json
{
  "id": 1,
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "password": "hashed",
  "gender": "string"
}
```

### City
```json
{
  "id": 1,
  "name": "string",
  "country": "string",
  "countryId": "MX"
}
```

### Hotel
```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "price": 250.50,
  "address": "string",
  "lat": 19.4326,
  "lon": -99.1332,
  "cityId": 1,
  "average": 4.5
}
```

### Booking
```json
{
  "id": 1,
  "checkIn": "2025-12-01",
  "checkOut": "2025-12-05",
  "userId": 1,
  "hotelId": 1
}
```

### Review
```json
{
  "id": 1,
  "rating": 5,
  "comment": "string",
  "userId": 1,
  "hotelId": 1
}
```

## Ejemplo de uso

### 1. Registrar usuario
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123",
    "gender": "male"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

Respuesta:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. Obtener hoteles con filtros
```bash
curl http://localhost:5000/api/hotels?cityId=1&name=Hilton
```

### 4. Crear reserva (con token)
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN_AQUI" \
  -d '{
    "checkIn": "2025-12-01",
    "checkOut": "2025-12-05",
    "hotelId": 1
  }'
```

## Tests

Ejecutar tests:
```bash
npm test
```

Los tests cubren:
- Endpoints de usuarios (registro, login, listado)
- Endpoints de hoteles (CRUD, filtrado, average rating)
- Endpoints de reservas (CRUD, usuario logueado)
- Endpoints de ciudades (CRUD)
- Endpoints de reviews (CRUD, paginación, filtrado)

## Estructura del proyecto

```
Hotel_app/
├── src/
│   ├── app.js                 # Configuración de Express
│   ├── server.js              # Punto de entrada
│   ├── controllers/           # Lógica de negocio
│   │   ├── users.controller.js
│   │   ├── cities.controller.js
│   │   ├── hotels.controller.js
│   │   ├── bookings.controller.js
│   │   ├── reviews.controller.js
│   │   └── images.controller.js
│   ├── routes/                # Definición de rutas
│   │   ├── index.js
│   │   ├── users.routes.js
│   │   ├── cities.routes.js
│   │   ├── hotels.routes.js
│   │   ├── bookings.routes.js
│   │   ├── reviews.routes.js
│   │   └── images.routes.js
│   ├── models/                # Modelos Sequelize
│   │   ├── index.js
│   │   ├── user.model.js
│   │   ├── city.model.js
│   │   ├── hotel.model.js
│   │   ├── booking.model.js
│   │   ├── review.model.js
│   │   └── image.model.js
│   ├── middlewares/           # Middlewares
│   │   ├── auth.js
│   │   └── errorHandler.js
│   └── db/
│       └── connecdb.js        # Conexión a BD
├── __tests__/                 # Tests automatizados
├── .env.example               # Variables de ejemplo
├── package.json
├── jest.config.js
└── README.md
```

## Notas importantes

- Las contraseñas se almacenan hasheadas con bcryptjs
- Los tokens JWT expiran en 7 días
- El campo `average` en hoteles se calcula dinámicamente a partir de las reviews
- En reservas y reviews, el `userId` se asigna automáticamente del usuario logueado
- No se permiten cambios en `userId` y `hotelId` en PUT de reservas/reviews
- La paginación en reviews usa `offset` y `perPage`

## Tecnologías

- **Node.js** + **Express**: Framework web
- **Sequelize**: ORM para PostgreSQL
- **PostgreSQL**: Base de datos
- **bcryptjs**: Hash de contraseñas
- **jsonwebtoken**: Autenticación JWT
- **Jest + Supertest**: Testing
- **cors**: Control de acceso origen cruzado
- **express-async-errors**: Manejo de errores en async/await

## Autor

Proyecto académico - Academlo


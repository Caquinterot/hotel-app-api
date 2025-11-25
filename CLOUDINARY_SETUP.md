# Cloudinary + Multer Integration - Hotel App

## Instalación de Cloudinary

Cloudinary y Multer ya están instalados en `package.json`.

## Configuración

### 1. Crear cuenta en Cloudinary

1. Ve a [cloudinary.com](https://cloudinary.com)
2. Crea una cuenta gratuita
3. Ve al dashboard y obtén:
   - **Cloud Name**
   - **API Key**
   - **API Secret**

### 2. Actualizar variables de entorno

Actualiza tu archivo `.env` con tus credenciales:

```env
CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret
```

## Estructura de archivos

```
src/
├── config/
│   └── cloudinary.js           # Configuración de Cloudinary
├── middlewares/
│   └── upload.js               # Middleware Multer
├── utils/
│   └── normalizePublicIdFromUrl.js  # Función para normalizar IDs
├── models/
│   └── image.model.js          # Modelo con publicId
├── controllers/
│   └── images.controller.js    # Controlador con uploadImage
└── routes/
    └── images.routes.js        # Ruta POST /upload
```

## API Endpoints para Imágenes

### 1. Subir imagen a Cloudinary

**POST** `/api/images/upload`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Body (form-data):**
- `image`: archivo de imagen (máximo 5MB, solo image/*)
- `hotelId`: ID del hotel (número)

**Ejemplo con cURL:**
```bash
curl -X POST http://localhost:5000/api/images/upload \
  -H "Authorization: Bearer {token}" \
  -F "image=@ruta/a/imagen.jpg" \
  -F "hotelId=1"
```

**Respuesta exitosa (201):**
```json
{
  "id": 1,
  "url": "https://res.cloudinary.com/..../image_hash.jpg",
  "publicId": "hotel_images/image_hash",
  "hotelId": 1
}
```

### 2. Obtener todas las imágenes

**GET** `/api/images`

**Headers:**
```
Authorization: Bearer {token}
```

**Respuesta:**
```json
[
  {
    "id": 1,
    "url": "https://res.cloudinary.com/..../image.jpg",
    "publicId": "hotel_images/image_hash",
    "hotelId": 1,
    "Hotel": {
      "id": 1,
      "name": "Hilton Mexico"
    }
  }
]
```

### 3. Crear imagen con URL manual (sin Multer)

**POST** `/api/images`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Body:**
```json
{
  "url": "https://ejemplo.com/imagen.jpg",
  "hotelId": 1
}
```

**Respuesta (201):**
```json
{
  "id": 2,
  "url": "https://ejemplo.com/imagen.jpg",
  "hotelId": 1
}
```

### 4. Eliminar imagen (de Cloudinary y BD)

**DELETE** `/api/images/{id}`

**Headers:**
```
Authorization: Bearer {token}
```

**Respuesta:** 204 No Content

## Validaciones

- Solo archivos de imagen (image/*)
- Tamaño máximo: 5MB
- Requerido: token JWT y hotelId
- Carpeta en Cloudinary: `hotel_images/`

## Ejemplo en Postman

### 1. Login
```
POST http://localhost:5000/api/users/login
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "password123"
}
```

Guardar token de la respuesta como variable: `{{token}}`

### 2. Subir imagen
```
POST http://localhost:5000/api/images/upload
Authorization: Bearer {{token}}
Content-Type: multipart/form-data

Form Data:
  image: [seleccionar archivo]
  hotelId: 1
```

### 3. Obtener imágenes
```
GET http://localhost:5000/api/images
Authorization: Bearer {{token}}
```

### 4. Eliminar imagen
```
DELETE http://localhost:5000/api/images/1
Authorization: Bearer {{token}}
```

## Características

✅ Upload de imágenes a Cloudinary  
✅ Almacenamiento de metadata en PostgreSQL  
✅ Extracción automática de publicId  
✅ Borrado automático de Cloudinary al eliminar de BD  
✅ Validación de tipo y tamaño de archivo  
✅ Manejo de errores en capas  

## Notas importantes

- Las imágenes se guardan en la carpeta `hotel_images` en Cloudinary
- El `publicId` se genera automáticamente desde la URL
- Si falla la eliminación en Cloudinary, se continúa borrando de BD (seguridad)
- Los tokens JWT expiran en 7 días


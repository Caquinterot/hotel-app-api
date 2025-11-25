# 📸 Cloudinary + Multer - Guía de uso rápido

## ✅ Lo que se hizo

Se integró **Cloudinary + Multer SOLO para imágenes**, sin modificar el resto del backend:

### Archivos creados/modificados:
```
✅ src/config/cloudinary.js              [NUEVO] - Config de Cloudinary
✅ src/middlewares/upload.js             [NUEVO] - Middleware Multer
✅ src/utils/normalizePublicIdFromUrl.js [EXISTENTE] - Normalizador de IDs
✅ src/models/image.model.js             [MODIFICADO] - Agregado: publicId
✅ src/controllers/images.controller.js  [MODIFICADO] - Agregado: uploadImage
✅ src/routes/images.routes.js           [MODIFICADO] - Agregado: POST /upload
✅ .env                                  [ACTUALIZADO] - Variables Cloudinary
```

## 🚀 Pasos para hacer funcionar

### 1️⃣ Instalar Cloudinary (si no está)
```bash
npm install cloudinary multer
```
✅ **Ya instalados** en tu package.json

### 2️⃣ Crear cuenta en Cloudinary
1. Ve a https://cloudinary.com
2. Regístrate (gratis)
3. Ve a tu **Dashboard**
4. Copia:
   - 📄 **Cloud Name**: Campo grande en dashboard
   - 🔑 **API Key**: Bajo "API Keys"
   - 🔐 **API Secret**: En "API Keys" (solo lectura)

### 3️⃣ Actualizar .env
Reemplaza en tu archivo `.env`:
```env
CLOUDINARY_CLOUD_NAME=tu_cloud_name_aqui
CLOUDINARY_API_KEY=tu_api_key_aqui
CLOUDINARY_API_SECRET=tu_api_secret_aqui
```

### 4️⃣ Reiniciar servidor
```bash
npm run dev
```

## 🧪 Testear en Postman

### Opción 1: Importar colección
1. Abre Postman
2. Click en "Import"
3. Selecciona: `postman_cloudinary_collection.json`
4. Se importarán todos los endpoints listos

### Opción 2: Manual

**Step 1: Login**
```
POST http://localhost:5000/api/users/login
Content-Type: application/json

{
  "email": "admin.images@example.com",
  "password": "cloudinary123"
}
```
Copia el `token` de la respuesta

**Step 2: Crear hotel**
```
POST http://localhost:5000/api/cities
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Cancún",
  "country": "México",
  "countryId": "MX"
}
```
Guarda el `cityId` (probablemente 1)

```
POST http://localhost:5000/api/hotels
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Paradiso Resort",
  "description": "Resort de playa",
  "price": 299.99,
  "address": "Avenida Kukulkán",
  "lat": 21.0277,
  "lon": -87.3273,
  "cityId": 1
}
```
Guarda el `hotelId` (probablemente 1)

**Step 3: Subir imagen** ⭐
```
POST http://localhost:5000/api/images/upload
Authorization: Bearer {token}
Content-Type: multipart/form-data

Form Data:
  image: [Selecciona archivo JPG/PNG]
  hotelId: 1
```

En Postman:
1. Click en "Body"
2. Click en "form-data"
3. Primera fila: key="image", tipo="File", click en "Select Files"
4. Segunda fila: key="hotelId", value="1"
5. Click "Send"

**Respuesta esperada:**
```json
{
  "id": 1,
  "url": "https://res.cloudinary.com/xxxxx/image/upload/v123456/hotel_images/xyz.jpg",
  "publicId": "hotel_images/xyz",
  "hotelId": 1
}
```

**Step 4: Obtener imágenes**
```
GET http://localhost:5000/api/images
Authorization: Bearer {token}
```

**Step 5: Eliminar imagen** 🗑️
```
DELETE http://localhost:5000/api/images/1
Authorization: Bearer {token}
```
Borra automáticamente de Cloudinary + PostgreSQL

## 📋 Endpoints de imágenes

| Método | Ruta | Auth | Descripción |
|--------|------|------|---|
| GET | `/api/images` | ✅ | Obtener todas |
| POST | `/api/images` | ✅ | Crear con URL manual |
| **POST** | **`/api/images/upload`** | ✅ | **Subir archivo (Cloudinary)** |
| DELETE | `/api/images/:id` | ✅ | Eliminar |

## 🔧 Validaciones

- ✅ Solo imágenes: `image/jpeg`, `image/png`, `image/webp`, etc.
- ✅ Tamaño máximo: **5MB**
- ✅ Carpeta en Cloudinary: `hotel_images/`
- ✅ Se requiere: JWT token + hotelId
- ✅ Almacena: URL segura + publicId en PostgreSQL

## 📂 Estructura

```
POST /api/images/upload
  ↓
[auth middleware] → verifica token
  ↓
[multer] → valida archivo (imagen, 5MB)
  ↓
[uploadImage controller]
  ├─ cloudinary.uploader.upload_stream() → sube a Cloudinary
  ├─ normalizePublicIdFromUrl() → extrae publicId
  └─ Image.create() → guarda en PostgreSQL
  ↓
Respuesta: { url, publicId, hotelId }
```

## ❌ Errores comunes

| Error | Solución |
|-------|----------|
| 401 Unauthorized | Token JWT inválido o expirado |
| 400 No file provided | No seleccionaste archivo en Postman |
| 400 Only image files | Archivo no es imagen (jpg, png, etc) |
| 413 File too large | Archivo > 5MB |
| 500 Error uploading | Verifica credenciales Cloudinary en .env |
| CLOUDINARY_CLOUD_NAME undefined | Falta actualizar .env con valores reales |

## ✨ Características

- ✅ Upload directo a memoria (no crea archivos temporales)
- ✅ Validación de tipo MIME
- ✅ Borrado automático de Cloudinary al eliminar de BD
- ✅ Extracción inteligente de publicId desde URL
- ✅ Manejo de errores en 3 capas (multer, cloudinary, db)
- ✅ Solo modifica carpeta de imágenes, resto del código intacto

## 🎯 Resumen

**Antes:** Guardabas URLs manualmente  
**Ahora:** 
1. Subes archivo → Cloudinary lo almacena
2. BD guarda URL + publicId
3. Eliminas → Se borra automáticamente de Cloudinary + BD

**Todo automático, integrado, y sin tocar el resto del backend.** ✅


# 📸 Integración Cloudinary + Multer - COMPLETADA

## ✅ Estado: TODO IMPLEMENTADO

Cloudinary + Multer se integró **ÚNICAMENTE en la sección de imágenes**, sin modificar ninguna otra funcionalidad del backend.

---

## 📁 Archivos creados

### 1. `src/config/cloudinary.js` ✅
```javascript
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

export default cloudinary;
```
- Configura Cloudinary con variables de entorno
- Exporta instancia global

---

### 2. `src/middlewares/upload.js` ✅
```javascript
import multer from 'multer';

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Solo se permiten archivos de imagen'));
    }
  }
});

export default upload;
```
- Almacenamiento en memoria (sin archivos temporales)
- Máximo 5MB
- Solo acepta imágenes (image/*)

---

### 3. `src/utils/normalizePublicIdFromUrl.js` ✅
```javascript
export const normalizePublicIdFromUrl = (value) => {
  // Extrae publicId de URLs de Cloudinary
  // Maneja versiones, transformaciones y parámetros
};
```
- Función exacta según especificación
- Normaliza IDs de cualquier URL de Cloudinary

---

## 📝 Archivos modificados

### 4. `src/models/image.model.js` ✅
**Cambio:**
```javascript
// ANTES
url: { type: DataTypes.STRING, allowNull: false },

// DESPUÉS
url: { type: DataTypes.STRING, allowNull: false },
publicId: { type: DataTypes.STRING, allowNull: false },
```
- Agregado campo `publicId` para guardar ID de Cloudinary
- Necesario para borrar imágenes de Cloudinary

---

### 5. `src/controllers/images.controller.js` ✅
**Cambios:**
- ✅ `listImages()` - mantiene funcionalidad
- ✅ `createImage()` - mantiene funcionalidad
- ✅ `uploadImage()` - **NUEVO** - sube a Cloudinary
- ✅ `deleteImage()` - **MODIFICADO** - borra de Cloudinary + DB

**Nueva función uploadImage:**
```javascript
export const uploadImage = async (req, res) => {
  // 1. Valida req.file y hotelId
  // 2. Sube a Cloudinary con cloudinary.uploader.upload_stream()
  // 3. Extrae publicId con normalizePublicIdFromUrl()
  // 4. Guarda url (secure_url) y publicId en DB
  // 5. Retorna: { id, url, publicId, hotelId }
};
```

**Función deleteImage mejorada:**
```javascript
export const deleteImage = async (req, res) => {
  // 1. Busca imagen en DB
  // 2. ELIMINA de Cloudinary usando publicId
  // 3. ELIMINA de PostgreSQL
  // 4. Responde 204
};
```

---

### 6. `src/routes/images.routes.js` ✅
**Cambio:**
```javascript
// ANTES
router.get('/', auth, imagesCtrl.listImages);
router.post('/', auth, imagesCtrl.createImage);
router.delete('/:id', auth, imagesCtrl.deleteImage);

// DESPUÉS
router.get('/', auth, imagesCtrl.listImages);
router.post('/', auth, imagesCtrl.createImage);
router.post('/upload', auth, upload.single('image'), imagesCtrl.uploadImage); // NUEVO
router.delete('/:id', auth, imagesCtrl.deleteImage);
```
- Agregada ruta `POST /api/images/upload`
- Con middleware `upload.single('image')` para procesar archivo
- Llama a `uploadImage` controller

---

### 7. `.env` ✅
**Agregado:**
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## 🔄 Flujo de Upload

```
POST /api/images/upload
    ↓
[auth middleware]
    ↓ verifica JWT token
[multer middleware]
    ↓ valida archivo
    ├─ Es imagen? ✅
    ├─ < 5MB? ✅
    └─ Está en req.file ✅
[uploadImage controller]
    ↓
cloudinary.uploader.upload_stream()
    ↓
normalizePublicIdFromUrl(url)
    ↓
Image.create({ url, publicId, hotelId })
    ↓
res.status(201).json({
  id: 1,
  url: "https://res.cloudinary.com/...",
  publicId: "hotel_images/xyz",
  hotelId: 1
})
```

---

## 🧪 Endpoints disponibles

### Antes (sin Cloudinary)
```
POST /api/images
- Crear con URL manual

GET /api/images
- Obtener todas

DELETE /api/images/:id
- Eliminar de DB
```

### Ahora (con Cloudinary)
```
POST /api/images/upload ⭐ NUEVO
- Sube archivo a Cloudinary
- Guarda en DB

POST /api/images
- Crear con URL manual (mantiene compatibilidad)

GET /api/images
- Obtener todas

DELETE /api/images/:id
- Elimina de Cloudinary + DB ⭐ MEJORADO
```

---

## 📦 Dependencias verificadas

```json
{
  "cloudinary": "^2.8.0",  ✅ Instalado
  "multer": "2.0.2"        ✅ Instalado
}
```

---

## 📚 Documentación incluida

1. **`CLOUDINARY_SETUP.md`** - Guía detallada de configuración
2. **`CLOUDINARY_QUICK_START.md`** - Guía rápida de uso
3. **`postman_cloudinary_collection.json`** - Colección lista para importar
4. **`verify_cloudinary.sh`** - Script para verificar integración

---

## ✨ Lo que NO cambió

✅ Usuarios, login, autenticación  
✅ Ciudades (CRUD)  
✅ Hoteles (CRUD, filtrado, average)  
✅ Reservas (CRUD, usuario logueado)  
✅ Reseñas (CRUD, paginación)  
✅ Middleware auth.js  
✅ Middleware errorHandler.js  
✅ Base de datos (excepto nuevo campo publicId en Image)  

---

## 🚀 Pasos para usar

### 1. Crear cuenta Cloudinary
- Ve a https://cloudinary.com
- Obtén Cloud Name, API Key, API Secret

### 2. Actualizar .env
```env
CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret
```

### 3. Reiniciar servidor
```bash
npm run dev
```

### 4. Testear en Postman
```
POST http://localhost:5000/api/images/upload
Authorization: Bearer {token}
Content-Type: multipart/form-data

Form:
  image: [archivo]
  hotelId: 1
```

---

## 🎯 Funcionalidades

✅ Upload de imágenes directamente a Cloudinary  
✅ Almacenamiento de metadata en PostgreSQL  
✅ Extracción automática de publicId  
✅ Borrado automático en Cloudinary al eliminar  
✅ Validación de tipo MIME (solo imágenes)  
✅ Validación de tamaño (máximo 5MB)  
✅ Manejo de errores en 3 capas  
✅ No crea archivos temporales (memoria)  
✅ Compatible con rest del backend  

---

## ⚠️ Importante

- Las credenciales de Cloudinary son **confidenciales** - nunca las guardes en git
- Usa `.env` y asegúrate que `.gitignore` incluya `.env`
- Los tokens JWT expiran en 7 días
- Las imágenes se guardan en carpeta `hotel_images/` en Cloudinary

---

## 📞 Soporte

Si encuentras errores, verifica:

1. ✅ Credenciales Cloudinary en `.env` (correctas)
2. ✅ Archivo es imagen (jpg, png, webp, gif)
3. ✅ Archivo < 5MB
4. ✅ Token JWT válido
5. ✅ hotelId existe en BD
6. ✅ `npm install` se ejecutó correctamente

---

**Integración completada el 20/11/2025** ✅


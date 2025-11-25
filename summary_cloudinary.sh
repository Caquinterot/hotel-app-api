#!/bin/bash

# Colores
BOLD='\033[1m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

clear

echo -e "${BOLD}${BLUE}"
cat << "EOF"
   _____ _                 _ _                  _       
  / ____| |               | (_)                (_)      
 | |    | | ___  _   _ __| |_ _ __   __ _ _ __ _ _   _ 
 | |    | |/ _ \| | | |  __| | | '_ \ / _` | '__| | | |
 | |____| | (_) | |_| | |  | | | | | | (_| | |  | | |_|
  \_____|_|\___/ \__,_|_|  |_|_|_| |_|\__,_|_|  |_|\__, |
                                                    __/ |
                                                   |___/ 
        + Multer: Hotel App Backend Integration
EOF

echo -e "${NC}"
echo -e "${BOLD}${GREEN}✅ INTEGRACIÓN COMPLETADA${NC}"
echo ""

echo -e "${BOLD}📁 ESTRUCTURA DE ARCHIVOS${NC}\n"

cat << "EOF"
Hotel_app/
├── src/
│   ├── config/
│   │   └── cloudinary.js           ✨ NUEVO
│   ├── middlewares/
│   │   ├── upload.js               ✨ NUEVO
│   │   └── ...
│   ├── utils/
│   │   └── normalizePublicIdFromUrl.js
│   ├── models/
│   │   └── image.model.js          🔧 MODIFICADO (+publicId)
│   ├── controllers/
│   │   └── images.controller.js    🔧 MODIFICADO (+uploadImage)
│   └── routes/
│       └── images.routes.js        🔧 MODIFICADO (+POST /upload)
├── .env                            🔧 ACTUALIZADO
├── CLOUDINARY_SETUP.md             ✨ NUEVO
├── CLOUDINARY_QUICK_START.md       ✨ NUEVO
├── CLOUDINARY_INTEGRATION_SUMMARY.md ✨ NUEVO
├── postman_cloudinary_collection.json ✨ NUEVO
└── examples_curl.sh                ✨ NUEVO
EOF

echo ""
echo -e "${BOLD}${GREEN}🎯 ENDPOINTS FINALES${NC}\n"

cat << "EOF"
GET    /api/images                  - Obtener todas
POST   /api/images                  - Crear con URL manual
POST   /api/images/upload    ⭐ NEW - Subir archivo a Cloudinary
DELETE /api/images/:id               - Eliminar (+ Cloudinary)
EOF

echo ""
echo ""
echo -e "${BOLD}${BLUE}🚀 PRÓXIMOS PASOS${NC}\n"

cat << "EOF"
1️⃣  Crear cuenta en Cloudinary
    └─ https://cloudinary.com

2️⃣  Obtener credenciales
    ├─ Cloud Name
    ├─ API Key
    └─ API Secret

3️⃣  Actualizar .env
    ├─ CLOUDINARY_CLOUD_NAME
    ├─ CLOUDINARY_API_KEY
    └─ CLOUDINARY_API_SECRET

4️⃣  Reiniciar servidor
    └─ npm run dev

5️⃣  Testear en Postman
    └─ POST /api/images/upload
EOF

echo ""
echo ""
echo -e "${BOLD}${YELLOW}📋 VALIDACIONES${NC}\n"

cat << "EOF"
✅ Solo imágenes (image/jpeg, image/png, etc)
✅ Máximo 5MB
✅ JWT token requerido
✅ hotelId requerido
✅ Almacenamiento en memoria (sin archivos temp)
✅ Borrado automático de Cloudinary al eliminar
EOF

echo ""
echo ""
echo -e "${BOLD}${GREEN}📚 DOCUMENTACIÓN${NC}\n"

cat << "EOF"
Lee estos archivos para más detalles:

1. CLOUDINARY_QUICK_START.md
   └─ Guía rápida para empezar

2. CLOUDINARY_SETUP.md
   └─ Guía detallada de configuración

3. postman_cloudinary_collection.json
   └─ Colección lista para importar en Postman

4. examples_curl.sh
   └─ Ejemplos con cURL

5. README_CLOUDINARY.md
   └─ Resumen ejecutivo
EOF

echo ""
echo ""
echo -e "${BOLD}${BLUE}💡 EJEMPLO RÁPIDO${NC}\n"

cat << "EOF"
# 1. Login
curl -X POST http://localhost:5000/api/users/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"user@example.com","password":"pass123"}'

# 2. Subir imagen
curl -X POST http://localhost:5000/api/images/upload \
  -H 'Authorization: Bearer {token}' \
  -F 'image=@/ruta/imagen.jpg' \
  -F 'hotelId=1'

Respuesta:
{
  "id": 1,
  "url": "https://res.cloudinary.com/.../imagen.jpg",
  "publicId": "hotel_images/xyz",
  "hotelId": 1
}
EOF

echo ""
echo ""
echo -e "${BOLD}${GREEN}✨ ¡LISTO PARA USAR!${NC}\n"

echo -e "   ${BOLD}npm run dev${NC}"
echo ""
echo -e "${NC}"

#!/bin/bash
# Script para verificar que la integración de Cloudinary está completa

echo "🔍 Verificando integración de Cloudinary + Multer...\n"

# Colores
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

check_file() {
  if [ -f "$1" ]; then
    echo -e "${GREEN}✅${NC} $1"
    return 0
  else
    echo -e "${RED}❌${NC} $1 - NO ENCONTRADO"
    return 1
  fi
}

check_content() {
  if grep -q "$2" "$1" 2>/dev/null; then
    echo -e "${GREEN}✅${NC} $1 contiene: '$2'"
    return 0
  else
    echo -e "${RED}❌${NC} $1 NO contiene: '$2'"
    return 1
  fi
}

echo "📁 Verificando archivos...\n"

# Config
check_file "src/config/cloudinary.js"

# Middlewares
check_file "src/middlewares/upload.js"

# Utils
check_file "src/utils/normalizePublicIdFromUrl.js"

# Models
check_file "src/models/image.model.js"

# Controllers
check_file "src/controllers/images.controller.js"

# Routes
check_file "src/routes/images.routes.js"

echo "\n📝 Verificando contenido...\n"

# Verificar imports en controllers
check_content "src/controllers/images.controller.js" "cloudinary"
check_content "src/controllers/images.controller.js" "uploadImage"

# Verificar publicId en modelo
check_content "src/models/image.model.js" "publicId"

# Verificar middleware en rutas
check_content "src/routes/images.routes.js" "upload.single"
check_content "src/routes/images.routes.js" "uploadImage"

# Verificar .env
check_content ".env" "CLOUDINARY_CLOUD_NAME"
check_content ".env" "CLOUDINARY_API_KEY"
check_content ".env" "CLOUDINARY_API_SECRET"

# Verificar package.json
check_content "package.json" "cloudinary"
check_content "package.json" "multer"

echo "\n📦 Verificando dependencias...\n"

if npm list cloudinary > /dev/null 2>&1; then
  echo -e "${GREEN}✅${NC} cloudinary instalado"
else
  echo -e "${RED}❌${NC} cloudinary NO instalado - ejecuta: npm install cloudinary"
fi

if npm list multer > /dev/null 2>&1; then
  echo -e "${GREEN}✅${NC} multer instalado"
else
  echo -e "${RED}❌${NC} multer NO instalado - ejecuta: npm install multer"
fi

echo "\n✨ Verificación completada\n"
echo "🚀 Próximos pasos:"
echo "1. Actualiza .env con tus credenciales de Cloudinary"
echo "2. Ejecuta: npm run dev"
echo "3. Abre Postman y testea POST /api/images/upload"

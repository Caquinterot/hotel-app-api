#!/bin/bash
# Ejemplos de uso con cURL para testear API de Hotel App + Cloudinary

BASE_URL="http://localhost:5000/api"

echo "🏨 Hotel App - Ejemplos con cURL"
echo "=================================="
echo ""

# Color codes
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

# ============================================================
# 1. USUARIOS
# ============================================================
echo -e "${BLUE}1. USUARIOS${NC}\n"

echo -e "${GREEN}Registrar usuario:${NC}"
echo "curl -X POST $BASE_URL/users \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{"
echo "    \"firstName\": \"Juan\","
echo "    \"lastName\": \"García\","
echo "    \"email\": \"juan@example.com\","
echo "    \"password\": \"password123\","
echo "    \"gender\": \"male\""
echo "  }'"
echo ""

echo -e "${GREEN}Login:${NC}"
echo "curl -X POST $BASE_URL/users/login \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{"
echo "    \"email\": \"juan@example.com\","
echo "    \"password\": \"password123\""
echo "  }'"
echo ""
echo "💡 Guardar token de la respuesta como: TOKEN=eyJhbc..."
echo ""

# ============================================================
# 2. CIUDADES
# ============================================================
echo -e "${BLUE}2. CIUDADES${NC}\n"

echo -e "${GREEN}Crear ciudad:${NC}"
echo "curl -X POST $BASE_URL/cities \\"
echo "  -H 'Authorization: Bearer \$TOKEN' \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{"
echo "    \"name\": \"Cancún\","
echo "    \"country\": \"México\","
echo "    \"countryId\": \"MX\""
echo "  }'"
echo ""

echo -e "${GREEN}Obtener ciudades:${NC}"
echo "curl -X GET $BASE_URL/cities"
echo ""

# ============================================================
# 3. HOTELES
# ============================================================
echo -e "${BLUE}3. HOTELES${NC}\n"

echo -e "${GREEN}Crear hotel:${NC}"
echo "curl -X POST $BASE_URL/hotels \\"
echo "  -H 'Authorization: Bearer \$TOKEN' \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{"
echo "    \"name\": \"Paradiso Beach Resort\","
echo "    \"description\": \"Resort de playa\","
echo "    \"price\": 299.99,"
echo "    \"address\": \"Avenida Kukulkán\","
echo "    \"lat\": 21.0277,"
echo "    \"lon\": -87.3273,"
echo "    \"cityId\": 1"
echo "  }'"
echo ""

echo -e "${GREEN}Obtener todos los hoteles:${NC}"
echo "curl -X GET \"$BASE_URL/hotels\""
echo ""

echo -e "${GREEN}Obtener hoteles por ciudad:${NC}"
echo "curl -X GET \"$BASE_URL/hotels?cityId=1\""
echo ""

echo -e "${GREEN}Buscar hoteles por nombre:${NC}"
echo "curl -X GET \"$BASE_URL/hotels?name=Paradiso\""
echo ""

echo -e "${GREEN}Obtener hotel específico:${NC}"
echo "curl -X GET \"$BASE_URL/hotels/1\""
echo ""

# ============================================================
# 4. IMÁGENES
# ============================================================
echo -e "${BLUE}4. IMÁGENES (Cloudinary)${NC}\n"

echo -e "${GREEN}📸 Subir imagen a Cloudinary:${NC}"
echo "curl -X POST $BASE_URL/images/upload \\"
echo "  -H 'Authorization: Bearer \$TOKEN' \\"
echo "  -F 'image=@/ruta/a/imagen.jpg' \\"
echo "  -F 'hotelId=1'"
echo ""
echo "📝 Ejemplo práctico (Linux/Mac):"
echo "curl -X POST $BASE_URL/images/upload \\"
echo "  -H 'Authorization: Bearer \$TOKEN' \\"
echo "  -F 'image=@~/Desktop/hotel.jpg' \\"
echo "  -F 'hotelId=1'"
echo ""

echo -e "${GREEN}Obtener todas las imágenes:${NC}"
echo "curl -X GET $BASE_URL/images \\"
echo "  -H 'Authorization: Bearer \$TOKEN'"
echo ""

echo -e "${GREEN}Crear imagen con URL manual:${NC}"
echo "curl -X POST $BASE_URL/images \\"
echo "  -H 'Authorization: Bearer \$TOKEN' \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{"
echo "    \"url\": \"https://images.unsplash.com/photo-xxxxx\","
echo "    \"hotelId\": 1"
echo "  }'"
echo ""

echo -e "${GREEN}Eliminar imagen:${NC}"
echo "curl -X DELETE $BASE_URL/images/1 \\"
echo "  -H 'Authorization: Bearer \$TOKEN'"
echo ""

# ============================================================
# 5. RESERVAS
# ============================================================
echo -e "${BLUE}5. RESERVAS${NC}\n"

echo -e "${GREEN}Crear reserva:${NC}"
echo "curl -X POST $BASE_URL/bookings \\"
echo "  -H 'Authorization: Bearer \$TOKEN' \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{"
echo "    \"checkIn\": \"2025-12-15\","
echo "    \"checkOut\": \"2025-12-20\","
echo "    \"hotelId\": 1"
echo "  }'"
echo ""

echo -e "${GREEN}Obtener mis reservas:${NC}"
echo "curl -X GET $BASE_URL/bookings \\"
echo "  -H 'Authorization: Bearer \$TOKEN'"
echo ""

echo -e "${GREEN}Actualizar fechas:${NC}"
echo "curl -X PUT $BASE_URL/bookings/1 \\"
echo "  -H 'Authorization: Bearer \$TOKEN' \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{"
echo "    \"checkIn\": \"2025-12-16\","
echo "    \"checkOut\": \"2025-12-21\""
echo "  }'"
echo ""

echo -e "${GREEN}Eliminar reserva:${NC}"
echo "curl -X DELETE $BASE_URL/bookings/1 \\"
echo "  -H 'Authorization: Bearer \$TOKEN'"
echo ""

# ============================================================
# 6. RESEÑAS
# ============================================================
echo -e "${BLUE}6. RESEÑAS${NC}\n"

echo -e "${GREEN}Obtener todas las reseñas:${NC}"
echo "curl -X GET \"$BASE_URL/reviews\""
echo ""

echo -e "${GREEN}Obtener reseñas de un hotel:${NC}"
echo "curl -X GET \"$BASE_URL/reviews?hotelId=1\""
echo ""

echo -e "${GREEN}Reseñas con paginación:${NC}"
echo "curl -X GET \"$BASE_URL/reviews?offset=0&perPage=5\""
echo ""

echo -e "${GREEN}Crear reseña:${NC}"
echo "curl -X POST $BASE_URL/reviews \\"
echo "  -H 'Authorization: Bearer \$TOKEN' \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{"
echo "    \"rating\": 5,"
echo "    \"comment\": \"Excelente hotel\","
echo "    \"hotelId\": 1"
echo "  }'"
echo ""

echo -e "${GREEN}Actualizar reseña:${NC}"
echo "curl -X PUT $BASE_URL/reviews/1 \\"
echo "  -H 'Authorization: Bearer \$TOKEN' \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{"
echo "    \"rating\": 4,"
echo "    \"comment\": \"Muy bueno\""
echo "  }'"
echo ""

echo -e "${GREEN}Eliminar reseña:${NC}"
echo "curl -X DELETE $BASE_URL/reviews/1 \\"
echo "  -H 'Authorization: Bearer \$TOKEN'"
echo ""

# ============================================================
# SCRIPT COMPLETAR
# ============================================================
echo -e "${BLUE}===============${NC}"
echo ""
echo "📝 Script de ejemplo completo:"
echo ""
echo "#!/bin/bash"
echo "BASE_URL=\"http://localhost:5000/api\""
echo ""
echo "# 1. Login"
echo "LOGIN=\$(curl -s -X POST \$BASE_URL/users/login -H 'Content-Type: application/json' -d '{\"email\":\"juan@example.com\",\"password\":\"password123\"}')"
echo "TOKEN=\$(echo \$LOGIN | jq -r '.token')"
echo ""
echo "# 2. Crear ciudad"
echo "CITY=\$(curl -s -X POST \$BASE_URL/cities -H \"Authorization: Bearer \$TOKEN\" -H 'Content-Type: application/json' -d '{\"name\":\"Cancún\",\"country\":\"México\",\"countryId\":\"MX\"}')"
echo "CITY_ID=\$(echo \$CITY | jq -r '.id')"
echo ""
echo "# 3. Crear hotel"
echo "HOTEL=\$(curl -s -X POST \$BASE_URL/hotels -H \"Authorization: Bearer \$TOKEN\" -H 'Content-Type: application/json' -d '{\"name\":\"Paradiso\",\"description\":\"Resort\",\"price\":299.99,\"address\":\"Kukulkán\",\"lat\":21.0277,\"lon\":-87.3273,\"cityId\":\$CITY_ID}')"
echo "HOTEL_ID=\$(echo \$HOTEL | jq -r '.id')"
echo ""
echo "# 4. Subir imagen"
echo "curl -X POST \$BASE_URL/images/upload -H \"Authorization: Bearer \$TOKEN\" -F 'image=@~/Desktop/hotel.jpg' -F \"hotelId=\$HOTEL_ID\""
echo ""


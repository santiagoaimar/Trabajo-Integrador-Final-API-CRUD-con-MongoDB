Trabajo Final - Desarrollo Web Backend (UTN) - Santiago Aimar.

API REST hecha con TypeScript, Express y MongoDB (Mongoose).
Incluye autenticación con JWT y CRUD de productos.

Tecnologías:
• TypeScript
• Express
• MongoDB + Mongoose
• Zod (validación)
• bcryptjs (hash passwords)
• JWT (auth)
• dotenv
• cors
• MVC

Instalación:
1) Clonar repo
2) Instalar dependencias:
   npm install
3) Crear archivo .env (puede usarse .env.example)
4) Levantar MongoDB (local o Atlas)
5) Ejecutar:
   npm run dev

Endpoints:
Auth:
- POST /auth/register
- POST /auth/login

Products (requiere token):
- POST /products
- GET /products
- GET /products/:id
- PUT /products/:id
- DELETE /products/:id

Filtrado por Query Params
Ejemplos:
- GET /products?minPrice=1000
- GET /products?q=mouse&category=perifericos
- GET /products?inStock=true&maxPrice=9000

Bruno:
Se incluye una carpeta /bruno con requests para probar la API.
1) Registrar usuario
2) Login para obtener token
3) Usar el token en Products
# Despliegue

## Backend en Render

1. Crea un Web Service en Render apuntando al repositorio.
2. Usa como root directory: `backend`.
3. Build command: `npm install`.
4. Start command: `npm start`.
5. Variables:
   - `DB_DIALECT=mysql`
   - `DB_HOST`
   - `DB_PORT`
   - `DB_NAME`
   - `DB_USER`
   - `DB_PASSWORD`
   - `JWT_SECRET`
   - `FRONTEND_URL=https://tu-frontend.vercel.app`
   - `VERCEL_FRONTEND_URL=https://tu-frontend.vercel.app`

## Frontend en Vercel

1. Importa el repositorio en Vercel.
2. Root directory: `frontend-marketplace`.
3. Variable:
   - `NEXT_PUBLIC_API_URL=https://tu-backend-render.onrender.com/api`

## Credenciales de prueba

- ADMIN: `admin@marketplace.com` / `Admin123`
- CUSTOMER: `customer@marketplace.com` / `Customer123`

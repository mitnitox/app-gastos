# Personal Payments Starter

Starter repo para una **App de Pagos Personales** con:
- Frontend: React + Vite + Tailwind + Supabase client
- Backend: Node.js + Fastify + Supabase SDK
- DB: Supabase (Postgres gestionado)

## 🚀 Instalación

### 1. Clonar repo
```bash
git clone <este-repo>
cd personal-payments-starter
```

### 2. Variables de entorno
Crear archivo `.env` en **api/** y `.env` en **web/** siguiendo el ejemplo de `.env.example`:

```env
# Frontend
VITE_SUPABASE_URL=https://<project>.supabase.co
VITE_SUPABASE_ANON_KEY=<public-anon-key>

# Backend
SUPABASE_URL=https://<project>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
PORT=3000
```

### 3. Instalar dependencias
```bash
cd web && npm install
cd ../api && npm install
```

### 4. Iniciar en local
Frontend:
```bash
cd web
npm run dev
```
Backend:
```bash
cd api
npm run dev
```

### 5. Inicializar DB Supabase
Ejecutar `supabase/init.sql` en el SQL Editor de tu proyecto Supabase.

## ☁️ Despliegue rápido

### Frontend (Netlify / Vercel)
- Build command: `npm run build`
- Output dir: `dist`

### Backend (Railway / Render)
- Build command: `npm run build`
- Start command: `npm start`

### Supabase
- Crear proyecto y ejecutar `init.sql`
- Configurar **Policies** y **Auth** si deseas multiusuario

## 📌 Próximos pasos
- Integrar autenticación con Supabase Auth
- UI para totales (día, semana, mes)
- Historial filtrable
- Exportar informes simples

---
💡 Este repo es un **punto de partida minimalista**. Construye sobre él para tu caso de uso real.

# IA Compañero - Landing Page

Landing page para el proyecto IA Compañero por WhatsApp. Muestra los modelos disponibles: Coach, Mentor, Training y Amigo.

## Despliegue en Vercel

### Opción 1: Conectar desde el dashboard de Vercel

1. Ve a [vercel.com](https://vercel.com) e inicia sesión
2. Haz clic en **"Add New"** → **"Project"**
3. Importa tu repositorio de GitHub (conecta tu cuenta si no lo has hecho)
4. **Importante:** En "Root Directory", selecciona o escribe `landing` (la carpeta donde está este proyecto)
5. Vercel detectará automáticamente Next.js
6. Haz clic en **"Deploy"**

### Opción 2: Usando Vercel CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desde la raíz del repo
cd landing
vercel
```

Sigue las instrucciones para vincular con tu cuenta.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

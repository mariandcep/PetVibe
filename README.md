# 🐾 PetVibe

Aplicación web para la gestión de servicios veterinarios, desarrollada como proyecto de formación en Desarrollo de Software.

PetVibe permite a los usuarios consultar servicios veterinarios, visualizar información detallada y gestionar sus servicios mediante un carrito de compras. La aplicación también integra funcionalidades relacionadas con mascotas, citas y personal veterinario.

## 🚀 Tecnologías utilizadas

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- Axios

### Backend
- PHP
- API REST

### Base de datos
- MySQL

### Herramientas
- Visual Studio Code
- Git / GitHub

## ✨ Funcionalidades

- 🔐 Inicio de sesión
- 🐾 Gestión de mascotas
- 🩺 Consulta de servicios veterinarios
- 📋 Visualización del detalle de los servicios
- 📅 Gestión de citas
- 🛒 Carrito de servicios
- ➕ Incremento y decremento de cantidades
- 🗑️ Eliminación de servicios del carrito
- 💾 Persistencia del carrito mediante LocalStorage
- 👨‍⚕️ Información del personal veterinario
- 📊 Visualización de estadísticas
- 🗺️ Integración de mapa
- 👤 Gestión del perfil
- 📱 Diseño adaptable a diferentes dispositivos

## 🏗️ Arquitectura del proyecto

El proyecto está organizado principalmente en:

- `src/components/` — Componentes reutilizables de la interfaz.
- `src/pages/` — Páginas principales de la aplicación.
- `src/services/` — Servicios para el consumo de las APIs.
- `src/hooks/` — Hooks personalizados.
- `src/context/` — Contextos utilizados para la gestión de estado.
- `src/types/` — Tipos e interfaces de TypeScript.
- `src/assets/` — Recursos gráficos utilizados por la aplicación.
- `www/api/` — Endpoints desarrollados en PHP para la comunicación con la base de datos.

## ⚙️ Instalación

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

### 2. Ingresar al proyecto

```bash
cd PetVibe
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example`:

```env
VITE_API_URL=
VITE_STAFF_URL=
```

Completar las variables con las URLs correspondientes a las APIs.

### 5. Ejecutar el proyecto

```bash
npm run dev
```

La aplicación estará disponible en la dirección indicada por Vite.
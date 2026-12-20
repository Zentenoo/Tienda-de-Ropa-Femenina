# Tienda de Ropa Femenina

Sistema de gestión para una cadena de tiendas de ropa: prendas (con modelo, color y talla), sucursales, almacenes, inventario, empleados, compras de mercadería y ventas.

## Tecnologías

- React 18 + Vite
- React Router
- Bootstrap 5 y Bootstrap Icons
- Axios
- `json-server` como API de prueba (el backend original en MongoDB no está en este repositorio)

## Arquitectura

**SPA en React que consume una API REST.** El frontend no conoce la base de datos: solo hace peticiones HTTP a `localhost:5005`. Por eso el backend original (Node + MongoDB, que no está en este repo) se puede reemplazar por `json-server` sin tocar la lógica de la aplicación.

**Organización por funcionalidad** (*feature-based*): cada entidad del negocio es un módulo independiente con la misma estructura interna:

| Carpeta | Responsabilidad |
|---|---|
| `helpers/` | Acceso a la API. También **adapta** la respuesta del backend al formato que usa la vista (por ejemplo `_id` → `id`, `modeloPrenda` → `model`) |
| `components/` | Tablas y listas, solo presentación |
| `pages/` | Pantallas de listar, crear y editar |
| `routes/` | Subrutas del módulo (`/`, `/create`, `/:id`) |
| `index.js` | Punto de entrada que reexporta el módulo |

`router/AppRouter.jsx` compone todos los módulos bajo una sola navegación. Agregar una entidad nueva consiste en copiar esa estructura y registrar su ruta.

## Módulos

| Módulo | Qué hace |
|---|---|
| Prendas | Catálogo con estilo, temporada, precio, modelo, color y talla |
| Sucursales y almacenes | Puntos de venta y bodegas |
| Inventario | Stock de prendas por sucursal y por almacén |
| Empleados | Datos del personal, tipo de empleado y sucursal asignada |
| Mercadería | Compras a proveedores y su detalle |
| Ventas | Ventas y su detalle por prenda |

## Requisitos

- Node.js 18 o superior

## Cómo correrlo

```bash
npm install
npm start
```

`npm start` levanta dos cosas a la vez:

- La API de prueba en http://localhost:5005, a partir de `mock/db.json`.
- La aplicación en http://localhost:5175 (puerto elegido para no chocar con otros proyectos de Vite, que usan el 5173).

Para levantarlas por separado: `npm run api` y `npm run dev`.

Para apuntar a otra API, crea un `.env` a partir de `.env.example` y cambia `VITE_API_URL`.

La API trabaja sobre una copia (`mock/db.local.json`), así que los cambios que hagas en la aplicación no modifican los datos de ejemplo. Cada vez que reinicias, vuelves al estado inicial.

## Estructura

```
src/
├── config/api.js          # URL de la API (variable VITE_API_URL)
├── router/AppRouter.jsx   # Navegación principal
├── prenda/                # Cada módulo tiene:
│   ├── components/        #   listas y tablas
│   ├── helpers/           #   llamadas a la API (axios)
│   ├── pages/             #   crear / editar / listar
│   └── routes/            #   rutas del módulo
├── sucursal/  almacen/  empleado/  venta/  mercaderia/ ...
mock/db.json               # Datos de ejemplo de la API (con las relaciones ya resueltas, como las devolvía el backend original)
```

## Notas

La galería de inicio muestra imágenes de ejemplo locales (`public/placeholders/`) en lugar de consultar una API externa de fotos.

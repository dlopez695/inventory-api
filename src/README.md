# Inventory API

API REST desarrollada con Node.js, TypeScript y Express para la gestión de inventario de productos.

## Tecnologías usadas

- Node.js
- TypeScript
- Express

## Instalación

```bash
npm install
```

## Ejecutar proyecto

```bash
npm run dev
```

Servidor:

```txt
http://localhost:3000
```

## Endpoints implementados

### Obtener todos los productos

GET `/api/v1/products`

### Obtener producto por ID

GET `/api/v1/products/:id`

### Crear producto

POST `/api/v1/products`

### Actualizar producto

PUT `/api/v1/products/:id`

### Eliminar producto

DELETE `/api/v1/products/:id`

## Ejemplo de request POST

```json
{
  "name": "Monitor",
  "price": 900000,
  "stock": 5
}
```

## Ejemplo con curl

```bash
curl http://localhost:3000/api/v1/products
```

# ALTHERIAN MVP

App de test de personalidad animal con flujo:

1. Landing (`/`)
2. Test (`/test`)
3. Resultado compartible (`/r/[id]`)
4. Ruta legacy (`/result/[id]` -> redirect a `/r/[id]`)

## Stack

- Next.js App Router
- Tailwind CSS
- MongoDB (driver oficial)

## Variables de entorno

Copiar `.env.example` y completar:

- `MONGODB_URI`
- `MONGODB_DB` (opcional, default `therian_class`)

Si `MONGODB_URI` no está definida, la app usa almacenamiento en memoria para desarrollo local.

## APIs

- `POST /api/results` guarda respuestas, calcula clase/animal y devuelve `{ id }`
- `GET /api/results/[id]` devuelve resultado completo
- `POST /api/events` trackea `start_test`, `finish_test`, `share`, `view_result`

## Notas

- Hay rate limiting básico en APIs (in-memory).
- Se incluye `opengraph-image.tsx` dinámico para compartir resultados.
- Los espacios publicitarios están como placeholders para integrar AdSense o sponsor.

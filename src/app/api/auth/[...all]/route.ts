/**
 * Módulo de rutas para el manejo de autenticación.
 *
 * Este módulo actúa como catch-all handler para todas las rutas de
 * autenticación bajo `/api/auth/*`. Delega el procesamiento completo
 * a la instancia de better-auth configurada en `@/lib/auth`, incluyendo
 * inicio de sesión, registro, cierre de sesión y gestión de sesiones.
 *
 * @module api/auth/[...all]
 *
 * @example
 * // Rutas manejadas automáticamente por better-auth:
 * // POST /api/auth/sign-in/email
 * // POST /api/auth/sign-up/email
 * // POST /api/auth/sign-out
 * // GET  /api/auth/get-session
 * // GET  /api/auth/[...otros endpoints internos de better-auth]
 */

// Instancia de auth configurada con el adaptador Prisma y el plugin admin
import { auth } from "@/lib/auth";
// Adaptador oficial de better-auth para convertir la instancia en handlers de Next.js
import { toNextJsHandler } from "better-auth/next-js";

/**
 * Handlers HTTP exportados para el App Router de Next.js.
 *
 * `toNextJsHandler` envuelve la instancia de better-auth y genera
 * funciones `GET` y `POST` compatibles con las Route Handlers del
 * App Router. Cualquier petición a `/api/auth/**` es capturada por
 * el segmento dinámico `[...all]` y enrutada aquí.
 *
 * - **GET**: Maneja consultas de sesión y flujos OAuth de callback.
 * - **POST**: Maneja credenciales (sign-in, sign-up), sign-out y
 *   cualquier mutación de autenticación.
 *
 * @see {@link https://www.better-auth.com/docs/integrations/next-js} Integración con Next.js
 */
export const { POST, GET } = toNextJsHandler(auth);

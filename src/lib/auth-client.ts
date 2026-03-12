/**
 * Cliente reactivo de better-auth para uso en el navegador.
 *
 * Exporta `authClient`, que provee:
 * - `authClient.signIn.email()`  — inicio de sesión con credenciales
 * - `authClient.signUp.email()`  — registro de nuevo usuario
 * - `authClient.signOut()`       — cierre de sesión
 * - `authClient.useSession()`    — hook React que reactiva la UI al cambiar la sesión
 *
 * Este módulo solo debe importarse en Client Components (`'use client'`).
 * Para leer la sesión en el servidor usar `auth.api.getSession` de `@/lib/auth`.
 *
 * @module lib/auth-client
 *
 * @example
 * 'use client';
 * import { authClient } from '@/lib/auth-client';
 *
 * // Hook reactivo — re-renderiza el componente al cambiar la sesión
 * const { data: session, isPending } = authClient.useSession();
 *
 * // Iniciar sesión
 * await authClient.signIn.email({ email, password, rememberMe: true });
 */

// Carga variables de entorno — necesario cuando este módulo se evalúa fuera de Next.js
import "dotenv/config";

// URL base de la app — usada por el cliente para construir las rutas de la API de auth
// Debe coincidir con el origen donde está montado el route handler /api/auth/[...all]
const baseURL = process.env.NEXT_PUBLIC_APP_URL; // ej: http://localhost:3000

// Función de fábrica de better-auth que genera el cliente con todos los métodos de auth
import { createAuthClient } from "better-auth/react";

/**
 * Instancia del cliente de autenticación para el navegador.
 *
 * Se inicializa una sola vez al importar el módulo; todos los componentes
 * que lo importan comparten la misma instancia y estado de sesión.
 */
export const authClient = createAuthClient({
    // baseURL es opcional si el cliente y el servidor comparten el mismo dominio;
    // se define explícitamente para evitar problemas en entornos de desarrollo
    baseURL: baseURL,
});

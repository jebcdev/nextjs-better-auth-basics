/**
 * Configuración central de autenticación del servidor.
 *
 * Inicializa better-auth con el adaptador de Prisma sobre SQLite,
 * habilita el flujo de email/contraseña y registra el plugin de
 * administración para gestión de roles y baneos.
 *
 * Esta instancia (`auth`) es la única fuente de verdad para:
 * - El route handler `/api/auth/[...all]`
 * - Las consultas de sesión en Server Components (`auth.api.getSession`)
 *
 * @module lib/auth
 *
 * @example
 * // En un Server Component:
 * import { auth } from '@/lib/auth';
 * const session = await auth.api.getSession({ headers: await headers() });
 */

// Motor principal de better-auth
import { betterAuth } from "better-auth";
// Adaptador que conecta better-auth con Prisma como capa de persistencia
import { prismaAdapter } from "better-auth/adapters/prisma";

// Carga las variables de entorno del archivo .env al iniciar el módulo
import "dotenv/config";
// Adaptador de Prisma específico para el driver better-sqlite3
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
// Cliente Prisma generado en la ruta personalizada (no usa @prisma/client)
import { PrismaClient } from "../generated/prisma/client";

// Plugin oficial de better-auth para gestión de roles, baneos y admin API
import { admin } from "better-auth/plugins";

// Leemos DATABASE_URL desde el entorno — definida en .env como "file:./dev.db"
const connectionString = `${process.env.DATABASE_URL}`;

// El adaptador SQLite de Prisma requiere la URL de conexión en construcción
const adapter = new PrismaBetterSqlite3({ url: connectionString });

// NOTE: Esta instancia de PrismaClient es exclusiva para better-auth.
// Para queries de negocio usar el singleton exportado desde @/lib/prisma.
const prismaDB = new PrismaClient({ adapter });

/**
 * Instancia principal de better-auth configurada para este proyecto.
 *
 * Expone:
 * - `auth.handler` — usado por el route handler catch-all
 * - `auth.api.getSession` — consulta de sesión en el servidor
 * - `auth.api.signUpEmail` / `auth.api.signInEmail` — si se necesitan en acciones
 */
export const auth = betterAuth({
    // Conecta better-auth con la base de datos SQLite a través de Prisma
    database: prismaAdapter(prismaDB, {
        provider: "sqlite",
    }),
    emailAndPassword: {
        enabled: true,
        // false: no se requiere confirmar email para activar la cuenta
        // cambiar a true cuando se implemente el envío de emails
        requireEmailVerification: false,
        // true: tras el registro exitoso better-auth crea la sesión automáticamente
        // evitando que el usuario tenga que hacer login manualmente
        autoSignIn: true,
    },
    user: {
        // Campos adicionales más allá del schema base de better-auth
        additionalFields: {
            role: {
                type: "string",
                defaultValue: "USER",
                // false: el cliente no puede enviar este campo al registrarse;
                // solo un ADMIN puede modificarlo vía el plugin admin
                input: false,
            },
        },
    },
    plugins: [
        admin({
            // Rol asignado a nuevos usuarios si no se especifica otro
            defaultRole: "USER",
            // Solo los usuarios con role="ADMIN" pueden usar la API de administración
            adminRoles: ["ADMIN"],
        }),
    ],
});

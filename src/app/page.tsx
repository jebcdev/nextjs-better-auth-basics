/**
 * Página principal de la aplicación.
 *
 * Ruta raíz `/` que actúa como dashboard de bienvenida. Consulta la
 * sesión activa del usuario directamente en el servidor y, si existe,
 * muestra un resumen de los datos de sesión mediante `SessionCard`.
 * Si no hay sesión, la página se renderiza vacía (sin redirigir —
 * la redirección a login puede implementarse desde middleware).
 *
 * @module app/page
 */

// Tipo de metadatos de Next.js para SEO de la página principal
import type { Metadata } from "next";
// Instancia de better-auth para consultar la sesión desde el servidor
import { auth } from "@/lib/auth";
// Permite leer los headers HTTP de la request entrante en Server Components
import { headers } from "next/headers";
// Componente que muestra el resumen de la sesión y datos del usuario
import { SessionCard } from "@/components/main-layout";

/**
 * Genera los metadatos de la página principal.
 *
 * @returns {Promise<Metadata>} Título y descripción para el `<head>` del documento.
 */
export async function generateMetadata(): Promise<Metadata> {
    return {
        title: "Inicio",
        description: "Panel principal de la aplicación.",
    };
}

/**
 * Componente de página para la ruta raíz `/`.
 *
 * Server Component asíncrono que obtiene la sesión activa antes de
 * renderizar. Al ser un Server Component, la lectura de sesión ocurre
 * en el servidor sin exponer tokens al cliente.
 *
 * @returns {Promise<JSX.Element>} Página con `SessionCard` si hay sesión,
 *   o página vacía si el usuario no está autenticado.
 *
 * @example
 * // Con sesión activa → renderiza SessionCard con datos del usuario
 * // Sin sesión        → renderiza <main> vacío
 */
export default async function HomePage() {
    // Se deben pasar los headers de la request para que better-auth
    // pueda leer la cookie de sesión desde el contexto del servidor
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    return (
        <>
            {/* Contenedor semántico principal de la página */}
            <main>
                {/* Solo se muestra SessionCard si existe una sesión activa;
                    evita renderizar información de usuario a visitantes anónimos */}
                {session && (
                    <SessionCard
                        session={session.session}
                        // NOTE: se usa `as any` temporalmente porque el tipo inferido
                        // de better-auth no incluye el campo `role` del additionalField.
                        // TODO: extender el tipo de sesión para eliminar este cast.
                        user={session.user as any}
                    />
                )}
            </main>
        </>
    );
}

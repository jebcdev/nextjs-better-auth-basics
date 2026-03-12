/**
 * Página de inicio de sesión.
 *
 * Ruta pública que renderiza el formulario de autenticación con
 * email y contraseña. No requiere sesión activa — redirigir al
 * usuario autenticado desde middleware si fuera necesario.
 *
 * @module app/auth/sign-in
 */

// Componente de formulario de inicio de sesión (Client Component)
import { SignInForm } from "@/components/auth";
// Tipo de metadatos de Next.js para SEO y configuración de la página
import type { Metadata } from "next";

/**
 * Genera los metadatos de la página de inicio de sesión.
 *
 * Función asíncrona requerida por Next.js App Router para definir
 * el `<title>` y `<meta name="description">` de forma dinámica.
 * Se ejecuta en el servidor antes de renderizar la página.
 *
 * @returns {Promise<Metadata>} Objeto con los metadatos de la página.
 *
 * @example
 * // Next.js llama esta función automáticamente al renderizar la ruta
 * // /auth/sign-in y aplica los metadatos al <head> del documento.
 */
export async function generateMetadata(): Promise<Metadata> {
    return {
        title: "Iniciar sesión",
        description:
            "Accede a tu cuenta con tu correo electrónico y contraseña.",
    };
}

/**
 * Componente de página para la ruta `/auth/sign-in`.
 *
 * Server Component que actúa como contenedor de la vista de login.
 * Delega toda la lógica interactiva al Client Component `SignInForm`,
 * manteniendo este archivo libre de estado y efectos del lado cliente.
 *
 * @returns {JSX.Element} Estructura de la página con el formulario de login.
 */
export default function Page() {
    return (
        <>
            {/* Contenedor semántico principal de la página */}
            <main>
                {/* Formulario con validación Zod + react-hook-form y llamada a better-auth */}
                <SignInForm />
            </main>
        </>
    );
}

/**
 * Página de registro de nuevos usuarios.
 *
 * Ruta pública que renderiza el formulario de creación de cuenta con
 * nombre, email, contraseña y confirmación de contraseña. Tras el
 * registro exitoso, better-auth realiza el sign-in automáticamente
 * (autoSignIn: true) y redirige al usuario.
 *
 * @module app/auth/sign-up
 */

// Componente de formulario de registro (Client Component)
import { SignUpForm } from "@/components/auth";
// Tipo de metadatos de Next.js para SEO y configuración de la página
import type { Metadata } from "next";

/**
 * Genera los metadatos de la página de registro.
 *
 * Función asíncrona requerida por Next.js App Router para definir
 * el `<title>` y `<meta name="description">` de forma dinámica.
 * Se ejecuta en el servidor antes de renderizar la página.
 *
 * @returns {Promise<Metadata>} Objeto con los metadatos de la página.
 *
 * @example
 * // Next.js llama esta función automáticamente al renderizar la ruta
 * // /auth/sign-up y aplica los metadatos al <head> del documento.
 */
export async function generateMetadata(): Promise<Metadata> {
    return {
        title: "Crear cuenta",
        description:
            "Crea tu cuenta con nombre, correo electrónico y contraseña.",
    };
}

/**
 * Componente de página para la ruta `/auth/sign-up`.
 *
 * Server Component que actúa como contenedor de la vista de registro.
 * Delega toda la lógica interactiva al Client Component `SignUpForm`,
 * el cual gestiona validación con Zod + react-hook-form y la llamada
 * a better-auth para crear la cuenta y hacer sign-in automático.
 *
 * @returns {JSX.Element} Estructura de la página con el formulario de registro.
 */
export default function Page() {
    return (
        <>
            {/* Contenedor semántico principal de la página */}
            <main>
                {/* Formulario con validación Zod (nombre, email, contraseña,
                    confirmación) + react-hook-form + llamada a better-auth */}
                <SignUpForm />
            </main>
        </>
    );
}

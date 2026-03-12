/**
 * Header global de la aplicación.
 *
 * Client Component sticky que muestra el logo y el estado de autenticación
 * del usuario. Utiliza el hook reactivo `authClient.useSession()` para
 * sincronizarse automáticamente con la sesión activa sin necesidad de
 * recargar la página.
 *
 * Estados visuales:
 * - Cargando (`isPending`): skeleton animado para evitar layout shift.
 * - Autenticado: saludo con nombre del usuario + botón de cerrar sesión.
 * - Anónimo: enlace a la página de inicio de sesión.
 *
 * @module components/main-layout/MainLayoutHeader
 */

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
// Cliente reactivo de better-auth — provee el hook useSession()
import { authClient } from "@/lib/auth-client";

/**
 * Renderiza el header principal de la aplicación.
 *
 * @returns {JSX.Element} Barra de navegación superior fija con logo
 *   y controles de sesión.
 */
export function MainLayoutHeader() {
    // useSession() se suscribe a los cambios de sesión en tiempo real;
    // isPending es true durante la hidratación inicial del cliente
    const { data: session, isPending } = authClient.useSession();
    const router = useRouter();

    /**
     * Cierra la sesión activa y redirige al login.
     *
     * Llama a `authClient.signOut()` que invalida la cookie de sesión
     * en el servidor y limpia el estado local de better-auth.
     */
    const handleSignOut = async () => {
        await authClient.signOut({
            fetchOptions: {
                // Redirigimos solo tras confirmar el éxito del sign-out
                onSuccess: () => router.push("/auth/sign-in"),
            },
        });
    };

    return (
        // sticky top-0 z-50: el header permanece visible al hacer scroll
        // backdrop-blur-sm: efecto de crisal esmerilado sobre el contenido
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
            <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
                {/* Logo — enlaza siempre a la página principal */}
                <Link
                    href="/"
                    className="text-lg font-bold tracking-tight"
                >
                    Mi App
                </Link>

                {/* Zona de autenticación — muestra estado según sesión */}
                <div className="flex items-center gap-3">
                    {isPending ? (
                        // Skeleton placeholder durante la carga inicial para evitar
                        // un salto visual (CLS) al cambiar entre estados de sesión
                        <div className="h-4 w-24 animate-pulse rounded bg-muted" />
                    ) : session ? (
                        // Usuario autenticado: saludo personalizado + cerrar sesión
                        <>
                            <span className="text-sm text-muted-foreground">
                                Hola,{" "}
                                <span className="font-medium text-foreground">
                                    {session.user.name}
                                </span>
                            </span>
                            <button
                                onClick={handleSignOut}
                                className="rounded-md border border-border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted"
                            >
                                Cerrar sesión
                            </button>
                        </>
                    ) : (
                        // Usuario anónimo: acceso directo a la página de login
                        <Link
                            href="/auth/sign-in"
                            className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                        >
                            Iniciar sesión
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
}

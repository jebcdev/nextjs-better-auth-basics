/**
 * Layout raíz de la aplicación.
 *
 * Define la estructura HTML base que envuelve todas las rutas del
 * proyecto. Configura las fuentes globales, el tema oscuro, el header
 * principal y el sistema de notificaciones toast. Este archivo se
 * ejecuta exclusivamente en el servidor (Server Component).
 *
 * @module app/layout
 */

// Tipo de metadatos de Next.js para SEO global de la aplicación
import type { Metadata } from "next";
// Fuentes de Google optimizadas por Next.js — se cargan como variables CSS
import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
// Helper para combinar clases de Tailwind sin conflictos
import { cn } from "@/lib/utils";

// Estilos globales — incluye Tailwind v4, tw-animate-css y variables del tema
import "./globals.css";
// Header global con logo y estado de sesión del usuario
import { MainLayoutHeader } from "@/components/main-layout";
// Proveedor de notificaciones toast (sonner)
import { Toaster } from "@/components/ui";

// ==============================================================================
// CONFIGURACIÓN DE FUENTES
// ==============================================================================

/**
 * JetBrains Mono — fuente monospace principal del proyecto.
 * Se expone como variable CSS `--font-mono` y se aplica por defecto
 * al elemento `<html>` para consistencia tipográfica general.
 */
const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
});

/**
 * Geist Sans — fuente sans-serif de Vercel.
 * Disponible vía `--font-geist-sans` para uso selectivo en componentes.
 */
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

/**
 * Geist Mono — variante monospace de Geist.
 * Disponible vía `--font-geist-mono` para bloques de código o UI técnica.
 */
const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

// ==============================================================================
// METADATOS GLOBALES
// ==============================================================================

/**
 * Metadatos base de la aplicación.
 *
 * Cada página puede sobrescribir estos valores exportando su propia
 * función `generateMetadata`. Si no lo hace, se usan estos defaults.
 */
export const metadata: Metadata = {
    title: "Next.js + Better Auth + Prisma + SQLite",
    description:
        "Un ejemplo práctico de autenticación en Next.js usando Better Auth, Prisma ORM y SQLite como base de datos.",
};

// ==============================================================================
// LAYOUT RAÍZ
// ==============================================================================

/**
 * Componente raíz que envuelve toda la aplicación.
 *
 * Next.js App Router requiere que este componente exista en `app/layout.tsx`
 * y renderice `{children}` para montar cada página. Se ejecuta una sola vez
 * por navegación completa y persiste entre rutas (no se desmonta en
 * navegación del lado cliente).
 *
 * @param children - Árbol de componentes de la ruta activa.
 * @returns {JSX.Element} Documento HTML completo con estructura base.
 *
 * @example
 * // Next.js monta automáticamente este layout en cada ruta:
 * // / → RootLayout > page.tsx
 * // /auth/sign-in → RootLayout > sign-in/page.tsx
 */
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        // lang="en" requerido por accesibilidad y crawlers; se puede cambiar a "es"
        // JetBrains Mono como fuente base vía variable CSS --font-mono
        <html
            lang="en"
            className={cn("font-mono", jetbrainsMono.variable)}
        >
            <body
                // dark: activa el tema oscuro de Tailwind de forma forzada
                // geistSans/geistMono: inyecta las variables CSS de fuentes opcionales
                // antialiased: mejora el renderizado de fuentes en pantallas de alta densidad
                className={`dark ${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                {/* Header global — muestra logo y estado de sesión en todas las rutas */}
                <MainLayoutHeader />

                {/* Contenido de la ruta activa montado por el App Router */}
                {children}

                {/* Sistema de notificaciones toast global
                    - richColors: colores semánticos (success=verde, error=rojo)
                    - position: esquina superior derecha para no tapar contenido
                    - closeButton: permite al usuario descartar manualmente
                    - duration: 2500ms — suficiente para leer sin ser intrusivo */}
                <Toaster
                    richColors
                    position="top-right"
                    closeButton
                    duration={2500}
                />
            </body>
        </html>
    );
}

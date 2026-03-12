/**
 * Wrapper de Sonner adaptado al sistema de temas del proyecto.
 *
 * Extiende el `Toaster` de sonner con:
 * - Sincronización automática del tema activo vía `next-themes`.
 * - Iconos personalizados de `@phosphor-icons/react` para cada tipo
 *   de notificación (success, info, warning, error, loading).
 * - Variables CSS del sistema de diseño (colores, bordes, radios)
 *   mapeadas a las variables internas de sonner para consistencia visual.
 *
 * Este componente se monta una sola vez en `app/layout.tsx` y gestiona
 * todas las notificaciones de la aplicación de forma global.
 *
 * @module components/ui/sonner
 */

"use client";

// Hook de next-themes para leer el tema activo (light/dark/system)
import { useTheme } from "next-themes";
// Toaster base de sonner y su tipo de props
import { Toaster as Sonner, type ToasterProps } from "sonner";
// Iconos de Phosphor para reemplazar los iconos por defecto de sonner
import {
    CheckCircleIcon,
    InfoIcon,
    WarningIcon,
    XCircleIcon,
    SpinnerIcon,
} from "@phosphor-icons/react";

/**
 * Proveedor global de notificaciones toast con tema y estilos integrados.
 *
 * Sincroniza el tema visual con `next-themes` para que los toasts respeten
 * el modo oscuro/claro activo. Acepta todas las props de `ToasterProps`
 * de sonner para mayor flexibilidad en el punto de montaje.
 *
 * @param props - Todas las props de `ToasterProps` de sonner (position,
 *   richColors, closeButton, duration, etc.) se pasan directamente.
 * @returns Instancia de Sonner configurada con iconos y estilos del sistema.
 *
 * @example
 * // En app/layout.tsx:
 * <Toaster richColors position="top-right" closeButton duration={2500} />
 */
const Toaster = ({ ...props }: ToasterProps) => {
    // Leemos el tema activo para pasárselo a sonner y mantener coherencia visual
    const { theme = "system" } = useTheme();

    return (
        <Sonner
            // Sincroniza el tema de los toasts con el tema global de la app
            theme={theme as ToasterProps["theme"]}
            className="toaster group"
            // Iconos personalizados para cada tipo de notificación
            icons={{
                success: <CheckCircleIcon className="size-4" />,
                info: <InfoIcon className="size-4" />,
                warning: <WarningIcon className="size-4" />,
                error: <XCircleIcon className="size-4" />,
                // SpinnerIcon con animación nativa para toasts de carga asíncrona
                loading: (
                    <SpinnerIcon className="size-4 animate-spin" />
                ),
            }}
            // Variables CSS de sonner mapeadas a las del sistema de diseño (shadcn/Tailwind)
            // para que los toasts hereden los colores definidos en globals.css
            style={
                {
                    "--normal-bg": "var(--popover)",
                    "--normal-text": "var(--popover-foreground)",
                    "--normal-border": "var(--border)",
                    "--border-radius": "var(--radius)",
                } as React.CSSProperties
            }
            toastOptions={{
                classNames: {
                    // Clase base aplicada a cada toast individual para estilos adicionales
                    toast: "cn-toast",
                },
            }}
            // Spread final permite sobrescribir cualquier prop desde el punto de montaje
            {...props}
        />
    );
};

export { Toaster };

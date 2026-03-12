/**
 * Barrel de componentes del layout principal.
 *
 * Re-exporta todos los componentes estructurales de la aplicación
 * para permitir imports limpios desde `@/components/main-layout`.
 *
 * @module components/main-layout
 *
 * @example
 * import { MainLayoutHeader, SessionCard } from '@/components/main-layout';
 */

// Header global con logo, saludo y botón de cierre de sesión
export * from "./MainLayoutHeader";
// Tarjeta con resumen completo de la sesión y datos del usuario autenticado
export * from "./SessionCard";

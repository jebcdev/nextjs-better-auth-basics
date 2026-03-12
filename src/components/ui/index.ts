/**
 * Barrel de componentes UI base (shadcn/ui).
 *
 * Re-exporta todos los componentes primitivos de interfaz para
 * permitir imports limpios desde `@/components/ui`.
 * Los componentes de este módulo son generados/gestionados por shadcn/ui
 * — modificar con precaución para no perder compatibilidad con futuras
 * actualizaciones de la librería.
 *
 * @module components/ui
 *
 * @example
 * import { Button, Input, Card } from '@/components/ui';
 */

// Componente de alerta para mensajes de estado o feedback al usuario
export * from "./alert";
// Botón con variantes (default, destructive, outline, ghost, etc.)
export * from "./button";
// Contenedor tipo tarjeta con header, content y footer
export * from "./card";
// Campo de entrada de texto controlado
export * from "./input";
// Etiqueta accesible asociada a un campo de formulario
export * from "./label";
// Componente inline para mostrar errores de validación de un campo
export * from "./single-form-error";
// Proveedor de notificaciones toast (wrapper de sonner con tema integrado)
export * from "./sonner";

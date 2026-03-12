/**
 * Utilidades compartidas de la aplicación.
 *
 * @module lib/utils
 */

// clsx construye strings de clases condicionalmente (arrays, objetos, ternarios)
import { clsx, type ClassValue } from "clsx";
// tailwind-merge resuelve conflictos entre clases de Tailwind (ej: p-2 + p-4 → p-4)
import { twMerge } from "tailwind-merge";

/**
 * Combina clases CSS de forma segura para Tailwind.
 *
 * Primero aplica `clsx` para evaluar expresiones condicionales y luego
 * `tailwind-merge` para resolver conflictos entre utilidades del mismo
 * grupo (padding, margin, color, etc.), asegurando que la última clase
 * definida tenga precedencia.
 *
 * @param inputs - Clases CSS: strings, arrays, objetos condicionales o undefined.
 * @returns String con las clases combinadas y sin conflictos de Tailwind.
 *
 * @example
 * cn('px-2 py-1', condition && 'bg-red-500', 'px-4')
 * // → 'py-1 bg-red-500 px-4'  (px-2 eliminado por conflicto con px-4)
 *
 * cn('text-sm font-medium', { 'opacity-50': disabled })
 * // → 'text-sm font-medium opacity-50'  (si disabled es true)
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

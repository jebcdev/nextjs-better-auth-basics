/**
 * Componente para mostrar un error de validación inline en formularios.
 *
 * Renderiza el mensaje de error de un campo individual debajo del input
 * correspondiente. Devuelve `null` si no hay mensaje, evitando ocupar
 * espacio en el DOM cuando el campo es válido.
 *
 * Se integra directamente con react-hook-form: se monta condicionalmente
 * cuando `errors.<campo>.message` tiene valor.
 *
 * @module components/ui/single-form-error
 */

"use client";

/**
 * Props del componente `SingleFormError`.
 */
type Props = {
    /** Mensaje de error a mostrar. Si es `undefined` o vacío, el componente
     *  no renderiza nada. */
    message?: string;
};

/**
 * Muestra un mensaje de error de validación para un campo de formulario.
 *
 * @param message - Texto del error proporcionado por react-hook-form.
 * @returns Span con el mensaje de error animado, o `null` si no hay error.
 *
 * @example
 * {errors.email && (
 *   <SingleFormError message={errors.email.message} />
 * )}
 */
export const SingleFormError = ({ message }: Props) => {
    // No reservamos espacio en el DOM si no hay error que mostrar
    if (!message) return null;

    return (
        // animate-pulse atrae la atención del usuario hacia el error
        <span className="text-sm text-red-500 mt-1 block animate-pulse">
            | {message} *
        </span>
    );
};

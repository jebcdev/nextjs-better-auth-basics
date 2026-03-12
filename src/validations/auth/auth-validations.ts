/**
 * Schemas de validación Zod para los formularios de autenticación.
 *
 * Define las reglas de validación de registro e inicio de sesión y
 * exporta los tipos TypeScript inferidos directamente desde los schemas,
 * garantizando que los tipos del formulario y la validación nunca diverjan.
 *
 * Todos los campos aplican `.trim()` para sanear espacios accidentales
 * antes de evaluar las restricciones de longitud.
 *
 * @module validations/auth/auth-validations
 */

import z from "zod";

// ==============================================================================
// REGISTRO
// ==============================================================================

/**
 * Schema de validación para el formulario de registro.
 *
 * Valida nombre, email, contraseña y confirmación de contraseña.
 * El `.refine()` al final realiza una validación cruzada entre los
 * dos campos de contraseña — Zod no puede hacerlo a nivel de campo
 * individual porque necesita acceso a ambos valores simultáneamente.
 *
 * @example
 * const result = SignUpSchema.safeParse(formData);
 * if (!result.success) console.log(result.error.errors);
 */
export const SignUpSchema = z
    .object({
        name: z
            .string({ error: "El nombre es requerido" })
            .trim()
            .min(3, { error: "Mínimo 3 caracteres" }),

        email: z
            .string({ error: "El email es requerido" })
            .trim()
            .email("Email no válido"),

        password: z
            .string({ error: "La contraseña es requerida" })
            .trim()
            .min(8, { error: "Mínimo 8 caracteres" }),

        // passwordConfirmation se valida aquí pero NO se envía al servidor;
        // el onSubmit extrae solo { name, email, password }
        passwordConfirmation: z
            .string({ error: "Confirma tu contraseña" })
            .trim()
            .min(8, { error: "Mínimo 8 caracteres" }),
    })
    // Validación cruzada: se ejecuta después de validar cada campo individual.
    // El path "passwordConfirmation" indica a react-hook-form en qué campo
    // mostrar el error de coincidencia.
    .refine((data) => data.password === data.passwordConfirmation, {
        message: "Las contraseñas no coinciden",
        path: ["passwordConfirmation"],
    });

// ==============================================================================
// INICIO DE SESIÓN
// ==============================================================================

/**
 * Schema de validación para el formulario de inicio de sesión.
 *
 * Valida email con formato correcto y contraseña con longitud mínima.
 * La longitud mínima de 8 caracteres en login coincide con el requisito
 * de registro — no es una validación de seguridad adicional, sino de UX
 * para dar feedback inmediato sin llamar al servidor con datos inválidos.
 *
 * @example
 * const result = SignInSchema.safeParse({ email, password });
 * if (!result.success) console.log(result.error.errors);
 */
export const SignInSchema = z.object({
    email: z
        .string({ error: "El email es requerido" })
        .trim()
        .email("Email no válido"),

    password: z
        .string({ error: "La contraseña es requerida" })
        .trim()
        .min(8, { error: "Mínimo 8 caracteres" }),
});

// ==============================================================================
// TIPOS INFERIDOS
// ==============================================================================

// Los tipos se infieren directamente desde los schemas para evitar duplicación.
// Si el schema cambia, el tipo cambia automáticamente sin edición manual.

/** Tipo de los datos validados del formulario de registro. */
export type TSignUp = z.infer<typeof SignUpSchema>;

/** Tipo de los datos validados del formulario de inicio de sesión. */
export type TSignIn = z.infer<typeof SignInSchema>;

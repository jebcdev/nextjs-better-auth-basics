/**
 * Barrel del módulo de validaciones de autenticación.
 *
 * Re-exporta todos los schemas Zod y tipos inferidos para permitir
 * imports limpios desde `@/validations/auth`.
 *
 * @module validations/auth
 *
 * @example
 * import { SignInSchema, SignUpSchema, TSignIn, TSignUp } from '@/validations/auth';
 */

// Schemas de validación y tipos para registro e inicio de sesión
export * from "./auth-validations";

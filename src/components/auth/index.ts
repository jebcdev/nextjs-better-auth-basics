/**
 * Barrel de componentes de autenticación.
 *
 * Re-exporta todos los componentes del dominio de autenticación
 * para permitir imports limpios desde `@/components/auth`.
 *
 * @module components/auth
 *
 * @example
 * import { SignInForm, SignUpForm } from '@/components/auth';
 */

// Formulario de inicio de sesión con email y contraseña
export * from "./SignInForm";
// Formulario de registro de nuevos usuarios
export * from "./SignUpForm";

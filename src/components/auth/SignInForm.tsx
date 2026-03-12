/**
 * Formulario de inicio de sesión con email y contraseña.
 *
 * Client Component que integra react-hook-form con validación Zod y
 * la llamada al cliente de better-auth. Gestiona el estado de carga,
 * los errores por campo y la navegación post-login.
 *
 * Flujo:
 * 1. El usuario ingresa email y contraseña.
 * 2. Zod valida los campos en tiempo real (mode: "all").
 * 3. Al enviar, se llama a `authClient.signIn.email`.
 * 4. En éxito: toast de bienvenida + redirección a `/`.
 * 5. En error: toast con acción de descarte.
 *
 * @module components/auth/SignInForm
 */

"use client";

// Iconos para los campos email y contraseña
import {
    EnvelopeClosedIcon,
    LockClosedIcon,
} from "@radix-ui/react-icons";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Gestión de estado del formulario con validación reactiva
import { useForm } from "react-hook-form";
// Puente entre react-hook-form y Zod para validación declarativa
import { zodResolver } from "@hookform/resolvers/zod";
// Schema Zod y tipo inferido para el formulario de login
import { SignInSchema, TSignIn } from "@/validations/auth/";
// Muestra errores de validación inline debajo de cada campo
import { SingleFormError } from "@/components/ui";
import Link from "next/link";
// Cliente de better-auth para llamadas de autenticación desde el navegador
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

/**
 * Renderiza el formulario de inicio de sesión.
 *
 * @returns {JSX.Element} Tarjeta centrada en pantalla con los campos
 *   email, contraseña y botón de submit.
 */
export function SignInForm() {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<TSignIn>({
        resolver: zodResolver(SignInSchema),
        // "all" valida on-change, on-blur y on-submit para feedback inmediato
        mode: "all",
    });

    /**
     * Maneja el envío del formulario de login.
     *
     * Solo se ejecuta si Zod valida todos los campos correctamente.
     * Llama a better-auth, gestiona el resultado con toasts y redirige.
     *
     * @param data - Datos validados del formulario (`email`, `password`).
     */
    const onSubmit = async (data: TSignIn) => {
        const { email, password } = data;
        await authClient.signIn.email(
            // rememberMe: true extiende la duración de la cookie de sesión
            { email, password, rememberMe: true },
            {
                onSuccess: () => {
                    toast.success("¡Bienvenido de vuelta!");
                    // Redirigimos al dashboard después del login exitoso
                    router.push("/");
                },
                onError: (ctx) => {
                    // Mostramos un mensaje genérico para no revelar si el email existe
                    toast.error("Credenciales incorrectas", {
                        action: {
                            label: "Entendido",
                            onClick: () => {
                                toast.dismiss();
                            },
                        },
                    });
                },
            },
        );
        // Limpiamos el formulario tras el intento (exitoso o no) por seguridad
        reset();
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <Card className="w-full max-w-md border-border bg-card/50 backdrop-blur-md shadow-2xl">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold text-center tracking-tight">
                        Iniciar sesión
                    </CardTitle>
                    <CardDescription className="text-center text-muted-foreground">
                        Introduce tus credenciales para continuar
                    </CardDescription>
                </CardHeader>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <CardContent className="space-y-4">
                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <div className="relative">
                                <EnvelopeClosedIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="nombre@ejemplo.com"
                                    className="pl-10"
                                    {...register("email")}
                                />
                                {errors.email && (
                                    <SingleFormError
                                        message={errors.email.message}
                                    />
                                )}
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <LockClosedIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="password"
                                    type="password"
                                    className="pl-10"
                                    {...register("password")}
                                />
                                {errors.password && (
                                    <SingleFormError
                                        message={
                                            errors.password.message
                                        }
                                    />
                                )}
                            </div>
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col gap-4">
                        <Button
                            className="w-full font-semibold"
                            disabled={isSubmitting}
                        >
                            {isSubmitting
                                ? "Cargando..."
                                : "Iniciar sesión"}
                        </Button>

                        <p className="text-sm text-center text-muted-foreground">
                            ¿No tienes cuenta?{" "}
                            <Link
                                href="/auth/sign-up"
                                className="text-primary hover:underline font-medium transition-all"
                            >
                                Regístrate
                            </Link>
                        </p>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}

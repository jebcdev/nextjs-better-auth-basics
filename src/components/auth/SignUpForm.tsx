/**
 * Formulario de registro de nuevos usuarios.
 *
 * Client Component que integra react-hook-form con validación Zod y
 * la llamada al cliente de better-auth para crear cuentas.
 * Incluye validación cruzada de contraseña y confirmación.
 *
 * Flujo:
 * 1. El usuario completa nombre, email, contraseña y confirmación.
 * 2. Zod valida en tiempo real, incluyendo el `.refine()` de coincidencia.
 * 3. Al enviar, se llama a `authClient.signUp.email`.
 * 4. En éxito: better-auth hace sign-in automático (autoSignIn: true),
 *    se muestra toast de confirmación y se redirige a `/`.
 * 5. En error: toast con el mensaje del servidor.
 *
 * @module components/auth/SignUpForm
 */

"use client";

import { toast } from "sonner";

// Iconos para los campos nombre y email
import {
    PersonIcon,
    EnvelopeClosedIcon,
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
// Schema Zod y tipo inferido para el formulario de registro
import { SignUpSchema, TSignUp } from "@/validations/auth/";
// Muestra errores de validación inline debajo de cada campo
import { SingleFormError } from "@/components/ui";
import Link from "next/link";
// Cliente de better-auth para llamadas de autenticación desde el navegador
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

/**
 * Renderiza el formulario de registro de nuevos usuarios.
 *
 * @returns {JSX.Element} Tarjeta centrada en pantalla con los campos
 *   nombre, email, contraseña, confirmación de contraseña y botón de submit.
 */
export function SignUpForm() {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<TSignUp>({
        resolver: zodResolver(SignUpSchema),
        // "all" valida on-change, on-blur y on-submit para feedback inmediato,
        // incluyendo el refine() de coincidencia de contraseñas
        mode: "all",
    });

    /**
     * Maneja el envío del formulario de registro.
     *
     * Solo se ejecuta si Zod valida todos los campos, incluyendo que
     * `password` y `passwordConfirmation` coincidan.
     *
     * @param data - Datos validados del formulario (`name`, `email`, `password`,
     *   `passwordConfirmation`). Solo se envían a better-auth los tres primeros.
     */
    const onSubmit = async (data: TSignUp) => {
        // passwordConfirmation solo se usa para validación local, no se envía al servidor
        const { name, email, password } = data;
        await authClient.signUp.email(
            { name, email, password },
            {
                onSuccess: () => {
                    toast.success("¡Cuenta creada exitosamente!", {
                        action: {
                            label: "Entendido",
                            onClick: () => {
                                toast.dismiss();
                            },
                        },
                    });
                    // better-auth hace sign-in automático (autoSignIn: true en auth.ts),
                    // por lo que redirigimos directamente al dashboard
                    router.push("/");
                },
                onError: (ctx) => {
                    // Mostramos el mensaje del servidor si existe (ej: "Email ya registrado")
                    // o un fallback genérico para errores inesperados
                    toast.error(
                        ctx.error.message ??
                            "Error al crear la cuenta",
                    );
                },
            },
        );
        // Limpiamos el formulario tras el intento por seguridad y UX
        reset();
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <Card className="w-full max-w-md border-border bg-card/50 backdrop-blur-md shadow-2xl">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold text-center tracking-tight">
                        Regístrate
                    </CardTitle>
                    <CardDescription className="text-center text-muted-foreground">
                        Introduce tus datos para crear una cuenta
                    </CardDescription>
                </CardHeader>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <CardContent className="space-y-4">
                        {/* Nombre */}
                        <div className="space-y-2">
                            <Label htmlFor="name">Nombre</Label>
                            <div className="relative">
                                <PersonIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="name"
                                    placeholder="Tu nombre"
                                    className="pl-10"
                                    {...register("name")}
                                />
                                {errors.name && (
                                    <SingleFormError
                                        message={errors.name.message}
                                    />
                                )}
                            </div>
                        </div>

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
                                <Input
                                    id="password"
                                    type="password"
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

                        {/* Confirm Password */}
                        <div className="space-y-2">
                            <Label htmlFor="passwordConfirmation">
                                Confirmar Password
                            </Label>
                            <div className="relative">
                                <Input
                                    id="passwordConfirmation"
                                    type="password"
                                    {...register(
                                        "passwordConfirmation",
                                    )}
                                />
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
                                : "Crear cuenta"}
                        </Button>

                        <p className="text-sm text-center text-muted-foreground">
                            ¿Ya tienes cuenta?{" "}
                            <Link
                                href="/auth/sign-in"
                                className="text-primary hover:underline font-medium transition-all"
                            >
                                Inicia sesión
                            </Link>
                        </p>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}

/**
 * Tarjeta de información de sesión y usuario autenticado.
 *
 * Server Component que muestra un resumen detallado de los datos de la
 * sesión activa: perfil del usuario, metadatos de cuenta, información de
 * la sesión (token, expiración) y datos del dispositivo (IP, user agent).
 *
 * Se compone de tres sub-componentes internos reutilizables:
 * - `Field`: fila etiqueta/valor para mostrar un dato individual.
 * - `Badge`: indicador booleano (Sí/No) con colores semánticos.
 * - `RoleBadge`: pastilla de rol con colores diferenciados por nivel.
 *
 * @module components/main-layout/SessionCard
 */

import {
    PersonIcon,
    LockClosedIcon,
    DesktopIcon,
    CheckCircledIcon,
    CrossCircledIcon,
} from "@radix-ui/react-icons";

// ==============================================================================
// TIPOS
// ==============================================================================

/**
 * Datos de la sesión activa devueltos por better-auth.
 * Refleja el modelo `Session` de Prisma con los campos opcionales
 * de IP y user agent que better-auth registra en cada login.
 */
type Session = {
    id: string;
    token: string;
    expiresAt: Date;
    createdAt: Date;
    updatedAt: Date;
    /** Dirección IP del cliente al momento de crear la sesión. */
    ipAddress?: string | null;
    /** Cabecera User-Agent del navegador/cliente. */
    userAgent?: string | null;
    userId: string;
};

/**
 * Datos del usuario autenticado, incluyendo campos adicionales
 * definidos en `additionalFields` de la configuración de better-auth.
 */
type User = {
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    image?: string | null;
    /** Rol del usuario: ADMIN | USER | GUEST */
    role: string;
    /** `true` si el usuario fue baneado por un administrador. */
    banned?: boolean | null;
    /** Razón textual del ban, si aplica. */
    banReason?: string | null;
    /** Fecha de expiración del ban, si es temporal. */
    banExpires?: Date | null;
    createdAt: Date;
    updatedAt: Date;
};

/** Props del componente principal `SessionCard`. */
type SessionCardProps = {
    session: Session;
    user: User;
};

// ==============================================================================
// SUB-COMPONENTES INTERNOS
// ==============================================================================

/**
 * Renderiza una fila de etiqueta/valor para mostrar un campo de datos.
 *
 * @param label - Texto de la etiqueta (se muestra en mayúsculas pequeñas).
 * @param value - Contenido del valor; puede ser texto o un elemento React
 *   (por ejemplo, un `Badge` o `RoleBadge`).
 */
function Field({
    label,
    value,
}: {
    label: string;
    value: React.ReactNode;
}) {
    return (
        <div className="flex flex-col gap-0.5">
            {/* Etiqueta en estilo "overline" para jerarquía visual clara */}
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-medium">
                {label}
            </span>
            {/* font-mono para IDs, tokens y fechas que requieren alineación fija */}
            <span className="text-sm font-mono text-foreground/90 break-all">
                {value}
            </span>
        </div>
    );
}

/**
 * Indicador visual de un valor booleano con iconos y colores semánticos.
 *
 * @param value - `true` muestra verde con ✓, `false` muestra rojo con ✗.
 */
function Badge({ value }: { value: boolean }) {
    return (
        <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                value
                    ? "bg-emerald-500/15 text-emerald-400" // Verde para valores positivos
                    : "bg-rose-500/15 text-rose-400" // Rojo para valores negativos
            }`}
        >
            {value ? (
                <CheckCircledIcon className="h-3 w-3" />
            ) : (
                <CrossCircledIcon className="h-3 w-3" />
            )}
            {value ? "Sí" : "No"}
        </span>
    );
}

/**
 * Pastilla de rol con colores diferenciados por nivel de acceso.
 *
 * Los colores están mapeados a los roles definidos en el enum `Role`
 * de Prisma. Roles desconocidos caen en el estilo de GUEST por defecto.
 *
 * @param role - Nombre del rol: "ADMIN" | "USER" | "GUEST".
 */
function RoleBadge({ role }: { role: string }) {
    // Mapa de rol → clase de color; GUEST actúa como fallback para roles desconocidos
    const colors: Record<string, string> = {
        ADMIN: "bg-amber-500/15 text-amber-400", // Dorado — nivel más alto
        USER: "bg-sky-500/15 text-sky-400", // Azul — usuario estándar
        GUEST: "bg-zinc-500/15 text-zinc-400", // Gris — acceso limitado
    };
    return (
        <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold tracking-wide ${colors[role] ?? colors.GUEST}`}
        >
            <LockClosedIcon className="h-3 w-3" />
            {role}
        </span>
    );
}

// ==============================================================================
// COMPONENTE PRINCIPAL
// ==============================================================================

/**
 * Muestra el resumen completo de la sesión y datos del usuario autenticado.
 *
 * Organizado en cuatro secciones:
 * 1. Avatar + nombre + rol
 * 2. Información de cuenta del usuario
 * 3. Metadatos de la sesión activa
 * 4. Información del dispositivo (IP y user agent)
 *
 * @param session - Datos de la sesión activa de better-auth.
 * @param user    - Datos del usuario autenticado con campos adicionales.
 * @returns {JSX.Element} Conjunto de tarjetas con la información de sesión.
 */
export function SessionCard({ session, user }: SessionCardProps) {
    /**
     * Formatea una fecha al estilo local colombiano (es-CO).
     * Retorna "—" para valores nulos o indefinidos.
     *
     * @param d - Fecha a formatear (Date, string ISO o null/undefined).
     * @returns Cadena con fecha y hora formateadas, o "—".
     */
    const fmt = (d: Date | string | null | undefined) => {
        if (!d) return "—";
        // Formato "medium" para fechas y "short" para horas — legible sin ser verboso
        return new Intl.DateTimeFormat("es-CO", {
            dateStyle: "medium",
            timeStyle: "short",
        }).format(new Date(d));
    };

    // Generamos las iniciales del avatar a partir de las dos primeras palabras del nombre
    const initials = user.name
        .split(" ")
        .slice(0, 2)
        .map((n) => n[0])
        .join("")
        .toUpperCase();

    return (
        <div className="w-full max-w-2xl mx-auto space-y-4 p-6">
            {/* ── Sección 1: Avatar + nombre + rol ── */}
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
                {/* Avatar: imagen de perfil si existe, o iniciales generadas */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xl font-bold ring-2 ring-primary/20">
                    {user.image ? (
                        <img
                            src={user.image}
                            alt={user.name}
                            className="h-14 w-14 rounded-full object-cover"
                        />
                    ) : (
                        initials
                    )}
                </div>
                <div className="flex-1 min-w-0">
                    {/* truncate evita desbordamiento con nombres/emails muy largos */}
                    <p className="text-lg font-semibold truncate">
                        {user.name}
                    </p>
                    <p className="text-sm text-muted-foreground truncate">
                        {user.email}
                    </p>
                </div>
                <RoleBadge role={user.role} />
            </div>

            {/* ── Sección 2: Información del usuario ── */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    <PersonIcon className="h-3.5 w-3.5" />
                    Usuario
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="ID" value={user.id} />
                    <Field
                        label="Email verificado"
                        value={<Badge value={user.emailVerified} />}
                    />
                    <Field
                        label="Baneado"
                        value={<Badge value={user.banned ?? false} />}
                    />
                    {/* Mostramos "—" si no hay razón de ban para no dejar el campo vacío */}
                    <Field
                        label="Razón ban"
                        value={user.banReason ?? "—"}
                    />
                    <Field
                        label="Creado"
                        value={fmt(user.createdAt)}
                    />
                    <Field
                        label="Actualizado"
                        value={fmt(user.updatedAt)}
                    />
                </div>
            </div>

            {/* ── Sección 3: Metadatos de la sesión ── */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    <LockClosedIcon className="h-3.5 w-3.5" />
                    Sesión
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="ID sesión" value={session.id} />
                    {/* Ocultamos la mayor parte del token por seguridad — solo mostramos el prefijo */}
                    <Field
                        label="Token"
                        value={`${session.token.slice(0, 8)}••••••••`}
                    />
                    <Field
                        label="Expira"
                        value={fmt(session.expiresAt)}
                    />
                    <Field
                        label="Creada"
                        value={fmt(session.createdAt)}
                    />
                </div>
            </div>

            {/* ── Sección 4: Información del dispositivo ── */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    <DesktopIcon className="h-3.5 w-3.5" />
                    Dispositivo
                </div>
                <div className="space-y-4">
                    <Field
                        label="IP"
                        value={session.ipAddress ?? "—"}
                    />
                    <Field
                        label="User Agent"
                        value={session.userAgent ?? "—"}
                    />
                </div>
            </div>
        </div>
    );
}

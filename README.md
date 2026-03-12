# Next.js + Better Auth + Prisma + SQLite

Boilerplate / starter de autenticación con **Next.js App Router**, **Better Auth**, **Prisma** y **SQLite**. Implementa registro e inicio de sesión con email/contraseña, roles de usuario y una base arquitectónica lista para extender.

---

## Stack Principal

| Capa          | Tecnología                                        |
| ------------- | ------------------------------------------------- |
| Framework     | Next.js `16.1.6` (App Router)                     |
| Lenguaje      | TypeScript `^5`                                   |
| Autenticación | **better-auth** `^1.5.4`                          |
| ORM           | **Prisma** `^7.5.0`                               |
| Base de datos | **SQLite** vía `@prisma/adapter-better-sqlite3`   |
| Validación    | **Zod** `^4.3.6`                                  |
| Formularios   | react-hook-form `^7.71.2` + `@hookform/resolvers` |
| UI Components | **shadcn/ui** `^4.0.5`                            |
| Estilos       | **Tailwind CSS v4** + `tw-animate-css`            |
| Iconos        | `@phosphor-icons/react` + `@radix-ui/react-icons` |
| Toasts        | **sonner** `^2.0.7`                               |
| Temas         | `next-themes` `^0.4.6`                            |

---

## Autenticación

La autenticación está implementada con **better-auth**:

- **Estrategia:** Email + contraseña (credentials)
- **Auto sign-in** tras el registro: habilitado
- **Verificación de email:** deshabilitada
- **Hashing de contraseñas:** gestionado internamente por better-auth
- **Roles:** `ADMIN`, `USER`, `GUEST` — gestionados por el plugin `admin` de better-auth

### Archivos clave

| Archivo                              | Propósito                                                                      |
| ------------------------------------ | ------------------------------------------------------------------------------ |
| `src/lib/auth.ts`                    | Configuración del servidor — `betterAuth(...)`, adaptador Prisma, plugin admin |
| `src/lib/auth-client.ts`             | Cliente reactivo — `createAuthClient(...)` para hooks en Client Components     |
| `src/app/api/auth/[...all]/route.ts` | Catch-all route handler — delega a `toNextJsHandler(auth)`                     |

---

## Base de Datos

- **Base de datos:** SQLite (archivo local)
- **ORM:** Prisma con output personalizado en `src/generated/prisma/`
- **Variable de entorno:** `DATABASE_URL`

### Modelos

| Modelo         | Descripción                                                                                           |
| -------------- | ----------------------------------------------------------------------------------------------------- |
| `User`         | Usuario con campos: `id`, `name`, `email`, `emailVerified`, `image`, `role`, `createdAt`, `updatedAt` |
| `Session`      | Sesión activa del usuario                                                                             |
| `Account`      | Cuenta vinculada (OAuth / credentials)                                                                |
| `Verification` | Tokens de verificación                                                                                |

### Enum `Role`

```prisma
enum Role {
  ADMIN
  USER
  GUEST
}
```

---

## Rutas de la Aplicación

```
/                        → Página principal — muestra SessionCard si hay sesión activa
/auth/sign-in            → Formulario de inicio de sesión
/auth/sign-up            → Formulario de registro
/api/auth/[...all]       → Catch-all handler de better-auth (GET + POST)
```

---

## Estructura del Proyecto

```
src/
├── app/
│   ├── page.tsx                  # Página principal
│   ├── layout.tsx                # Layout raíz (fuentes, Toaster, dark mode)
│   ├── globals.css               # Estilos globales (Tailwind v4, tema CSS)
│   ├── auth/
│   │   ├── sign-in/page.tsx      # Página de inicio de sesión
│   │   └── sign-up/page.tsx      # Página de registro
│   └── api/
│       └── auth/[...all]/route.ts # Better Auth catch-all
│
├── components/
│   ├── ui/                       # shadcn/ui (Button, Input, Card, Label, Alert, Sonner)
│   ├── auth/
│   │   ├── SignInForm.tsx         # Formulario de login (RHF + Zod + better-auth client)
│   │   └── SignUpForm.tsx         # Formulario de registro
│   └── main-layout/
│       ├── MainLayoutHeader.tsx   # Header con logo y estado de sesión
│       └── SessionCard.tsx        # Tarjeta de info de sesión activa
│
├── lib/
│   ├── auth.ts                   # Configuración better-auth (servidor)
│   ├── auth-client.ts            # Cliente better-auth (navegador)
│   ├── prisma.ts                 # Instancia PrismaClient con adaptador SQLite
│   └── utils.ts                  # Helper cn() — clsx + tailwind-merge
│
├── validations/
│   └── auth/
│       └── auth-validations.ts   # Schemas Zod: SignUpSchema, SignInSchema + tipos inferidos
│
└── generated/
    └── prisma/                   # Código generado por Prisma (no editar manualmente)
```

---

## Validación

Todos los formularios usan **Zod** + `zodResolver` de react-hook-form:

```ts
// SignUpSchema — src/validations/auth/auth-validations.ts
const SignUpSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(8),
  passwordConfirmation: z.string().min(8),
}).refine(data => data.password === data.passwordConfirmation, { ... })

// SignInSchema
const SignInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})
```

- `mode: "all"` — valida en cambio, blur y submit
- Tipos inferidos directamente desde los schemas (`TSignUp`, `TSignIn`)

---

## UI & Estilos

- **Modo oscuro forzado** (`className="dark"` en `<body>`)
- **Tailwind CSS v4** con `@theme inline` para custom properties CSS
- **Fuentes:** Geist Sans, Geist Mono, JetBrains Mono (vía `next/font/google`)
- **Toasts:** sonner con `richColors`, posición `top-right`, `closeButton`, duración 2500ms

---

## Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# Base de datos SQLite
DATABASE_URL="file:./dev.db"

# URL pública de la app (usada por better-auth client)
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Secreto de better-auth (mín. 32 caracteres)
BETTER_AUTH_SECRET="tu_secreto_aqui_minimo_32_caracteres"
```

---

## Primeros Pasos

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env
# Edita .env con tus valores
```

### 3. Generar el cliente Prisma y aplicar migraciones

```bash
npx prisma migrate dev
npx prisma generate
```

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

---

## Scripts Disponibles

| Comando         | Descripción                      |
| --------------- | -------------------------------- |
| `npm run dev`   | Inicia el servidor de desarrollo |
| `npm run build` | Compila para producción          |
| `npm run start` | Inicia el servidor de producción |
| `npm run lint`  | Ejecuta ESLint                   |

/**
 * Instancia compartida de PrismaClient para queries de negocio.
 *
 * Centraliza el acceso a la base de datos SQLite en un único punto
 * de importación. Todos los módulos que necesiten consultar la base
 * de datos deben importar `prismaDB` desde aquí.
 *
 * @module lib/prisma
 *
 * @example
 * import { prismaDB } from '@/lib/prisma';
 *
 * const users = await prismaDB.user.findMany();
 *
 * @see {@link https://www.prisma.io/docs/concepts/components/prisma-client/working-with-prismaclient/instantiate-prisma-client}
 *
 * WARNING: Este módulo no implementa el patrón singleton global
 * (globalThis). En desarrollo, cada hot-reload crea una nueva instancia.
 * TODO: Agregar guard de singleton para evitar el warning de
 * "too many connections" durante el desarrollo.
 */

// Carga las variables de entorno del archivo .env antes de leer DATABASE_URL
import "dotenv/config";
// Adaptador de Prisma para el driver better-sqlite3 (requerido por Prisma 7+)
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
// Cliente Prisma generado en src/generated/prisma (output personalizado en schema.prisma)
import { PrismaClient } from "../generated/prisma/client";

// Leemos la URL de conexión desde el entorno — definida en .env como "file:./dev.db"
const connectionString = `${process.env.DATABASE_URL}`;

// El adaptador SQLite encapsula la conexión al archivo de base de datos
const adapter = new PrismaBetterSqlite3({ url: connectionString });

// Instanciamos PrismaClient pasando el adaptador en lugar del engine por defecto
const prismaDB = new PrismaClient({ adapter });

export { prismaDB };

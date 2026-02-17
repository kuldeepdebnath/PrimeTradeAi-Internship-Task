// prismaTransaction.ts
import prisma from "../config/database";
import { PrismaClient } from "../../generated/prisma";
import { config } from "../config/env";

/**
 * Wraps Prisma transactions with a longer timeout globally.
 * @param callback - the function that receives a transactional Prisma client
 * @param maxWait - maximum transaction duration in milliseconds (default 60s)
 */
// export async function runTransaction<T>(
//   callback: (tx: typeof prisma) => Promise<T>,
//   maxWait = 60000 // default 60 seconds
// ): Promise<T> {
//   return prisma.$transaction(callback, { maxWait });
// }

type TransactionClient = Omit<
  PrismaClient,
  "$connect" | "$disconnect" | "$on" | "$transaction" | "$extends"
>;

export async function runTransaction<T>(
  callback: (tx: TransactionClient) => Promise<T>,
  maxWait = config.TX_MAX_WAIT_MS,
  timeout = config.TX_TIMEOUT_MS
): Promise<T> {
  return prisma.$transaction(callback, { maxWait, timeout });
}

// sanitize the undefine fields
export function sanitizeUndefineForPrisma<T extends object>(data: T): T {
  return Object.fromEntries(
    Object.entries(data).filter(([_, v]) => v !== undefined)
  ) as T;
}

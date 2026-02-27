import { PrismaClient } from "@prisma/client";

if (process.env.NODE_ENV !== "production") {
  if (!global.prismaGlobal) {
    global.prismaGlobal = new PrismaClient();
  }
}

console.log("db.server.js: Initializing Prisma Client...");
const prisma = global.prismaGlobal ?? new PrismaClient();
console.log("db.server.js: Prisma Client initialized.");

export default prisma;

import prisma from "./src/config/prisma.js";

try {
    console.log("Testando consulta SQL...");
    await prisma.$queryRaw`SELECT 1 AS teste`;
    console.log("Consulta SQL funcionando!");
} catch (erro) {
    console.error("Erro completo:");
    console.dir(erro, { depth: 10 });
} finally {
    await prisma.$disconnect();
}

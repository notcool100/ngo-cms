import { PrismaClient } from "@prisma/client";

import { syncAbout, syncOptionsFromEnv } from "../lib/inwolag-sync";

const prisma = new PrismaClient();

syncAbout(prisma, syncOptionsFromEnv())
	.then(() => console.log("syncAbout completed."))
	.catch((error) => {
		console.error(error);
		process.exitCode = 1;
	})
	.finally(() => prisma.$disconnect());

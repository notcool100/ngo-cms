import { PrismaClient } from "@prisma/client";

import { syncSiteSettings, syncOptionsFromEnv } from "../lib/inwolag-sync";

const prisma = new PrismaClient();

syncSiteSettings(prisma, syncOptionsFromEnv())
	.then(() => console.log("syncSiteSettings completed."))
	.catch((error) => {
		console.error(error);
		process.exitCode = 1;
	})
	.finally(() => prisma.$disconnect());

import { PrismaClient } from "@prisma/client";

import { syncThematicAreas, syncOptionsFromEnv } from "../lib/inwolag-sync";

const prisma = new PrismaClient();

syncThematicAreas(prisma, syncOptionsFromEnv())
	.then(() => console.log("syncThematicAreas completed."))
	.catch((error) => {
		console.error(error);
		process.exitCode = 1;
	})
	.finally(() => prisma.$disconnect());

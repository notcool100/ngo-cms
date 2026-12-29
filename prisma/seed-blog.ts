import { PrismaClient } from "@prisma/client";

import { syncBlog, syncOptionsFromEnv } from "../lib/inwolag-sync";

const prisma = new PrismaClient();

syncBlog(prisma, syncOptionsFromEnv())
	.then(() => console.log("syncBlog completed."))
	.catch((error) => {
		console.error(error);
		process.exitCode = 1;
	})
	.finally(() => prisma.$disconnect());

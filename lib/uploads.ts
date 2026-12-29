import { readFile } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";

/** Where admin uploads are stored. Docker sets UPLOAD_DIR to a persistent volume. */
export const uploadRoot = () =>
	process.env.UPLOAD_DIR || join(process.cwd(), "public");

const CONTENT_TYPES: Record<string, string> = {
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".png": "image/png",
	".gif": "image/gif",
	".webp": "image/webp",
	".svg": "image/svg+xml",
	".pdf": "application/pdf",
	".txt": "text/plain; charset=utf-8",
	".csv": "text/csv; charset=utf-8",
};

/**
 * `next start` only serves public files that existed at startup, so files
 * uploaded later are served from disk by the /images and /documents routes.
 */
export async function serveUpload(folder: string, segments: string[]) {
	const root = resolve(uploadRoot(), folder);
	const filePath = resolve(root, ...segments);
	if (!filePath.startsWith(root + sep)) {
		return new Response("Not found", { status: 404 });
	}

	const extension = extname(filePath).toLowerCase();
	try {
		return new Response(await readFile(filePath), {
			headers: {
				"Content-Type": CONTENT_TYPES[extension] ?? "application/octet-stream",
				"Cache-Control": "public, max-age=31536000, immutable",
				"X-Content-Type-Options": "nosniff",
				// Stops scripts inside uploaded SVGs from running on this origin
				...(extension === ".svg" && { "Content-Security-Policy": "sandbox" }),
			},
		});
	} catch {
		return new Response("Not found", { status: 404 });
	}
}

import { serveUpload } from "@/lib/uploads";

export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ path: string[] }> },
) {
	return serveUpload("documents", (await params).path);
}

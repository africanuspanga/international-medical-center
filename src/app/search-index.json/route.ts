import { getSearchIndex } from "@/lib/search-index";

// Prebuilt list of everything the site search can find. The content
// functions are cached and tagged "cms", so this refreshes when staff save.
export async function GET() {
  const index = await getSearchIndex();
  return Response.json(index, {
    headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=86400" },
  });
}

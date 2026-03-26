import { NextResponse } from "next/server";
import { searchLibrary } from "@/lib/audius/service";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query")?.trim() ?? "";

  if (!query) {
    return NextResponse.json({ tracks: [], artists: [] });
  }

  try {
    const results = await searchLibrary(query);
    return NextResponse.json(results);
  } catch {
    return NextResponse.json(
      { message: "Search is temporarily unavailable." },
      { status: 500 },
    );
  }
}

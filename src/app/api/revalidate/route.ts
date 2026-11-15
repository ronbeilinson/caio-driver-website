import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { CONTENT_TAG } from "@/sanity/content";

export async function POST(req: NextRequest) {
  try {
    const { isValidSignature } = await parseBody<{ _type?: string }>(
      req,
      process.env.SANITY_REVALIDATE_SECRET,
    );

    if (!isValidSignature) {
      return new Response("Invalid signature", { status: 401 });
    }

    revalidateTag(CONTENT_TAG, { expire: 0 });
    return Response.json({ revalidated: true });
  } catch (err) {
    console.error("Revalidate error:", err);
    return new Response("Error", { status: 500 });
  }
}

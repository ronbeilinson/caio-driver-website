"use client";

/**
 * Embedded Sanity Studio. Visit /studio to edit site content.
 * Note: runs fully client-side; metadata is set in the layout.
 */
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export default function StudioPage() {
  return <NextStudio config={config} />;
}

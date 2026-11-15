/**
 * Seed Sanity with the content currently living in src/data/content.ts.
 * Run once after creating the Sanity project:
 *
 *   npx tsx scripts/seed-sanity.ts
 *
 * Requires env vars:
 *   NEXT_PUBLIC_SANITY_PROJECT_ID
 *   NEXT_PUBLIC_SANITY_DATASET  (defaults to "production")
 *   SANITY_WRITE_TOKEN          (create at sanity.io/manage > API > Tokens, "Editor" role)
 */
import { createClient } from "@sanity/client";
import {
  siteConfig,
  nav,
  about,
  workSections,
  contact,
  footer,
} from "../src/data/content";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_WRITE_TOKEN;

if (!projectId) throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID");
if (!token) throw new Error("Missing SANITY_WRITE_TOKEN");

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-10-01",
  token,
  useCdn: false,
});

async function seed() {
  const docs: Array<Record<string, unknown> & { _id: string; _type: string }> = [
    {
      _id: "siteSettings",
      _type: "siteSettings",
      siteName: siteConfig.name,
      siteTitle: siteConfig.title,
      description: siteConfig.description,
      url: siteConfig.url,
      contactEmail: contact.email,
      footerYear: footer.year,
      navLinks: nav.links.map((l) => ({ _key: l.href, label: l.label, href: l.href })),
      social: contact.social.map((s) => ({ _key: s.href, label: s.label, href: s.href })),
    },
    {
      _id: "homePage",
      _type: "homePage",
      leftAlt: "San Francisco",
      leftHref: "/about",
      rightAlt: "Wildland firefighters",
      rightHref: "/work",
    },
    {
      _id: "aboutPage",
      _type: "aboutPage",
      photoAlt: about.photoAlt,
      paragraphs: about.paragraphs,
      credits: about.credits.map((c) => ({ _key: c.label, label: c.label, href: c.href })),
    },
    {
      _id: "workPage",
      _type: "workPage",
      heroAlt: "",
      sections: workSections.map((s, si) => ({
        _key: `section-${si}`,
        _type: "section",
        title: s.title,
        works: s.works.map((w, wi) => ({
          _key: `work-${si}-${wi}`,
          _type: "work",
          title: w.title,
          outlet: w.outlet,
          year: w.year,
          description: w.description,
          linkLabel: w.link?.label,
          linkHref: w.link?.href,
        })),
      })),
    },
    {
      _id: "contactPage",
      _type: "contactPage",
      photoAlt: "",
      location: "San Francisco, CA",
    },
  ];

  const tx = client.transaction();
  for (const doc of docs) tx.createOrReplace(doc);
  await tx.commit();

  console.log(`Seeded ${docs.length} documents into dataset "${dataset}".`);
  console.log("Next: upload images in /studio for the home, about, work, and contact pages.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

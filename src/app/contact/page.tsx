import SiteNav from "@/components/SiteNav";
import Image from "next/image";
import { getContactPage, getSiteSettings } from "@/sanity/content";

export const metadata = {
  title: "Contact — Caio Driver",
};

export default async function ContactPage() {
  const [page, settings] = await Promise.all([
    getContactPage(),
    getSiteSettings(),
  ]);

  return (
    <>
      <SiteNav />
      <main className="h-[calc(100dvh-80px)] flex flex-col md:flex-row">
        <div className="relative flex-1 min-h-48">
          <Image
            src={page.photo}
            alt={page.photoAlt}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col justify-end px-10 pb-16 pt-10 md:w-80 shrink-0">
          <p className="font-sans text-xs text-ink-light uppercase tracking-widest mb-10">
            contact
          </p>
          <div className="space-y-2">
            <p className="font-serif italic text-2xl text-ink">{settings.siteName}</p>
            <p className="font-sans text-sm text-ink-light">{page.location}</p>
          </div>
          <a
            href={`mailto:${settings.contactEmail}`}
            className="mt-10 font-sans text-sm text-ink underline underline-offset-4 decoration-rule hover:decoration-ink transition-colors"
          >
            {settings.contactEmail}
          </a>
        </div>
      </main>
    </>
  );
}

import Nav from "@/components/Nav";
import Image from "next/image";
import { contact } from "@/data/content";

export const metadata = {
  title: "Contact — Caio Driver",
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="h-[calc(100dvh-80px)] flex flex-col md:flex-row">
        {/* Photo */}
        <div className="relative flex-1 min-h-48">
          <Image
            src="/images/sf.png"
            alt=""
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Contact info */}
        <div className="flex flex-col justify-end px-10 pb-16 pt-10 md:w-80 shrink-0">
          <p className="font-sans text-xs text-ink-light uppercase tracking-widest mb-10">
            contact
          </p>
          <div className="space-y-2">
            <p className="font-serif italic text-2xl text-ink">Caio Driver</p>
            <p className="font-sans text-sm text-ink-light">San Francisco, CA</p>
          </div>
          <a
            href={`mailto:${contact.email}`}
            className="mt-10 font-sans text-sm text-ink underline underline-offset-4 decoration-rule hover:decoration-ink transition-colors"
          >
            {contact.email}
          </a>
        </div>
      </main>
    </>
  );
}

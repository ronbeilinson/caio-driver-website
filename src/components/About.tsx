import Image from "next/image";
import { getAboutPage, getSiteSettings } from "@/sanity/content";

export default async function About() {
  const [about, settings] = await Promise.all([
    getAboutPage(),
    getSiteSettings(),
  ]);

  return (
    <div className="px-8 pt-16 pb-24 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row gap-10 items-start">
        <div className="relative w-52 h-52 mx-auto sm:-ml-4 sm:w-[20rem] sm:h-[26rem] md:w-[22rem] md:h-[28rem] shrink-0 overflow-hidden">
          <Image
            src={about.photo}
            alt={about.photoAlt}
            fill
            className="object-cover object-top grayscale mix-blend-multiply"
            sizes="(min-width: 768px) 352px, (min-width: 640px) 320px, 100vw"
          />
        </div>

        <div>
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className="font-serif text-xl md:text-2xl leading-relaxed text-ink"
              >
                {p}
                {i === about.paragraphs.length - 1 && (
                  <>
                    {" "}
                    I am reachable{" "}
                    <a
                      href={`mailto:${settings.contactEmail}`}
                      className="underline underline-offset-2 hover:text-ink-light transition-colors"
                    >
                      here
                    </a>
                    .
                  </>
                )}
              </p>
            ))}
          </div>

          {about.credits.length > 0 && (
            <p className="mt-8 font-sans text-sm text-ink-light">
              Published in{" "}
              {about.credits.map((c, i) => (
                <span key={c.label}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-ink transition-colors"
                  >
                    {c.label}
                  </a>
                  {i < about.credits.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

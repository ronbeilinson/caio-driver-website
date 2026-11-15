import { getSiteSettings } from "@/sanity/content";

export default async function Contact() {
  const { contactEmail, social } = await getSiteSettings();

  return (
    <section id="contact" className="px-8 py-24 max-w-5xl mx-auto">
      <div className="border-t border-rule pt-16 grid md:grid-cols-[1fr_2fr] gap-12 md:gap-20">
        <p className="font-sans text-sm text-ink-light">contact</p>

        <div>
          <a
            href={`mailto:${contactEmail}`}
            className="font-serif italic text-2xl md:text-3xl text-ink underline underline-offset-4 decoration-rule hover:decoration-ink transition-colors"
          >
            {contactEmail}
          </a>

          {social.length > 0 && (
            <div className="mt-8 flex gap-6">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-ink-light underline underline-offset-2 hover:text-ink transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

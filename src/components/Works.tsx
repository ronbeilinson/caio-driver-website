import Image from "next/image";
import { workSections } from "@/data/content";

export default function Works() {
  return (
    <div>
      <div className="px-8 pt-10 flex justify-center">
        <div className="relative w-[840px] aspect-[4/2] overflow-hidden">
          <Image
            src="/images/rustic-land.png"
            alt=""
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      <div className="px-8 py-20 max-w-[788px] mx-auto">
        {workSections.map((section, si) => (
          <div key={section.id} className={si > 0 ? "mt-2" : ""}>
            {/* Section label extends into a hairline — like a chapter opening */}
            <div
              className={`flex items-center gap-5 ${section.works.length === 1 ? "mb-5" : "mb-10"}`}
            >
              <span className="font-sans text-[11px] tracking-[0.3em] uppercase text-ink-light shrink-0">
                {section.title}
              </span>
              <div className="flex-1 h-px bg-rule" />
            </div>

            <div>
              {section.works.map((work, wi) => {
                const Tag = work.link ? "a" : "div";
                const linkProps = work.link
                  ? {
                      href: work.link.href,
                      target: "_blank" as const,
                      rel: "noopener noreferrer",
                    }
                  : {};
                return (
                  <div key={work.id}>
                    {wi > 0 && <div className="h-px bg-rule" />}
                    <Tag
                      {...linkProps}
                      className={`block ${section.works.length === 1 ? "py-5" : "py-8"} group`}
                    >
                      <div className="flex items-start justify-between gap-8">
                        <h2 className="font-sans font-semibold text-xl md:text-2xl text-ink leading-snug">
                          {work.title}
                          {work.outlet && (
                            <span className="font-normal text-ink-light text-[18px] md:text-[22px]"> {work.outlet}</span>
                          )}
                        </h2>
                        <span className="font-sans text-xs text-ink-light whitespace-nowrap shrink-0 mt-1">
                          {work.year}
                        </span>
                      </div>
                      {work.link && (
                        <span className="mt-2 inline-block font-sans text-xs text-ink-light md:opacity-0 md:group-hover:opacity-100 md:transition-opacity">
                          {work.link.label} ↗
                        </span>
                      )}
                    </Tag>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

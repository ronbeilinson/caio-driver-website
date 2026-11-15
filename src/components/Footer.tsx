import { getSiteSettings } from "@/sanity/content";

export default async function Footer() {
  const { siteName, footerYear } = await getSiteSettings();
  return (
    <footer className="px-8 py-10 max-w-5xl mx-auto">
      <div className="border-t border-rule pt-8 flex justify-between items-center">
        <span className="font-serif italic text-sm text-ink-light">
          {siteName}
        </span>
        <span className="font-sans text-xs text-ink-light">
          © {footerYear}
        </span>
      </div>
    </footer>
  );
}

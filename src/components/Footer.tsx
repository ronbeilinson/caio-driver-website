import { siteConfig, footer } from "@/data/content";

export default function Footer() {
  return (
    <footer className="px-8 py-10 max-w-5xl mx-auto">
      <div className="border-t border-rule pt-8 flex justify-between items-center">
        <span className="font-serif italic text-sm text-ink-light">
          {siteConfig.name}
        </span>
        <span className="font-sans text-xs text-ink-light">
          © {footer.year}
        </span>
      </div>
    </footer>
  );
}

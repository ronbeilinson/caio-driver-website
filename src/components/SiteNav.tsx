import { getSiteSettings } from "@/sanity/content";
import Nav from "./Nav";

export default async function SiteNav() {
  const { siteName, navLinks } = await getSiteSettings();
  return <Nav siteName={siteName} links={navLinks} />;
}

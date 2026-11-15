/**
 * Content fetchers that pull from Sanity when configured, and fall back to
 * the static content file otherwise. Components consume the normalized
 * shapes below and never branch on data source.
 */
import { sanityClient } from "./client";
import { urlForImage } from "./image";
import { isSanityConfigured } from "./env";
import {
  SITE_SETTINGS_QUERY,
  HOME_PAGE_QUERY,
  ABOUT_PAGE_QUERY,
  WORK_PAGE_QUERY,
  CONTACT_PAGE_QUERY,
} from "./queries";
import {
  siteConfig as fallbackSite,
  nav as fallbackNav,
  about as fallbackAbout,
  workSections as fallbackWork,
  contact as fallbackContact,
  footer as fallbackFooter,
} from "@/data/content";

export const CONTENT_TAG = "site-content";

async function sanityFetch<T>(query: string): Promise<T | null> {
  if (!sanityClient) return null;
  try {
    return await sanityClient.fetch<T>(
      query,
      {},
      { next: { tags: [CONTENT_TAG], revalidate: 60 } },
    );
  } catch (err) {
    console.error("Sanity fetch failed:", err);
    return null;
  }
}

export type NavLink = { label: string; href: string };

export type SiteSettings = {
  siteName: string;
  siteTitle: string;
  description: string;
  url: string;
  ogImage: string;
  contactEmail: string;
  footerYear: string;
  navLinks: NavLink[];
  social: NavLink[];
};

export async function getSiteSettings(): Promise<SiteSettings> {
  type Raw = {
    siteName?: string;
    siteTitle?: string;
    description?: string;
    url?: string;
    ogImage?: string;
    contactEmail?: string;
    footerYear?: string;
    navLinks?: NavLink[];
    social?: NavLink[];
  };
  const data = isSanityConfigured ? await sanityFetch<Raw>(SITE_SETTINGS_QUERY) : null;
  return {
    siteName: data?.siteName ?? fallbackSite.name,
    siteTitle: data?.siteTitle ?? fallbackSite.title,
    description: data?.description ?? fallbackSite.description,
    url: data?.url ?? fallbackSite.url,
    ogImage: data?.ogImage ?? fallbackSite.ogImage,
    contactEmail: data?.contactEmail ?? fallbackContact.email,
    footerYear: data?.footerYear ?? fallbackFooter.year,
    navLinks: data?.navLinks?.length ? data.navLinks : fallbackNav.links,
    social: data?.social ?? fallbackContact.social,
  };
}

export type HomePanel = { src: string; alt: string; href: string };
export type HomePage = { left: HomePanel; right: HomePanel };

export async function getHomePage(): Promise<HomePage> {
  type Raw = {
    leftImage?: unknown;
    leftAlt?: string;
    leftHref?: string;
    rightImage?: unknown;
    rightAlt?: string;
    rightHref?: string;
  };
  const data = isSanityConfigured ? await sanityFetch<Raw>(HOME_PAGE_QUERY) : null;
  const leftUrl = data?.leftImage ? urlForImage(data.leftImage)?.url() : null;
  const rightUrl = data?.rightImage ? urlForImage(data.rightImage)?.url() : null;
  return {
    left: {
      src: leftUrl ?? "/images/sf.png",
      alt: data?.leftAlt ?? "San Francisco",
      href: data?.leftHref ?? "/about",
    },
    right: {
      src: rightUrl ?? "/images/firemen.png",
      alt: data?.rightAlt ?? "Wildland firefighters",
      href: data?.rightHref ?? "/work",
    },
  };
}

export type AboutPage = {
  photo: string;
  photoAlt: string;
  paragraphs: string[];
  credits: NavLink[];
};

export async function getAboutPage(): Promise<AboutPage> {
  type Raw = {
    photo?: unknown;
    photoAlt?: string;
    paragraphs?: string[];
    credits?: NavLink[];
  };
  const data = isSanityConfigured ? await sanityFetch<Raw>(ABOUT_PAGE_QUERY) : null;
  const photoUrl = data?.photo ? urlForImage(data.photo)?.url() : null;
  return {
    photo: photoUrl ?? "/images/headshot.png",
    photoAlt: data?.photoAlt ?? fallbackAbout.photoAlt,
    paragraphs: data?.paragraphs?.length ? data.paragraphs : fallbackAbout.paragraphs,
    credits: data?.credits?.length ? data.credits : fallbackAbout.credits,
  };
}

export type Work = {
  title: string;
  outlet?: string;
  year: string;
  description: string;
  linkLabel?: string;
  linkHref?: string;
};

export type WorkSection = {
  title: string;
  works: Work[];
};

export type WorkPage = {
  heroImage: string;
  heroAlt: string;
  sections: WorkSection[];
};

export async function getWorkPage(): Promise<WorkPage> {
  type Raw = {
    heroImage?: unknown;
    heroAlt?: string;
    sections?: WorkSection[];
  };
  const data = isSanityConfigured ? await sanityFetch<Raw>(WORK_PAGE_QUERY) : null;
  const heroUrl = data?.heroImage ? urlForImage(data.heroImage)?.url() : null;

  const fallbackSections: WorkSection[] = fallbackWork.map((s) => ({
    title: s.title,
    works: s.works.map((w) => ({
      title: w.title,
      outlet: w.outlet,
      year: w.year,
      description: w.description,
      linkLabel: w.link?.label,
      linkHref: w.link?.href,
    })),
  }));

  return {
    heroImage: heroUrl ?? "/images/rustic-land.png",
    heroAlt: data?.heroAlt ?? "",
    sections: data?.sections?.length ? data.sections : fallbackSections,
  };
}

export type ContactPage = {
  photo: string;
  photoAlt: string;
  location: string;
};

export async function getContactPage(): Promise<ContactPage> {
  type Raw = {
    photo?: unknown;
    photoAlt?: string;
    location?: string;
  };
  const data = isSanityConfigured ? await sanityFetch<Raw>(CONTACT_PAGE_QUERY) : null;
  const photoUrl = data?.photo ? urlForImage(data.photo)?.url() : null;
  return {
    photo: photoUrl ?? "/images/sf.png",
    photoAlt: data?.photoAlt ?? "",
    location: data?.location ?? "San Francisco, CA",
  };
}

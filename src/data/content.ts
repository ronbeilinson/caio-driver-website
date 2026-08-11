// ─── Site Content ────────────────────────────────────────────────────────────
// Edit this file to update any text or links on the site.
// Images go in /public/images/ and are referenced by filename below.

export const siteConfig = {
  name: "Caio Driver",
  title: "Caio Driver",
  description: "Caio Driver is a writer",
  url: "https://caiodriver.com",
  ogImage: "/images/og.jpg",
};

export const nav = {
  links: [
    { label: "about", href: "/about" },
    { label: "work", href: "/work" },
    { label: "contact", href: "/contact" },
  ],
};

export const hero = {
  // Each string becomes its own line. Keep it spare — think statement, not tagline.
  lines: ["right now,", "Caio Driver", "is writing", "a novel."],
};

export const about = {
  photo: "/images/caio.jpg",
  photoAlt: "Caio Driver",
  paragraphs: [
    "I'm a writer from San Francisco. My short works have appeared in Witness, North American Review, Zyzzyva, and The Drift. I received my MFA from the University of Wyoming, and I'm working on a novel based on the years I spent working as a wildland firefighter.",
    "Besides writing, I was a firefighter for nine years. I work now as an engagement producer on KQED's Forum, and teach continuing education to the Unite Here labor union, with the LEAD Project.",
  ],
  // These appear as linked credits at the end of the bio
  credits: [
    {
      label: "North American Review",
      href: "https://northamericanreview.org/open-space/nonfiction-caio-driver",
    },
    {
      label: "Witness",
      href: "https://witness.blackmountaininstitute.org/issues/winter-2023/denim-heart/",
    },
    {
      label: "ZYZZYVA",
      href: "https://www.zyzzyva.org/contributor/caio-driver/",
    },
    {
      label: "The Drift",
      href: "https://www.thedriftmag.com/mention/summer-2023/",
    },
  ],
};

export type Work = {
  id: string;
  title: string;
  outlet?: string;
  year: string;
  description: string;
  link?: { label: string; href: string };
};

export type WorkSection = {
  id: string;
  title: string;
  works: Work[];
};

export const workSections: WorkSection[] = [
  {
    id: "short-fiction",
    title: "short fiction",
    works: [
      {
        id: "denim-heart",
        title: "Denim Heart",
        outlet: "Witness",
        year: "2023",
        description:
          "Harnan Samson has a bunch of socks and one eye. He works at a convenience store off the 21st South freeway in Salt Lake City.",
        link: {
          label: "Read",
          href: "https://witness.blackmountaininstitute.org/issues/winter-2023/denim-heart/",
        },
      },
    ],
  },
  {
    id: "essays",
    title: "essays",
    works: [
      {
        id: "chasing-fire",
        title: "Chasing Fire",
        outlet: "North American Review",
        year: "2022",
        description:
          "In early August we are in western Idaho chasing lightning bolts that always beat us to the ground.",
        link: {
          label: "Read",
          href: "https://northamericanreview.org/open-space/nonfiction-caio-driver",
        },
      },
    ],
  },
  {
    id: "reviews",
    title: "reviews",
    works: [
      {
        id: "against-the-good-story",
        title: "Against the Good Story: Dog Days by Emily LaBarge",
        outlet: "ZYZZYVA",
        year: "forthcoming",
        description: "",
      },
      {
        id: "working-fires",
        title: "Working Fires: A Look Inside the Life of Hotshots",
        outlet: "ZYZZYVA",
        year: "2026",
        description:
          "Three memoirs about wildland firefighters, read against the backdrop of the Lahaina, Palisades, and Eaton fires.",
        link: {
          label: "Read",
          href: "https://www.zyzzyva.org/contributor/caio-driver/",
        },
      },
      {
        id: "kafka-gaze",
        title: "A Kafka Gaze: 'Animal Stories' by Kate Zambreno",
        outlet: "ZYZZYVA",
        year: "2025",
        description:
          "On Zambreno's collection, and on the moments of recognition between humans and captive animals.",
        link: {
          label: "Read",
          href: "https://www.zyzzyva.org/contributor/caio-driver/",
        },
      },
      {
        id: "hr-1586",
        title:
          "H.R. 1586, Forest Protection and Wildland Firefighter Safety Act of 2023",
        outlet: "The Drift",
        year: "2023",
        description:
          "On a federal dispute over fire retardant near waterways, and how it has overshadowed the harder question of what wildland firefighters are paid.",
        link: {
          label: "Read",
          href: "https://www.thedriftmag.com/mention/summer-2023/",
        },
      },
    ],
  },
  {
    id: "audio",
    title: "audio",
    works: [
      {
        id: "bay-area-museums",
        title: "Facing Headwinds, Bay Area Museums Adapt",
        outlet: "KQED Forum",
        year: "2026",
        description: "",
        link: {
          label: "Listen",
          href: "https://www.kqed.org/forum/2010101913923/facing-headwinds-bay-area-museums-adapt",
        },
      },
      {
        id: "amy-goodman",
        title:
          "Amy Goodman Wants Corporate Media to 'Steal This Story, Please!'",
        outlet: "KQED Forum",
        year: "2026",
        description: "",
        link: {
          label: "Listen",
          href: "https://www.kqed.org/forum/2010101913532/amy-goodman-wants-corporate-media-to-steal-this-story-please",
        },
      },
      {
        id: "sf-pedestrian-safety",
        title:
          "San Francisco Has Tried to Make its Streets Safer for Pedestrians – Has it Worked?",
        outlet: "KQED Forum",
        year: "2026",
        description: "",
        link: {
          label: "Listen",
          href: "https://www.kqed.org/forum/2010101913450/san-francisco-has-tried-to-make-its-streets-safer-for-pedestrians-has-it-worked",
        },
      },
    ],
  },
];

export const contact = {
  email: "caio.driver@gmail.com",
  social: [] as { label: string; href: string }[],
};

export const footer = {
  year: "2026",
};

// GROQ queries. Keep each one pulling only the fields the component needs.
export const SITE_SETTINGS_QUERY = /* groq */ `
  *[_type == "siteSettings"][0]{
    siteName,
    siteTitle,
    description,
    url,
    "ogImage": ogImage.asset->url,
    contactEmail,
    footerYear,
    navLinks[]{ label, href },
    social[]{ label, href }
  }
`;

export const HOME_PAGE_QUERY = /* groq */ `
  *[_type == "homePage"][0]{
    leftImage,
    leftAlt,
    leftHref,
    rightImage,
    rightAlt,
    rightHref
  }
`;

export const ABOUT_PAGE_QUERY = /* groq */ `
  *[_type == "aboutPage"][0]{
    photo,
    photoAlt,
    paragraphs,
    credits[]{ label, href }
  }
`;

export const WORK_PAGE_QUERY = /* groq */ `
  *[_type == "workPage"][0]{
    heroImage,
    heroAlt,
    sections[]{
      title,
      works[]{
        title,
        outlet,
        year,
        description,
        linkLabel,
        linkHref
      }
    }
  }
`;

export const CONTACT_PAGE_QUERY = /* groq */ `
  *[_type == "contactPage"][0]{
    photo,
    photoAlt,
    location
  }
`;

import { site } from "@/lib/site";

const socialImage = { url: "/opengraph-image", width: 1200, height: 630, alt: site.title };

export const sharedOpenGraph = {
  type: "website",
  locale: "en_IN",
  siteName: site.name,
  images: [socialImage],
};
export const sharedTwitter = { card: "summary_large_image", images: [socialImage.url] };

/**
 * Metadata for a page: title, description, canonical URL and social previews.
 * `path` is the route, e.g. "/event".
 */
export function pageMetadata({ title, description, path, noindex = false }) {
  // Page-level openGraph/twitter objects replace the layout's rather than merging,
  // so the shared fields (image, site name, card type) are repeated here.
  const socialTitle = title ? `${title} · ${site.name}` : site.title;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...sharedOpenGraph,
      title: socialTitle,
      description,
      url: path,
    },
    twitter: { ...sharedTwitter, title: socialTitle, description },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

const KIND = {
  Notes: { label: "Notes", blurb: "module-wise syllabus and notes" },
  PreYearQuestion: { label: "Question Papers", blurb: "previous year question papers" },
};

/**
 * Metadata for a study-material page. Pages that are still placeholders pass
 * `stub: true`: they're kept out of search results and the sitemap until filled in.
 */
export function studyMetadata({ semester, kind, code, name, stub = false }) {
  const path = ["/studymaterial", `S${semester}`, kind, code].filter(Boolean).join("/");
  const k = KIND[kind];
  let title;
  let description;

  if (code) {
    const course = name ? `${name} (${code})` : code;
    title = `${course} ${k.label} · Semester ${semester}`;
    description = `KTU ${course} ${k.blurb} for Semester ${semester} B.Tech Computer Science and Engineering, shared by ACES, Sahrdaya College.`;
  } else if (kind) {
    title = `${k.label} · Semester ${semester}`;
    description = `KTU ${k.blurb} for every Semester ${semester} B.Tech CSE course, shared by ACES, Sahrdaya College.`;
  } else {
    title = `Study Materials · Semester ${semester}`;
    description = `KTU notes and previous year question papers for Semester ${semester} B.Tech Computer Science and Engineering, shared by ACES, Sahrdaya College.`;
  }

  return pageMetadata({ title, description, path, noindex: stub });
}

const college = {
  "@type": "CollegeOrUniversity",
  name: site.college.name,
  url: site.college.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.college.locality,
    addressRegion: site.college.region,
    addressCountry: site.college.country,
  },
};

/** The association and the website, for the home page. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": `${site.url}/#organization`,
        name: site.fullName,
        alternateName: site.name,
        url: site.url,
        logo: `${site.url}/icon.png`,
        description: site.description,
        sameAs: [site.instagram, site.github],
        parentOrganization: college,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.title,
        publisher: { "@id": `${site.url}/#organization` },
        inLanguage: "en-IN",
      },
    ],
  };
}

/** Events that have a date, for the events page. */
export function eventsJsonLd(events) {
  const absolute = (src) =>
    typeof src === "string" ? new URL(src, site.url).href : src?.src && new URL(src.src, site.url).href;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: events
      .filter((e) => e.date)
      .map((e, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Event",
          name: e.title,
          description: e.description,
          startDate: e.date,
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          location: { "@type": "Place", name: site.college.name, address: college.address },
          organizer: { "@type": "Organization", name: site.fullName, url: site.url },
          ...(e.image && { image: absolute(e.image) }),
          ...(e.register && { url: e.register }),
        },
      })),
  };
}

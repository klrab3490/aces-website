// Site-wide facts used for metadata, the sitemap and structured data.
export const site = {
  name: "ACES",
  fullName: "Association of Computer Engineering Students (ACES)",
  title: "ACES · CSE Association, Sahrdaya College",
  description:
    "ACES is the official association of the Department of Computer Science and Engineering, Sahrdaya College of Engineering & Technology, Kodakara: events, student projects, faculty and KTU study materials.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://aces-web.vercel.app").replace(/\/$/, ""),
  college: {
    name: "Sahrdaya College of Engineering and Technology",
    url: "https://www.sahrdaya.ac.in",
    locality: "Kodakara",
    region: "Kerala",
    country: "IN",
  },
  instagram: "https://www.instagram.com/aces_scet/",
  github: "https://github.com/klrab3490/aces-website",
  keywords: [
    "ACES",
    "ACES Sahrdaya",
    "Sahrdaya College of Engineering",
    "SCET",
    "CSE Sahrdaya",
    "computer science association",
    "KTU notes",
    "KTU previous year question papers",
    "Kodakara",
  ],
};

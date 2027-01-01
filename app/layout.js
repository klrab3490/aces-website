import { sharedOpenGraph, sharedTwitter } from "@/lib/seo";
import { site } from "@/lib/site";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";
import "@/styles/globals.css";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s · ACES" },
  description: site.description,
  applicationName: site.name,
  keywords: site.keywords,
  authors: [{ name: "ACES, Sahrdaya College", url: site.url }],
  creator: "ACES",
  category: "education",
  alternates: { canonical: "/" },
  openGraph: {
    ...sharedOpenGraph,
    title: site.title,
    description: site.description,
    url: "/",
  },
  twitter: { ...sharedTwitter, title: site.title, description: site.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b14" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${body.variable} ${display.variable}`}>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Navbar />
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

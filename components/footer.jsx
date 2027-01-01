import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { navLinks } from "@/lib/nav";

const socials = [
  { href: "https://www.instagram.com/aces_scet/", label: "Instagram", icon: FaInstagram },
  { href: "https://www.linkedin.com/in/aces2022/", label: "LinkedIn", icon: FaLinkedin },
  { href: "https://github.com/aces2022", label: "GitHub", icon: FaGithub },
];

const contributors = [
  { name: "Rahul A B", href: "https://rahulab.vercel.app" },
  { name: "Jose Antony" },
  { name: "Vivek K J", href: "https://www.vivekkj.in" },
  { name: "Joel Jaison", href: "https://www.joeljaison.me" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t bg-muted/30">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <Image src="/aces.png" alt="" width={40} height={30} className="dark:hidden" />
            <Image src="/aces-white.png" alt="" width={40} height={30} className="hidden dark:block" />
            <span className="font-heading text-lg font-bold tracking-[0.2em]">ACES</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Association of the Department of Computer Science and Engineering, Sahrdaya College of Engineering
            &amp; Technology, Kodakara.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid size-9 place-items-center rounded-full border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold">Explore</h3>
          <ul className="space-y-2 text-sm">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="text-muted-foreground transition-colors hover:text-foreground">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold">Built by</h3>
          <ul className="space-y-2 text-sm">
            {contributors.map(({ name, href }) => (
              <li key={name}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {name}
                  </a>
                ) : (
                  <span className="text-muted-foreground">{name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} ACES, Sahrdaya College of Engineering &amp; Technology
      </div>
    </footer>
  );
}

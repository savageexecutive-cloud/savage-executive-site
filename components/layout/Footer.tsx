import Link from "next/link";
import { SITE } from "@/lib/constants";

const serviceLinks = [
  { label: "Executive Pastor Bootcamp", href: "/bootcamp" },
  { label: "The Money Executive", href: "/the-money-executive" },
  { label: "Speaking & Keynotes", href: "/speaking" },
];

const resourceLinks = [
  { label: "The Briefing", href: "/briefing" },
  { label: "Writing", href: "/blog" },
  { label: "Podcast", href: "/podcast" },
  { label: "Savage Advantage Scorecard", href: "/scorecard" },
  { label: "About Steve", href: "/about" },
  { label: "The Savage Advantage Playbook", href: "/scorecard" },
];

const socialLinks = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@SavageExecutive/podcasts",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/savageexecutive",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export function Footer() {
  const links = [...serviceLinks, ...resourceLinks].filter(
    (l, n, all) => all.findIndex((x) => x.label === l.label) === n
  );
  return (
    <footer className="border-t border-border bg-primary-dark">
      <div className="wrap py-20">
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-14">
          <div>
            <p className="display-lg">
              <span className="text-bone tracking-[0.04em]">SAVAGE</span>{" "}
              <span className="italic text-gold-light">Executive</span>
            </p>
            <p className="lede mt-5">Wisdom for the weight you carry.</p>
            <p className="mt-8">
              <a className="arrow-link" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </p>
            <div className="mt-8 flex gap-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-ash hover:text-gold-light transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          <nav className="grid sm:grid-cols-2 gap-x-8 gap-y-3 content-start" aria-label="Footer">
            {links.map((link) => {
              // The Money Executive page is a static file, so it needs a full page load.
              const FooterLink = link.href === "/the-money-executive" ? "a" : Link;
              return (
                <FooterLink
                  key={link.label}
                  href={link.href}
                  className="text-bone/80 hover:text-gold-light transition-colors"
                >
                  {link.label}
                </FooterLink>
              );
            })}
          </nav>
        </div>
        <p className="mt-20 text-base text-ash">
          &copy; {new Date().getFullYear()} Savage Executive
        </p>
      </div>
    </footer>
  );
}

import {Github, Instagram, Linkedin, Mail, Twitter} from 'lucide-react';
import {NAV_LINKS, SITE_CONFIG} from '../data/siteConfig';

export function Footer() {
  const socialLinks = [
    {label: 'GitHub', href: SITE_CONFIG.socials.github, Icon: Github},
    {label: 'LinkedIn', href: SITE_CONFIG.socials.linkedin, Icon: Linkedin},
    {label: 'X (Twitter)', href: SITE_CONFIG.socials.x, Icon: Twitter},
    {label: 'Instagram', href: SITE_CONFIG.socials.instagram, Icon: Instagram},
    {label: 'Email', href: `mailto:${SITE_CONFIG.email}`, Icon: Mail},
  ];

  return (
    <footer className="border-t border-zinc-200/80 bg-[#FAFAFA] py-12 dark:border-zinc-800/80 dark:bg-[#0A0A0B]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              {SITE_CONFIG.brandFull}
            </a>
            <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
              {SITE_CONFIG.location} · {SITE_CONFIG.email}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-sm text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500 dark:text-zinc-400 dark:hover:text-zinc-50"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socialLinks.map(({label, href, Icon}) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
                target={href.startsWith('http') ? '_blank' : undefined}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-50"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-zinc-200/80 pt-6 text-xs text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandFull}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

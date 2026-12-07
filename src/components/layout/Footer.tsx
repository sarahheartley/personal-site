import { profile } from "@/config/portfolio";

const socialLinks = [
  { label: "Email", href: profile.social.email },
  { label: "GitHub", href: profile.social.github },
  { label: "LinkedIn", href: profile.social.linkedin },
  ...(profile.social.twitter
    ? [{ label: "Twitter", href: profile.social.twitter }]
    : []),
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 border-t border-stone-200 py-10 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {year} {profile.name}
        </p>
        <ul className="flex gap-5">
          {socialLinks.map((link) => {
            const external = !link.href.startsWith("mailto:");
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="transition-colors hover:text-stone-900"
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}

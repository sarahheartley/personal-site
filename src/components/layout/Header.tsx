import { navLinks, profile } from "@/config/portfolio";

export function Header() {
  return (
    <header className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-3xl items-center justify-between py-6">
        <a href="#hero" className="font-serif text-lg font-medium text-stone-900">
          {profile.name}
        </a>

        <nav aria-label="Main">
          <ul className="flex items-center gap-5 text-sm text-stone-600">
            {navLinks
              .filter((link) => link.href !== "#hero")
              .map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-stone-900">
                    {link.label}
                  </a>
                </li>
              ))}
            <li>
              <a href={profile.social.email} className="transition-colors hover:text-stone-900">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

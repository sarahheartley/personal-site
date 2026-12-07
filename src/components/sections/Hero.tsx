import { profile } from "@/config/portfolio";

export function Hero() {
  return (
    <section id="hero" className="px-4 pt-20 pb-16 sm:px-6 sm:pt-28 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm text-stone-500">
          {profile.title} · {profile.location}
        </p>

        <h1 className="mt-4 font-serif text-5xl font-medium tracking-tight text-stone-900 sm:text-6xl">
          {profile.name}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700">
          {profile.tagline}
        </p>

        <ul className="mt-8 space-y-2 text-stone-700">
          {profile.focusAreas.map((area) => (
            <li key={area} className="flex gap-3">
              <span className="text-stone-400" aria-hidden="true">
                –
              </span>
              {area}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <a
            href={profile.social.email}
            className="rounded-md bg-stone-900 px-5 py-2.5 font-medium text-stone-50 transition-colors hover:bg-stone-700"
          >
            Get in touch
          </a>
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              className="font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 transition-colors hover:decoration-stone-900"
            >
              Résumé
            </a>
          )}
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 transition-colors hover:decoration-stone-900"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

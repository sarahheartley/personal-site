import { profile, skillCategories, skills } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSkills() {
  return (
    <section id="about" className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl border-t border-stone-200 pt-16">
        <SectionHeading title="About" description={profile.bio} />

        {profile.education && (
          <p className="mt-4 text-sm text-stone-500">{profile.education}</p>
        )}

        <dl className="mt-12 space-y-6">
          {skillCategories.map((category) => (
            <div
              key={category.key}
              className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-6"
            >
              <dt className="text-sm font-medium text-stone-500">
                {category.label}
              </dt>
              <dd className="text-stone-800">
                {skills
                  .filter((skill) => skill.category === category.key)
                  .map((skill) => skill.name)
                  .join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

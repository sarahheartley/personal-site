import { projects, projectsNotice } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl border-t border-stone-200 pt-16">
        <SectionHeading title={projectsNotice.title} />

        {projects.length > 0 ? (
          <div className="mt-10 divide-y divide-stone-200">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="mt-4 leading-relaxed text-stone-700">
            {projectsNotice.message}
          </p>
        )}
      </div>
    </section>
  );
}

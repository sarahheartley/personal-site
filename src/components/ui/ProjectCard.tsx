import type { Project } from "@/config/portfolio";

interface ProjectCardProps {
  project: Project;
}

const linkClass =
  "font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 transition-colors hover:decoration-stone-900";

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="py-8 first:pt-0">
      <h3 className="font-serif text-xl font-medium text-stone-900">
        {project.title}
      </h3>

      <p className="mt-2 leading-relaxed text-stone-700">
        {project.description}
      </p>

      <p className="mt-3 text-sm text-stone-500">
        {project.techStack.join(" · ")}
      </p>

      {(project.liveUrl || project.sourceUrl) && (
        <div className="mt-4 flex gap-5 text-sm">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Visit
            </a>
          )}
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Source
            </a>
          )}
        </div>
      )}
    </article>
  );
}

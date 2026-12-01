import Image from "next/image";

import { ImagePlaceholder } from "@/components/image-placeholder";
import { type Project, type ProjectType } from "@/lib/site-data";
import { uniconImages } from "@/lib/unicon-images";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  projectType: ProjectType;
  project: Project;
  photoPlaceholder: string;
};

const projectSurfaceClasses = {
  "architecture-engineering": "bg-surface-architecture/25",
  "urban-planning": "bg-surface-planning/25",
  "heritage-conservation": "bg-surface-conservation/25",
  "interior-design": "bg-surface-interiors/25",
  "project-management": "bg-surface-delivery/25",
} as const;

/**
 * A Project on the Projects page. Renders only the fields the Project has, and
 * carries the Project's slug as its id so homepage cards can link straight to
 * it.
 */
export function ProjectCard({ projectType, project, photoPlaceholder }: ProjectCardProps) {
  const image = project.imageKey ? uniconImages[project.imageKey] : null;
  const surfaceClass =
    projectSurfaceClasses[projectType.slug as keyof typeof projectSurfaceClasses] ??
    "bg-card";

  return (
    <article
      id={project.slug}
      className={cn(
        "flex scroll-mt-8 flex-col overflow-hidden border border-border/70 text-card-foreground",
        surfaceClass,
      )}
    >
      {image ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1280px) 380px, (min-width: 768px) 48vw, 100vw"
            className="object-cover"
            style={{ objectPosition: image.position }}
          />
        </div>
      ) : (
        <ImagePlaceholder
          label={photoPlaceholder}
          className="aspect-[16/10] border-0 border-b"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl leading-tight sm:text-2xl">
          {project.name}
        </h3>
        {project.location ? (
          <p className="mt-2 text-sm text-muted-foreground">{project.location}</p>
        ) : null}
        {project.status ? (
          <p className="mt-4 text-sm font-medium leading-6 text-primary">
            {project.status}
          </p>
        ) : null}
      </div>
    </article>
  );
}

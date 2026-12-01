import Image from "next/image";

import { ProjectCard } from "@/components/project-card";
import { type ProjectType } from "@/lib/site-data";
import { uniconImages } from "@/lib/unicon-images";

type ProjectSectionsProps = {
  projectTypes: readonly ProjectType[];
  emptyState: string;
  photoPlaceholder: string;
};

export function ProjectSections({
  projectTypes,
  emptyState,
  photoPlaceholder,
}: ProjectSectionsProps) {
  return (
    <section className="mx-auto w-full max-w-7xl space-y-16 px-6 py-12 lg:px-10 lg:py-16">
      {projectTypes.map((projectType) => {
        // The provisional area image illustrates the Area of Practice as a
        // whole; it sits beside the heading so no single Project is shown
        // with a photograph of other work.
        const areaImage = uniconImages[projectType.imageKey];

        return (
          <section key={projectType.slug} id={projectType.slug} className="scroll-mt-8">
            <div className="mb-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end">
              <div className="max-w-2xl border-l-4 border-primary pl-5">
                <h2 className="font-heading text-3xl font-medium leading-tight sm:text-4xl">
                  {projectType.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                  {projectType.summary}
                </p>
              </div>
              <div className="relative aspect-[16/7] overflow-hidden border border-border/70">
                <Image
                  src={areaImage.src}
                  alt={areaImage.alt}
                  fill
                  sizes="(min-width: 1280px) 520px, (min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: areaImage.position }}
                />
              </div>
            </div>
            {projectType.projects.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {projectType.projects.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    projectType={projectType}
                    project={project}
                    photoPlaceholder={photoPlaceholder}
                  />
                ))}
              </div>
            ) : (
              <p className="border border-dashed border-border px-6 py-8 text-sm text-muted-foreground">
                {emptyState}
              </p>
            )}
          </section>
        );
      })}
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getProject, projectsHref } from "@/lib/projects";
import { uniconImages } from "@/lib/unicon-images";

/**
 * Homepage list of award-winning and nominated Projects. Cards are text-led;
 * a Project that later gains its own photograph (`imageKey`) shows it above
 * the text with no change here. The award wording is the Project's `status`.
 */
export function AwardProjects({
  projectSlugs,
}: {
  projectSlugs: readonly string[];
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {projectSlugs.map((slug) => {
        const { project, projectType } = getProject(slug);
        const image = project.imageKey ? uniconImages[project.imageKey] : null;

        return (
          <Link
            key={project.slug}
            href={projectsHref(project.slug)}
            className="group flex min-h-full flex-col overflow-hidden border border-border/70 bg-background shadow-[0_12px_35px_rgba(34,24,18,0.06)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(34,24,18,0.13)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transform-none motion-reduce:transition-none"
          >
            {image ? (
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1280px) 380px, (min-width: 640px) 46vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: image.position }}
                />
              </div>
            ) : null}
            <div className="flex flex-1 flex-col p-6">
              <div className="mb-5 h-1.5 w-12 bg-primary" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {projectType.title}
              </p>
              <h3 className="mt-3 font-heading text-xl font-semibold leading-tight sm:text-2xl">
                {project.name}
              </h3>
              {project.location ? (
                <p className="mt-2 text-sm text-muted-foreground">
                  {project.location}
                </p>
              ) : null}
              <p className="mt-5 text-sm font-medium leading-6 text-primary">
                {project.status}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
                View Project
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

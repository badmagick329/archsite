import { projectTypes } from "@/lib/projects";

export const projectsContent = {
  meta: {
    title: "Projects",
    description:
      "UNICON projects across architecture and engineering, urban planning, heritage conservation, interior design and project management.",
  },
  header: {
    eyebrow: "Projects",
    title: "Projects across five Areas of Practice.",
  },
  emptyState: "Projects to follow.",
  photoPlaceholder: "Photograph to follow",
  projectTypes,
} as const;

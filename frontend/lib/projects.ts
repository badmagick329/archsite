import { type Project, type ProjectType } from "@/lib/site-data";

/**
 * The single list of Areas of Practice and their Projects. The Projects page,
 * the homepage's Featured projects and its Award-winning projects all read
 * from here, so a Project's name, location and recognition are written once.
 *
 * Names follow the old site. `summary` is the client brief's one-line
 * description of each area, copied verbatim. `imageKey` is the provisional
 * area image shown beside each area heading on Projects.
 */
export const projectTypes = [
  {
    slug: "architecture-engineering",
    title: "Architecture & Engineering",
    summary:
      "Architectural design and development of educational, healthcare, residential, commercial and public buildings.",
    imageKey: "architecture",
    projects: [
      {
        slug: "arts-council-bahawalpur",
        name: "Arts Council Building",
        location: "Bahawalpur",
      },
      {
        slug: "cas-water-muet-jamshoro",
        name: "Center of Advanced Studies (Water)",
        location: "MUET, Jamshoro",
      },
      {
        slug: "cas-energy-uet-peshawar",
        name: "Center of Advanced Studies (Energy)",
        location: "UET, Peshawar",
      },
      {
        slug: "cas-university-of-agriculture-faisalabad",
        name: "Center of Advanced Studies",
        location: "University of Agriculture, Faisalabad",
      },
      {
        slug: "mira-phailbus-centre-kinnaird",
        name: "Mira Phailbus Centre",
        location: "Kinnaird College for Women, Lahore",
      },
      {
        slug: "royal-palm-golf-country-club",
        name: "Royal Palm Golf and Country Club",
        location: "Lahore",
      },
      {
        slug: "expo-centre-lahore",
        name: "Expo Centre",
        location: "Fortress Stadium, Lahore",
      },
      {
        slug: "karmanwala-darbar-okara",
        name: "Karmanwala Darbar",
        location: "Okara",
      },
      {
        slug: "usaid-schools-bagh",
        name: "USAID Schools",
        location: "Bagh District, AJK",
        status: "Design-Build Institute of America Honor Award, 2012",
      },
      {
        slug: "sos-junior-school-lahore",
        name: "SOS Junior School",
        location: "Lahore",
        status: "Nominated for the Aga Khan Award for Architecture",
      },
      {
        slug: "bank-of-punjab",
        name: "The Bank of Punjab",
      },
    ],
  },
  {
    slug: "urban-planning",
    title: "Urban Planning",
    summary:
      "Master planning, urban development, housing, industrial planning and the regeneration of existing urban areas.",
    imageKey: "delivery",
    projects: [
      {
        slug: "green-palms-gwadar",
        name: "Green Palms Housing Project",
        location: "Gwadar",
      },
      // Master plan plus water supply and sewerage design; the client placed
      // it under Urban Planning (client notes, 2026-12-01).
      {
        slug: "fort-munro",
        name: "Fort Munro",
        location: "Dera Ghazi Khan",
      },
      {
        slug: "rohtas-fort-jhelum",
        name: "Rohtas Fort",
        location: "Jhelum",
      },
      {
        slug: "lahore-fort-infrastructure-plan",
        name: "Lahore Fort Infrastructure and Environmental Plan",
        location: "Lahore",
      },
      {
        slug: "shalimar-gardens-lahore",
        name: "Shalimar Gardens",
        location: "Lahore",
      },
      {
        slug: "ghanta-ghar-multan",
        name: "Ghanta Ghar",
        location: "Multan",
      },
      {
        slug: "peshawar-beautification-plan",
        name: "Beautification & Development Plan of Peshawar",
        status: "Asian Townscape Award, 2016",
      },
      {
        slug: "hussain-agahi-urban-renewal",
        name: "Urban Renewal of Hussain Agahi",
        location: "Multan",
        status: "Nominated for the Aga Khan Award for Architecture",
      },
      {
        slug: "skardu-khaplu-master-plan",
        name: "Master Plan of Skardu & Khaplu",
        location: "Gilgit-Baltistan",
      },
    ],
  },
  {
    slug: "heritage-conservation",
    title: "Heritage Conservation",
    summary:
      "Conservation, restoration and rehabilitation of historic buildings, monuments and sites of cultural significance.",
    imageKey: "conservation",
    projects: [
      {
        slug: "gpo-murree",
        name: "GPO",
        location: "Murree",
      },
      {
        slug: "services-club-multan",
        name: "Services Club",
        location: "Multan",
        status: "ARCASIA Award for Architectural Excellence in Conservation, 1999–2000",
      },
    ],
  },
  {
    slug: "interior-design",
    title: "Interior Design",
    summary:
      "Design and refurbishment of residential, commercial, corporate and institutional interiors.",
    imageKey: "interiors",
    projects: [
      {
        slug: "al-baraka-bank",
        name: "Al Baraka Bank (formerly Emirates Bank)",
      },
      // The client asked for the branch count rather than a list of cities.
      {
        slug: "mcb-bank",
        name: "MCB Bank",
        location: "40 branches",
      },
    ],
  },
  {
    slug: "project-management",
    title: "Project Management",
    summary: "Feasibility studies, coordination, and supervision.",
    imageKey: "delivery",
    projects: [],
  },
] as const satisfies readonly ProjectType[];

export type ProjectTypeSlug = (typeof projectTypes)[number]["slug"];

/** Anchor on the Projects page for an Area of Practice or a single Project. */
export function projectsHref(slug: string) {
  return `/projects#${slug}`;
}

export function getProjectType(slug: ProjectTypeSlug): ProjectType {
  const projectType = projectTypes.find((item) => item.slug === slug);
  if (!projectType) throw new Error(`Unknown Area of Practice: ${slug}`);
  return projectType;
}

/**
 * Looks a Project up by slug together with its Area of Practice. Homepage
 * sections reference Projects by slug, so a typo fails the render instead of
 * shipping a card that links to nothing.
 */
export function getProject(slug: string): {
  project: Project;
  projectType: ProjectType;
} {
  for (const projectType of projectTypes) {
    const project = (projectType.projects as readonly Project[]).find(
      (item) => item.slug === slug,
    );
    if (project) return { project, projectType };
  }
  throw new Error(`Unknown Project: ${slug}`);
}

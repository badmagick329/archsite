import { type Project, type ProjectType } from "@/lib/site-data";

/**
 * The single list of Areas of Practice and their Projects. The Projects page,
 * the homepage's Featured projects and its Award-winning projects all read
 * from here, so a Project's name, location and recognition are written once.
 *
 * Names follow the old site. `summary` is the client brief's one-line
 * description of each area, copied verbatim. `imageKey` picks the area's own
 * photograph, shown beside each area heading on Projects; each Project's
 * `image` is a photograph of that Project alone.
 */
export const projectTypes = [
  {
    slug: "architecture-engineering",
    title: "Architecture & Engineering",
    summary:
      "Architectural design and development of educational, healthcare, residential, commercial and public buildings.",
    imageKey: "architecture",
    // The client wants the first row to open with colour, so the three pale
    // buildings follow it (client chat, 2026-12-04). On the three-column
    // grid each group of three is a row.
    projects: [
      {
        slug: "cas-university-of-agriculture-faisalabad",
        name: "Center of Advanced Studies",
        location: "University of Agriculture, Faisalabad",
        image: {
          src: "/images/unicon/projects/cas-university-of-agriculture-faisalabad.webp",
          alt: "Front of the Center of Advanced Studies building at the University of Agriculture, Faisalabad",
        },
      },
      {
        slug: "mira-phailbus-centre-kinnaird",
        name: "Mira Phailbus Centre",
        location: "Kinnaird College for Women, Lahore",
        image: {
          src: "/images/unicon/projects/mira-phailbus-centre-kinnaird.webp",
          alt: "Brick courtyard and lawn of the Mira Phailbus Centre, Kinnaird College for Women, Lahore",
        },
      },
      {
        slug: "royal-palm-golf-country-club",
        name: "Royal Palm Golf and Country Club",
        location: "Lahore",
        image: {
          src: "/images/unicon/projects/royal-palm-golf-country-club.webp",
          alt: "Clubhouse of the Royal Palm Golf and Country Club, Lahore, seen across a lawn",
        },
      },
      {
        slug: "arts-council-bahawalpur",
        name: "Arts Council Building",
        location: "Bahawalpur",
        image: {
          src: "/images/unicon/projects/arts-council-bahawalpur.webp",
          alt: "Beige facade of the Arts Council Building in Bahawalpur",
        },
      },
      {
        slug: "cas-water-muet-jamshoro",
        name: "Center of Advanced Studies (Water)",
        location: "MUET, Jamshoro",
        image: {
          src: "/images/unicon/projects/cas-water-muet-jamshoro.webp",
          alt: "Center of Advanced Studies (Water) building behind a lawn at MUET, Jamshoro",
        },
      },
      {
        slug: "cas-energy-uet-peshawar",
        name: "Center of Advanced Studies (Energy)",
        location: "UET, Peshawar",
        image: {
          src: "/images/unicon/projects/cas-energy-uet-peshawar.webp",
          alt: "Entrance court of the Center of Advanced Studies (Energy) at UET, Peshawar",
        },
      },
      {
        slug: "expo-centre-lahore",
        name: "Expo Centre",
        location: "Fortress Stadium, Lahore",
        image: {
          src: "/images/unicon/projects/expo-centre-lahore.webp",
          alt: "Expo Centre at Fortress Stadium, Lahore, behind a lawn",
        },
      },
      {
        slug: "usaid-schools-bagh",
        name: "USAID Schools",
        location: "Bagh District, AJK",
        status: "Design-Build Institute of America Honor Award, 2012",
        image: {
          src: "/images/unicon/projects/usaid-schools-bagh.webp",
          alt: "Red-roofed USAID school buildings on a wooded hillside, Bagh District",
        },
      },
      // One card for the Lahore and Multan campuses; the Lahore photo is the
      // cleaner of the two sets (client chat, 2026-12-02).
      {
        slug: "lgs-schools",
        name: "LGS Schools",
        location: "Lahore and Multan",
        image: {
          src: "/images/unicon/projects/lgs-schools.webp",
          alt: "Red-brick LGS school building with arched balconies and curved external staircases",
        },
      },
      // The only photo is a captioned scan of a print, too raw for a card;
      // the firm is sending photos (client chat, 2026-12-02).
      {
        slug: "asr-hostel",
        name: "ASR Hostel",
      },
      {
        slug: "multan-arts-council",
        name: "Multan Arts Council",
        location: "Multan",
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
    imageKey: "planning",
    projects: [
      {
        slug: "green-palms-gwadar",
        name: "Green Palms Housing Project",
        location: "Gwadar",
        image: {
          src: "/images/unicon/projects/green-palms-gwadar.webp",
          alt: "Foundation works on site at the Green Palms Housing Project, Gwadar",
        },
      },
      // Master plan plus water supply and sewerage design; the client placed
      // it under Urban Planning (client chat, 2026-12-01).
      {
        slug: "fort-munro",
        name: "Fort Munro",
        location: "Dera Ghazi Khan",
        image: {
          src: "/images/unicon/projects/fort-munro.webp",
          alt: "Lake and stone embankments at Fort Munro, Dera Ghazi Khan",
        },
      },
      {
        slug: "rohtas-fort-jhelum",
        name: "Rohtas Fort",
        location: "Jhelum",
        image: {
          src: "/images/unicon/projects/rohtas-fort-jhelum.webp",
          alt: "Gateway of Rohtas Fort, Jhelum",
        },
      },
      {
        slug: "lahore-fort-infrastructure-plan",
        name: "Lahore Fort Infrastructure and Environmental Plan",
        location: "Lahore",
        image: {
          src: "/images/unicon/projects/lahore-fort-infrastructure-plan.webp",
          alt: "Postern gate in the walls of Lahore Fort",
        },
      },
      {
        slug: "shalimar-gardens-lahore",
        name: "Shalimar Gardens",
        location: "Lahore",
        image: {
          src: "/images/unicon/projects/shalimar-gardens-lahore.webp",
          alt: "Fountain tank at Shalimar Gardens, Lahore",
        },
      },
      {
        slug: "ghanta-ghar-multan",
        name: "Ghanta Ghar",
        location: "Multan",
        image: {
          src: "/images/unicon/projects/ghanta-ghar-multan.webp",
          alt: "Ghanta Ghar clock tower and building, Multan",
        },
      },
      {
        slug: "peshawar-beautification-plan",
        name: "Beautification & Development Plan of Peshawar",
        status: "Asian Townscape Award, 2016",
        image: {
          src: "/images/unicon/projects/peshawar-beautification-plan.webp",
          alt: "Aerial rendering of a landscaped corridor, Beautification & Development Plan of Peshawar",
        },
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
        image: {
          src: "/images/unicon/projects/skardu-khaplu-master-plan.webp",
          alt: "Skardu valley beneath the mountains of Gilgit-Baltistan",
        },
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
        image: {
          src: "/images/unicon/projects/gpo-murree.webp",
          alt: "Red-roofed GPO building in Murree",
        },
      },
      // The client's folder filed it under architecture, but the client chose
      // conservation, as the old site had it (client chat, 2026-12-01).
      {
        slug: "karmanwala-darbar-okara",
        name: "Karmanwala Darbar",
        location: "Okara",
        image: {
          src: "/images/unicon/projects/karmanwala-darbar-okara.webp",
          alt: "White domed building of Karmanwala Darbar, Okara",
        },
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
        image: {
          src: "/images/unicon/projects/al-baraka-bank.webp",
          alt: "Banking hall of Al Baraka Bank with timber counters",
        },
      },
      // The client asked for the branch count rather than a list of cities.
      {
        slug: "mcb-bank",
        name: "MCB Bank",
        location: "40 branches",
        image: {
          src: "/images/unicon/projects/mcb-bank.webp",
          alt: "Teller counters in an MCB Bank branch",
        },
      },
      // The client placed Hardee's and First Women Bank here provisionally
      // and is double-checking with the firm (client chat, 2026-12-02).
      {
        slug: "first-women-bank",
        name: "First Women Bank",
        image: {
          src: "/images/unicon/projects/first-women-bank.webp",
          alt: "Corridor with glass partitions and timber trim in a First Women Bank office",
        },
      },
      {
        slug: "hardees",
        name: "Hardee's",
        image: {
          src: "/images/unicon/projects/hardees.webp",
          alt: "Hardee's dining area with red booths, timber ceiling baffles and glazed frontage",
        },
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

export type UniconImage = {
  src: string;
  alt: string;
  position?: string;
};

export type UniconImageKey =
  | "architecture"
  | "planning"
  | "conservation"
  | "interiors"
  | "delivery"
  | "engineering";

/**
 * Site-wide photographs: the hero slides, one image per Area of Practice
 * (keyed to match the areas) and the Contact banner. Each Project's own
 * photograph lives with the Project in `lib/projects.ts`.
 */
export const uniconImages = {
  logo: {
    src: "/images/unicon/logo-mark.webp",
    alt: "UNICON Consulting",
  },
  heroSlides: [
    {
      src: "/images/unicon/hero-brick-building.webp",
      alt: "Historic brick building and garden in Lahore",
      position: "center",
    },
    {
      src: "/images/unicon/hero-expo-centre.webp",
      alt: "Expo Centre at Fortress Stadium, Lahore, behind a lawn",
      position: "center",
    },
    {
      src: "/images/unicon/hero-white-building.webp",
      alt: "White colonnaded building with a balustraded roofline",
      position: "center",
    },
    {
      src: "/images/unicon/hero-kinnaird-courtyard.webp",
      alt: "Brick courtyard of the Mira Phailbus Centre, Kinnaird College for Women, Lahore",
      position: "center",
    },
    {
      src: "/images/unicon/hero-royal-palm.webp",
      alt: "Entrance canopy of the Royal Palm Golf and Country Club, Lahore",
      position: "center",
    },
  ],
  architecture: {
    src: "/images/unicon/area-architecture.webp",
    alt: "White building with a pedimented portico behind a lawn",
    position: "center",
  },
  planning: {
    src: "/images/unicon/area-planning.webp",
    alt: "Lake among the hills at Fort Munro, Dera Ghazi Khan",
    position: "center",
  },
  conservation: {
    src: "/images/unicon/area-conservation.webp",
    alt: "Domed white pavilion with carved arches and timber doors",
    position: "center",
  },
  interiors: {
    src: "/images/unicon/area-interiors.webp",
    alt: "Banking hall of Al Baraka Bank with timber counters and workstations",
    position: "center",
  },
  engineering: {
    src: "/images/unicon/commercial-interior.webp",
    alt: "Commercial interior with glazed partitions and stair",
    position: "center",
  },
  delivery: {
    src: "/images/unicon/structure-site.webp",
    alt: "Construction foundations and site team",
    position: "center",
  },
} as const satisfies Record<string, UniconImage | readonly UniconImage[]>;

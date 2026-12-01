export const homeContent = {
  hero: {
    eyebrow: "UNICON CONSULTING · EST. 1975",
    // The brief's message, split only so the opening words can carry the
    // brand accent; joined with a space it reads verbatim.
    message: {
      accent: "Over 50 years",
      rest: "in architecture, planning and engineering.",
    },
    cta: "Explore our work",
  },
  about: {
    title: "About Us",
    paragraphs: [
      "Established in Lahore in 1975, UNICON is a multidisciplinary consultancy providing professional services in architecture, urban and regional planning, engineering, heritage conservation and project management.",
      "Our work encompasses a diverse portfolio of projects in education, healthcare, housing, industry, infrastructure and cultural heritage. Over the years, we have worked closely with government institutions, development authorities, international organisations and private clients, both in Pakistan and overseas.",
      "With expertise drawn from several professional disciplines, we are able to undertake projects from their initial conception and feasibility through to detailed design and implementation.",
    ],
    cta: "More About UNICON",
  },
  projectLocations: {
    title: "Project Locations",
  },
  // Homepage cards for the Areas of Practice. Titles and descriptions come
  // from the shared Projects data; only the card image and colour strip are
  // homepage-specific.
  practiceAreas: {
    title: "Our Expertise",
    description:
      "Integrated expertise across the built environment, from early planning and design through implementation and delivery.",
    items: [
      { slug: "architecture-engineering", imageKey: "architecture", tone: "architecture" },
      { slug: "urban-planning", imageKey: "conservation", tone: "planning" },
      { slug: "heritage-conservation", imageKey: "interiors", tone: "conservation" },
      { slug: "interior-design", imageKey: "interiors", tone: "interiors" },
      { slug: "project-management", imageKey: "delivery", tone: "delivery" },
    ],
  },
  // Provisional selection, to be revisited once project photographs are
  // reviewed. Must not repeat a Project listed under `awards`.
  featuredProjects: {
    title: "Featured projects",
    description: "Selected work across UNICON's Areas of Practice.",
    cta: "View All Projects",
    photoPlaceholder: "Photograph to follow",
    projectSlugs: [
      "arts-council-bahawalpur",
      "cas-water-muet-jamshoro",
      "mira-phailbus-centre-kinnaird",
      "green-palms-gwadar",
      "gpo-murree",
      "royal-palm-golf-country-club",
    ],
  },
  // Each award's wording is the Project's `status` in the shared data.
  awards: {
    title: "Award-winning projects",
    projectSlugs: [
      "services-club-multan",
      "usaid-schools-bagh",
      "peshawar-beautification-plan",
      "sos-junior-school-lahore",
      "hussain-agahi-urban-renewal",
    ],
  },
  collaborations: {
    items: [
      { label: "UNICEF", logo: "/images/unicon/clients/unicef.svg" },
      { label: "UNESCO", logo: "/images/unicon/clients/unesco.svg" },
      { label: "USAID", logo: "/images/unicon/clients/usaid.webp" },
      { label: "World Bank", logo: "/images/unicon/clients/world-bank.svg" },
      { label: "National Highway Authority" },
      { label: "Capital Development Authority" },
    ],
  },
  contact: {
    panel: {
      title: "Start a conversation.",
      description:
        "For project enquiries, collaborations or further information about our work, contact our Lahore office.",
    },
  },
} as const;

export const whoWeAreContent = {
  meta: {
    title: "Who We Are",
    description:
      "UNICON Consulting, a Lahore architecture, planning and engineering practice founded in 1975 by Parvez Latif Qureshi: history, team and awards.",
  },
  header: {
    eyebrow: "Who We Are",
    title: "Architecture, planning and development since 1975.",
    description:
      "A Lahore-based practice working across buildings, settlements, infrastructure, conservation and implementation.",
  },
  // Background, founder and team copy is the client's 2026-12-01 content brief, verbatim.
  background: {
    title: "Background",
    paragraphs: [
      "UNICON was established in Lahore in 1975 by architect and planner Parvez Latif Qureshi. Originally founded as UNICON International, the firm was conceived as a multidisciplinary consultancy, bringing together architecture, urban planning and engineering at a time of considerable urban and infrastructural development in Pakistan.",
      "Over the years, UNICON developed a particular interest in the relationship between architecture and the broader processes of urban and regional development. Its early work in housing, infrastructure and land development was followed by an increasing involvement in public-sector projects, regional planning, rural development and community-based programmes. In 1998, the firm was incorporated as UNICON Consulting Services (Pvt.) Ltd.",
      "An important dimension of UNICON's work has been its involvement in the social sector, particularly in education, healthcare and the improvement of low-income neighbourhoods. Working with government institutions and international development organisations has brought the firm into projects with complex social, economic and environmental considerations. Its involvement in the reconstruction of educational and healthcare facilities following the 2005 earthquake is a significant part of this experience.",
      "Alongside the development of new buildings and infrastructure, UNICON has maintained a longstanding interest in the conservation of Pakistan's architectural heritage. Its work in this field extends from the restoration and rehabilitation of individual buildings to conservation planning for monuments and the renewal of historic urban areas.",
      "Today, the firm draws on over 50 years of professional experience. The diversity of its work has contributed to an organisational structure in which architects, planners, engineers and specialist consultants work closely together, allowing UNICON to remain involved in projects from their initial planning and design through to construction and implementation.",
    ],
  },
  founder: {
    label: "Founder & Chief Executive",
    title: "Parvez Latif Qureshi",
    paragraphs: [
      "Parvez Latif Qureshi is an architect and planner with over five decades of experience in architecture and urban development in Pakistan and abroad. A graduate of the University of Engineering and Technology, Lahore, he went on to pursue postgraduate studies in urban settlements at the Massachusetts Institute of Technology (MIT).",
      "His professional interests have long extended beyond architecture to matters of housing, community development and social welfare. Through his work with public institutions and international development organisations, he has been involved in the improvement of low-income neighbourhoods, the development of educational and healthcare facilities, and reconstruction in disaster-affected areas.",
      "He also takes a keen interest in Pakistan's architectural and cultural heritage, having contributed to the conservation of several historic buildings and religious sites. As founder and Chief Executive of UNICON, he continues to be actively involved in the firm's work.",
    ],
  },
  team: {
    title: "Our Team",
    paragraphs: [
      "UNICON brings together professionals with different academic backgrounds, technical expertise and years of experience. The team includes architects, urban planners, engineers, conservation specialists, researchers and project management professionals. Over the course of its history, UNICON has worked with several generations of architects, planners, engineers and other professionals. Their contributions have been an important part of the development of the firm and its work over the years.",
      "The firm also works in association with local and international consultants, drawing on specialist expertise according to the requirements of individual projects.",
    ],
    members: [
      { name: "FARRUKH JAMAL", role: "PROJECTS MANAGER" },
      { name: "RABIA QURESHI", role: "ARCHITECT" },
      { name: "AMNA SAEED", role: "ARCHITECT" },
      { name: "RANA HABIB AHMAD", role: "STRUCTURE ENGINEER" },
      { name: "MAQSOOD AHMAD", role: "ELECTRICAL ENGINEER" },
      { name: "SYED SHAHZAD RAZA", role: "HVAC & MECHANICAL ENGINEER" },
      {
        name: "MUHAMMAD ATIF ABDUL JABBAR",
        role: "MANAGER FINANCE/COMPANY SECRETARY",
      },
      { name: "TAHIR AMIN", role: "ASSISTANT ARCHITECT" },
      { name: "BABAR ANJUM", role: "ARCHITECT" },
    ],
  },
  recognition: {
    label: "Recognition",
    title: "Awards and Recognition",
    description:
      "Selected awards and nominations across conservation, reconstruction, planning and architecture.",
    items: [
      {
        year: "1999–2000",
        award: "ARCASIA Award for Architecture — Conservation",
        project: "Services Club, Multan",
        image: {
          src: "/images/unicon/awards/arcasia-services-club.webp",
          alt: "ARCASIA award certificate for Services Club, Multan",
        },
      },
      {
        year: "2012",
        award: "Honor Award — Design-Build Institute of America",
        project: "Earthquake-resistant schools programme",
        image: {
          src: "/images/unicon/awards/dbia-schools-programme.webp",
          alt: "DBIA Honor Award for earthquake-resistant schools in Pakistan",
        },
      },
      {
        year: "2016",
        award: "Asian Townscape Award",
        project: "Peshawar beautification plan",
        image: {
          src: "/images/unicon/awards/asian-townscape-peshawar.webp",
          alt: "Asian Townscape Award letter for the Peshawar beautification plan",
        },
      },
      {
        year: "Nomination",
        award: "Aga Khan Award for Architecture",
        project: "SOS Junior School, Lahore",
      },
      {
        year: "Nomination",
        award: "Aga Khan Award for Architecture",
        project: "Hussain Agahi Urban Renewal, Multan",
      },
    ],
  },
} as const;

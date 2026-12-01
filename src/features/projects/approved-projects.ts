import { projectCoverUrl } from "@/lib/sanity/projectCoverUrl";
import type { SanityProjectCard } from "@/lib/sanity/queries/projects.queries";

export type ProjectDiscipline = "Integrated MEP" | "Fire protection" | "Automation & BMS" | "Security & ELV" | "Water Infrastructure" | "Other projects";

type ProjectPhoto = { src: string; alt: string };

export type ProjectCard = {
  key: string;
  title: string;
  location?: string;
  discipline: ProjectDiscipline;
  description: string;
  image?: string | null;
  imageAlt?: string;
  imagePosition?: string;
  imageFit?: "cover" | "contain";
  status?: "ongoing";
  photos?: readonly ProjectPhoto[];
};

/** Confirmed project names and scopes supplied by AMASPACE for its corporate profile. */
export const approvedProjects: readonly ProjectCard[] = [
  {
    key: "edo-community-water-supply",
    title: "80,000-Litre Solar-Powered Community Water Supply Project",
    location: "Edo State, Nigeria",
    discipline: "Water Infrastructure",
    status: "ongoing",
    description: "An ongoing solar-powered water supply project for a community in Edo State, with 80,000 litres of storage capacity.",
    image: "/projects/edo-water-tank.webp",
    imageAlt: "Elevated water storage tank on a steel support tower at the Edo State project site",
    imageFit: "contain",
    photos: [
      { src: "/projects/edo-water-tower-construction.webp", alt: "Steel water tank support tower during construction" },
    ],
  },
  {
    key: "eden-project",
    title: "Eden Project",
    location: "Lagos, Nigeria",
    discipline: "Automation & BMS",
    description: "AMASPACE deployed HVAC and a building management system (BMS) for a luxury residence with six bedrooms and two living rooms.",
    image: "/projects/eden-exterior.webp",
    imageAlt: "Eden Project residence and pool courtyard in Lagos",
    imagePosition: "50% 56%",
    photos: [
      { src: "/projects/eden-hvac-installation.webp", alt: "Insulated HVAC ductwork during installation at Eden Project" },
      { src: "/projects/eden-ceiling-grilles.webp", alt: "Linear air grilles in a finished ceiling at Eden Project" },
    ],
  },
  {
    key: "anoh-gas-plant",
    title: "ANOH Gas Plant",
    location: "Control room & field auxiliary room",
    discipline: "Fire protection",
    description: "HVAC and precision cooling integration, with installation and commissioning of fire detection and Novec 1230 suppression systems for control room and electrical auxiliary areas.",
    image: "/projects/anoh-control-room.webp",
    imageAlt: "Control room infrastructure at the ANOH Gas Plant project",
    photos: [
      { src: "/projects/anoh-control-equipment.webp", alt: "Equipment racks at the ANOH Gas Plant project" },
      { src: "/projects/anoh-suppression.webp", alt: "Fire suppression cylinders at the ANOH Gas Plant project" },
    ],
  },
  {
    key: "bat-smart-boiler",
    title: "British American Tobacco — Smart Boiler",
    discipline: "Automation & BMS",
    description: "Siemens PLC/HMI programming, automation integration, installation and commissioning for boiler monitoring and control.",
    image: "/projects/bat-smart-boiler.webp",
    imageAlt: "Boiler plant at the British American Tobacco Smart Boiler project",
    photos: [
      { src: "/projects/bat-boiler-cabinet.webp", alt: "Interior of a control cabinet from the Smart Boiler project" },
    ],
  },
  {
    key: "miskay-accra",
    title: "Miskay Fashion House",
    location: "Accra, Ghana",
    discipline: "Integrated MEP",
    description: "Design, supply, installation and commissioning of HVAC, electrical installations, fire detection and alarm, CCTV surveillance and access control systems.",
    image: "/projects/miskay-accra.webp",
    imageAlt: "Miskay Fashion House project building in Accra, Ghana",
    photos: [
      { src: "/projects/miskay-accra-interior.webp", alt: "Interior engineering work at Miskay Fashion House in Accra" },
    ],
  },
  {
    key: "bat-beam-detection",
    title: "British American Tobacco — Beam Detection",
    discipline: "Fire protection",
    description: "Supply, installation and commissioning of beam smoke detectors and the associated fire alarm system at an industrial facility.",
    image: "/projects/bat-beam-detector.webp",
    imageAlt: "Beam detector installation work at the British American Tobacco project",
    imagePosition: "50% 30%",
    photos: [
      { src: "/projects/bat-fire-panel.webp", alt: "Siemens fire alarm panel from the Beam Detection project" },
      { src: "/projects/bat-beam-installation.webp", alt: "High-level fire detection installation at the British American Tobacco facility" },
    ],
  },
  {
    key: "cornerstone-tower",
    title: "Cornerstone Tower",
    discipline: "Automation & BMS",
    description: "Installation of Siemens Desigo CC for building management. Associated project interfaces include generator operating-parameter monitoring and fire-pump status monitoring.",
  },
  {
    key: "ty-logistics",
    title: "TY Logistics Warehouse",
    discipline: "Fire protection",
    description: "Fire detection and alarm system project for an industrial warehouse, with aspirating smoke detection equipment.",
    image: "/projects/ty-logistics-warehouse.webp",
    imageAlt: "High-bay storage aisles at TY Logistics Warehouse",
    photos: [
      { src: "/projects/ty-logistics-detector.webp", alt: "Aspirating smoke detection equipment at TY Logistics Warehouse" },
    ],
  },
  {
    key: "gateway-mall",
    title: "Gateway Mall",
    location: "Abuja, Nigeria",
    discipline: "Fire protection",
    description: "Installation of fire safety systems, security systems and external lighting for the mall.",
    image: "/projects/gateway-abj-interior.webp",
    imageAlt: "Interior corridor at Gateway Mall in Abuja",
    photos: [
      { src: "/projects/gateway-abj-lighting.webp", alt: "External lighting pole at the Gateway Mall project site" },
    ],
  },
  {
    key: "everty-one",
    title: "Everty-one Limited",
    location: "Victoria Island, Lagos",
    discipline: "Security & ELV",
    description: "Supply and installation of access control, CCTV surveillance and biometric security systems.",
    image: "/projects/everty-entry.webp",
    imageAlt: "Entrance and access lanes at Everty-one in Victoria Island",
    photos: [
      { src: "/projects/everty-door.webp", alt: "Doorway at the Everty-one access control project" },
    ],
  },
  {
    key: "black-bell-mall",
    title: "Black Bell Mall",
    location: "Ikota, Lagos",
    discipline: "Integrated MEP",
    description: "Supply and installation of mechanical, electrical and plumbing services for the retail facility.",
    image: "/projects/black-bell-interior.webp",
    imageAlt: "Completed interior at Black Bell Mall in Ikota",
    photos: [
      { src: "/projects/black-bell-exterior.webp", alt: "Exterior of Black Bell Mall in Ikota" },
    ],
  },
  {
    key: "miskay-lekki",
    title: "Miskay Fashion Store",
    location: "Lekki, Lagos",
    discipline: "Integrated MEP",
    description: "Supply and installation of mechanical, electrical and plumbing services for the fashion store.",
    image: "/projects/miskay-lekki-interior.webp",
    imageAlt: "Retail floor at Miskay Fashion Store in Lekki",
    imagePosition: "50% 38%",
    photos: [
      { src: "/projects/miskay-lekki-exterior.webp", alt: "Storefront of Miskay Fashion Store in Lekki" },
    ],
  },
  {
    key: "precise-lighting",
    title: "Precise Lighting Headquarters",
    location: "Lagos, Nigeria",
    discipline: "Integrated MEP",
    description: "Supply and installation of mechanical, electrical and plumbing services at the corporate headquarters.",
    image: "/projects/precise-hq-exterior.webp",
    imageAlt: "Exterior of Precise Lighting Headquarters in Lagos",
    imagePosition: "50% 38%",
    photos: [
      { src: "/projects/precise-hq-interior.webp", alt: "Interior corridor at Precise Lighting Headquarters" },
    ],
  },
  {
    key: "blu-atlantic-hotel",
    title: "Blu Atlantic Hotel",
    location: "Lagos, Nigeria",
    discipline: "Integrated MEP",
    description: "Installation of mechanical, electrical and plumbing services for the hospitality facility.",
    image: "/projects/blu-atlantic-exterior.webp",
    imageAlt: "Blu Atlantic Hotel exterior during construction in Lagos",
    imagePosition: "50% 38%",
  },
  {
    key: "shoprite-cold-room",
    title: "Shoprite Cold Room Warehouse",
    discipline: "Fire protection",
    description: "Supply and installation of aspirating smoke detection for the cold room warehouse.",
    image: "/projects/shoprite-cold-room.webp",
    imageAlt: "Smoke-sampling pipework installed in the Shoprite cold room warehouse",
    imagePosition: "50% 58%",
    photos: [
      { src: "/projects/shoprite-aspirating-detector.webp", alt: "Siemens aspirating smoke detector at the Shoprite cold room warehouse" },
    ],
  },
  {
    key: "saft-solarization",
    title: "Total Energy — Saft Solarization",
    discipline: "Fire protection",
    description: "Fire suppression system project for the Saft Solarization installation.",
    image: "/projects/saft-suppression.webp",
    imageAlt: "Fire suppression cylinder at the Saft Solarization installation",
    photos: [
      { src: "/projects/saft-suppression-controls.webp", alt: "A technician using a control unit at the Saft Solarization project" },
    ],
  },
];

export function normalizeProjectTitle(title: string): string {
  return title.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function approvedKey(title: string): string | undefined {
  const value = normalizeProjectTitle(title);
  if (value.includes("miskay")) {
    if (/accra|ghana/.test(value)) return "miskay-accra";
    if (value.includes("lekki")) return "miskay-lekki";
    // A location-free Miskay entry is ambiguous; retain it as a CMS record.
    return undefined;
  }
  if (value.includes("british american") || /^bat\b/.test(value)) {
    if (value.includes("boiler")) return "bat-smart-boiler";
    if (/beam|fire alarm|fire detection/.test(value)) return "bat-beam-detection";
    return undefined;
  }
  if (value === "eden project" || /^eden project lagos(?: nigeria)?$/.test(value)) return "eden-project";
  const aliases: [string, string[]][] = [
    ["anoh-gas-plant", ["anoh gas", "anoh control"]],
    ["cornerstone-tower", ["cornerstone tower"]],
    ["ty-logistics", ["ty logistics"]],
    ["gateway-mall", ["gateway mall", "gate way mall"]],
    ["everty-one", ["everty one", "evertyone"]],
    ["black-bell-mall", ["black bell mall", "blackbell mall"]],
    ["precise-lighting", ["precise lighting"]],
    ["blu-atlantic-hotel", ["blu atlantic"]],
    ["shoprite-cold-room", ["shoprite cold room", "shoprite warehouse"]],
    ["saft-solarization", ["saft solarization"]],
  ];
  return aliases.find(([, names]) => names.some((name) => value.includes(name)))?.[0];
}

function cmsDiscipline(category: string | null | undefined): ProjectDiscipline {
  const value = (category ?? "").toLowerCase();
  if (/fire|suppression|detection/.test(value)) return "Fire protection";
  if (/automat|bms|control/.test(value)) return "Automation & BMS";
  if (/security|elv/.test(value)) return "Security & ELV";
  if (/mep|mechanical|electrical|plumbing/.test(value)) return "Integrated MEP";
  return "Other projects";
}

/** Keep the confirmed portfolio available while retaining additional live CMS entries. */
export function mergeProjects(cmsProjects: SanityProjectCard[] = []): ProjectCard[] {
  const projects = new Map(approvedProjects.map((project) => [project.key, { ...project }]));
  const additional = new Map<string, ProjectCard>();

  for (const project of cmsProjects) {
    const key = approvedKey([project.title, project.location].filter(Boolean).join(" "));
    const confirmed = key ? projects.get(key) : undefined;
    const image = projectCoverUrl(project.cover);
    if (confirmed && key) {
      // Confirmed copy and assigned project photographs take priority over legacy CMS copy.
      projects.set(key, {
        ...confirmed,
        image: confirmed.image || image,
        imageAlt: confirmed.image ? confirmed.imageAlt : project.coverAlt?.trim() || confirmed.title,
      });
      continue;
    }

    const normalized = normalizeProjectTitle(project.title);
    if (!normalized || additional.has(normalized)) continue;
    additional.set(normalized, {
      key: "cms-" + project._id,
      title: project.title,
      location: project.location?.trim() || undefined,
      discipline: cmsDiscipline(project.category),
      description: project.description?.trim() || "Contact our team to discuss the engineering scope of this project.",
      image,
      imageAlt: project.coverAlt?.trim() || project.title,
    });
  }

  return [...projects.values(), ...additional.values()];
}

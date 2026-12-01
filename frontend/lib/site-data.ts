import { type UniconImageKey } from "@/lib/unicon-images";

export const siteUrl = "https://www.uniconconsulting.com";

export const contactDetails = {
  email: "uniconconsulting@gmail.com",
  phone: "+92 42 35711390-93",
  phoneHref: "tel:+924235711390",
  address: ["34-A Main Gulberg", "Lahore, Pakistan"],
} as const;

/**
 * One Project. The client wants Projects shown as a photo and a title (plus
 * the city), with no dates or write-ups (client notes, 2026-12-01), so the
 * only optional text is `location` and an award or nomination in `status`.
 * `slug` doubles as the Project's anchor id on the Projects page. `imageKey`
 * stays empty until a photograph of this Project itself exists: cards show a
 * placeholder instead of borrowing a photo of other work.
 */
export type Project = {
  slug: string;
  name: string;
  location?: string;
  status?: string;
  imageKey?: UniconImageKey;
};

/** An Area of Practice as the Projects page presents it. */
export type ProjectType = {
  slug: string;
  title: string;
  summary: string;
  imageKey: UniconImageKey;
  projects: readonly Project[];
};

export const siteNavigation = [
  { href: "/", label: "Home" },
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

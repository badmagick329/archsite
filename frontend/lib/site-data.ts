import { type UniconImage, type UniconImageKey } from "@/lib/unicon-images";

export const siteUrl = "https://www.uniconconsulting.com";

export const contactDetails = {
  email: "uniconconsulting@gmail.com",
  phone: "+92 42 35711390-93",
  phoneHref: "tel:+924235711390",
  // Each office is its address lines; the client added the Cavalry office
  // beside Gulberg and asked to leave "Ground" out of its address. It has no
  // landline, so the one phone number serves both (client chat, 2026-12-04).
  offices: [
    ["34-A Main Gulberg", "Lahore, Pakistan"],
    ["257 Street 9, Cavalry", "Lahore Cantt, Pakistan"],
  ],
} as const;

/**
 * One Project. The client wants Projects shown as a photo and a title (plus
 * the city), with no dates or write-ups (client chat, 2026-12-01), so the
 * only optional text is `location` and an award or nomination in `status`.
 * `slug` doubles as the Project's anchor id on the Projects page. `image` is
 * a photograph of this Project itself, never of other work. A Project with no
 * photo from any source leaves it unset and shows a placeholder, so the
 * client can be asked for one.
 */
export type Project = {
  slug: string;
  name: string;
  location?: string;
  status?: string;
  image?: UniconImage;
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

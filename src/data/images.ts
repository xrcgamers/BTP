import brandLogo from "../assets/images/brand/btp-logo.png";
import homeHero from "../assets/images/home/btp-home-hero-01.webp";
import foundationOne from "../assets/images/home/btp-foundation-identity-healing.webp";
import foundationTwo from "../assets/images/home/btp-foundation-personal-encounter.webp";
import foundationThree from "../assets/images/home/btp-foundation-purpose-leadership.webp";
import programMentorship from "../assets/images/programs/btp-program-mentorship.webp";
import programDiscipleship from "../assets/images/programs/btp-program-discipleship.webp";
import programFellowship from "../assets/images/programs/btp-program-fellowship.webp";
import programCounseling from "../assets/images/programs/btp-program-counseling-support.webp";
import programMinistry from "../assets/images/programs/btp-program-ministry-development.webp";
import programCamps from "../assets/images/programs/btp-program-camps.webp";
import programVolunteering from "../assets/images/programs/btp-program-volunteering.webp";
import momentOne from "../assets/images/home/btp-moment-01.webp";
import momentTwo from "../assets/images/home/btp-moment-02.webp";
import momentThree from "../assets/images/home/btp-moment-03.webp";
import momentFour from "../assets/images/home/btp-moment-04.webp";
import momentFive from "../assets/images/home/btp-moment-05.webp";
import momentSix from "../assets/images/home/btp-moment-06.webp";
import momentSeven from "../assets/images/home/btp-moment-07.webp";
import momentEight from "../assets/images/home/btp-moment-08.webp";

export type ImagePage =
  | "global"
  | "home"
  | "about"
  | "programs"
  | "events"
  | "leadership";

export type ImageSection =
  | "brand"
  | "hero"
  | "transformation"
  | "foundations"
  | "programs"
  | "gallery"
  | "events"
  | "stories"
  | "leadership";

export interface SiteImage {
  id: string;
  src?: string;
  alt: string;
  page: ImagePage;
  section: ImageSection;
  placement: string;
  description: string;
  focalPoint: string;
  width?: number;
  height?: number;
  enabled: boolean;
  gallery?: {
    enabled: boolean;
    order: number;
    aspectRatio: "landscape" | "portrait" | "square";
  };
}

/*
 * SINGLE IMAGE REGISTRY
 *
 * Development photography is centralized here so approved BTP-owned/licensed
 * photographs can later be swapped without changing section components.
 */
export const images: SiteImage[] = [
  {
    id: "IMG-BRAND-LOGO-001",
    src: brandLogo,
    alt: "Behind The Pulpit Ministry logo",
    page: "global",
    section: "brand",
    placement: "Navigation and footer",
    description: "Primary transparent BTP brand mark.",
    focalPoint: "center",
    enabled: true,
  },
  {
    id: "IMG-HOME-HERO-001",
    src: homeHero,
    alt: "Community gathering",
    page: "home",
    section: "hero",
    placement: "Homepage hero",
    description: "Temporary development hero photography; replace with approved BTP photography before production if licensing is not confirmed.",
    focalPoint: "center 42%",
    width: 736,
    height: 1308,
    enabled: true,
  },
  {
    id: "IMG-HOME-FOUNDATION-001",
    src: foundationOne,
    alt: "A reflective prayer moment",
    page: "home",
    section: "foundations",
    placement: "Five Foundations sequence",
    description: "Temporary development photography for identity and healing.",
    focalPoint: "center 40%",
    width: 736,
    height: 1104,
    enabled: true,
  },
  {
    id: "IMG-HOME-FOUNDATION-002",
    src: foundationTwo,
    alt: "A worship moment",
    page: "home",
    section: "foundations",
    placement: "Five Foundations sequence",
    description: "Temporary development photography for personal encounter and restoration.",
    focalPoint: "center 42%",
    width: 736,
    height: 1115,
    enabled: true,
  },
  {
    id: "IMG-HOME-FOUNDATION-003",
    src: foundationThree,
    alt: "Young people gathered together",
    page: "home",
    section: "foundations",
    placement: "Five Foundations sequence",
    description: "Temporary development photography for purpose and leadership.",
    focalPoint: "center 45%",
    width: 731,
    height: 977,
    enabled: true,
  },
  {
    id: "IMG-PROGRAM-001",
    src: programMentorship,
    alt: "Mentorship program visual",
    page: "programs",
    section: "programs",
    placement: "Mentorship",
    description: "Temporary development photography for the mentorship program area.",
    focalPoint: "center 44%",
    width: 736,
    height: 1308,
    enabled: true,
  },
  {
    id: "IMG-PROGRAM-002",
    src: programDiscipleship,
    alt: "Discipleship program visual",
    page: "programs",
    section: "programs",
    placement: "Discipleship",
    description: "Temporary development photography for the discipleship program area.",
    focalPoint: "center 44%",
    width: 736,
    height: 736,
    enabled: true,
  },
  {
    id: "IMG-PROGRAM-003",
    src: programFellowship,
    alt: "Fellowship program visual",
    page: "programs",
    section: "programs",
    placement: "Fellowship",
    description: "Temporary development photography for the fellowship program area.",
    focalPoint: "center 44%",
    width: 736,
    height: 985,
    enabled: true,
  },
  {
    id: "IMG-PROGRAM-004",
    src: programCounseling,
    alt: "Counseling and support program visual",
    page: "programs",
    section: "programs",
    placement: "Counseling and support",
    description: "Temporary development photography for the counseling and support program area.",
    focalPoint: "center 44%",
    width: 736,
    height: 912,
    enabled: true,
  },
  {
    id: "IMG-PROGRAM-005",
    src: programMinistry,
    alt: "Teaching and practical ministry development program visual",
    page: "programs",
    section: "programs",
    placement: "Teaching and practical ministry development",
    description: "Temporary development photography for the teaching and practical ministry development program area.",
    focalPoint: "center 44%",
    width: 736,
    height: 1104,
    enabled: true,
  },
  {
    id: "IMG-PROGRAM-006",
    src: programCamps,
    alt: "Camps program visual",
    page: "programs",
    section: "programs",
    placement: "Camps",
    description: "Temporary development photography for the camps program area.",
    focalPoint: "center 44%",
    width: 736,
    height: 981,
    enabled: true,
  },
  {
    id: "IMG-PROGRAM-007",
    src: programVolunteering,
    alt: "Volunteering program visual",
    page: "programs",
    section: "programs",
    placement: "Volunteering",
    description: "Temporary development photography for the volunteering program area.",
    focalPoint: "center 44%",
    width: 736,
    height: 1308,
    enabled: true,
  },
  {
    id: "IMG-GALLERY-001",
    src: momentOne,
    alt: "Community moment 1",
    page: "home",
    section: "gallery",
    placement: "Moments Behind The Pulpit",
    description: "Temporary development gallery photography.",
    focalPoint: "center",
    width: 719,
    height: 1179,
    enabled: true,
    gallery: {
      enabled: true,
      order: 1,
      aspectRatio: "portrait",
    },
  },
  {
    id: "IMG-GALLERY-002",
    src: momentTwo,
    alt: "Community moment 2",
    page: "home",
    section: "gallery",
    placement: "Moments Behind The Pulpit",
    description: "Temporary development gallery photography.",
    focalPoint: "center",
    width: 736,
    height: 920,
    enabled: true,
    gallery: {
      enabled: true,
      order: 2,
      aspectRatio: "portrait",
    },
  },
  {
    id: "IMG-GALLERY-003",
    src: momentThree,
    alt: "Community moment 3",
    page: "home",
    section: "gallery",
    placement: "Moments Behind The Pulpit",
    description: "Temporary development gallery photography.",
    focalPoint: "center",
    width: 736,
    height: 1104,
    enabled: true,
    gallery: {
      enabled: true,
      order: 3,
      aspectRatio: "portrait",
    },
  },
  {
    id: "IMG-GALLERY-004",
    src: momentFour,
    alt: "Community moment 4",
    page: "home",
    section: "gallery",
    placement: "Moments Behind The Pulpit",
    description: "Temporary development gallery photography.",
    focalPoint: "center",
    width: 736,
    height: 1308,
    enabled: true,
    gallery: {
      enabled: true,
      order: 4,
      aspectRatio: "portrait",
    },
  },
  {
    id: "IMG-GALLERY-005",
    src: momentFive,
    alt: "Community moment 5",
    page: "home",
    section: "gallery",
    placement: "Moments Behind The Pulpit",
    description: "Temporary development gallery photography.",
    focalPoint: "center",
    width: 332,
    height: 464,
    enabled: true,
    gallery: {
      enabled: true,
      order: 5,
      aspectRatio: "portrait",
    },
  },
  {
    id: "IMG-GALLERY-006",
    src: momentSix,
    alt: "Community moment 6",
    page: "home",
    section: "gallery",
    placement: "Moments Behind The Pulpit",
    description: "Temporary development gallery photography.",
    focalPoint: "center",
    width: 736,
    height: 1276,
    enabled: true,
    gallery: {
      enabled: true,
      order: 6,
      aspectRatio: "portrait",
    },
  },
  {
    id: "IMG-GALLERY-007",
    src: momentSeven,
    alt: "Community moment 7",
    page: "home",
    section: "gallery",
    placement: "Moments Behind The Pulpit",
    description: "Temporary development gallery photography.",
    focalPoint: "center",
    width: 736,
    height: 976,
    enabled: true,
    gallery: {
      enabled: true,
      order: 7,
      aspectRatio: "portrait",
    },
  },
  {
    id: "IMG-GALLERY-008",
    src: momentEight,
    alt: "Community moment 8",
    page: "home",
    section: "gallery",
    placement: "Moments Behind The Pulpit",
    description: "Temporary development gallery photography.",
    focalPoint: "center",
    width: 736,
    height: 1308,
    enabled: true,
    gallery: {
      enabled: true,
      order: 8,
      aspectRatio: "portrait",
    },
  },
];

export function getImage(id: string): SiteImage {
  const image = images.find((item) => item.id === id);
  if (!image) throw new Error(`[BTP images] Unknown image ID: ${id}`);
  return image;
}

export function getOptionalImage(id?: string): SiteImage | undefined {
  if (!id) return undefined;
  return images.find((item) => item.id === id);
}

export function getGalleryImages(): SiteImage[] {
  return images
    .filter((image) => image.enabled && image.gallery?.enabled)
    .sort((a, b) => (a.gallery?.order ?? 999) - (b.gallery?.order ?? 999));
}

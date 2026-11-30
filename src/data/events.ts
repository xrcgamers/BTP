export interface MinistryEvent {
  slug: string;
  title: string;
  summary: string;
  description: string;
  startDate: string;
  endDate?: string;
  startTime?: string;
  location: string;
  venue?: string;
  imageId?: string;
  featured: boolean;
  published: boolean;
}

export const events: MinistryEvent[] = [
  /*
  Add approved BTP events here.

  Example structure — replace every value with real event information before publishing:

  {
    slug: "example-event",
    title: "Example Event",
    summary: "Short event summary.",
    description: "Full event description.",
    startDate: "2026-12-20",
    startTime: "10:00",
    location: "Kampala, Uganda",
    venue: "Venue name",
    imageId: "IMG-EVENT-001",
    featured: true,
    published: true,
  },
  */
];

export function getPublishedEvents() {
  return events
    .filter((event) => event.published)
    .sort(
      (a, b) =>
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
    );
}

export function getEventBySlug(slug: string) {
  return events.find((event) => event.published && event.slug === slug);
}

export interface Testimony {
  id: string;
  quote: string;
  name: string;
  context?: string;
  role?: string;
  imageId?: string;
  approved: boolean;
}

/*
 * Only real, explicitly approved BTP testimonies belong here.
 * Never add invented names, quotes, portraits, or outcomes.
 */
export const testimonies: Testimony[] = [];

export function getApprovedTestimonies(): Testimony[] {
  return testimonies.filter((testimony) => testimony.approved);
}

/*
 * Also keep this export available for components that prefer
 * the pre-filtered array form.
 */
export const approvedTestimonies = getApprovedTestimonies();
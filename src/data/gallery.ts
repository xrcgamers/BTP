import { getGalleryImages } from "./images";

export interface GalleryItem {
  id: string;
  imageId: string;
  alt: string;
  aspectRatio: "landscape" | "portrait" | "square";
}

export const galleryItems: GalleryItem[] = getGalleryImages().map((image) => ({
  id: `gallery-${image.id}`,
  imageId: image.id,
  alt: image.alt,
  aspectRatio: image.gallery?.aspectRatio ?? "landscape",
}));

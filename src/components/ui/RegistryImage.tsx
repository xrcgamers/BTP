import type { CSSProperties } from "react";
import { getOptionalImage } from "../../data/images";
import "../../styles/image-system.css";

interface RegistryImageProps {
  imageId: string;
  className?: string;
  priority?: boolean;
  placeholderLabel?: string;
}

export default function RegistryImage({
  imageId,
  className = "",
  priority = false,
  placeholderLabel = "BTP IMAGE TO BE ADDED",
}: RegistryImageProps) {
  const image = getOptionalImage(imageId);

  if (!image) {
    return (
      <div className={`registry-image registry-image--missing ${className}`}>
        <span>UNKNOWN IMAGE ID</span>
        <strong>{imageId}</strong>
      </div>
    );
  }

  if (!image.src) {
    return (
      <div
        className={`registry-image registry-image--placeholder ${className}`}
        role="img"
        aria-label={image.alt}
      >
        <span>{image.id}</span>
        <strong>{placeholderLabel}</strong>
        <small>{image.description}</small>
      </div>
    );
  }

  const style = {
    objectPosition: image.focalPoint,
  } as CSSProperties;

  return (
    <img
      className={`registry-image registry-image--photo ${className}`}
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      style={style}
    />
  );
}

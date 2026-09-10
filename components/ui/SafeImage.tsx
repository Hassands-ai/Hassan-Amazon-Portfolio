"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

interface SafeImageProps extends ImageProps {
  fallback?: string;
}

export default function SafeImage({
  fallback = "/images/profile/profile.png",
  src,
  alt,
  ...props
}: SafeImageProps) {
  const [imageSrc, setImageSrc] = useState(src);

  return (
    <Image
      {...props}
      src={imageSrc}
      alt={alt}
      onError={() => {
        setImageSrc(fallback);
      }}
    />
  );
}
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ImageOffIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { format } from "@/lib/i18n/format";
import type { ProductImage } from "@/lib/products";
import { galleryAspectRatio } from "./galleryAspectRatio";

const slideClassName = "w-full overflow-hidden rounded-xl bg-muted";
const slideSizes = "(min-width: 1024px) 58vw, 100vw";
const navigationButtonClassName = "hidden sm:inline-flex";

type ProductGalleryProps = {
  images: ProductImage[];
  productName: string;
  labels: { photos: string; photoOf: string };
};

export const ProductGallery = ({ images, productName, labels }: ProductGalleryProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [currentSlide, setCurrentSlide] = useState(1);

  useEffect(() => {
    if (!api) return;
    const showSelectedSlide = () => setCurrentSlide(api.selectedScrollSnap() + 1);
    api.on("select", showSelectedSlide);
    return () => {
      api.off("select", showSelectedSlide);
    };
  }, [api]);

  if (images.length === 0) {
    return (
      <AspectRatio ratio={galleryAspectRatio} className={slideClassName}>
        <ImageOffIcon
          aria-hidden="true"
          className="absolute inset-0 m-auto size-10 text-muted-foreground"
        />
      </AspectRatio>
    );
  }

  const hasSeveralImages = images.length > 1;

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: hasSeveralImages }}
      aria-label={format(labels.photos, { name: productName })}
    >
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={image.id}>
            <AspectRatio ratio={galleryAspectRatio} className={slideClassName}>
              <Image
                src={image.url}
                alt={format(labels.photoOf, {
                  name: productName,
                  index: index + 1,
                  total: images.length,
                })}
                fill
                sizes={slideSizes}
                unoptimized
                loading={index === 0 ? "eager" : "lazy"}
                className="object-cover"
              />
            </AspectRatio>
          </CarouselItem>
        ))}
      </CarouselContent>
      {hasSeveralImages && (
        <>
          <CarouselPrevious size="icon-lg" className={`left-3 ${navigationButtonClassName}`} />
          <CarouselNext size="icon-lg" className={`right-3 ${navigationButtonClassName}`} />
          <Badge variant="secondary" className="absolute right-3 bottom-3 tabular-nums">
            {currentSlide} / {images.length}
          </Badge>
        </>
      )}
    </Carousel>
  );
};

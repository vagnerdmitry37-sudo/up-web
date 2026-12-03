import { AspectRatio } from "@/components/ui/aspect-ratio";
import { galleryAspectRatio } from "./galleryAspectRatio";
import {
  galleryColumnClassName,
  layoutClassName,
  summaryColumnClassName,
} from "./productDetailsLayout";

export const ProductDetailsSkeleton = () => {
  return (
    <div className={layoutClassName} aria-busy="true">
      <div className={summaryColumnClassName}>
        <div className="h-5 w-28 animate-pulse rounded-full bg-muted" />
        <div className="h-9 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-44 animate-pulse rounded-xl bg-muted" />
      </div>
      <div className={galleryColumnClassName}>
        <AspectRatio
          ratio={galleryAspectRatio}
          className="w-full animate-pulse rounded-xl bg-muted"
        />
      </div>
    </div>
  );
};

import type { ComponentProps } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textVariants = cva("", {
  variants: {
    variant: {
      pageTitle: "text-2xl font-semibold tracking-tight break-words sm:text-3xl",
      sectionTitle: "text-xl font-semibold tracking-tight",
      itemTitle: "text-base font-semibold break-words",
      body: "text-base",
      muted: "text-sm text-muted-foreground",
      caption: "text-xs text-muted-foreground",
    },
  },
});

export const PageTitle = ({ className, ...props }: ComponentProps<"h1">) => (
  <h1 className={cn(textVariants({ variant: "pageTitle" }), className)} {...props} />
);

export const SectionTitle = ({ className, ...props }: ComponentProps<"h2">) => (
  <h2 className={cn(textVariants({ variant: "sectionTitle" }), className)} {...props} />
);

export const ItemTitle = ({ className, ...props }: ComponentProps<"h3">) => (
  <h3 className={cn(textVariants({ variant: "itemTitle" }), className)} {...props} />
);

export const Text = ({ className, ...props }: ComponentProps<"p">) => (
  <p className={cn(textVariants({ variant: "body" }), className)} {...props} />
);

export const MutedText = ({ className, ...props }: ComponentProps<"p">) => (
  <p className={cn(textVariants({ variant: "muted" }), className)} {...props} />
);

export const Caption = ({ className, ...props }: ComponentProps<"p">) => (
  <p className={cn(textVariants({ variant: "caption" }), className)} {...props} />
);

export { textVariants };

import type { ReactNode } from "react";

export const ProductMainSections = ({ children }: { children: ReactNode }) => (
  <div className="flex max-w-3xl flex-col gap-8">{children}</div>
);

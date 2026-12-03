import { CheckIcon, XIcon } from "lucide-react";
import { toTitledPoints } from "@/lib/rich-text";
import { IconList } from "./IconList";

type ProductInclusionsProps = {
  included: string | undefined;
  notIncluded: string | undefined;
};

export const ProductInclusions = ({ included, notIncluded }: ProductInclusionsProps) => {
  const includedPoints = toTitledPoints(included);
  const notIncludedPoints = toTitledPoints(notIncluded);
  if (includedPoints.length === 0 && notIncludedPoints.length === 0) return null;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <IconList
        title="What's included"
        icon={CheckIcon}
        iconClassName="text-primary"
        points={includedPoints}
      />
      <IconList
        title="Not included"
        icon={XIcon}
        iconClassName="text-muted-foreground"
        points={notIncludedPoints}
      />
    </div>
  );
};

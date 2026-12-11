import { CheckIcon, XIcon } from "lucide-react";
import { getDictionary } from "@/lib/i18n/server";
import { toTitledPoints } from "@/lib/rich-text";
import { IconList } from "./IconList";

type ProductInclusionsProps = {
  included: string | undefined;
  notIncluded: string | undefined;
};

export const ProductInclusions = async ({ included, notIncluded }: ProductInclusionsProps) => {
  const dictionary = await getDictionary();
  const includedPoints = toTitledPoints(included);
  const notIncludedPoints = toTitledPoints(notIncluded);
  if (includedPoints.length === 0 && notIncludedPoints.length === 0) return null;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <IconList
        title={dictionary.product.included}
        icon={CheckIcon}
        iconClassName="text-primary"
        points={includedPoints}
      />
      <IconList
        title={dictionary.product.notIncluded}
        icon={XIcon}
        iconClassName="text-muted-foreground"
        points={notIncludedPoints}
      />
    </div>
  );
};

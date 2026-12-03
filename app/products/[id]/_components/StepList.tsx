import { SectionTitle } from "@/components/Typography";
import { Badge } from "@/components/ui/badge";
import { ItemGroup } from "@/components/ui/item";
import type { TitledPoint } from "@/lib/rich-text";
import { TitledItem } from "./TitledItem";

type StepListProps = {
  title: string;
  points: TitledPoint[];
};

export const StepList = ({ title, points }: StepListProps) => {
  if (points.length === 0) return null;

  return (
    <section className="flex flex-col gap-3">
      <SectionTitle>{title}</SectionTitle>
      <ItemGroup aria-label={title}>
        {points.map((point, index) => (
          <TitledItem
            key={index}
            media={
              <Badge variant="outline" className="tabular-nums" aria-hidden="true">
                {index + 1}
              </Badge>
            }
            title={point.title}
            description={point.description}
          />
        ))}
      </ItemGroup>
    </section>
  );
};

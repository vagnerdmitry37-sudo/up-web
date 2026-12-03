import type { LucideIcon } from "lucide-react";
import { SectionTitle } from "@/components/Typography";
import { ItemGroup } from "@/components/ui/item";
import type { TitledPoint } from "@/lib/rich-text";
import { TitledItem } from "./TitledItem";

type IconListProps = {
  title: string;
  icon: LucideIcon;
  iconClassName: string;
  points: TitledPoint[];
};

export const IconList = ({ title, icon: Icon, iconClassName, points }: IconListProps) => {
  if (points.length === 0) return null;

  return (
    <section className="flex flex-col gap-3">
      <SectionTitle>{title}</SectionTitle>
      <ItemGroup>
        {points.map((point, index) => (
          <TitledItem
            key={index}
            media={<Icon aria-hidden="true" />}
            mediaClassName={iconClassName}
            title={point.title}
            description={point.description}
          />
        ))}
      </ItemGroup>
    </section>
  );
};

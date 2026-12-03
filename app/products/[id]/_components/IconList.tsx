import type { LucideIcon } from "lucide-react";
import { SectionTitle } from "@/components/Typography";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import type { TitledPoint } from "@/lib/rich-text";
import { cn } from "@/lib/utils";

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
          <Item key={index} role="listitem" size="sm" className="px-0">
            <ItemMedia variant="icon" className={cn("self-start", iconClassName)}>
              <Icon aria-hidden="true" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle className="line-clamp-none">{point.title}</ItemTitle>
              {point.description && (
                <ItemDescription className="line-clamp-none">{point.description}</ItemDescription>
              )}
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </section>
  );
};

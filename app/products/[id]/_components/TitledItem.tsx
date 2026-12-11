import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { cn } from "@/lib/utils";

type TitledItemProps = {
  media: ReactNode;
  mediaClassName?: string;
  title: string;
  badge?: string;
  description?: string;
};

export const TitledItem = ({
  media,
  mediaClassName,
  title,
  badge,
  description,
}: TitledItemProps) => {
  return (
    <Item role="listitem" size="sm" className="px-0">
      <ItemMedia variant="icon" className={cn("self-start", mediaClassName)}>
        {media}
      </ItemMedia>
      <ItemContent>
        {badge && (
          <Badge variant="secondary" className="tabular-nums">
            {badge}
          </Badge>
        )}
        <ItemTitle className="line-clamp-none">{title}</ItemTitle>
        {description && (
          <ItemDescription className="line-clamp-none">
            {description}
          </ItemDescription>
        )}
      </ItemContent>
    </Item>
  );
};

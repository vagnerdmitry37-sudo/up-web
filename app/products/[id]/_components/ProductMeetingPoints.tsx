import Image from "next/image";
import { MapPinIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item";
import type { MeetingPoint } from "@/lib/api/models";
import { googleMapsLinkFor, isGoogleMapsEmbedUrl } from "@/lib/google-maps";
import { translate } from "@/lib/translations";
import { SectionTitle } from "@/components/Typography";

const coverSizes = "(min-width: 640px) 128px, 100vw";

type ProductMeetingPointsProps = {
  title: string;
  meetingPoints: MeetingPoint[];
};

export const ProductMeetingPoints = ({ title, meetingPoints }: ProductMeetingPointsProps) => {
  if (meetingPoints.length === 0) return null;

  return (
    <section className="flex flex-col gap-3">
      <SectionTitle>{title}</SectionTitle>
      <ul className="flex flex-col gap-4">
        {meetingPoints.map((meetingPoint) => (
          <li key={meetingPoint.id}>
            <MeetingPointCard meetingPoint={meetingPoint} />
          </li>
        ))}
      </ul>
    </section>
  );
};

const MeetingPointCard = ({ meetingPoint }: { meetingPoint: MeetingPoint }) => {
  const [cover] = meetingPoint.images;
  const name = translate(meetingPoint.name);
  const description = translate(meetingPoint.description);
  const hasMap = isGoogleMapsEmbedUrl(meetingPoint.mapUrl);
  const mapLink = googleMapsLinkFor(meetingPoint.mapUrl);

  return (
    <div className="flex flex-col gap-4">
      {hasMap && (
        <iframe
          title={name ? `Map: ${name}` : "Meeting point map"}
          src={meetingPoint.mapUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block aspect-video w-full rounded-lg border-0 bg-muted"
        />
      )}
      <div className="flex flex-col gap-4 sm:flex-row">
        {cover && (
          <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg bg-muted sm:aspect-auto sm:w-32">
            <Image
              src={cover.url}
              alt={name ?? ""}
              fill
              sizes={coverSizes}
              unoptimized
              className="object-cover"
            />
          </div>
        )}
        <ItemContent className="min-w-0">
          <ItemTitle className="line-clamp-none">{name}</ItemTitle>
          {description && (
            <ItemDescription className="line-clamp-none">{description}</ItemDescription>
          )}
        </ItemContent>
      </div>
      {mapLink && (
        <Button
          variant="outline"
          className="w-full"
          nativeButton={false}
          render={
            <a href={mapLink} target="_blank" rel="noopener noreferrer" />
          }
        >
          <MapPinIcon aria-hidden="true" />
          Open in Google Maps
        </Button>
      )}
    </div>
  );
};

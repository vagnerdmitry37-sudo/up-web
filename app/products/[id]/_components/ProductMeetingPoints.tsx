import Image from "next/image";
import { MapPinIcon } from "lucide-react";
import { RichText } from "@/components/RichText";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { MeetingPoint } from "@/lib/api/models";
import { googleMapsLinkFor, isGoogleMapsEmbedUrl } from "@/lib/google-maps";
import { translate } from "@/lib/translations";
import { ItemTitle, SectionTitle } from "@/components/Typography";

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
  const hasMap = isGoogleMapsEmbedUrl(meetingPoint.mapUrl);
  const mapLink = googleMapsLinkFor(meetingPoint.mapUrl);

  return (
    <Card className={hasMap ? "pt-0" : undefined}>
      {hasMap && (
        <iframe
          title={name ? `Map: ${name}` : "Meeting point map"}
          src={meetingPoint.mapUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block aspect-video w-full border-0 border-b bg-muted"
        />
      )}
      <CardContent className="flex flex-col gap-4 sm:flex-row">
        {cover && (
          <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg bg-muted sm:w-32">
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
        <div className="flex min-w-0 flex-col gap-2">
          <ItemTitle>{name}</ItemTitle>
          <RichText html={translate(meetingPoint.description)} />
          {mapLink && (
            <Button
              variant="outline"
              className="self-start"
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
      </CardContent>
    </Card>
  );
};

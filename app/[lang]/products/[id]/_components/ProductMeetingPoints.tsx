import Image from "next/image";
import { MapPinIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import type { MeetingPoint } from "@/lib/api/models";
import { googleMapsLinkFor, isGoogleMapsEmbedUrl } from "@/lib/google-maps";
import { format } from "@/lib/i18n/format";
import { getDictionary, getLanguage } from "@/lib/i18n/server";
import { translate } from "@/lib/translations";
import { SectionTitle } from "@/components/Typography";

const coverSizes = "(min-width: 640px) 128px, 100vw";
const thumbnailSize = 40;

type ProductMeetingPointsProps = {
  meetingPoints: MeetingPoint[];
};

export const ProductMeetingPoints = async ({
  meetingPoints,
}: ProductMeetingPointsProps) => {
  if (meetingPoints.length === 0) return null;
  const dictionary = await getDictionary();

  const [firstMeetingPoint] = meetingPoints;
  const hasSingleMeetingPoint = meetingPoints.length === 1;

  return (
    <section>
      <Card>
        <CardHeader className="flex items-center gap-2">
          <SectionTitle>
            {hasSingleMeetingPoint
              ? dictionary.product.meetingPoint
              : dictionary.product.meetingPoints}
          </SectionTitle>
          {!hasSingleMeetingPoint && (
            <Badge variant="secondary" className="tabular-nums">
              {meetingPoints.length}
            </Badge>
          )}
        </CardHeader>
        <CardContent>
          {hasSingleMeetingPoint ? (
            <MeetingPointCard meetingPoint={firstMeetingPoint} />
          ) : (
            <MeetingPointsAccordion meetingPoints={meetingPoints} />
          )}
        </CardContent>
      </Card>
    </section>
  );
};

const MeetingPointsAccordion = ({
  meetingPoints,
}: {
  meetingPoints: MeetingPoint[];
}) => (
  <Accordion defaultValue={[meetingPoints[0].id]}>
    {meetingPoints.map((meetingPoint) => (
      <AccordionItem key={meetingPoint.id} value={meetingPoint.id}>
        <AccordionTrigger className="min-h-11 items-center gap-3 hover:no-underline">
          <MeetingPointHeading meetingPoint={meetingPoint} />
        </AccordionTrigger>
        <AccordionContent className="pb-4">
          <MeetingPointDetails meetingPoint={meetingPoint} />
        </AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
);

const MeetingPointHeading = async ({
  meetingPoint,
}: {
  meetingPoint: MeetingPoint;
}) => {
  const [cover] = meetingPoint.images;
  const name = translate(meetingPoint.name, await getLanguage());

  return (
    <span className="flex min-w-0 flex-1 items-center gap-3">
      {cover && (
        <ItemMedia variant="image" className="bg-muted">
          <Image
            src={cover.url}
            alt=""
            width={thumbnailSize}
            height={thumbnailSize}
            unoptimized
          />
        </ItemMedia>
      )}
      <ItemTitle className="line-clamp-none min-w-0 break-words">
        {name}
      </ItemTitle>
    </span>
  );
};

const MeetingPointCard = async ({ meetingPoint }: { meetingPoint: MeetingPoint }) => {
  const language = await getLanguage();
  const [cover] = meetingPoint.images;
  const name = translate(meetingPoint.name, language);
  const description = translate(meetingPoint.description, language);

  return (
    <div className="flex flex-col gap-4">
      <MeetingPointMap meetingPoint={meetingPoint} />
      <div className="flex flex-col gap-4">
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
              <ItemDescription className="line-clamp-none">
                {description}
              </ItemDescription>
            )}
          </ItemContent>
        </div>
        <GoogleMapsButton meetingPoint={meetingPoint} />
      </div>
    </div>
  );
};

const MeetingPointDetails = async ({
  meetingPoint,
}: {
  meetingPoint: MeetingPoint;
}) => {
  const description = translate(meetingPoint.description, await getLanguage());

  return (
    <div className="flex flex-col gap-4">
      <MeetingPointMap meetingPoint={meetingPoint} />
      {description && (
        <ItemDescription className="line-clamp-none">
          {description}
        </ItemDescription>
      )}
      <GoogleMapsButton meetingPoint={meetingPoint} />
    </div>
  );
};

const MeetingPointMap = async ({ meetingPoint }: { meetingPoint: MeetingPoint }) => {
  if (!isGoogleMapsEmbedUrl(meetingPoint.mapUrl)) return null;

  const dictionary = await getDictionary();
  const name = translate(meetingPoint.name, await getLanguage());

  return (
    <iframe
      title={name ? format(dictionary.product.mapOf, { name }) : dictionary.product.meetingPointMap}
      src={meetingPoint.mapUrl}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="block aspect-video w-full rounded-lg border-0 bg-muted"
    />
  );
};

const GoogleMapsButton = async ({ meetingPoint }: { meetingPoint: MeetingPoint }) => {
  const mapLink = googleMapsLinkFor(meetingPoint.mapUrl);
  if (!mapLink) return null;
  const dictionary = await getDictionary();

  return (
    <Button
      variant="secondary"
      className="w-full"
      nativeButton={false}
      render={<a href={mapLink} target="_blank" rel="noopener noreferrer" />}
    >
      <MapPinIcon aria-hidden="true" />
      {dictionary.product.openInGoogleMaps}
    </Button>
  );
};

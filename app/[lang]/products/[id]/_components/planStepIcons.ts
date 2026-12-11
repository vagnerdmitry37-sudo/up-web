import {
  CameraIcon,
  CarIcon,
  CircleSmallIcon,
  ClockIcon,
  FootprintsIcon,
  HandHelpingIcon,
  HandshakeIcon,
  HotelIcon,
  HouseIcon,
  MapPinIcon,
  PlaneIcon,
  TicketIcon,
  UtensilsIcon,
  type LucideIcon,
} from "lucide-react";

const planStepIcons: Record<string, LucideIcon> = {
  circle: CircleSmallIcon,
  users: HandshakeIcon,
  send: PlaneIcon,
  car: CarIcon,
  briefcase: HandHelpingIcon,
  building: HotelIcon,
  home: HouseIcon,
  clock: ClockIcon,
  "map-marker": MapPinIcon,
  ticket: TicketIcon,
  camera: CameraIcon,
  shop: UtensilsIcon,
  compass: FootprintsIcon,
};

export const planStepIcon = (name: string): LucideIcon => planStepIcons[name] ?? CircleSmallIcon;

import type { components } from "./schema";

type Schema<Name extends keyof components["schemas"]> =
  components["schemas"][Name];

export type Product = Schema<"ProductResponse">;
export type PublicProduct = Schema<"PublicProductResponse">;
export type ProductDetails = PublicProduct["product"] &
  Omit<PublicProduct, "product">;
export type ProductDeparture = Schema<"ProductDepartureResponse">;
export type ProductType = Schema<"ProductType">;
export type ProductsPageResponse = Schema<"ProductsPageResponse">;
export type ProductImage = Schema<"ImageResponse">;
export type MeetingPoint = Schema<"MeetingPointDetailsResponse">;
export type PlanStep = Schema<"PlanStepResponse">;
export type ReferenceData = Schema<"ReferenceDataResponse">;
export type Vehicle = Schema<"VehicleDetailsResponse">;
export type InterfaceLanguage = Schema<"InterfaceLanguage">;

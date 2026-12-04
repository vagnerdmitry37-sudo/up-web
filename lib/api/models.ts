import type { components } from "./schema";

type Schema<Name extends keyof components["schemas"]> =
  components["schemas"][Name];

export type Product = Schema<"ProductResponse">;
export type ProductDetails = Schema<"ProductDetailsResponse">;
export type ProductType = Schema<"ProductType">;
export type ProductsPageResponse = Schema<"ProductsPageResponse">;
export type ProductImage = Schema<"ImageResponse">;
export type MeetingPoint = Schema<"MeetingPointDetailsResponse">;
export type ProductPlanStep = Schema<"ProductPlanStepResponse">;
export type ReferenceData = Schema<"ReferenceDataResponse">;
export type Vehicle = Schema<"VehicleDetailsResponse">;

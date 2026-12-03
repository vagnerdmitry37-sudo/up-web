import type { ComponentType } from "react";
import type { ProductType } from "@/lib/api/models";
import { IndividualExcursionDetails } from "./IndividualExcursionDetails";
import { IndividualTransferDetails } from "./IndividualTransferDetails";
import { ProductDetails, type ProductTypeDetailsProps } from "./ProductDetails";

export const productDetailsByType: Record<ProductType, ComponentType<ProductTypeDetailsProps>> = {
  IndividualExcursion: IndividualExcursionDetails,
  GroupExcursion: ProductDetails,
  IndividualTransfer: IndividualTransferDetails,
  GroupTransfer: ProductDetails,
};

import type { ComponentType } from "react";
import type { ProductType } from "@/lib/api/models";
import { GroupExcursionDetails } from "./GroupExcursionDetails";
import { GroupTransferDetails } from "./GroupTransferDetails";
import { IndividualExcursionDetails } from "./IndividualExcursionDetails";
import { IndividualTransferDetails } from "./IndividualTransferDetails";
import type { ProductTypeDetailsProps } from "./ProductDetailsLayout";

export const productDetailsByType: Record<ProductType, ComponentType<ProductTypeDetailsProps>> = {
  IndividualExcursion: IndividualExcursionDetails,
  GroupExcursion: GroupExcursionDetails,
  IndividualTransfer: IndividualTransferDetails,
  GroupTransfer: GroupTransferDetails,
};

import type { ProductDetails, Vehicle } from "@/lib/api/models";
import type { Dictionary } from "@/lib/i18n/dictionary";
import { format, plural } from "@/lib/i18n/format";
import type { SiteLanguage } from "@/lib/i18n/languages";

export type CapacityRow = {
  label: string;
  value: string;
};

const isBigger = (vehicle: Vehicle, biggest: Vehicle) =>
  vehicle.passengerCapacity > biggest.passengerCapacity ||
  (vehicle.passengerCapacity === biggest.passengerCapacity &&
    vehicle.largeSuitcases + vehicle.smallSuitcases >
      biggest.largeSuitcases + biggest.smallSuitcases);

const biggestVehicle = ({ vehicles }: ProductDetails) =>
  vehicles.reduce<Vehicle | undefined>(
    (biggest, vehicle) =>
      !biggest || isBigger(vehicle, biggest) ? vehicle : biggest,
    undefined,
  );

const luggageText = (
  { largeSuitcases, smallSuitcases }: Vehicle,
  language: SiteLanguage,
  dictionary: Dictionary,
) => {
  const suitcases = [
    largeSuitcases > 0 ? plural(language, largeSuitcases, dictionary.product.largeSuitcases) : "",
    smallSuitcases > 0 ? plural(language, smallSuitcases, dictionary.product.smallSuitcases) : "",
  ].filter(Boolean);

  return suitcases.length
    ? format(dictionary.product.upToLuggage, {
        items: suitcases.join(` ${dictionary.product.and} `),
      })
    : "";
};

export const productCapacityRows = (
  product: ProductDetails,
  language: SiteLanguage,
  dictionary: Dictionary,
): CapacityRow[] => {
  const vehicle = biggestVehicle(product);

  if (!vehicle) {
    return [];
  }

  return [
    {
      label: dictionary.product.passengers,
      value: plural(language, vehicle.passengerCapacity, dictionary.product.upToPassengers),
    },
    { label: dictionary.product.luggage, value: luggageText(vehicle, language, dictionary) },
  ].filter((row) => row.value);
};

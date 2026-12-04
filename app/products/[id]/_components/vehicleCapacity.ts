import type { ProductDetails, Vehicle } from "@/lib/api/models";

export type CapacityRow = {
  label: string;
  value: string;
};

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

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

const luggageText = ({ largeSuitcases, smallSuitcases }: Vehicle) => {
  const suitcases = [
    largeSuitcases > 0 ? `${largeSuitcases} large` : "",
    smallSuitcases > 0 ? `${smallSuitcases} small` : "",
  ].filter(Boolean);
  const total = largeSuitcases + smallSuitcases;

  return suitcases.length
    ? `Up to ${suitcases.join(" and ")} ${total === 1 ? "suitcase" : "suitcases"}`
    : "";
};

export const productCapacityRows = (product: ProductDetails): CapacityRow[] => {
  const vehicle = biggestVehicle(product);

  if (!vehicle) {
    return [];
  }

  return [
    {
      label: "Passengers",
      value: `Up to ${plural(vehicle.passengerCapacity, "passenger", "passengers")}`,
    },
    { label: "Luggage", value: luggageText(vehicle) },
  ].filter((row) => row.value);
};

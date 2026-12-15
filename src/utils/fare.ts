import { Fare } from "../types/trip";

type FareFilters = Partial<Omit<Fare, "priceInCents">>;

export default function filterFares(
  fareFilters: FareFilters,
  fares: Fare[],
): Fare[] | undefined {
  return fares.filter((fare) =>
    Object.entries(fareFilters).every(
      ([key, value]) => fare[key as keyof Fare] === value,
    ),
  );
}

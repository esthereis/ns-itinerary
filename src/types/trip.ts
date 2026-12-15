export type TripParams = {
  origin: string;
  destiny: string;
  dateTime?: Date;
  route: string;
};

export type Trip = {
  key: number;
  departureTime: Date | string;
  arrivalTime: Date | string;
  duration: number;
  checksum?: number;
  crowdForecast: string;
  fares: Fare[];
  legs?: Leg[];
};

export type Note = Record<"value", string>;

export type Leg = {
  key: string;
  origin: string;
  destiny: string;
  departureTime: Date | string;
  arrivalTime: Date | string;
  duration: number;
  notes: string[];
  type: string;
  category: string;
  originTrack: string;
  destinyTrack: string;
};

export type Fare = {
  priceInCents: number;
  product: string;
  travelClass: string;
  discountType: string;
};

export type TripResponse = {
  checksum: number;
  actualDurationInMinutes: number;
  crowdForecast: string;
  fares: Fare[];
  legs: {
    origin: { plannedDateTime: string; name: string; actualTrack: string };
    destination: { plannedDateTime: string; name: string; actualTrack: string };
    duration: { value: number };
    product: { notes: Note[][]; type: string; longCategoryName: string };
  }[];
};

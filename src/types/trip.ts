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
  crowdForecast: "LOW" | "MEDIUM" | "HIGH" | "UNKOWN";
  fares: Fare[];
  transfers: number;
  legs?: Leg[];
};

export type Note = Record<"value", string>;

export type Message = {
  message: string;
  accessibilityMessage: string;
  type: string;
  messageNesProperties: Record<"color" | "type", string>;
};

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
  transferMessages: Message[] | undefined;
};

export type Fare = {
  priceInCents: number;
  product:
    | "OVCHIPKAART_ENKELE_REIS"
    | "OVCHIPKAART_RETOUR"
    | "TRAJECT_VRIJ_JAAR"
    | "BUSINESS_CARD_TRAJECT_VRIJ_JAAR";
  travelClass: "FIRST_CLASS" | "SECOND_CLASS";
  discountType: "NO_DISCOUNT" | "DISCOUNT_20_PERCENT" | "DISCOUNT_40_PERCENT";
};

export type TripResponse = {
  checksum: number;
  actualDurationInMinutes: number;
  crowdForecast: string;
  fares: Fare[];
  transfers: number;
  legs: {
    origin: { plannedDateTime: string; name: string; actualTrack: string };
    destination: { plannedDateTime: string; name: string; actualTrack: string };
    duration: { value: number };
    product: { notes: Note[][]; type: string; longCategoryName: string };
    transferMessages: Message[] | undefined;
  }[];
};

import { TrainApiResponse } from "../types/train";
import { Station as StationResponse } from "../types/train";
import { TripParams, TripResponse, Trip, Leg, Note } from "../types/trip";
import { axiosInstance } from "../utils/axiosInstance";

export async function getStations(
  searchTerm: string,
): Promise<StationResponse[]> {
  try {
    if (searchTerm.length >= 2) {
      const response = await axiosInstance.get<TrainApiResponse>(
        `/v2/stations`,
        {
          params: {
            q: searchTerm,
            limit: 10,
          },
        },
      );

      const normalizedResponse = response.data.payload.map((train) => {
        return {
          stationCode: train.UICCode,
          stationName: train.namen.lang,
          stationAbreviation: train.code,
        } as StationResponse;
      });

      return normalizedResponse;
    }
  } catch (error) {
    console.error("Failed to retrieve station list.");
  }
  return [] as StationResponse[];
}

export async function getTripData({
  origin,
  destiny,
  dateTime,
  route,
}: TripParams): Promise<Trip[]> {
  const response = await axiosInstance.get(`/v3/trips`, {
    params: {
      originUicCode: origin,
      destinationUicCode: destiny,
      dateTime: dateTime,
      departure: route === "departure",
      arrival: route === "arrival",
    },
  });

  const normalizedResponse = response.data.trips.map((trip: TripResponse) => {
    const legs = getLegs(trip);
    const wholeTrip = normalizeResponse(trip, legs);
    return wholeTrip;
  });

  return normalizedResponse;
}

function normalizeResponse(trip: TripResponse, legs: Leg[] | undefined): Trip {
  return {
    key: trip.checksum,
    length: trip.legs.length,
    departureTime: trip.legs[0].origin.plannedDateTime,
    arrivalTime: trip.legs[trip.legs.length - 1].destination.plannedDateTime,
    duration: trip.actualDurationInMinutes,
    crowdForecast: trip.crowdForecast,
    fares: trip.fares,
    transfers: trip.transfers,
    legs: legs,
  } as Trip;
}

function getLegs(trip: TripResponse): Leg[] | undefined {
  return trip.legs.length >= 1
    ? trip.legs.map((leg, index) => {
        const notes = getLegNotes(leg);
        return {
          key: `${index}${trip.checksum}`,
          origin: leg.origin.name,
          destiny: leg.destination.name,
          departureTime: leg.origin.plannedDateTime,
          arrivalTime: leg.destination.plannedDateTime,
          duration: leg.duration.value,
          type: leg.product.type,
          category: leg.product.longCategoryName,
          originTrack: leg.origin.actualTrack,
          destinyTrack: leg.destination.actualTrack,
          transferMessages: leg.transferMessages
            ? leg.transferMessages
            : undefined,
          notes,
        } as Leg;
      })
    : undefined;
}

function getLegNotes(leg: TripResponse["legs"][0]): string[] {
  return leg.product.notes.reduce((acc, cur) => {
    cur.forEach((element) => acc.push(element.value));
    return acc;
  }, [] as string[]);
}

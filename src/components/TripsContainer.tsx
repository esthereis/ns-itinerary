import { Trip } from "../types/trip";
import { useTripContext } from "./TripContext";
import TripCard from "./TripCard";
import styles from "./TripsContainer.module.css";
import { formatTimeDuration, getDayOrTime } from "../utils/date";

export default function TripsContainer() {
  const { trips, setSelectedTrip } = useTripContext();

  return (
    <div className={styles["trip-container"]}>
      {trips.map((trip: Trip) => (
        <TripCard
          key={trip.key}
          arrivalTime={getDayOrTime(trip.arrivalTime, "time")}
          departureTime={getDayOrTime(trip.departureTime, "time")}
          legs={trip.legs}
          onSelect={() => setSelectedTrip(trip)}
          tripDuration={formatTimeDuration(trip.duration)}
          departureTrack={trip.legs?.[0].originTrack}
          crowdForecast={trip.crowdForecast}
        />
      ))}
    </div>
  );
}

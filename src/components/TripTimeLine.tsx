import { Trip } from "../types/trip";
import { getDayOrTime } from "../utils/date";
import { useTripContext } from "./TripContext";
import { FaRegDotCircle } from "react-icons/fa";
import styles from "./TripTimeLine.module.css";

type TimeLineItem = {
  time: string;
  stationName: string;
  isLastDestiny?: boolean;
  legDuration?: number;
  notes?: string[];
};

function TimeLineItem({
  time,
  stationName,
  isLastDestiny = false,
  legDuration,
  notes,
}: TimeLineItem) {
  return (
    <div className={styles.row}>
      <div className={styles.column}>
        <span className={styles.time}>{time}</span>
        {!isLastDestiny && <span className={styles.time}>{legDuration}</span>}
      </div>

      <div className={styles.column}>
        <FaRegDotCircle className={styles["checkpoint-icon"]} />

        {!isLastDestiny && <div className={styles["vertical-line"]} />}
      </div>

      <div className={styles.column}>
        <span>{stationName}</span>

        {!isLastDestiny && (
          <div className={styles.notes}>
            {notes?.map((note, index) => (
              <span key={index}>{note}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function TripTimeLine() {
  const { selectedTrip, trips } = useTripContext();
  const referenceTrip: Trip = selectedTrip ?? trips[0];

  if (!referenceTrip || !referenceTrip.legs) {
    return undefined;
  }

  const lastDestinyIndex: number = referenceTrip.legs?.length - 1;

  return (
    <div className={styles["trip-details-card"]}>
      <div className={styles["time-line"]}>
        {referenceTrip?.legs?.map((leg, index) => {
          return (
            <TimeLineItem
              key={index}
              time={getDayOrTime(leg.departureTime, "time")}
              stationName={leg.origin}
              legDuration={leg.duration}
              notes={leg.notes}
            />
          );
        })}
        <TimeLineItem
          time={getDayOrTime(referenceTrip.arrivalTime, "time")}
          isLastDestiny
          stationName={referenceTrip.legs[lastDestinyIndex].destiny}
        />
      </div>
    </div>
  );
}

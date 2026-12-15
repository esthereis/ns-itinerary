import { Trip } from "../types/trip";
import { formatTimeDuration, getDayOrTime } from "../utils/date";
import { useTripContext } from "./TripContext";
import { FaRegDotCircle } from "react-icons/fa";
import styles from "./TripTimeLine.module.css";
import filterFares from "../utils/fare";
import { FaBorderStyle } from "react-icons/fa";
import { formatCentsToEuro } from "../utils/currency";
import { CrowdIcon } from "./CrowdIcon";

type TimeLineItem = {
  time: string;
  stationName: string;
  isLastDestiny?: boolean;
  legDuration?: number;
  notes?: string[];
  platform?: string;
};

function TimeLineItem({
  time,
  stationName,
  isLastDestiny = false,
  legDuration,
  platform,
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

        <div className={styles.platform}>
          <FaBorderStyle />
          <span>{platform}</span>
        </div>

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

  const totalDuration = formatTimeDuration(referenceTrip.duration);
  const transfersAmmount = referenceTrip.legs.length - 1;
  const fare = filterFares(
    {
      product: "OVCHIPKAART_ENKELE_REIS",
      travelClass: "SECOND_CLASS",
      discountType: "NO_DISCOUNT",
    },
    referenceTrip.fares,
  );
  const priceInCents = fare?.[0].priceInCents;
  const lastDestinyIndex: number = referenceTrip.legs?.length - 1;

  return (
    <div className={styles["trip-details-card"]}>
      <div>
        <span>{totalDuration}</span>
        <span>{transfersAmmount}</span>
        <CrowdIcon crowdForecast={referenceTrip.crowdForecast} />
      </div>

      <div className={styles["time-line"]}>
        {referenceTrip?.legs?.map((leg, index) => {
          return (
            <TimeLineItem
              key={index}
              time={getDayOrTime(leg.departureTime, "time")}
              stationName={leg.origin}
              legDuration={leg.duration}
              notes={leg.notes}
              platform={leg.originTrack}
            />
          );
        })}
        <TimeLineItem
          time={getDayOrTime(referenceTrip.arrivalTime, "time")}
          isLastDestiny
          stationName={referenceTrip.legs[lastDestinyIndex].destiny}
          platform={referenceTrip.legs[lastDestinyIndex].destinyTrack}
        />
      </div>

      <span>
        {priceInCents ? formatCentsToEuro(priceInCents) : "Price Not Available"}
      </span>
    </div>
  );
}

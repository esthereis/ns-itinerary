import { Trip } from "../types/trip";
import {
  formatTimeDuration,
  getDayOrTime,
  getTimeDifference,
} from "../utils/date";
import { useTripContext } from "./TripContext";
import { FaRegDotCircle } from "react-icons/fa";
import styles from "./TripTimeLine.module.css";
import filterFares from "../utils/fare";
import { formatCentsToEuro } from "../utils/currency";
import { CrowdIcon } from "./CrowdIcon";
import { ReactNode } from "react";

type Path = {
  time: string;
  stationName: string;
  platform?: string;
};

type TimeLineItem = {
  origin: Path;
  destiny: Path;
  legDuration?: number;
  notes: string[];
  warning?: { prefix: number | ReactNode; text: string[] };
};

function TimeLineItem({ origin, destiny, legDuration, notes }: TimeLineItem) {
  const timeLineData = {
    times: [origin.time, legDuration, destiny.time],
    checkpoints: [origin, destiny],
    stations: [
      { name: origin.stationName, notes: undefined, platform: origin.platform },
      { name: undefined, notes, platform: undefined },
      {
        name: destiny.stationName,
        notes: undefined,
        platform: destiny.platform,
      },
    ],
  };

  return (
    <div className={styles["time-line-item"]}>
      <div className={styles.time}>
        {timeLineData.times.map((time) => (
          <span key={time}>{time}</span>
        ))}
      </div>

      <div className={styles["checkpoint-time-line"]}>
        {timeLineData.checkpoints.map((_, index) => (
          <div className={styles.checkpoint} key={index}>
            <FaRegDotCircle />
            {index === 0 && <div className={styles["vertical-line"]} />}
          </div>
        ))}
      </div>

      <div className={styles.stations}>
        {timeLineData.stations.map((station) =>
          !station.notes ? (
            <div>
              <span>{station.name}</span>
              <span>{station.platform}</span>
            </div>
          ) : (
            <div className={styles.notes}>
              {notes.map((note, index) => (
                <span key={index}>{note}</span>
              ))}
            </div>
          ),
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
  const fare = filterFares(
    {
      product: "OVCHIPKAART_ENKELE_REIS",
      travelClass: "SECOND_CLASS",
      discountType: "NO_DISCOUNT",
    },
    referenceTrip.fares,
  );

  const priceInCents = fare?.[0].priceInCents;
  const legs = referenceTrip.legs;

  return (
    <div className={styles["trip-details-card"]}>
      <div>
        <span>{totalDuration}</span>
        <span>{referenceTrip.transfers}</span>
        <CrowdIcon crowdForecast={referenceTrip.crowdForecast} />
      </div>

      <div className={styles["time-line"]}>
        {legs.map((leg, index) => {
          return (
            <div key={index}>
              {index !== 0 && (
                <div>
                  <span>
                    {getTimeDifference(
                      leg.departureTime,
                      legs[index - 1].arrivalTime,
                    )}
                  </span>
                  <span className={styles.instructions}>
                    {`Walk until platform ${leg.originTrack}`}
                  </span>
                </div>
              )}

              <TimeLineItem
                key={`${index}-origin`}
                origin={{
                  time: getDayOrTime(leg.departureTime, "time"),
                  stationName: leg.origin,
                  platform: leg.originTrack,
                }}
                destiny={{
                  time: getDayOrTime(leg.arrivalTime, "time"),
                  stationName: leg.destiny,
                  platform: leg.destinyTrack,
                }}
                legDuration={leg.duration}
                notes={leg.notes}
              />
            </div>
          );
        })}
      </div>

      <span>
        {priceInCents ? formatCentsToEuro(priceInCents) : "Price Not Available"}
      </span>
    </div>
  );
}

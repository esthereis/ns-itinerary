import { Leg, Trip } from "../types/trip";
import { FaBusAlt, FaTrain, FaPlus, FaArrowRight } from "react-icons/fa";
import { FaBorderStyle } from "react-icons/fa";
import styles from "./TripCard.module.css";
import { CrowdIcon } from "./CrowdIcon";

type TripCardProps = {
  departureTime: string;
  arrivalTime: string;
  tripDuration: string;
  legs: Leg[] | undefined;
  originPlatform: string | undefined;
  crowdForecast: Trip["crowdForecast"];
  onSelect: () => void;
};

export default function TripCard({
  departureTime,
  arrivalTime,
  tripDuration,
  originPlatform,
  crowdForecast,
  legs,
  onSelect,
}: TripCardProps) {
  if (!legs) {
    return;
  }

  const transportTypes: Record<string, React.ElementType> = {
    train: FaTrain,
    bus: FaBusAlt,
  };

  return (
    <div className={styles["trip-card"]} onClick={() => onSelect()}>
      <div className={styles["train-schedule"]}>
        <div className={styles.time}>
          <span>{departureTime}</span>
          <FaArrowRight />
          <span>{arrivalTime}</span>
        </div>

        <div className={styles["train-duration"]}>
          <span>{tripDuration}</span>

          {originPlatform && (
            <div className={styles["train-track"]}>
              <FaBorderStyle />
              <span>{originPlatform}</span>
            </div>
          )}

          <CrowdIcon crowdForecast={crowdForecast} />
        </div>
      </div>
      <div className={styles.trains}>
        {legs.map((leg, index) => {
          const Icon: React.ElementType =
            transportTypes[leg.type.toLowerCase()];

          const isLastIndex = index === legs.length - 1;

          return (
            <div key={index} className={styles["train-category"]}>
              <Icon className={styles["train-icon"]} />
              <span>{leg.category}</span>
              {!isLastIndex && <FaPlus className={styles["plus-icon"]} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { Leg } from "../types/trip";
import { FaBusAlt, FaTrain, FaPlus, FaArrowRight } from "react-icons/fa";
import styles from "./TripCard.module.css";

type TripCardProps = {
  departureTime: string;
  arrivalTime: string;
  tripDuration: string;
  legs: Leg[] | undefined;
  departureTrack: string | undefined;
  crowdForecast: string;
  onSelect: () => void;
};

export default function TripCard({
  departureTime,
  arrivalTime,
  tripDuration,
  departureTrack,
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
      <div className={styles.time}>
        <span>{departureTime}</span>
        <FaArrowRight />
        <span>{arrivalTime}</span>
      </div>

      <span>{tripDuration}</span>
      <span>{departureTrack ?? ""}</span>
      <span>{crowdForecast}</span>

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

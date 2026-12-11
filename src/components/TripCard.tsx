import { Leg } from "../types/trip";
import { FaBusAlt, FaTrain } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import styles from "./TripCard.module.css";

type TripCardProps = {
  departureTime: string;
  arrivalTime: string;
  legs: Leg[] | undefined;
  onSelect: () => void;
};

export default function TripCard({
  departureTime,
  arrivalTime,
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

      <div>
        {legs.map((leg, index) => {
          const Icon: React.ElementType =
            transportTypes[leg.type.toLowerCase()];

          return <Icon key={index} />;
        })}
      </div>
    </div>
  );
}

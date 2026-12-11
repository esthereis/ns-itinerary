import ItineraryCard from "./ItineraryCard";
import TripProvider from "./TripContext";
import TripTimeLine from "./TripTimeLine";
import TripsContainer from "./TripsContainer";
import styles from "./MainPage.module.css";

export default function MainPage() {
  return (
    <TripProvider>
      <div className={styles["main-page"]}>
        <ItineraryCard />

        <div className={styles["trips-wrapper"]}>
          <TripsContainer />
          <TripTimeLine />
        </div>
      </div>
    </TripProvider>
  );
}

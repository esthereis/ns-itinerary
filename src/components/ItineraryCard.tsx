import Button from "./Button";
import CustomDatePicker from "./CustomDatePicker";
import styles from "./ItineraryCard.module.css";
import { FaExchangeAlt } from "react-icons/fa";
import ToggleMenu from "./ToggleMenu";
import { useState } from "react";
import { Station } from "../types/train";
import StationsAutoComplete from "./StationsAutoComplete";
import { useTripContext } from "./TripContext";

export default function ItineraryCard() {
  const [departureStations, setDepartureStations] = useState<Station[]>([]);
  const [arrivalStations, setArrivalStations] = useState<Station[]>([]);
  const [selectedArrival, setSelectedArrival] = useState<Station | null>(null);
  const [selectedDeparture, setSelectedDeparture] = useState<Station | null>(
    null,
  );
  const [route, setRoute] = useState<string>("departure");
  const [date, setDate] = useState<Date>(new Date());
  const { planJourney } = useTripContext();

  const switchRoutes = () => {
    setSelectedDeparture(selectedArrival);
    setSelectedArrival(selectedDeparture);
  };

  const handleOnClick = () => {
    if (!selectedDeparture?.stationCode || !selectedArrival?.stationCode) {
      return;
    }

    planJourney({
      origin: selectedDeparture?.stationCode,
      destiny: selectedArrival?.stationCode,
      dateTime: date,
      route: route,
    });
  };

  return (
    <div className={styles["card-wrapper"]}>
      <ToggleMenu
        options={[
          { label: "Departure", value: "departure" },
          { label: "Arrival", value: "arrival" },
        ]}
        handleOption={(option) => option.label}
        handleSelection={(selection) => setRoute(selection.value)}
      />

      <div className={styles["form-wrapper"]}>
        <div className={styles["itinerary-buttons"]}>
          <StationsAutoComplete
            label="Departure"
            placeholder="Ex: Amsterdam Centraal"
            items={departureStations}
            selectedRoute={selectedDeparture}
            setStations={setDepartureStations}
            setSelectedRoute={setSelectedDeparture}
          />

          <Button handleOnClick={() => switchRoutes()} icon>
            {<FaExchangeAlt />}
          </Button>

          <StationsAutoComplete
            label="Arrival"
            placeholder="Ex: Rotterdam Centraal"
            items={arrivalStations}
            selectedRoute={selectedArrival}
            setStations={setArrivalStations}
            setSelectedRoute={setSelectedArrival}
          />
        </div>

        <CustomDatePicker
          label="Departure Date"
          width="280px"
          onDateChange={(date) =>
            setDate((previous) => {
              const updated = new Date(previous);
              updated.setFullYear(
                date.getFullYear(),
                date.getMonth(),
                date.getDate(),
              );
              return updated;
            })
          }
          selectedDate={date}
        />

        <CustomDatePicker
          label="Departure Time"
          type="time"
          width="280px"
          onDateChange={(time) =>
            setDate((previous) => {
              const updated = new Date(previous);
              updated.setHours(time.getHours(), time.getMinutes());
              return updated;
            })
          }
          selectedDate={date}
        />

        <Button
          handleOnClick={() => handleOnClick()}
          size="default"
          disabled={!selectedDeparture || !selectedArrival}
        >
          Plan your trip
        </Button>
      </div>
    </div>
  );
}

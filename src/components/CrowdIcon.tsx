import { Trip } from "../types/trip";
import { MdPeople } from "react-icons/md";

type CrowdIconProps = { crowdForecast: Trip["crowdForecast"] };

export function CrowdIcon({ crowdForecast }: CrowdIconProps) {
  const crowdRelation: Record<string, string | undefined> = {
    low: "#008672",
    medium: "#FEC715",
    high: "#e2103d",
    unknown: undefined,
  };

  const crowdColor = crowdRelation[crowdForecast.toLowerCase()];

  return crowdColor ? <MdPeople style={{ color: crowdColor }} /> : undefined;
}

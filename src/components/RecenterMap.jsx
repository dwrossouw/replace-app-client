import { useMap } from "react-leaflet";
import { useEffect } from "react";

function RecenterMap({ position }) {
  const map = useMap();

  useEffect(() => {
    if (!position) {
      return;
    }

    map.flyTo(position, 16);
  }, [position, map]);

  return null;
}

export default RecenterMap;

import { useMapEvents } from "react-leaflet/hooks";

function ClickMarker({ setSelectedPosition }) {
  useMapEvents({
    click: (event) => {
      const obj = event.latlng;
      setSelectedPosition([obj.lat, obj.lng]);
    },
  });
  return null;
}

export default ClickMarker;
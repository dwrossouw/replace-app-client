import { useMapEvents } from "react-leaflet/hooks";

function ClickMarker({ setSelectedPosition }) {
  useMapEvents({
    click: (event) => {
      console.log(event.latlng);
      const obj = event.latlng;
      setSelectedPosition([obj.lat, obj.lng]);
    },
  });
  return null;
}

export default ClickMarker;
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useState } from "react";
import ClickMarker from "../components/ClickMarker";
import RecenterMap from "../components/RecenterMap";

function SetLocationPage() {
  const [center, setCenter] = useState([38.72528, -9.15]);
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleCurrentLocation = () => {
    setErrorMessage(null);
    setIsLocating(true);

    if (!navigator.geolocation) {
      setErrorMessage("Location not available.");
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coordinates = [
          position.coords.latitude,
          position.coords.longitude,
        ];
        setSelectedPosition(coordinates);
        setCenter(coordinates);
        setIsLocating(false);
      },
      (error) => {
        switch (error.code) {
          case 1:
            setErrorMessage(
              "Location permission was denied. Please select your location manually on the map.",
            );
            break;

          case 2:
            setErrorMessage(
              "Unable to determine your current location. Please try again or select your location manually.",
            );
            break;

          case 3:
            setErrorMessage(
              "Finding your location took too long. Please try again.",
            );
            break;

          default:
            setErrorMessage(
              "An unexpected error occurred while finding your location.",
            );
        }

        setIsLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  };

  return (
    <div>
      <h1>Set Location Page</h1>
      <button
        type="button"
        onClick={handleCurrentLocation}
        disabled={isLocating}
      >
        {isLocating ? "Finding your location..." : "Use my current location"}
      </button>
      {errorMessage && <p role="alert">{errorMessage}</p>}
      <MapContainer center={center} zoom={13} scrollWheelZoom={true}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ClickMarker setSelectedPosition={setSelectedPosition} />
        {selectedPosition !== null && (
          <Marker position={selectedPosition}>
            <Popup>
              <p>Your selected location.</p>
            </Popup>
          </Marker>
        )}
        <RecenterMap position={center} />
      </MapContainer>
    </div>
  );
}

export default SetLocationPage;

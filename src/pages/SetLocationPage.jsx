import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useContext, useState } from "react";
import ClickMarker from "../components/ClickMarker";
import RecenterMap from "../components/RecenterMap";
import service from "../services/index.services";
import { AuthContext } from "../context/auth.context";
import { useNavigate } from "react-router-dom";

function SetLocationPage() {
  const [center, setCenter] = useState([38.72528, -9.15]);
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [neighbourhood, setNeighbourhood] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { authenticateUser } = useContext(AuthContext);
  const navigate = useNavigate();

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

  const handleSubmitLocation = async (e) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!selectedPosition) {
      setErrorMessage("Please select your location on the map.");
      return;
    }

    if (!neighbourhood.trim()) {
      setErrorMessage("Please provide your neighbourhood.");
      return;
    }

    const body = {
      neighbourhood: neighbourhood.trim(),
      location: {
        type: "Point",
        coordinates: [selectedPosition[1], selectedPosition[0]],
      },
    };
    try {
      setIsSubmitting(true);
      await service.patch("/users/me/location", body);

      const isAuthenticated = await authenticateUser();

      if (isAuthenticated) {
        navigate("/explore", { replace: true });
      } else {
        setErrorMessage("Location saved, but unable to verify your session.");
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to save your location. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Set Location Page</h1>
      <button
        type="button"
        onClick={handleCurrentLocation}
        disabled={isLocating || isSubmitting}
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
      <form onSubmit={handleSubmitLocation}>
        <label htmlFor="neighbourhood">Your neighbourhood</label>
        <input
          type="text"
          id="neighbourhood"
          name="neighbourhood"
          value={neighbourhood}
          onChange={(e) => setNeighbourhood(e.target.value)}
          placeholder="e.g. Arroios"
        />
        <button type="submit" disabled={isSubmitting || isLocating}>
          {isSubmitting ? "Saving location..." : "Confirm location"}
        </button>
      </form>
    </div>
  );
}

export default SetLocationPage;

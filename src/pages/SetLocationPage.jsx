import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useContext, useState } from "react";
import ClickMarker from "../components/ClickMarker";
import RecenterMap from "../components/RecenterMap";
import service from "../services/index.services";
import { AuthContext } from "../context/auth.context";
import { useNavigate, useLocation } from "react-router-dom";

function SetLocationPage() {
  const { loggedUser, authenticateUser } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();

  // Determine where to return after saving
  const returnPath =
    location.state?.from === "/profile" ? "/profile" : "/explore";

  // Retrieve the user's existing saved coordinates
  const savedCoordinates = loggedUser?.location?.coordinates;

  const savedPosition =
    savedCoordinates?.length === 2
      ? [savedCoordinates[1], savedCoordinates[0]]
      : null;

  // Initialize state using existing user information
  const [center, setCenter] = useState(
    savedPosition || [38.72528, -9.15]
  );

  const [selectedPosition, setSelectedPosition] = useState(savedPosition);
  const [isLocating, setIsLocating] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const [neighbourhood, setNeighbourhood] = useState(
    loggedUser?.neighbourhood || ""
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Retrieve the user's current geographical location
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
              "Location permission was denied. Please select your location manually on the map."
            );
            break;

          case 2:
            setErrorMessage(
              "Unable to determine your current location. Please try again or select your location manually."
            );
            break;

          case 3:
            setErrorMessage(
              "Finding your location took too long. Please try again."
            );
            break;

          default:
            setErrorMessage(
              "An unexpected error occurred while finding your location."
            );
        }

        setIsLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  // Save the selected location
  const handleSubmitLocation = async (e) => {
    e.preventDefault();
    setErrorMessage(null);

    if (isSubmitting || isLocating) {
      return;
    }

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
        coordinates: [
          selectedPosition[1],
          selectedPosition[0],
        ],
      },
    };

    try {
      setIsSubmitting(true);

      await service.patch("/users/me/location", body);

      // Refresh the authenticated user's information
      const isAuthenticated = await authenticateUser();

      if (isAuthenticated) {
        navigate(returnPath, { replace: true });
      } else {
        setErrorMessage(
          "Location saved, but unable to verify your session."
        );
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to save your location. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      <header>
        <h1>
          {savedPosition
            ? "Update your location"
            : "Set your location"}
        </h1>

        <p>
          Discover treasures shared by members of your local community.
        </p>
      </header>

      <button
        type="button"
        onClick={handleCurrentLocation}
        disabled={isLocating || isSubmitting}
      >
        {isLocating
          ? "Finding your location..."
          : "Use my current location"}
      </button>

      {errorMessage && (
        <p role="alert">{errorMessage}</p>
      )}

      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={false}
        className="h-[300px]! w-full!"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {!isSubmitting && !isLocating && (
          <ClickMarker
            setSelectedPosition={setSelectedPosition}
          />
        )}

        {selectedPosition !== null && (
          <Marker position={selectedPosition}>
            <Popup>Your selected location.</Popup>
          </Marker>
        )}

        <RecenterMap position={center} />
      </MapContainer>

      <p>
        Click on the map to select your location.
      </p>

      <form onSubmit={handleSubmitLocation}>
        <label htmlFor="neighbourhood">
          Your neighbourhood
        </label>

        <input
          type="text"
          id="neighbourhood"
          name="neighbourhood"
          value={neighbourhood}
          onChange={(e) => setNeighbourhood(e.target.value)}
          placeholder="e.g. Arroios"
          disabled={isSubmitting}
          required
        />

        <p>
          Your exact location is private. Your neighbourhood
          will be visible to other community members.
        </p>

        <button
          type="submit"
          disabled={isSubmitting || isLocating}
        >
          {isSubmitting
            ? "Saving location..."
            : savedPosition
              ? "Update location"
              : "Confirm location"}
        </button>

        {returnPath === "/profile" && (
          <button
            type="button"
            onClick={() => navigate("/profile", { replace: true })}
            disabled={isSubmitting || isLocating}
          >
            Cancel
          </button>
        )}
      </form>
    </main>
  );
}

export default SetLocationPage;
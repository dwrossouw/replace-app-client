import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useContext, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  MapPin,
  LocateFixed,
  ShieldCheck,
  ArrowRight,
  LoaderCircle,
  CircleAlert,
  CheckCircle2,
  Navigation,
  ArrowLeft,
} from "lucide-react";

import ClickMarker from "../components/ClickMarker";
import RecenterMap from "../components/RecenterMap";
import service from "../services/index.services";
import { AuthContext } from "../context/auth.context";

function SetLocationPage() {
  const { loggedUser, authenticateUser } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();

  const returnPath =
    location.state?.from === "/profile" ? "/profile" : "/explore";

  const savedCoordinates = loggedUser?.location?.coordinates;

  const savedPosition =
    savedCoordinates?.length === 2
      ? [savedCoordinates[1], savedCoordinates[0]]
      : null;

  const isUpdatingLocation = Boolean(savedPosition);

  const [center, setCenter] = useState(savedPosition || [38.72528, -9.15]);

  const [selectedPosition, setSelectedPosition] = useState(savedPosition);
  const [isLocating, setIsLocating] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const [neighbourhood, setNeighbourhood] = useState(
    loggedUser?.neighbourhood || "",
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  const isBusy = isLocating || isSubmitting;

  const handleCurrentLocation = () => {
    if (isBusy) return;

    setErrorMessage(null);
    setIsLocating(true);

    if (!navigator.geolocation) {
      setErrorMessage(
        "Location is not available. Please select your location manually on the map.",
      );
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

  const handleMapSelection = (position) => {
    setSelectedPosition(position);
    setErrorMessage(null);
  };

  const handleSubmitLocation = async (e) => {
    e.preventDefault();

    if (isBusy) return;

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

      // Refresh the authenticated user's information
      const isAuthenticated = await authenticateUser();

      if (isAuthenticated) {
        navigate(returnPath, { replace: true });
      } else {
        setErrorMessage("Location saved, but unable to verify your session.");
      }
    } catch (error) {
      if (error.response?.status >= 500) {
        setErrorMessage("Something went wrong. Please try again.");
      } else {
        setErrorMessage(
          error.response?.data?.message ||
            "Unable to save your location. Please try again.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-cream px-4 sm:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
      <div className="max-w-3xl mx-auto">
        <header className="max-w-xl mx-auto text-center mb-8 md:mb-10">
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-sage/15 flex items-center justify-center">
            <MapPin
              className="w-8 h-8 text-forest"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <p className="text-xs font-bold tracking-widest uppercase text-forest/70 mb-3">
            Your local community
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            {isUpdatingLocation
              ? "Update your location"
              : "Good things are closer than you think."}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-charcoal/70 leading-relaxed">
            {isUpdatingLocation
              ? "Keep your location up to date to discover treasures shared by your local community."
              : "Set your location to discover nearby treasures and connect with neighbours who believe in sharing."}
          </p>
        </header>

        <section className="bg-white rounded-3xl border border-sage/15 shadow-lg p-5 sm:p-8 md:p-10">
          <form onSubmit={handleSubmitLocation} className="flex flex-col gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                Find your neighbourhood
              </h2>

              <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
                Use your current location or choose a position directly on the
                map.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCurrentLocation}
              disabled={isBusy}
              className="w-full flex items-center justify-center gap-3 rounded-xl border border-forest bg-white px-5 py-3.5 text-sm sm:text-base font-bold text-forest hover:bg-sage/10 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              {isLocating ? (
                <>
                  <LoaderCircle
                    className="w-5 h-5 animate-spin"
                    aria-hidden="true"
                  />
                  Finding your location...
                </>
              ) : (
                <>
                  <LocateFixed className="w-5 h-5" aria-hidden="true" />
                  Use my current location
                </>
              )}
            </button>

            <div className="flex flex-col gap-3">
              <div className="rounded-2xl overflow-hidden border border-sage/30">
                <MapContainer
                  center={center}
                  zoom={13}
                  scrollWheelZoom={false}
                  className="h-[300px]! sm:h-[360px]! md:h-[400px]! w-full!"
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  {!isBusy && (
                    <ClickMarker setSelectedPosition={handleMapSelection} />
                  )}

                  {selectedPosition !== null && (
                    <Marker position={selectedPosition}>
                      <Popup>Your selected location.</Popup>
                    </Marker>
                  )}

                  <RecenterMap position={center} />
                </MapContainer>
              </div>

              <div className="flex items-start gap-2 text-xs sm:text-sm text-charcoal/60">
                <Navigation
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />

                <p>Click or tap anywhere on the map to select your location.</p>
              </div>

              <div role="status">
                {selectedPosition ? (
                  <div className="flex items-center gap-2 rounded-lg bg-sage/10 px-3 py-2.5 text-sm font-bold text-forest">
                    <CheckCircle2
                      className="w-5 h-5 shrink-0"
                      aria-hidden="true"
                    />
                    Location selected
                  </div>
                ) : (
                  <div className="flex items-center gap-2 rounded-lg bg-cream px-3 py-2.5 text-sm text-charcoal/70">
                    <MapPin className="w-5 h-5 shrink-0" aria-hidden="true" />
                    No location selected yet
                  </div>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="neighbourhood"
                className="block text-sm font-bold text-forest mb-2"
              >
                Your neighbourhood
              </label>

              <div className="relative">
                <MapPin
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sage pointer-events-none"
                  aria-hidden="true"
                />

                <input
                  type="text"
                  id="neighbourhood"
                  name="neighbourhood"
                  value={neighbourhood}
                  onChange={(e) => setNeighbourhood(e.target.value)}
                  placeholder="e.g. Arroios"
                  autoComplete="address-level3"
                  aria-describedby="neighbourhoodHelp"
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-sage/40 bg-white py-3 pl-11 pr-4 text-charcoal placeholder:text-charcoal/40 outline-none transition-all duration-200 focus:border-sage focus:ring-2 focus:ring-sage/30 disabled:opacity-60"
                  required
                />
              </div>

              <p
                id="neighbourhoodHelp"
                className="mt-2 text-xs text-charcoal/60 leading-relaxed"
              >
                Enter the name of your local neighbourhood. This is what other
                community members will see.
              </p>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-sage/10 p-4 sm:p-5">
              <ShieldCheck
                className="w-7 h-7 shrink-0 text-forest"
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <div>
                <p className="text-sm font-bold text-forest">
                  Your location stays private
                </p>

                <p className="mt-1 text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                  Your exact personal location is not displayed to other
                  community members. We use it to help you discover treasures
                  nearby. Only your neighbourhood is visible on your public
                  profile.
                </p>
              </div>
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <CircleAlert className="w-5 h-5 shrink-0" aria-hidden="true" />

                <p>{errorMessage}</p>
              </div>
            )}

            <div className="flex flex-col gap-3">
              <button
                type="submit"
                disabled={isBusy}
                className="w-full flex items-center justify-center gap-3 rounded-xl bg-forest text-cream font-bold px-6 py-3.5 hover:bg-forest/90 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle
                      className="w-5 h-5 animate-spin"
                      aria-hidden="true"
                    />
                    Saving location...
                  </>
                ) : (
                  <>
                    {isUpdatingLocation
                      ? "Save changes"
                      : "Save location & explore"}

                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </>
                )}
              </button>

              {returnPath === "/profile" && (
                <button
                  type="button"
                  onClick={() => navigate("/profile", { replace: true })}
                  disabled={isBusy}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-sage/40 px-6 py-3 font-bold text-forest hover:bg-sage/10 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <p className="mt-6 text-center font-heading italic text-sm text-forest/70">
          Stronger communities begin with small connections.
        </p>
      </div>
    </main>
  );
}

export default SetLocationPage;


import { Link } from "react-router-dom";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import {
  MapPin,
  MapPinOff,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

function ProfileLocation({ neighbourhood, location }) {
  const coordinates = location?.coordinates;

  const hasLocation =
    Array.isArray(coordinates) &&
    coordinates.length === 2 &&
    coordinates.every(Number.isFinite) &&
    coordinates[0] >= -180 &&
    coordinates[0] <= 180 &&
    coordinates[1] >= -90 &&
    coordinates[1] <= 90;

  const position = hasLocation
    ? [coordinates[1], coordinates[0]]
    : null;

  return (
    <div className="flex min-w-0 flex-col gap-5">

      {/* Neighbourhood */}

      <div className="flex items-center gap-3 rounded-xl bg-cream p-4">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sage/15">

          <MapPin
            className="h-5 w-5 text-forest"
            aria-hidden="true"
          />

        </div>

        <div className="min-w-0">

          <p className="text-xs text-charcoal/60">
            Your neighbourhood
          </p>

          <p className="mt-1 text-sm font-bold text-forest wrap-break-word">
            {neighbourhood || "Not set"}
          </p>

        </div>

      </div>

      {/* Saved location map */}

      {hasLocation ? (

        <div className="overflow-hidden rounded-2xl border border-sage/30">

          <MapContainer
            key={position.join(",")}
            center={position}
            zoom={16}
            scrollWheelZoom={false}
            className="h-[250px]! sm:h-[320px]! w-full!"
          >

            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={position}>
              <Popup>Your saved location</Popup>
            </Marker>

          </MapContainer>

        </div>

      ) : (

        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-sage/40 bg-cream/50 p-6 text-center">

          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sage/15">

            <MapPinOff
              className="h-7 w-7 text-sage"
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </div>

          <h3 className="text-lg font-bold">
            Find your local community
          </h3>

          <p className="max-w-xs text-sm leading-relaxed text-charcoal/70">
            Set your location to discover treasures shared by
            community members near you.
          </p>

        </div>

      )}

      {/* Location privacy */}

      <div className="flex items-start gap-3 rounded-xl bg-sage/10 p-4">

        <ShieldCheck
          className="h-6 w-6 shrink-0 text-forest"
          aria-hidden="true"
        />

        <div className="flex min-w-0 flex-col gap-1">

          <h3 className="text-sm font-bold text-forest">
            Your privacy matters
          </h3>

          <p className="text-xs leading-relaxed text-charcoal/70">
            Your exact saved location is used to help you discover
            nearby treasures and is not displayed on your public
            community profile.
          </p>

          <p className="text-xs leading-relaxed text-charcoal/70">
            Only your neighbourhood is visible to other community
            members.
          </p>

        </div>

      </div>

      {/* Location settings */}

      <Link
        to="/set-location"
        state={{ from: "/profile" }}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3.5 text-sm font-bold text-cream hover:bg-forest/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
      >

        <MapPin
          className="h-5 w-5"
          aria-hidden="true"
        />

        {hasLocation
          ? "Update my location"
          : "Set my location"}

        <ArrowRight
          className="h-4 w-4"
          aria-hidden="true"
        />

      </Link>

    </div>
  );
}

export default ProfileLocation;

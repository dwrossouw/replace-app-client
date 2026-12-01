
import { useState } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import {
  MapPin,
  LocateFixed,
  CheckCircle2,
  Info,
  ShieldCheck,
} from "lucide-react";

import ClickMarker from "./ClickMarker";
import RecenterMap from "./RecenterMap";

import ListingFormSectionHeader from "./ListingFormSectionHeader";

import {
  sectionClasses,
  labelClasses,
  inputClasses,
  helperClasses,
  outlineButtonClasses,
} from "../utils/listingFormStyles";

function CollectionLocationPicker({
  listingData,
  setListingData,
  selectedPosition,
  setSelectedPosition,
  loggedUser,
  disabled = false,
}) {
  // Convert GeoJSON coordinates to Leaflet coordinates

  const [longitude, latitude] =
    loggedUser.location.coordinates;

  const [center, setCenter] = useState(
    selectedPosition || [latitude, longitude],
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setListingData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleUseSavedLocation = () => {
    if (disabled) return;

    const position = [latitude, longitude];

    setSelectedPosition(position);
    setCenter(position);

    setListingData((previousData) => ({
      ...previousData,
      neighbourhood: loggedUser.neighbourhood || "",
    }));
  };

  const handleMapSelection = (position) => {
    if (disabled) return;

    setSelectedPosition(position);
  };

  return (
    <section className={sectionClasses}>

      <ListingFormSectionHeader
        icon={MapPin}
        step={3}
        title="Collection location"
        description="Choose where your recipient can collect the treasure."
      />

      {/* Collection neighbourhood */}

      <div>

        <label
          htmlFor="neighbourhood"
          className={labelClasses}
        >
          Collection neighbourhood *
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
            value={listingData.neighbourhood}
            onChange={handleChange}
            placeholder="e.g. Graça"
            maxLength={100}
            required
            disabled={disabled}
            aria-describedby="neighbourhoodHelp"
            className={`${inputClasses} pl-11`}
          />

        </div>

        <p
          id="neighbourhoodHelp"
          className={helperClasses}
        >
          This is the general collection area visible to
          other community members.
        </p>

      </div>

      {/* Use saved location */}

      <button
        type="button"
        onClick={handleUseSavedLocation}
        disabled={disabled}
        className={`${outlineButtonClasses} w-full`}
      >

        <LocateFixed
          className="w-5 h-5"
          aria-hidden="true"
        />

        Use my saved location

      </button>

      {/* Collection map */}

      <div className="flex flex-col gap-3">

        <p className="text-sm font-bold text-forest">
          Select the exact collection point *
        </p>

        <div
          className={`overflow-hidden rounded-2xl border border-sage/30 ${
            disabled ? "pointer-events-none" : ""
          }`}
        >

          <MapContainer
            center={center}
            zoom={16}
            scrollWheelZoom={false}
            className="h-[300px]! sm:h-[360px]! w-full!"
          >

            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {!disabled && (
              <ClickMarker
                setSelectedPosition={handleMapSelection}
              />
            )}

            <RecenterMap position={center} />

            {selectedPosition && (
              <Marker position={selectedPosition}>

                <Popup>
                  Your selected collection location.
                </Popup>

              </Marker>
            )}

          </MapContainer>

        </div>

        <p className="text-xs text-charcoal/60">
          Tap or click on the map to select a collection
          point.
        </p>

        {/* Location selection feedback */}

        <div
          role="status"
          className={`flex items-center gap-3 rounded-xl p-3 text-sm ${
            selectedPosition
              ? "bg-sage/15 text-forest"
              : "bg-cream text-charcoal/70"
          }`}
        >

          {selectedPosition ? (
            <>
              <CheckCircle2
                className="w-5 h-5 shrink-0"
                aria-hidden="true"
              />

              Collection location selected.
            </>
          ) : (
            <>
              <Info
                className="w-5 h-5 shrink-0 text-sage"
                aria-hidden="true"
              />

              Please select a collection location.
            </>
          )}

        </div>

      </div>

      {/* Collection instructions */}

      <div>

        <label
          htmlFor="collectionInstructions"
          className={labelClasses}
        >
          Pickup instructions

          <span className="ml-2 text-xs font-normal text-charcoal/50">
            (optional)
          </span>
        </label>

        <textarea
          id="collectionInstructions"
          name="collectionInstructions"
          value={listingData.collectionInstructions}
          onChange={handleChange}
          placeholder="e.g. Please bring a bag to carry the items."
          maxLength={500}
          rows={4}
          disabled={disabled}
          aria-describedby="instructionsCount"
          className={`${inputClasses} resize-y`}
        />

        <p
          id="instructionsCount"
          className={`${helperClasses} text-right`}
        >
          {listingData.collectionInstructions.length}/500 characters
        </p>

      </div>

      {/* Privacy information */}

      <div className="flex items-start gap-3 rounded-xl bg-sage/10 p-4">

        <ShieldCheck
          className="w-6 h-6 shrink-0 text-forest"
          strokeWidth={1.5}
          aria-hidden="true"
        />

        <div>

          <p className="text-sm font-bold text-forest">
            Your privacy matters
          </p>

          <p className="mt-2 text-xs sm:text-sm text-charcoal/70 leading-relaxed">
            Your exact collection location and pickup
            instructions will remain private from other
            community members until a recipient confirms
            collection.
          </p>

        </div>

      </div>

    </section>
  );
}

export default CollectionLocationPicker;

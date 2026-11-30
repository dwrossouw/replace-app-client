
import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import ClickMarker from "./ClickMarker";
import RecenterMap from "./RecenterMap";

function CollectionLocationPicker({
  listingData,
  setListingData,
  selectedPosition,
  setSelectedPosition,
  loggedUser,
}) {
  // Convert GeoJSON coordinates to Leaflet coordinates
  const [longitude, latitude] = loggedUser.location.coordinates;

  const [center, setCenter] = useState(selectedPosition||[latitude, longitude]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setListingData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleUseSavedLocation = () => {
    const position = [latitude, longitude];

    setSelectedPosition(position);
    setCenter(position);

    setListingData((previousData) => ({
      ...previousData,
      neighbourhood: loggedUser.neighbourhood || "",
    }));
  };

  return (
    <section>
      <h2>Where can your treasure be collected?</h2>

      <p>
        Select the location where the recipient can
        collect your treasure.
      </p>

      <div>
        <label htmlFor="neighbourhood">
          Collection neighbourhood
        </label>

        <input
          type="text"
          id="neighbourhood"
          name="neighbourhood"
          value={listingData.neighbourhood}
          onChange={handleChange}
          placeholder="e.g. Graça"
          maxLength={100}
          required
        />
      </div>

      <div className="h-[300px] w-full">
        <MapContainer
          center={center}
          zoom={16}
          scrollWheelZoom={true}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <ClickMarker
            setSelectedPosition={setSelectedPosition}
          />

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

      <button
        type="button"
        onClick={handleUseSavedLocation}
      >
        Use my saved location
      </button>

      {selectedPosition ? (
        <p>Collection location selected.</p>
      ) : (
        <p>Please select a collection location on the map.</p>
      )}

      <div>
        <label htmlFor="collectionInstructions">
          Collection instructions (optional)
        </label>

        <textarea
          id="collectionInstructions"
          name="collectionInstructions"
          value={listingData.collectionInstructions}
          onChange={handleChange}
          placeholder="e.g. Please bring a bag to carry the items."
          maxLength={500}
          rows={4}
        />

        <p>
          {listingData.collectionInstructions.length}/500 characters
        </p>
      </div>

      <p>
        Your exact collection location and instructions
        will remain private until a recipient confirms
        the collection.
      </p>
    </section>
  );
}

export default CollectionLocationPicker;

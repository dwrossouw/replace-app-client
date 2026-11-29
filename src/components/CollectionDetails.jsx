import { useState, useEffect } from "react";
import service from "../services/index.services";
import { formatDate } from "../utils/formatDate";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function CollectionDetails({ listingId }) {
  const [collectionDetails, setCollectionDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const getCollectionDetails = async () => {
    setErrorMessage(null);
    setIsLoading(true);
    setCollectionDetails(null);

    try {
      const response = await service.get(`/listings/${listingId}/collection`);
      setCollectionDetails(response.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to retrieve the collection details.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getCollectionDetails();
  }, [listingId]);

  if (isLoading) {
    return <p>Loading collection details...</p>;
  }

  if (errorMessage) {
    return <p role="alert">{errorMessage}</p>;
  }

  if (!collectionDetails) {
    return <p>Collection details are unavailable.</p>;
  }

  const [longitude, latitude] =
    collectionDetails.collectionLocation.coordinates;

  const position = [latitude, longitude];

  return (
    <div>
      <h2>Private collection details</h2>
      <p>Collection area: {collectionDetails.neighbourhood}</p>
      <p>
        Pickup instructions:{" "}
        {collectionDetails.collectionInstructions ||
          "No additional isntructions provided"}
      </p>
      <p>
        Collection deadline: {formatDate(collectionDetails.collectionDeadline)}
      </p>
      <MapContainer
        center={position}
        zoom={16}
        scrollWheelZoom={false}
        className="h-[250px]! w-full!"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>
            <p>Collection point.</p>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default CollectionDetails;

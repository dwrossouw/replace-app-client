import { useParams } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import service from "../services/index.services";
import { formatDate } from "../utils/formatDate";

function ListingDetailsPage() {
  const { listingId } = useParams();
  console.log(listingId);

  const [listingDetails, setListingDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const getListingDetails = async () => {
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await service.get(`/listings/${listingId}`);
      console.log(response.data);
      setListingDetails(response.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to retrieve the listing details.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getListingDetails();
  }, [listingId]);

  if (isLoading) {
    return <p>Loading listing details...</p>;
  }

  if (errorMessage) {
    return <p>{errorMessage}</p>;
  }

  if (!listingDetails) {
    return <p>Listing details could not be retrieved.</p>;
  }

  return (
    <div>
      <h1>{listingDetails.title}</h1>
      <img
        src={listingDetails.imageUrl}
        alt={listingDetails.title}
        width={200}
      />
      <p>{listingDetails.category}</p>
      <p>{listingDetails.description}</p>
      <p>{listingDetails.quantity}</p>
      <p>{listingDetails.neighbourhood}</p>
      <p>{listingDetails.giver?.displayName}</p>
      <p>{listingDetails.giver?.neighbourhood}</p>
      <p>{listingDetails.status}</p>
      <p>{formatDate(listingDetails.requestDeadline)}</p>
      <p>{formatDate(listingDetails.collectionDeadline)}</p>
    </div>
  );
}

export default ListingDetailsPage;

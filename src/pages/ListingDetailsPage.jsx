import { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/auth.context";
import service from "../services/index.services";
import ListingInfo from "../components/ListingInfo";
import OwnerActions from "../components/OwnerActions";
import RecipientActions from "../components/RecipientActions";

function ListingDetailsPage() {
  const { loggedUser } = useContext(AuthContext);
  const { listingId } = useParams();
  const [listingDetails, setListingDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const getListingDetails = async (showLoading = true) => {
    setErrorMessage(null);

    if (showLoading) {
      setIsLoading(true);
    }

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
      if (showLoading) {
        setIsLoading(false);
      }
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

  const isOwner = loggedUser._id === listingDetails.giver?._id;

  return (
    <div>
      <ListingInfo listingDetails={listingDetails} />
      {isOwner ? (
        <OwnerActions
          listingDetails={listingDetails}
          onSuccess={() => getListingDetails(false)}
        />
      ) : (
        <RecipientActions
          listingDetails={listingDetails}
          onSuccess={() => getListingDetails(false)}
        />
      )}
    </div>
  );
}

export default ListingDetailsPage;

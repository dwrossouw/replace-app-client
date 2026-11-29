import { Link, useParams } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/auth.context";
import service from "../services/index.services";
import { formatDate } from "../utils/formatDate";
import RequestForm from "../components/RequestForm";
import ManageRequests from "../components/ManageRequests";

function ListingDetailsPage() {
  const { loggedUser } = useContext(AuthContext);

  const { listingId } = useParams();
  const [listingDetails, setListingDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [myClaim, setMyClaim] = useState(null);
  const [isClaimLoading, setIsClaimLoading] = useState(true);
  const [claimErrorMessage, setClaimErrorMessage] = useState(null);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [showManageRequests, setShowManageRequests] = useState(false);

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

  const getMyClaim = async () => {
    setClaimErrorMessage(null);
    setIsClaimLoading(true);
    setMyClaim(null);

    try {
      const response = await service.get("/users/me/claims");

      const existingClaim = response.data.find(
        (claim) => claim.listing?._id === listingId,
      );

      setMyClaim(existingClaim || null);
    } catch (error) {
      setClaimErrorMessage(
        error.response?.data?.message || "Unable to retrieve your claim.",
      );
    } finally {
      setIsClaimLoading(false);
    }
  };

  const handleClaimSuccess = () => {
    setShowRequestForm(false);
    getMyClaim();
  };

  useEffect(() => {
    getListingDetails();
  }, [listingId]);

  useEffect(() => {
    getMyClaim();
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

  const deadline = new Date(listingDetails.requestDeadline);
  const collectionDeadline = new Date(listingDetails.collectionDeadline);

  const canRequest =
    !isOwner &&
    listingDetails.status === "available" &&
    listingDetails.requestsOpen &&
    deadline.getTime() > Date.now() &&
    collectionDeadline.getTime() > Date.now() &&
    !isClaimLoading &&
    !claimErrorMessage &&
    !myClaim;

  console.log(canRequest);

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
      {isOwner ? (
        <div>
          <Link to={`/listings/${listingId}/edit`}>Edit listing</Link>
          <button onClick={() => setShowManageRequests(!showManageRequests)}>
            {showManageRequests ? "Hide requests" : "Manage requests"}
          </button>
          {showManageRequests && (
            <ManageRequests
              listingId={listingId}
              onSuccess={ ()=> getListingDetails(false)}
            />
          )}
        </div>
      ) : isClaimLoading ? (
        <p>Checking your requests...</p>
      ) : claimErrorMessage ? (
        <p role="alert">{claimErrorMessage}</p>
      ) : myClaim ? (
        <div>
          <p>Your request status: {myClaim.status}</p>
        </div>
      ) : canRequest ? (
        <div>
          {showRequestForm ? (
            <RequestForm
              listingDetails={listingDetails}
              onCancel={() => setShowRequestForm(false)}
              onSuccess={handleClaimSuccess}
            />
          ) : (
            <button onClick={() => setShowRequestForm(true)}>
              Request this treasure
            </button>
          )}
        </div>
      ) : (
        <p>No longer accepting requests</p>
      )}
    </div>
  );
}

export default ListingDetailsPage;

import { useState, useEffect } from "react";
import service from "../services/index.services";
import RequestForm from "./RequestForm";

function RecipientActions({ listingDetails, onSuccess }) {
  const listingId = listingDetails._id;
  const [myClaim, setMyClaim] = useState(null);
  const [isClaimLoading, setIsClaimLoading] = useState(true);
  const [claimErrorMessage, setClaimErrorMessage] = useState(null);
  const [showRequestForm, setShowRequestForm] = useState(false);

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
    getMyClaim();
  }, [listingId]);

  const deadline = new Date(listingDetails.requestDeadline);
  const collectionDeadline = new Date(listingDetails.collectionDeadline);

  const canRequest =
    listingDetails.status === "available" &&
    listingDetails.requestsOpen &&
    deadline.getTime() > Date.now() &&
    collectionDeadline.getTime() > Date.now() &&
    !isClaimLoading &&
    !claimErrorMessage &&
    !myClaim;

  return (
    <div>
      {isClaimLoading ? (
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

export default RecipientActions;

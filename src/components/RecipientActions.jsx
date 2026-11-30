import { useState, useEffect } from "react";
import service from "../services/index.services";
import RequestForm from "./RequestForm";
import { formatDate } from "../utils/formatDate";
import CollectionDetails from "./CollectionDetails";

function RecipientActions({ listingDetails, onSuccess }) {
  const listingId = listingDetails._id;

  const [myClaim, setMyClaim] = useState(null);
  const [isClaimLoading, setIsClaimLoading] = useState(true);
  const [claimErrorMessage, setClaimErrorMessage] = useState(null);
  const [showRequestForm, setShowRequestForm] = useState(false);

  const [isConfirming, setIsConfirming] = useState(false);
  const [confirmationErrorMessage, setConfirmationErrorMessage] =
    useState(null);

  // Retrieve the recipient's existing claim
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

  // Refresh the claim after submitting a request
  const handleClaimSuccess = () => {
    setShowRequestForm(false);
    getMyClaim();
  };

  // Confirm the selected claim
  const handleConfirmClaim = async () => {
    setConfirmationErrorMessage(null);
    setIsConfirming(true);

    try {
      await service.patch(`/claims/${myClaim._id}/confirm`);

      await getMyClaim();
      await onSuccess();
    } catch (error) {
      setConfirmationErrorMessage(
        error.response?.data?.message ||
          "Unable to confirm your request. Please try again.",
      );
    } finally {
      setIsConfirming(false);
    }
  };

  useEffect(() => {
    getMyClaim();
  }, [listingId]);

  // Listing deadlines
  const deadline = new Date(listingDetails.requestDeadline);
  const collectionDeadline = new Date(listingDetails.collectionDeadline);

  // Determine whether the recipient can submit a request
  const canRequest =
    listingDetails.status === "available" &&
    listingDetails.requestsOpen &&
    deadline.getTime() > Date.now() &&
    collectionDeadline.getTime() > Date.now() &&
    !isClaimLoading &&
    !claimErrorMessage &&
    !myClaim;

  // Determine whether the recipient can confirm their claim
  const canConfirm =
    myClaim?.status === "selected" &&
    listingDetails.status === "available" &&
    !listingDetails.requestsOpen &&
    new Date(myClaim.confirmationDeadline).getTime() > Date.now() &&
    collectionDeadline.getTime() > Date.now();

  return (
    <div>
      {isClaimLoading ? (
        <p>Checking your requests...</p>
      ) : claimErrorMessage ? (
        <p role="alert">{claimErrorMessage}</p>
      ) : myClaim ? (
        <div>
          <p>Your request status: {myClaim.status}</p>

          {myClaim.status === "selected" && (
            <div>
              <h3>You've been selected!</h3>

              <p>The giver has chosen you to receive this treasure.</p>

              <p>Confirm before: {formatDate(myClaim.confirmationDeadline)}</p>

              {canConfirm ? (
                <button onClick={handleConfirmClaim} disabled={isConfirming}>
                  {isConfirming ? "Confirming..." : "Confirm collection"}
                </button>
              ) : (
                <p>This request is no longer eligible for confirmation.</p>
              )}

              {confirmationErrorMessage && (
                <p role="alert">{confirmationErrorMessage}</p>
              )}
            </div>
          )}

          {myClaim.status === "confirmed" && (
            <div>
              <h3>Collection confirmed!</h3>
              <p>This treasure has been reserved for you.</p>
              <CollectionDetails listingId={listingId} />
            </div>
          )}

          {myClaim.status === "completed" && (
            <div>
              <h3>Collection successfully completed!</h3>
              <p>
                We hope you enjoy your treasure. Thank you for being part of the
                RePlace community!
              </p>
            </div>
          )}

          {myClaim.status === "not_selected" && (
            <div>
              <h3>This treasure has found a new home.</h3>
              <p>
                Thank you for your interest. Keep exploring your community for
                more treasures!
              </p>
            </div>
          )}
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

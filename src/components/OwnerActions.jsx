import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ManageRequests from "./ManageRequests";
import service from "../services/index.services";

function OwnerActions({ listingDetails, onSuccess }) {
  const listingId = listingDetails._id;

  // Claim states
  const [claims, setClaims] = useState([]);
  const [isClaimsLoading, setIsClaimsLoading] = useState(true);
  const [claimsErrorMessage, setClaimsErrorMessage] = useState(null);

  // Manage requests visibility
  const [showManageRequests, setShowManageRequests] = useState(false);

  // Completion states
  const [isCompleting, setIsCompleting] = useState(false);
  const [completionErrorMessage, setCompletionErrorMessage] =
    useState(null);

  // Cancellation states
  const [isCancelling, setIsCancelling] = useState(false);
  const [cancellationErrorMessage, setCancellationErrorMessage] =
    useState(null);

  // Retrieve all claims associated with the listing
  const getClaims = async () => {
    setClaimsErrorMessage(null);
    setIsClaimsLoading(true);

    try {
      const response = await service.get(
        `/listings/${listingId}/claims`
      );

      setClaims(response.data);
    } catch (error) {
      setClaimsErrorMessage(
        error.response?.data?.message ||
          "Unable to retrieve requests."
      );
    } finally {
      setIsClaimsLoading(false);
    }
  };

  useEffect(() => {
    getClaims();
  }, [listingId]);

  // Determine listing and claim conditions
  const hasClaims = claims.length > 0;

  const hasSelectedRecipient = claims.some(
    (claim) =>
      claim.status === "selected" ||
      claim.status === "confirmed"
  );

  const claimsReady =
    !isClaimsLoading && !claimsErrorMessage;

  const isAvailable = listingDetails.status === "available";
  const isReserved = listingDetails.status === "reserved";
  const isCompleted = listingDetails.status === "completed";
  const isCancelled = listingDetails.status === "cancelled";

  const isCollectionDeadlineValid =
    new Date(listingDetails.collectionDeadline).getTime() >
    Date.now();

  const isProcessing = isCompleting || isCancelling;

  // Determine which owner actions are permitted
  const canEdit =
    claimsReady &&
    isAvailable &&
    !hasClaims &&
    isCollectionDeadlineValid &&
    !isProcessing;

  const canCancel =
    claimsReady &&
    isAvailable &&
    !hasSelectedRecipient &&
    !isProcessing;

  const canSelectRecipient =
    claimsReady &&
    isAvailable &&
    !hasSelectedRecipient &&
    isCollectionDeadlineValid &&
    !isProcessing;

  const canComplete =
    isReserved &&
    listingDetails.requestsOpen === false;

  // Cancel the listing
  const handleCancelListing = async () => {
    if (!canCancel) return;

    const confirmed = window.confirm(
      "Are you sure you want to cancel this listing? " +
        "All pending requests will be cancelled and affected " +
        "community members will be notified. " +
        "This action cannot be undone."
    );

    if (!confirmed) return;

    setCancellationErrorMessage(null);
    setIsCancelling(true);

    try {
      await service.delete(`/listings/${listingId}`);

      setShowManageRequests(false);

      await getClaims();
      await onSuccess();

    } catch (error) {
      setCancellationErrorMessage(
        error.response?.data?.message ||
          "Unable to cancel this listing. Please try again."
      );
    } finally {
      setIsCancelling(false);
    }
  };

  // Mark the listing as successfully collected
  const handleCompleteListing = async () => {
    if (!canComplete || isProcessing) return;

    const confirmed = window.confirm(
      "Has the recipient successfully collected this treasure?"
    );

    if (!confirmed) return;

    setCompletionErrorMessage(null);
    setIsCompleting(true);

    try {
      await service.patch(
        `/listings/${listingId}/complete`
      );

      setShowManageRequests(false);

      await getClaims();
      await onSuccess();

    } catch (error) {
      setCompletionErrorMessage(
        error.response?.data?.message ||
          "Unable to complete this gift. Please try again."
      );
    } finally {
      setIsCompleting(false);
    }
  };

  return (
    <div>
      <h2>Manage your listing</h2>

      {/* Claim retrieval status */}
      {isClaimsLoading && (
        <p>Retrieving request information...</p>
      )}

      {claimsErrorMessage && (
        <div>
          <p role="alert">{claimsErrorMessage}</p>

          <button
            type="button"
            onClick={getClaims}
            disabled={isProcessing}
          >
            Try again
          </button>
        </div>
      )}

      {/* Edit listing */}
      {canEdit && (
        <Link to={`/listings/${listingId}/edit`}>
          Edit listing
        </Link>
      )}

      {/* Explain why editing is unavailable */}
      {claimsReady && isAvailable && hasClaims && (
        <p>
          This treasure has received requests and can no
          longer be edited.
        </p>
      )}

      {/* Manage requests */}
      <button
        type="button"
        disabled={isProcessing}
        onClick={() =>
          setShowManageRequests(!showManageRequests)
        }
      >
        {showManageRequests
          ? "Hide requests"
          : `Manage requests (${claims.length})`}
      </button>

      {showManageRequests && (
        <ManageRequests
          claims={claims}
          isLoading={isClaimsLoading}
          errorMessage={claimsErrorMessage}
          getClaims={getClaims}
          onSuccess={onSuccess}
          canSelectRecipient={canSelectRecipient}
        />
      )}

      {/* Cancel listing */}
      {(canCancel || isCancelling) && (
        <button
          type="button"
          onClick={handleCancelListing}
          disabled={isProcessing}
        >
          {isCancelling
            ? "Cancelling..."
            : "Cancel listing"}
        </button>
      )}

      {cancellationErrorMessage && (
        <p role="alert">{cancellationErrorMessage}</p>
      )}

      {/* Complete listing */}
      {canComplete && (
        <button
          type="button"
          onClick={handleCompleteListing}
          disabled={isProcessing}
        >
          {isCompleting
            ? "Completing..."
            : "Mark as collected"}
        </button>
      )}

      {completionErrorMessage && (
        <p role="alert">{completionErrorMessage}</p>
      )}

      {/* Completed listing message */}
      {isCompleted && (
        <div>
          <h3>Gift successfully completed!</h3>

          <p>
            Thank you for sharing with your community and
            giving this treasure a new home.
          </p>
        </div>
      )}

      {/* Cancelled listing message */}
      {isCancelled && (
        <div>
          <h3>Listing cancelled</h3>

          <p>
            This treasure is no longer available to the
            community. Any pending requests have been
            cancelled.
          </p>
        </div>
      )}
    </div>
  );
}

export default OwnerActions;
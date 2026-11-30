import { useState } from "react";
import { Link } from "react-router-dom";
import ManageRequests from "./ManageRequests";
import service from "../services/index.services";
import useListingClaims from "../hooks/useListingClaims";
import getListingPermissions from "../utils/listingPermissions";

function OwnerActions({ listingDetails, onSuccess }) {
  const listingId = listingDetails._id;

  // Retrieve claim information
  const {
    claims,
    isClaimsLoading,
    claimsErrorMessage,
    getClaims,
  } = useListingClaims(listingId);

  // Local component states
  const [showManageRequests, setShowManageRequests] =
    useState(false);

  const [activeAction, setActiveAction] = useState(null);

  const [actionErrorMessage, setActionErrorMessage] =
    useState(null);

  // Derived action states
  const isProcessing = activeAction !== null;
  const isSelecting = activeAction === "selecting";
  const isCancelling = activeAction === "cancelling";
  const isCompleting = activeAction === "completing";

  // Determine permitted owner actions
  const {
    hasClaims,
    claimsReady,
    isAvailable,
    isCompleted,
    isCancelled,
    canEdit,
    canCancel,
    canSelectRecipient,
    canComplete,
  } = getListingPermissions(
    listingDetails,
    claims,
    isClaimsLoading,
    claimsErrorMessage,
    isProcessing,
  );

  // Select a recipient
  const handleSelectRecipient = async (claimId) => {
    if (!canSelectRecipient || isProcessing) return;

    setActionErrorMessage(null);
    setActiveAction("selecting");

    try {
      await service.patch(`/claims/${claimId}/select`);

      await getClaims();
      await onSuccess();
    } catch (error) {
      setActionErrorMessage(
        error.response?.data?.message ||
          "Unable to select this recipient. Please try again.",
      );
    } finally {
      setActiveAction(null);
    }
  };

  // Cancel the listing
  const handleCancelListing = async () => {
    if (!canCancel || isProcessing) return;

    const confirmed = window.confirm(
      "Are you sure you want to cancel this listing? " +
        "All pending requests will be cancelled and affected " +
        "community members will be notified. " +
        "This action cannot be undone.",
    );

    if (!confirmed) return;

    setActionErrorMessage(null);
    setActiveAction("cancelling");

    try {
      await service.delete(`/listings/${listingId}`);

      setShowManageRequests(false);

      await getClaims();
      await onSuccess();
    } catch (error) {
      setActionErrorMessage(
        error.response?.data?.message ||
          "Unable to cancel this listing. Please try again.",
      );
    } finally {
      setActiveAction(null);
    }
  };

  // Mark the listing as successfully collected
  const handleCompleteListing = async () => {
    if (!canComplete || isProcessing) return;

    const confirmed = window.confirm(
      "Has the recipient successfully collected this treasure?",
    );

    if (!confirmed) return;

    setActionErrorMessage(null);
    setActiveAction("completing");

    try {
      await service.patch(`/listings/${listingId}/complete`);

      setShowManageRequests(false);

      await getClaims();
      await onSuccess();
    } catch (error) {
      setActionErrorMessage(
        error.response?.data?.message ||
          "Unable to complete this gift. Please try again.",
      );
    } finally {
      setActiveAction(null);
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

      {/* Shared action error */}
      {actionErrorMessage && (
        <p role="alert">{actionErrorMessage}</p>
      )}

      {/* Edit listing */}
      {canEdit && (
        <Link to={`/listings/${listingId}/edit`}>
          Edit listing
        </Link>
      )}

      {/* Explain editing restrictions */}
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
          setShowManageRequests((previous) => !previous)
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
          handleSelectRecipient={handleSelectRecipient}
          isSelecting={isSelecting}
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

      {/* Complete listing */}
      {(canComplete || isCompleting) && (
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
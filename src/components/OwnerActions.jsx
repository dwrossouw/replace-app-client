
import { useState } from "react";
import { Link } from "react-router-dom";
import ManageRequests from "./ManageRequests";
import service from "../services/index.services";

function OwnerActions({ listingDetails, onSuccess }) {
  const [showManageRequests, setShowManageRequests] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);
  const [completionErrorMessage, setCompletionErrorMessage] =
    useState(null);

  const handleCompleteListing = async () => {
    const confirmed = window.confirm(
      "Has the recipient successfully collected this treasure?"
    );

    if (!confirmed) return;

    setCompletionErrorMessage(null);
    setIsCompleting(true);

    try {
      await service.patch(
        `/listings/${listingDetails._id}/complete`
      );

      setShowManageRequests(false);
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

  const canComplete =
    listingDetails.status === "reserved" &&
    listingDetails.requestsOpen === false;

  const isCompleted = listingDetails.status === "completed";

  return (
    <div>
      <h2>Manage your listing</h2>

      {!isCompleted && (
        <Link to={`/listings/${listingDetails._id}/edit`}>
          Edit listing
        </Link>
      )}

      <button
        type="button"
        onClick={() => setShowManageRequests(!showManageRequests)}
      >
        {showManageRequests ? "Hide requests" : "Manage requests"}
      </button>

      {showManageRequests && (
        <ManageRequests
          listingId={listingDetails._id}
          onSuccess={onSuccess}
        />
      )}

      {canComplete && (
        <button
          type="button"
          onClick={handleCompleteListing}
          disabled={isCompleting}
        >
          {isCompleting ? "Completing..." : "Mark as collected"}
        </button>
      )}

      {completionErrorMessage && (
        <p role="alert">{completionErrorMessage}</p>
      )}

      {isCompleted && (
        <div>
          <h3>Gift successfully completed!</h3>
          <p>
            Thank you for sharing with your community and giving
            this treasure a new home.
          </p>
        </div>
      )}
    </div>
  );
}

export default OwnerActions;

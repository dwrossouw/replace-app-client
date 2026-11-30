import { useState } from "react";
import service from "../services/index.services";
import ClaimCard from "./ClaimCard";

function ManageRequests({
  claims,
  isLoading,
  errorMessage,
  getClaims,
  onSuccess,
  canSelectRecipient,
}) {
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectionErrorMessage, setSelectionErrorMessage] =
    useState(null);

  const handleSelectRecipient = async (claimId) => {
    if (isSelecting || !canSelectRecipient) return;

    setSelectionErrorMessage(null);
    setIsSelecting(true);

    try {
      await service.patch(`/claims/${claimId}/select`);

      // Refresh claims in OwnerActions
      await getClaims();

      // Refresh listing details in ListingDetailsPage
      await onSuccess();

    } catch (error) {
      setSelectionErrorMessage(
        error.response?.data?.message ||
          "Unable to update claim status."
      );
    } finally {
      setIsSelecting(false);
    }
  };

  return (
    <div>
      <h2>Manage Requests</h2>

      {selectionErrorMessage && (
        <p role="alert">{selectionErrorMessage}</p>
      )}

      {isLoading ? (
        <p>Loading claims...</p>
      ) : errorMessage ? (
        <p role="alert">{errorMessage}</p>
      ) : claims.length === 0 ? (
        <p>No requests yet.</p>
      ) : (
        claims.map((claim) => (
          <ClaimCard
            key={claim._id}
            claim={claim}
            handleSelectRecipient={handleSelectRecipient}
            isSelecting={isSelecting}
            hasSelectedRecipient={!canSelectRecipient}
          />
        ))
      )}
    </div>
  );
}

export default ManageRequests;
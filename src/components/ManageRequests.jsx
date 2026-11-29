import { useEffect, useState } from "react";
import service from "../services/index.services";
import ClaimCard from "./ClaimCard";

function ManageRequests({ listingId, onSuccess }) {
  const [claims, setClaims] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectionErrorMessage, setSelectionErrorMessage] = useState(null);

  const getClaims = async () => {
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await service.get(`/listings/${listingId}/claims`);
      console.log("Pending claims for listing: ", response.data);
      setClaims(response.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Unable to retrieve requests.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectRecipient = async (claimId) => {
    setSelectionErrorMessage(null);
    setIsSelecting(true);

    try {
      await service.patch(`/claims/${claimId}/select`);
      await getClaims();
      await onSuccess();
    } catch (error) {
      setSelectionErrorMessage(
        error.response?.data?.message || "Unable to update claim status.",
      );
    } finally {
      setIsSelecting(false);
    }
  };

  useEffect(() => {
    getClaims();
  }, [listingId]);

  const hasSelectedRecipient = claims.some(
  (claim) =>
    claim.status === "selected" ||
    claim.status === "confirmed"
);

  return (
    <div>
      <h2>Manage Requests</h2>
      {selectionErrorMessage && <p>{selectionErrorMessage}</p>}
      {isLoading ? (
        <p>Loading claims...</p>
      ) : errorMessage ? (
        <p>{errorMessage}</p>
      ) : claims.length === 0 ? (
        <p>No requests yet.</p>
      ) : (
        claims.map((claim) => (
          <ClaimCard
            key={claim._id}
            claim={claim}
            handleSelectRecipient={handleSelectRecipient}
            isSelecting={isSelecting}
            hasSelectedRecipient={hasSelectedRecipient}
          />
        ))
      )}
    </div>
  );
}

export default ManageRequests;

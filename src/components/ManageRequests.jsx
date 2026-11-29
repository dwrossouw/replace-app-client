import { useEffect, useState } from "react";
import service from "../services/index.services";
import ClaimCard from "./ClaimCard";

function ManageRequests({ listingId }) {
  const [claims, setClaims] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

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

  useEffect(() => {
    getClaims();
  }, [listingId]);

  return (
    <div>
      <h2>Manage Requests</h2>
      {isLoading ? (
        <p>Loading claims...</p>
      ) : errorMessage ? (
        <p>{errorMessage}</p>
      ) : claims.length === 0 ? (
        <p>No requests yet.</p>
      ) : (
        claims.map((claim) => <ClaimCard key={claim._id} claim={claim} />)
      )}
    </div>
  );
}

export default ManageRequests;

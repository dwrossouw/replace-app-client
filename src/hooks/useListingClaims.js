import { useState, useEffect, useCallback } from "react";
import service from "../services/index.services";

function useListingClaims(listingId) {
  // Claim states
  const [claims, setClaims] = useState([]);
  const [isClaimsLoading, setIsClaimsLoading] = useState(true);
  const [claimsErrorMessage, setClaimsErrorMessage] = useState(null);

  const getClaims = useCallback(async () => {
    setClaimsErrorMessage(null);
    setIsClaimsLoading(true);

    try {
      const response = await service.get(`/listings/${listingId}/claims`);

      setClaims(response.data);
    } catch (error) {
      setClaimsErrorMessage(
        error.response?.data?.message || "Unable to retrieve requests.",
      );
    } finally {
      setIsClaimsLoading(false);
    }
  }, [listingId]);

  useEffect(() => {
    getClaims();
  }, [getClaims]);

  return { claims, isClaimsLoading, claimsErrorMessage, getClaims };
}

export default useListingClaims;

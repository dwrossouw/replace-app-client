
function getListingPermissions (listingDetails, claims, isClaimsLoading, claimsErrorMessage, isProcessing) {

    
  const hasClaims = claims.length > 0;

  const hasSelectedRecipient = claims.some(
    (claim) => claim.status === "selected" || claim.status === "confirmed",
  );

  const claimsReady = !isClaimsLoading && !claimsErrorMessage;

  const isAvailable = listingDetails.status === "available";
  const isReserved = listingDetails.status === "reserved";
  const isCompleted = listingDetails.status === "completed";
  const isCancelled = listingDetails.status === "cancelled";

  const isCollectionDeadlineValid =
    new Date(listingDetails.collectionDeadline).getTime() > Date.now();

      // Determine which owner actions are permitted
  const canEdit =
    claimsReady &&
    isAvailable &&
    !hasClaims &&
    isCollectionDeadlineValid &&
    !isProcessing;

  const canCancel =
    claimsReady && isAvailable && !hasSelectedRecipient && !isProcessing;

  const canSelectRecipient =
    claimsReady &&
    isAvailable &&
    !hasSelectedRecipient &&
    isCollectionDeadlineValid &&
    !isProcessing;

  const canComplete = isReserved && listingDetails.requestsOpen === false;

  return {hasClaims, claimsReady, isAvailable, isCompleted, isCancelled, canEdit, canCancel, canSelectRecipient, canComplete}
}

export default getListingPermissions;
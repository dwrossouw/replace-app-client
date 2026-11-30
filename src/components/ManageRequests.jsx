import ClaimCard from "./ClaimCard";

function ManageRequests({
  claims,
  isLoading,
  errorMessage,
  handleSelectRecipient,
  isSelecting,
  canSelectRecipient,
}) {
  return (
    <div>
      <h2>Manage Requests</h2>

      {isSelecting && (
        <p role="status">Selecting recipient...</p>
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
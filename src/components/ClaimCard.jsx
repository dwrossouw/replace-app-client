import { formatDate } from "../utils/formatDate";

function ClaimCard({ claim, handleSelectRecipient, isSelecting, hasSelectedRecipient }) {

  return (
    <div>
      <p>{claim.requester?.displayName || "Community member"}</p>
      <p>{claim.requester?.neighbourhood}</p>
      <p>{claim.status}</p>
      <p>{claim.message}</p>
      <p>Requested on {formatDate(claim.createdAt)}</p>
      {claim.status === "pending" && !hasSelectedRecipient && (
        <button
          onClick={() => handleSelectRecipient(claim._id)}
          disabled={isSelecting}
        >
          {isSelecting ? "Selecting..." : "Select recipient"}
        </button>
      )}
    </div>
  );
}

export default ClaimCard;

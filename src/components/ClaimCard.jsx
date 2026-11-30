import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate";

function ClaimCard({
  claim,
  handleSelectRecipient,
  isSelecting,
  hasSelectedRecipient,
}) {
  return (
    <div>
      {claim.requester?._id ? (
        <Link to={`/users/${claim.requester._id}`}>
          {claim.requester.displayName}
        </Link>
      ) : (
        <p>Community member</p>
      )}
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

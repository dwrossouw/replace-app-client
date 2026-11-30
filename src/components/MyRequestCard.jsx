import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate";

function MyRequestCard({ claim }) {
  const listing = claim.listing;

  if (!listing) {
    return (
      <div>
        <h3>Listing no longer available</h3>
        <p>Request status: {claim.status}</p>
      </div>
    );
  }

  return (
    <div>
      <img
        src={listing.imageUrl}
        alt={listing.title}
        className="w-[200px]"
      />

      <h3>{listing.title}</h3>

      <p>Category: {listing.category}</p>
      <p>Quantity: {listing.quantity}</p>
      <p>Neighbourhood: {listing.neighbourhood}</p>

      <p>Listing status: {listing.status}</p>
      <p>Your request status: {claim.status}</p>

      <p>Requested on: {formatDate(claim.createdAt)}</p>

      {claim.status === "selected" &&
        claim.confirmationDeadline && (
          <p>
            Confirm before:{" "}
            {formatDate(claim.confirmationDeadline)}
          </p>
        )}

      <p>
        Collection deadline:{" "}
        {formatDate(listing.collectionDeadline)}
      </p>

      <Link to={`/listings/${listing._id}`}>
        View request
      </Link>
    </div>
  );
}

export default MyRequestCard;

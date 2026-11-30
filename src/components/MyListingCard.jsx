import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate";

function MyListingCard({ listing }) {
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

      <p>Status: {listing.status}</p>

      <p>
        Requests: {listing.requestsOpen ? "Open" : "Closed"}
      </p>

      <p>
        Request deadline: {formatDate(listing.requestDeadline)}
      </p>

      <p>
        Collection deadline: {formatDate(listing.collectionDeadline)}
      </p>

      <Link to={`/listings/${listing._id}`}>
        Manage listing
      </Link>
    </div>
  );
}

export default MyListingCard;

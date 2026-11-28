import { Link } from "react-router-dom";

function ListingCard({ listing }) {
  return (
    <div>
      <Link to={`/listings/${listing._id}`}>
        <img src={listing.imageUrl} alt={listing.title} width="200" />
        <p>{listing.category}</p>
        <h2>{listing.title}</h2>
        <p>{listing.description}</p>
        <p>{listing.neighbourhood}</p>
        <p>{listing.quantity}</p>
        <br />
        <p>{listing.giver?.displayName || "Community member"}</p>
      </Link>
    </div>
  );
}

export default ListingCard;

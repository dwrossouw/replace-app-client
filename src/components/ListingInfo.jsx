import { formatDate } from "../utils/formatDate";

function ListingInfo({ listingDetails }) {
  return (
    <div>
      <h1>{listingDetails.title}</h1>
      <img
        src={listingDetails.imageUrl}
        alt={listingDetails.title}
        width={200}
      />
      <p>{listingDetails.category}</p>
      <p>{listingDetails.description}</p>
      <p>{listingDetails.quantity}</p>
      <p>{listingDetails.neighbourhood}</p>
      <p>{listingDetails.giver?.displayName}</p>
      <p>{listingDetails.giver?.neighbourhood}</p>
      <p>{listingDetails.status}</p>
      <p>{formatDate(listingDetails.requestDeadline)}</p>
      <p>{formatDate(listingDetails.collectionDeadline)}</p>
    </div>
  );
}

export default ListingInfo;

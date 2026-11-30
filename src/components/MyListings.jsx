import { useState, useEffect } from "react";
import service from "../services/index.services";
import MyListingCard from "./MyListingCard";

function MyListings() {
  const [listings, setListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const getMyListings = async () => {
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await service.get("/users/me/listings");
      setListings(response.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Unable to retrieve your listings.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getMyListings();
  }, []);

  if (isLoading) {
    return <p>Loading your listings...</p>;
  }

  if (errorMessage) {
    return <p role="alert">{errorMessage}</p>;
  }

  return (
    <div>
      <h2>My Listings</h2>
      <p>Manage the treasures you share with your community.</p>

      {listings.length === 0 ? (
        <p>You haven't shared any treasures yet.</p>
      ) : (
        <div>
          {listings.map((listing) => (
            <MyListingCard key={listing._id} listing={listing} />
          ))}
          <hr />
        </div>
      )}
    </div>
  );
}

export default MyListings;

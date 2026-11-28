import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/auth.context";
import service from "../services/index.services";
import ListingCard from "../components/ListingCard";

function ExplorePage() {
  const { loggedUser } = useContext(AuthContext);

  const [longitude, latitude] = loggedUser.location.coordinates;

  const [listings, setListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [radiusKm, setRadiusKm] = useState(2);
  const [category, setCategory] = useState("");

  const getListings = async () => {
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await service.get("/listings", {
        params: {
          lng: longitude,
          lat: latitude,
          radiusKm: radiusKm,
        },
      });
      console.log("Available listings: ", response.data);
      setListings(response.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to retrieve the listings. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getListings();
  }, [longitude, latitude, radiusKm, category]);

  if (isLoading) {
    return <p>Finding treasures in your neighbourhood...</p>;
  }

  if (errorMessage) {
    return <p>{errorMessage}</p>;
  }

  if (listings.length === 0) {
    return <p>No treasures found nearby. Try expanding your search results.</p>;
  }

  return (
    <div>
      <h1>Explore Page</h1>
      {listings.map((listing) => (
        <ListingCard key={listing._id} listing={listing} />
      ))}
    </div>
  );
}

export default ExplorePage;

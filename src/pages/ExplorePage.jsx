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
  const categories = [
    "Furniture",
    "Home & Kitchen",
    "Clothing & Accessories",
    "Electronics",
    "Books & Media",
    "Toys & Games",
    "Sports & Outdoors",
    "Garden & Plants",
    "Baby & Kids",
    "Other",
  ];

  const getListings = async () => {
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await service.get("/listings", {
        params: {
          lng: longitude,
          lat: latitude,
          radiusKm: radiusKm,
          category: category || undefined,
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

  return (
    <div>
      <h1>Explore your neighbourhood</h1>
      <p>Discover treasures shared by your community.</p>

      <label htmlFor="select-radiusKm">Search radius</label>
      <select
        name="radiusKm"
        id="select-radiusKm"
        value={radiusKm}
        onChange={(e) => setRadiusKm(Number(e.target.value))}
      >
        <option value={1}>1 km</option>
        <option value={2}>2 km</option>
        <option value={3}>3 km</option>
        <option value={5}>5 km</option>
      </select>

      <label htmlFor="select-category">Category</label>
      <select
        name="category"
        id="select-category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value={""}>All categories</option>
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      {isLoading ? (
        <p> Finding treasures in your neighbourhood...</p>
      ) : errorMessage ? (
        <p>{errorMessage}</p>
      ) : listings.length === 0 ? (
        <p>No treasures found nearby. Try expanding your search results or selecting another category.</p>
      ) : (
        listings.map((listing) => (
          <ListingCard key={listing._id} listing={listing} />
        ))
      )}
    </div>
  );
}

export default ExplorePage;

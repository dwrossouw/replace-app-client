import { useState, useEffect } from "react";
import service from "../services/index.services";
import MyRequestCard from "./MyRequestCard";

function MyRequests() {
  const [claims, setClaims] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const getMyClaims = async () => {
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await service.get("/users/me/claims");
      setClaims(response.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to retrieve your requests."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getMyClaims();
  }, []);

  if (isLoading) {
    return <p>Loading your requests...</p>;
  }

  if (errorMessage) {
    return <p role="alert">{errorMessage}</p>;
  }

  return (
    <div>
      <h2>My Requests</h2>
      <p>Keep track of the treasures you've requested.</p>

      {claims.length === 0 ? (
        <p>You haven't requested any treasures yet.</p>
      ) : (
        <div>
          {claims.map((claim) => (
            <MyRequestCard key={claim._id} claim={claim} />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyRequests;

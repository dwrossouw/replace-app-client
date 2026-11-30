import { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import service from "../services/index.services";
import CommunityStats from "../components/CommunityStats";
import { formatDate } from "../utils/formatDate";

function PublicProfilePage() {
  const { userId } = useParams();

  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const getPublicProfile = useCallback(async () => {
    setErrorMessage(null);
    setIsLoading(true);
    setProfile(null);

    try {
      const response = await service.get(`/users/${userId}`);
      setProfile(response.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to retrieve this community member's profile."
      );
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    getPublicProfile();
  }, [getPublicProfile]);

  if (isLoading) {
    return <p>Loading community member's profile...</p>;
  }

  if (errorMessage) {
    return (
      <div>
        <p role="alert">{errorMessage}</p>

        <button type="button" onClick={getPublicProfile}>
          Try again
        </button>
      </div>
    );
  }

  if (!profile) {
    return <p>This community member's profile could not be retrieved.</p>;
  }

  return (
    <main>
      <header>
        <h1>{profile.displayName}</h1>
        <p>RePlace community member</p>
      </header>

      <section>
        <h2>About this member</h2>

        <p>
          Neighbourhood: {profile.neighbourhood || "Not set"}
        </p>

        <p>Member since: {formatDate(profile.createdAt)}</p>
      </section>

      <section>
        <h2>Community contributions</h2>

        <CommunityStats
          treasuresShared={profile.treasuresShared}
          treasuresReceived={profile.treasuresReceived}
        />
      </section>

      <footer>
        <p>We Have More When We Share.</p>
      </footer>
    </main>
  );
}

export default PublicProfilePage;
import { useState, useEffect } from "react";
import service from "../services/index.services";
import ProfileInfo from "../components/ProfileInfo";
import CommunityStats from "../components/CommunityStats";
import ProfileLocation from "../components/ProfileLocation";

function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const getMyProfile = async () => {
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await service.get("/users/me");
      setProfile(response.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Unable to retrieve your profile.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getMyProfile();
  }, []);

  if (isLoading) {
    return <p>Loading your profile...</p>;
  }

  if (errorMessage) {
    return (
      <div>
        <p role="alert">{errorMessage}</p>
        <button type="button" onClick={getMyProfile}>
          Try again
        </button>
      </div>
    );
  }

  if (!profile) {
    return <p>Your profile could not be retrieved.</p>;
  }

  return (
    <main>
      <header>
        <h1>My Profile</h1>
        <p>Your place in the RePlace community.</p>
      </header>

      <section>
        <h2>Personal information</h2>
        <ProfileInfo profile={profile} />
      </section>

      <section>
        <h2>Community contributions</h2>
        <CommunityStats
          treasuresShared={profile.treasuresShared}
          treasuresReceived={profile.treasuresReceived}
        />
      </section>

      <section>
        <h2>My location</h2>

        <ProfileLocation
          neighbourhood={profile.neighbourhood}
          location={profile.location}
        />
      </section>
    </main>
  );
}

export default ProfilePage;

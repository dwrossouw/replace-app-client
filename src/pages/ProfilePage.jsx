
import {
  useState,
  useEffect,
  useCallback,
} from "react";

import {
  UserRound,
  HeartHandshake,
  MapPin,
  LoaderCircle,
  CircleAlert,
  RotateCcw,
} from "lucide-react";

import service from "../services/index.services";

import ProfileInfo from "../components/ProfileInfo";
import CommunityStats from "../components/CommunityStats";
import ProfileLocation from "../components/ProfileLocation";

function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const getMyProfile = useCallback(async (signal) => {
    setErrorMessage(null);
    setIsLoading(true);
    setProfile(null);

    try {
      const response = await service.get("/users/me", {
        signal,
      });

      if (!signal?.aborted) {
        setProfile(response.data);
      }
    } catch (error) {
      if (signal?.aborted) return;

      setErrorMessage(
        error.response?.data?.message ||
          "Unable to retrieve your profile."
      );
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    getMyProfile(controller.signal);

    return () => controller.abort();
  }, [getMyProfile]);

  return (
    <main className="bg-cream px-4 sm:px-6 lg:px-8 py-8 md:py-12">

      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:gap-8">

        {/* Page heading */}

        <header className="flex flex-col gap-4">

          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl bg-sage/20">

              <UserRound
                className="h-7 w-7 sm:h-8 sm:w-8 text-forest"
                strokeWidth={1.7}
                aria-hidden="true"
              />

            </div>

            <div className="min-w-0">

              <p className="mb-1 text-xs font-bold tracking-widest text-terracotta">
                YOUR COMMUNITY · YOUR SPACE
              </p>

              <h1 className="text-3xl sm:text-4xl font-bold">
                My profile
              </h1>

            </div>

          </div>

          <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-charcoal/70">
            Your place in the RePlace community. View your personal
            information, celebrate your contributions and manage
            your saved location.
          </p>

        </header>

        {/* Loading state */}

        {isLoading ? (

          <div
            role="status"
            className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-sage/20 bg-white px-6 py-16 shadow-sm"
          >

            <LoaderCircle
              className="h-9 w-9 animate-spin text-sage"
              aria-hidden="true"
            />

            <p className="text-sm font-semibold text-charcoal/70">
              Loading your profile...
            </p>

          </div>

        ) : errorMessage || !profile ? (

          /* Error state */

          <div className="flex flex-col items-center gap-4 rounded-3xl border border-sage/20 bg-white p-8 sm:p-12 text-center shadow-sm">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50">

              <CircleAlert
                className="h-8 w-8 text-red-600"
                strokeWidth={1.5}
                aria-hidden="true"
              />

            </div>

            <h2 className="text-xl font-bold">
              Unable to load your profile
            </h2>

            <p
              role="alert"
              className="max-w-md text-sm leading-relaxed text-charcoal/70"
            >
              {errorMessage ||
                "Your profile could not be retrieved."}
            </p>

            <button
              type="button"
              onClick={() => getMyProfile()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-cream hover:bg-forest/90 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >

              <RotateCcw
                className="h-4 w-4"
                aria-hidden="true"
              />

              Try again

            </button>

          </div>

        ) : (

          /* Profile content */

          <div className="grid min-w-0 grid-cols-1 lg:grid-cols-2 items-start gap-6">

            {/* Personal information and contributions */}

            <div className="flex min-w-0 flex-col gap-6">

              <section
                aria-label="Personal information"
                className="min-w-0 rounded-3xl border border-sage/20 bg-white p-5 sm:p-8 shadow-sm"
              >

                <ProfileInfo profile={profile} />

              </section>

              <section className="flex min-w-0 flex-col gap-5 rounded-3xl border border-sage/20 bg-white p-5 sm:p-8 shadow-sm">

                <header className="flex flex-col gap-2">

                  <div className="flex items-center gap-3">

                    <HeartHandshake
                      className="h-6 w-6 shrink-0 text-sage"
                      aria-hidden="true"
                    />

                    <h2 className="text-xl sm:text-2xl font-bold">
                      Community contributions
                    </h2>

                  </div>

                  <p className="text-sm text-charcoal/70">
                    Every treasure shared makes a difference.
                  </p>

                </header>

                <CommunityStats
                  treasuresShared={profile.treasuresShared}
                  treasuresReceived={profile.treasuresReceived}
                />

              </section>

            </div>

            {/* Location settings */}

            <section className="flex min-w-0 flex-col gap-5 rounded-3xl border border-sage/20 bg-white p-5 sm:p-8 shadow-sm">

              <header className="flex flex-col gap-2">

                <div className="flex items-center gap-3">

                  <MapPin
                    className="h-6 w-6 shrink-0 text-sage"
                    aria-hidden="true"
                  />

                  <h2 className="text-xl sm:text-2xl font-bold">
                    My location
                  </h2>

                </div>

                <p className="text-sm leading-relaxed text-charcoal/70">
                  Discover treasures within your local community.
                </p>

              </header>

              <ProfileLocation
                neighbourhood={profile.neighbourhood}
                location={profile.location}
              />

            </section>

          </div>

        )}

        {/* Community message */}

        <div className="flex items-center justify-center gap-2 py-2">

          <HeartHandshake
            className="h-5 w-5 shrink-0 text-sage"
            aria-hidden="true"
          />

          <p className="text-sm italic text-forest">
            We Have More When We Share.
          </p>

        </div>

      </div>

    </main>
  );
}

export default ProfilePage;

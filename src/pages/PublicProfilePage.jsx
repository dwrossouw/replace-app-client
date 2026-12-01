
import {
  useState,
  useEffect,
  useCallback,
} from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  HeartHandshake,
  LoaderCircle,
  CircleAlert,
  RotateCcw,
} from "lucide-react";

import service from "../services/index.services";
import CommunityStats from "../components/CommunityStats";

import { formatMemberSince } from "../utils/formatMemberSince";

function PublicProfilePage() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const getPublicProfile = useCallback(
    async (signal) => {
      setErrorMessage(null);
      setIsLoading(true);
      setProfile(null);

      try {
        const response = await service.get(
          `/users/${userId}`,
          { signal }
        );

        if (!signal?.aborted) {
          setProfile(response.data);
        }
      } catch (error) {
        if (signal?.aborted) return;

        setErrorMessage(
          error.response?.data?.message ||
            "Unable to retrieve this community member's profile."
        );
      } finally {
        if (!signal?.aborted) {
          setIsLoading(false);
        }
      }
    },
    [userId]
  );

  useEffect(() => {
    const controller = new AbortController();

    getPublicProfile(controller.signal);

    return () => controller.abort();
  }, [getPublicProfile]);

  const handleGoBack = () => {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate("/explore", { replace: true });
    }
  };

  const displayName =
    profile?.displayName?.trim() || "Community member";

  const initial = displayName.charAt(0).toUpperCase();

  return (
    <main className="bg-cream px-4 sm:px-6 lg:px-8 py-8 md:py-12">

      <div className="mx-auto flex max-w-3xl flex-col gap-6">

        {/* Back navigation */}

        <button
          type="button"
          onClick={handleGoBack}
          className="inline-flex self-start items-center gap-2 text-sm font-bold text-forest hover:text-sage transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >

          <ArrowLeft
            className="h-5 w-5"
            aria-hidden="true"
          />

          Go back

        </button>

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

            <p className="text-center text-sm font-semibold text-charcoal/70">
              Loading community member's profile...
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

            <h1 className="text-xl sm:text-2xl font-bold">
              Unable to load this profile
            </h1>

            <p
              role="alert"
              className="max-w-md text-sm leading-relaxed text-charcoal/70"
            >
              {errorMessage ||
                "This community member's profile could not be retrieved."}
            </p>

            <button
              type="button"
              onClick={() => getPublicProfile()}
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

          <>

            {/* Community member identity */}

            <header className="relative overflow-hidden rounded-3xl bg-forest px-6 py-8 sm:p-12 text-center shadow-sm">

              {/* Decorative background */}

              <HeartHandshake
                className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rotate-12 text-cream/5 sm:h-64 sm:w-64"
                strokeWidth={1}
                aria-hidden="true"
              />

              <div className="relative flex min-w-0 flex-col items-center gap-4">

                {/* Member avatar */}

                <div
                  className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-4 border-cream/20 bg-sage text-3xl sm:text-4xl font-bold text-forest"
                  aria-hidden="true"
                >
                  {initial}
                </div>

                <div className="flex w-full min-w-0 flex-col gap-2">

                  <p className="text-xs font-bold tracking-widest text-cream/80">
                    PART OF OUR COMMUNITY
                  </p>

                  <h1 className="text-3xl sm:text-4xl font-bold text-cream wrap-break-word">
                    {displayName}
                  </h1>

                  <p className="text-sm text-cream/80">
                    RePlace community member
                  </p>

                </div>

                {/* Public member information */}

                <div className="mt-2 flex w-full flex-col items-center justify-center gap-3 border-t border-cream/20 pt-5 sm:flex-row sm:flex-wrap sm:gap-6">

                  <p className="inline-flex min-w-0 items-center justify-center gap-2 text-sm text-cream/90">

                    <MapPin
                      className="h-4 w-4 shrink-0 text-cream/70"
                      aria-hidden="true"
                    />

                    <span className="wrap-break-word">
                      {profile.neighbourhood ||
                        "Neighbourhood not set"}
                    </span>

                  </p>

                  <p className="inline-flex items-center justify-center gap-2 text-sm text-cream/90">

                    <CalendarDays
                      className="h-4 w-4 shrink-0 text-cream/70"
                      aria-hidden="true"
                    />

                    Member since{" "}
                    {formatMemberSince(profile.createdAt)}

                  </p>

                </div>

              </div>

            </header>

            {/* Community contributions */}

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

                <p className="text-sm leading-relaxed text-charcoal/70">
                  Celebrating generosity and meaningful connections
                  within our community.
                </p>

              </header>

              <CommunityStats
                treasuresShared={profile.treasuresShared}
                treasuresReceived={profile.treasuresReceived}
              />

            </section>

            {/* Ubuntu-inspired community message */}

            <section className="flex flex-col items-center gap-3 rounded-3xl bg-sage/15 p-6 sm:p-8 text-center">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sage/20">

                <HeartHandshake
                  className="h-7 w-7 text-forest"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-forest">
                We Have More When We Share.
              </h2>

              <p className="max-w-md text-sm leading-relaxed text-charcoal/70">
                Together, we're building a community where
                generosity brings people closer.
              </p>

            </section>

          </>

        )}

      </div>

    </main>
  );
}

export default PublicProfilePage;


import {
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

import { Link } from "react-router-dom";

import {
  Compass,
  MapPin,
  SlidersHorizontal,
  ChevronDown,
  LoaderCircle,
  CircleAlert,
  SearchX,
  Gift,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

import { AuthContext } from "../context/auth.context";
import service from "../services/index.services";
import ListingCard from "../components/ListingCard";
import { categories } from "../utils/categories";

const selectClasses =
  "w-full appearance-none rounded-xl border border-sage/40 bg-white px-4 py-3 pr-10 text-sm text-charcoal outline-none cursor-pointer transition-all duration-200 focus:border-sage focus:ring-2 focus:ring-sage/30";

const radiusOptions = [1, 2, 3, 5];

function ExplorePage() {
  const { loggedUser } = useContext(AuthContext);

  const [longitude, latitude] =
    loggedUser.location.coordinates;

  const [listings, setListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [radiusKm, setRadiusKm] = useState(2);
  const [category, setCategory] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const hasActiveFilters = radiusKm !== 2 || category !== "";


  const getListings = useCallback(
    async (signal) => {
      setErrorMessage(null);
      setIsLoading(true);

      try {
        const response = await service.get("/listings", {
          params: {
            lng: longitude,
            lat: latitude,
            radiusKm,
            category: category || undefined,
          },
          signal,
        });

        if (!signal.aborted) {
          setListings(response.data);
        }
      } catch (error) {
        if (signal.aborted) return;

        if (error.response?.status >= 500) {
          setErrorMessage(
            "Something went wrong. Please try again.",
          );
        } else {
          setErrorMessage(
            error.response?.data?.message ||
              "Unable to retrieve the listings. Please try again.",
          );
        }
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [longitude, latitude, radiusKm, category],
  );

  useEffect(() => {
    const controller = new AbortController();

    getListings(controller.signal);

    return () => controller.abort();
  }, [getListings, refreshKey]);


  const resetFilters = () => {
    setRadiusKm(2);
    setCategory("");
  };

  return (
    <main className="bg-cream px-4 sm:px-6 lg:px-8 py-8 md:py-12">

      <div className="max-w-7xl mx-auto">


        <header className="mb-8">

          <div className="flex items-center gap-2 mb-3">
            <Compass
              className="w-5 h-5 text-terracotta"
              aria-hidden="true"
            />

            <p className="text-xs font-bold uppercase tracking-widest text-forest/70">
              Discover · Connect · Share
            </p>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">

            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                Discover treasures near you.
              </h1>

              <p className="mt-3 max-w-2xl text-sm sm:text-base text-charcoal/70 leading-relaxed">
                Find something wonderful shared by someone
                in your community. Give everyday treasures
                a second life.
              </p>
            </div>

            <Link
              to="/listings/create"
              className="inline-flex items-center justify-center gap-2 self-start lg:self-auto shrink-0 rounded-xl bg-forest px-5 py-3 font-bold text-cream hover:bg-forest/90 transition-colors"
            >
              <Gift
                className="w-5 h-5"
                aria-hidden="true"
              />

              Share a treasure
            </Link>

          </div>


          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">

            <MapPin
              className="w-5 h-5 text-terracotta"
              aria-hidden="true"
            />

            <p className="text-sm text-charcoal/70">
              Exploring near{" "}
              <strong className="text-forest">
                {loggedUser.neighbourhood || "your location"}
              </strong>
            </p>

            <Link
              to="/set-location"
              className="text-xs font-bold text-forest underline underline-offset-4 hover:text-terracotta transition-colors"
            >
              Change location
            </Link>

          </div>

        </header>


        <section
          aria-labelledby="filterHeading"
          className="mb-8 rounded-2xl border border-sage/20 bg-white p-5 sm:p-6 shadow-sm"
        >

          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">

            <div className="flex items-center gap-2">
              <SlidersHorizontal
                className="w-5 h-5 text-forest"
                aria-hidden="true"
              />

              <h2
                id="filterHeading"
                className="text-lg font-bold"
              >
                Find your next treasure
              </h2>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-2 text-xs font-bold text-forest hover:text-terracotta transition-colors cursor-pointer"
              >
                <RotateCcw
                  className="w-4 h-4"
                  aria-hidden="true"
                />

                Reset filters
              </button>
            )}

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">


            <div>
              <label
                htmlFor="select-radiusKm"
                className="block mb-2 text-sm font-bold text-forest"
              >
                Distance
              </label>

              <div className="relative">

                <select
                  name="radiusKm"
                  id="select-radiusKm"
                  value={radiusKm}
                  onChange={(e) =>
                    setRadiusKm(Number(e.target.value))
                  }
                  className={selectClasses}
                >
                  {radiusOptions.map((radius) => (
                    <option key={radius} value={radius}>
                      Within {radius} km
                    </option>
                  ))}
                </select>

                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage pointer-events-none"
                  aria-hidden="true"
                />

              </div>
            </div>


            <div>
              <label
                htmlFor="select-category"
                className="block mb-2 text-sm font-bold text-forest"
              >
                Category
              </label>

              <div className="relative">

                <select
                  name="category"
                  id="select-category"
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                  className={selectClasses}
                >
                  <option value="">
                    All categories
                  </option>

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage pointer-events-none"
                  aria-hidden="true"
                />

              </div>
            </div>

          </div>

        </section>


        <section aria-label="Nearby treasures">

          {isLoading ? (


            <div
              role="status"
              className="flex flex-col items-center justify-center gap-4 min-h-72 py-12"
            >
              <LoaderCircle
                className="w-10 h-10 text-sage animate-spin"
                aria-hidden="true"
              />

              <h2 className="text-xl font-bold">
                Finding nearby treasures...
              </h2>

              <p className="text-sm text-charcoal/60 text-center">
                Discovering what your community has to share.
              </p>
            </div>

          ) : errorMessage ? (


            <div className="rounded-2xl border border-sage/20 bg-white p-8 sm:p-12 text-center">

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
                <CircleAlert
                  className="w-8 h-8 text-red-600"
                  aria-hidden="true"
                />
              </div>

              <h2 className="text-2xl font-bold">
                Unable to load treasures
              </h2>

              <p
                role="alert"
                className="mt-3 text-sm text-charcoal/70"
              >
                {errorMessage}
              </p>

              <button
                type="button"
                onClick={() =>
                  setRefreshKey((previous) => previous + 1)
                }
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3 font-bold text-cream hover:bg-forest/90 transition-colors cursor-pointer"
              >
                <RotateCcw
                  className="w-4 h-4"
                  aria-hidden="true"
                />

                Try again
              </button>

            </div>

          ) : listings.length === 0 ? (


            <div className="rounded-2xl border border-sage/20 bg-white p-8 sm:p-12 text-center">

              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-sage/15">
                <SearchX
                  className="w-10 h-10 text-forest"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold">
                No treasures nearby just yet
              </h2>

              <p className="mt-3 mx-auto max-w-md text-sm sm:text-base text-charcoal/70 leading-relaxed">
                Good things take time. Try expanding your
                search distance or choosing another category.
                You could also share a treasure of your own!
              </p>

              <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">

                {radiusKm < 5 && (
                  <button
                    type="button"
                    onClick={() => setRadiusKm(5)}
                    className="w-full sm:w-auto rounded-xl border border-forest px-5 py-3 font-bold text-forest hover:bg-sage/10 transition-colors cursor-pointer"
                  >
                    Expand search to 5 km
                  </button>
                )}

                {category && (
                  <button
                    type="button"
                    onClick={() => setCategory("")}
                    className="w-full sm:w-auto rounded-xl border border-forest px-5 py-3 font-bold text-forest hover:bg-sage/10 transition-colors cursor-pointer"
                  >
                    View all categories
                  </button>
                )}

                <Link
                  to="/listings/create"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 font-bold text-cream hover:bg-forest/90 transition-colors"
                >
                  Share a treasure

                  <ArrowRight
                    className="w-4 h-4"
                    aria-hidden="true"
                  />
                </Link>

              </div>

            </div>

          ) : (


            <>
              <div
                role="status"
                className="mb-5 flex flex-wrap items-center justify-between gap-2"
              >
                <p className="text-sm sm:text-base font-bold text-forest">
                  {listings.length}{" "}
                  {listings.length === 1
                    ? "treasure"
                    : "treasures"}{" "}
                  nearby
                </p>

                <p className="text-xs sm:text-sm text-charcoal/60">
                  Within {radiusKm} km of your location
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">

                {listings.map((listing) => (
                  <ListingCard
                    key={listing._id}
                    listing={listing}
                  />
                ))}

              </div>
            </>

          )}

        </section>

      </div>
    </main>
  );
}

export default ExplorePage;

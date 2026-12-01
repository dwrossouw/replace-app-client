
import { useState, useEffect, useCallback } from "react";

import {
  LockKeyhole,
  ShieldCheck,
  MapPin,
  CalendarCheck,
  MessageSquare,
  LoaderCircle,
  CircleAlert,
  RotateCcw,
  HeartHandshake,
} from "lucide-react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import service from "../services/index.services";
import { formatDate } from "../utils/formatDate";

function CollectionDetails({ listingId }) {
  const [collectionDetails, setCollectionDetails] =
    useState(null);

  const [isLoading, setIsLoading] = useState(true);

  const [errorMessage, setErrorMessage] = useState(null);

  const [isAccessDenied, setIsAccessDenied] =
    useState(false);

  const [refreshKey, setRefreshKey] = useState(0);

  // Retrieve private collection information

  const getCollectionDetails = useCallback(
    async (signal) => {
      setErrorMessage(null);
      setIsAccessDenied(false);
      setIsLoading(true);
      setCollectionDetails(null);

      try {
        const response = await service.get(
          `/listings/${listingId}/collection`,
          { signal },
        );

        if (!signal.aborted) {
          setCollectionDetails(response.data);
        }
      } catch (error) {
        if (signal.aborted) return;

        if (error.response?.status === 403) {
          setIsAccessDenied(true);

          setErrorMessage(
            error.response?.data?.message ||
              "You no longer have access to these collection details.",
          );
        } else {
          setErrorMessage(
            error.response?.data?.message ||
              "Unable to retrieve the collection details.",
          );
        }
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [listingId],
  );

  useEffect(() => {
    const controller = new AbortController();

    getCollectionDetails(controller.signal);

    return () => controller.abort();
  }, [getCollectionDetails, refreshKey]);

  // Validate collection coordinates

  const coordinates =
    collectionDetails?.collectionLocation?.coordinates;

  const hasValidCoordinates =
    Array.isArray(coordinates) &&
    coordinates.length === 2 &&
    coordinates.every(Number.isFinite) &&
    coordinates[0] >= -180 &&
    coordinates[0] <= 180 &&
    coordinates[1] >= -90 &&
    coordinates[1] <= 90;

  // Convert GeoJSON coordinates to Leaflet coordinates

  const position = hasValidCoordinates
    ? [coordinates[1], coordinates[0]]
    : null;

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-sage/30 bg-white p-5 sm:p-6">

      {/* Private collection heading */}

      <header className="flex items-start gap-4">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sage/15">

          <LockKeyhole
            className="w-6 h-6 text-forest"
            strokeWidth={1.5}
            aria-hidden="true"
          />

        </div>

        <div>
          <h3 className="text-xl font-bold">
            Private collection details
          </h3>

          <p className="mt-1 text-sm text-charcoal/70 leading-relaxed">
            Everything you need to collect your treasure.
          </p>
        </div>

      </header>

      {isLoading ? (

        /* Loading state */

        <div
          role="status"
          className="flex flex-col items-center justify-center gap-3 rounded-xl bg-cream px-5 py-10"
        >

          <LoaderCircle
            className="w-8 h-8 text-sage animate-spin"
            aria-hidden="true"
          />

          <p className="text-sm font-bold text-forest">
            Loading collection details...
          </p>

        </div>

      ) : errorMessage || !collectionDetails ? (

        /* Error or access denied state */

        <div className="flex flex-col gap-4 rounded-xl border border-red-200 bg-red-50 p-5">

          <div
            role="alert"
            className="flex items-start gap-3"
          >

            {isAccessDenied ? (
              <LockKeyhole
                className="w-6 h-6 shrink-0 text-red-600"
                aria-hidden="true"
              />
            ) : (
              <CircleAlert
                className="w-6 h-6 shrink-0 text-red-600"
                aria-hidden="true"
              />
            )}

            <div>
              <h4 className="font-bold text-red-700">
                {isAccessDenied
                  ? "Collection access unavailable"
                  : "Unable to load collection details"}
              </h4>

              <p className="mt-2 text-sm text-red-700 leading-relaxed">
                {errorMessage ||
                  "Collection details are unavailable."}
              </p>
            </div>

          </div>

          {!isAccessDenied && (
            <button
              type="button"
              onClick={() =>
                setRefreshKey((previous) => previous + 1)
              }
              className="inline-flex self-start items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
            >

              <RotateCcw
                className="w-4 h-4"
                aria-hidden="true"
              />

              Try again

            </button>
          )}

        </div>

      ) : (

        /* Authorised collection information */

        <div className="flex flex-col gap-6">

          {/* Privacy notice */}

          <div className="flex items-start gap-3 rounded-xl bg-sage/10 p-4">

            <ShieldCheck
              className="w-6 h-6 shrink-0 text-forest"
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <div>
              <p className="text-sm font-bold text-forest">
                Your privacy matters
              </p>

              <p className="mt-1 text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                These details are only available to the
                giver and the authorised recipient.
                Please respect the giver's privacy.
              </p>
            </div>

          </div>

          {/* Collection area and deadline */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Collection area */}

            <div className="flex items-start gap-3 rounded-xl bg-cream p-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

                <MapPin
                  className="w-5 h-5 text-terracotta"
                  aria-hidden="true"
                />

              </div>

              <div>
                <p className="text-xs font-bold text-charcoal/60">
                  Collection area
                </p>

                <p className="mt-1 text-sm font-bold text-forest wrap-break-word">
                  {collectionDetails.neighbourhood ||
                    "Local community"}
                </p>
              </div>

            </div>

            {/* Collection deadline */}

            <div className="flex items-start gap-3 rounded-xl bg-cream p-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

                <CalendarCheck
                  className="w-5 h-5 text-forest"
                  aria-hidden="true"
                />

              </div>

              <div>
                <p className="text-xs font-bold text-charcoal/60">
                  Collect before
                </p>

                <p className="mt-1 text-sm font-bold text-forest">
                  {collectionDetails.collectionDeadline
                    ? formatDate(
                        collectionDetails.collectionDeadline,
                      )
                    : "Not specified"}
                </p>
              </div>

            </div>

          </div>

          {/* Private pickup instructions */}

          <div className="rounded-xl border border-sage/25 p-4 sm:p-5">

            <div className="mb-3 flex items-center gap-2">

              <MessageSquare
                className="w-5 h-5 text-terracotta"
                aria-hidden="true"
              />

              <h4 className="text-base font-bold">
                Pickup instructions
              </h4>

            </div>

            {collectionDetails.collectionInstructions?.trim() ? (
              <p className="text-sm text-charcoal/80 leading-relaxed whitespace-pre-wrap wrap-break-word">
                {collectionDetails.collectionInstructions}
              </p>
            ) : (
              <p className="text-sm italic text-charcoal/60">
                No additional instructions provided.
              </p>
            )}

          </div>

          {/* Collection location map */}

          <div className="flex flex-col gap-3">

            <div className="flex items-center gap-2">

              <MapPin
                className="w-5 h-5 text-forest"
                aria-hidden="true"
              />

              <h4 className="text-base font-bold">
                Collection location
              </h4>

            </div>

            {position ? (
              <>

                <div className="overflow-hidden rounded-xl border border-sage/25">

                  <MapContainer
                    key={`${listingId}-${position.join(",")}`}
                    center={position}
                    zoom={16}
                    scrollWheelZoom={false}
                    className="h-[280px]! sm:h-[340px]! w-full!"
                  >

                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <Marker position={position}>

                      <Popup>
                        <div>
                          <p className="font-bold">
                            Collection point
                          </p>

                          <p>
                            {collectionDetails.neighbourhood}
                          </p>
                        </div>
                      </Popup>

                    </Marker>

                  </MapContainer>

                </div>

                <p className="text-xs text-charcoal/60 leading-relaxed">
                  Use the map to locate the agreed
                  collection point.
                </p>

              </>
            ) : (

              <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

                <CircleAlert
                  className="w-5 h-5 shrink-0 text-amber-700"
                  aria-hidden="true"
                />

                <p className="text-sm text-amber-800">
                  The collection location is currently
                  unavailable.
                </p>

              </div>

            )}

          </div>

          {/* Community message */}

          <div className="flex items-center justify-center gap-2 border-t border-sage/20 pt-5">

            <HeartHandshake
              className="w-5 h-5 shrink-0 text-terracotta"
              aria-hidden="true"
            />

            <p className="text-center font-heading text-sm italic text-forest">
              A little kindness goes a long way.
            </p>

          </div>

        </div>

      )}

    </section>
  );
}

export default CollectionDetails;

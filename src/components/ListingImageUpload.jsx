
import { useState, useEffect, useRef } from "react";

import {
  Camera,
  ImagePlus,
  Image,
  RefreshCw,
  Trash2,
  Undo2,
  CircleAlert,
  CheckCircle2,
} from "lucide-react";

import ListingFormSectionHeader from "./ListingFormSectionHeader";

import {
  sectionClasses,
  outlineButtonClasses,
} from "../utils/listingFormStyles";

const allowedTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const maxFileSize = 5 * 1024 * 1024;

function ListingImageUpload({
  image,
  setImage,
  existingImageUrl = null,
}) {
  const [previewUrl, setPreviewUrl] = useState(null);

  const [imageErrorMessage, setImageErrorMessage] =
    useState(null);

  const fileInputRef = useRef(null);

  const handleImageChange = (event) => {
    setImageErrorMessage(null);

    const file = event.target.files[0];

    if (!file) return;

    // Validate file type

    if (!allowedTypes.includes(file.type)) {
      setImageErrorMessage(
        "Please select a JPEG, PNG or WEBP image.",
      );

      event.target.value = "";
      return;
    }

    // Validate file size

    if (file.size > maxFileSize) {
      setImageErrorMessage(
        "The image must not exceed 5 MB.",
      );

      event.target.value = "";
      return;
    }

    setImage(file);
  };

  const handleRemoveImage = () => {
    setImage(null);
    setImageErrorMessage(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Generate and clean up the temporary preview URL

  useEffect(() => {
    if (!image) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(image);

    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [image]);

  const displayedImage = image
    ? previewUrl
    : existingImageUrl;

  const hasImage = Boolean(image || existingImageUrl);

  return (
    <section className={sectionClasses}>

      <ListingFormSectionHeader
        icon={Camera}
        step={2}
        title={
          existingImageUrl
            ? "Update your treasure's photo"
            : "Show us your treasure"
        }
        description="A clear photo helps your neighbours discover what you are sharing."
      />

      {/* File input */}

      <input
        type="file"
        id="listingImage"
        name="image"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleImageChange}
        ref={fileInputRef}
        required={!hasImage}
        aria-describedby="imageHelp"
        className="peer sr-only"
      />

      {/* Empty image selection area */}

      {!hasImage && (
        <label
          htmlFor="listingImage"
          className="flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-sage/40 bg-cream/60 px-5 py-10 text-center cursor-pointer hover:border-sage hover:bg-sage/10 transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-forest"
        >

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sage/15">

            <ImagePlus
              className="w-8 h-8 text-forest"
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </div>

          <span className="font-bold text-forest">
            Choose a photo *
          </span>

          <span className="text-xs text-charcoal/60">
            Click here to browse your device.
          </span>

        </label>
      )}

      {/* Existing or newly selected image */}

      {hasImage && (
        <div className="overflow-hidden rounded-2xl border border-sage/25">

          <div className="relative flex min-h-56 items-center justify-center bg-cream p-4">

            {displayedImage ? (
              <img
                src={displayedImage}
                alt={
                  image
                    ? "Preview of your treasure"
                    : "Current photo of your treasure"
                }
                className="max-h-80 w-full object-contain"
              />
            ) : (
              <Image
                className="w-12 h-12 text-sage"
                aria-hidden="true"
              />
            )}

            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-forest px-3 py-1.5 text-xs font-bold text-cream">

              <CheckCircle2
                className="w-3.5 h-3.5"
                aria-hidden="true"
              />

              {image ? "New photo" : "Current photo"}

            </span>

          </div>

          <div className="flex flex-col gap-4 p-4 sm:p-5">

            {image ? (
              <div>

                <p className="text-sm font-bold text-forest wrap-break-word">
                  {image.name}
                </p>

                <p className="mt-1 text-xs text-charcoal/60">
                  {(image.size / (1024 * 1024)).toFixed(2)} MB
                </p>

              </div>
            ) : (
              <p className="text-sm text-charcoal/70">
                You can keep this photo or select a
                replacement.
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3">

              <button
                type="button"
                onClick={() =>
                  fileInputRef.current?.click()
                }
                className={`${outlineButtonClasses} flex-1`}
              >

                <RefreshCw
                  className="w-4 h-4"
                  aria-hidden="true"
                />

                Replace photo

              </button>

              {image && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-bold text-red-700 hover:bg-red-50 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >

                  {existingImageUrl ? (
                    <>
                      <Undo2
                        className="w-4 h-4"
                        aria-hidden="true"
                      />

                      Undo replacement
                    </>
                  ) : (
                    <>
                      <Trash2
                        className="w-4 h-4"
                        aria-hidden="true"
                      />

                      Remove photo
                    </>
                  )}

                </button>
              )}

            </div>

          </div>

        </div>
      )}

      {/* File requirements */}

      <p
        id="imageHelp"
        className="text-center text-xs text-charcoal/60"
      >
        JPEG, PNG or WEBP. Maximum file size: 5 MB.
      </p>

      {/* Image validation error */}

      {imageErrorMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >

          <CircleAlert
            className="w-5 h-5 shrink-0"
            aria-hidden="true"
          />

          <p>{imageErrorMessage}</p>

        </div>
      )}

    </section>
  );
}

export default ListingImageUpload;

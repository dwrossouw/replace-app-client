import { useState, useEffect, useRef } from "react";

const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
const maxFileSize = 5 * 1024 * 1024;

function ListingImageUpload({
  image,
  setImage,
  existingImageUrl = null,
}) {
  const [previewUrl, setPreviewUrl] = useState(null);
  const [imageErrorMessage, setImageErrorMessage] = useState(null);

  const fileInputRef = useRef(null);

  const handleImageChange = (event) => {
    setImageErrorMessage(null);

    const file = event.target.files[0];

    if (!file) return;

    // Validate file type
    if (!allowedTypes.includes(file.type)) {
      setImageErrorMessage(
        "Please select a JPEG, PNG or WEBP image."
      );
      event.target.value = "";
      return;
    }

    // Validate file size
    if (file.size > maxFileSize) {
      setImageErrorMessage(
        "The image must not exceed 5 MB."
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

  return (
    <section>
      <h2>
        {existingImageUrl
          ? "Update your treasure's photo"
          : "Add a photo of your treasure"}
      </h2>

      <p>
        A clear photo helps your neighbours discover
        what you are sharing.
      </p>

      <div>
        <label htmlFor="listingImage">
          {image || existingImageUrl
            ? "Replace image"
            : "Choose an image"}
        </label>

        <input
          type="file"
          id="listingImage"
          name="image"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleImageChange}
          ref={fileInputRef}
          required={!image && !existingImageUrl}
        />

        <p>JPEG, PNG or WEBP. Maximum 5 MB.</p>
      </div>

      {imageErrorMessage && (
        <p role="alert">{imageErrorMessage}</p>
      )}

      {/* Display the existing image */}
      {existingImageUrl && !image && (
        <div>
          <img
            src={existingImageUrl}
            alt="Current photo of your treasure"
            className="w-full max-w-sm h-64 object-contain"
          />

          <p>Current image</p>

          <p>
            You can keep this image or select a replacement.
          </p>
        </div>
      )}

      {/* Display the newly selected image */}
      {image && previewUrl && (
        <div>
          <img
            src={previewUrl}
            alt="Preview of your treasure"
            className="w-full max-w-sm h-64 object-contain"
          />

          <p>{image.name}</p>

          <p>
            {(image.size / (1024 * 1024)).toFixed(2)} MB
          </p>

          <button
            type="button"
            onClick={handleRemoveImage}
          >
            {existingImageUrl
              ? "Undo replacement"
              : "Remove image"}
          </button>
        </div>
      )}
    </section>
  );
}

export default ListingImageUpload;
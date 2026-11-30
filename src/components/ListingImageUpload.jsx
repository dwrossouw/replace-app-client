
import { useState, useEffect, useRef } from "react";

const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
const maxFileSize = 5 * 1024 * 1024;

function ListingImageUpload({ image, setImage }) {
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
      <h2>Add a photo of your treasure</h2>

      <p>
        A clear photo helps your neighbours discover
        what you are sharing.
      </p>

      <div>
        <label htmlFor="listingImage">
          {image ? "Replace image" : "Choose an image"}
        </label>

        <input
          type="file"
          id="listingImage"
          name="image"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleImageChange}
          ref={fileInputRef}
          required={!image}
        />

        <p>JPEG, PNG or WEBP. Maximum 5 MB.</p>
      </div>

      {imageErrorMessage && (
        <p role="alert">{imageErrorMessage}</p>
      )}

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
            Remove image
          </button>
        </div>
      )}
    </section>
  );
}

export default ListingImageUpload;

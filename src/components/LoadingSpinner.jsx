
import "./LoadingSpinner.css";

const variantStyles = {
  page: {
    container: "flex flex-col items-center justify-center gap-4 py-16 text-center",
    icon: "h-24 w-24",
    message: "text-xl font-bold text-forest",
  },
  section: {
    container: "flex flex-col items-center justify-center gap-3 py-8 text-center",
    icon: "h-14 w-14",
    message: "text-sm font-semibold text-forest",
  },
  inline: {
    container: "inline-flex items-center justify-center gap-2",
    icon: "h-6 w-6 rounded-full bg-cream p-0.5",
    message: "text-sm font-bold",
  },
};

function LoadingSpinner({
  variant = "section",
  message = "Loading...",
  description,
  className = "",
}) {
  const styles = variantStyles[variant] || variantStyles.section;

  return (
    <span
      role="status"
      aria-live="polite"
      className={`${styles.container} ${className}`}
    >

      {/* Ubuntu loading animation */}

      <svg
        viewBox="0 0 100 100"
        className={`shrink-0 ${styles.icon}`}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >

        {/* Rotating community figures */}

        <g className="ubuntu-loader-ring">

          {/* Sage figure */}

          <g fill="#78977A">
            <circle cx="50" cy="12" r="8" />

            <path
              d="M22 30 Q50 53 78 30
                 L72 23 Q50 40 28 23 Z"
            />
          </g>

          {/* Terracotta figure */}

          <g
            transform="rotate(120 50 50)"
            fill="#D67D5D"
          >
            <circle cx="50" cy="12" r="8" />

            <path
              d="M22 30 Q50 53 78 30
                 L72 23 Q50 40 28 23 Z"
            />
          </g>

          {/* Forest figure */}

          <g
            transform="rotate(240 50 50)"
            fill="#304D3C"
          >
            <circle cx="50" cy="12" r="8" />

            <path
              d="M22 30 Q50 53 78 30
                 L72 23 Q50 40 28 23 Z"
            />
          </g>

        </g>

        {/* Pulsing central heart */}

        <path
          className="ubuntu-loader-heart"
          d="M50 63 L36 49
             C27 37 43 29 50 41
             C57 29 73 37 64 49 Z"
          fill="#D67D5D"
        />

      </svg>

      {/* Loading message */}

      <span className={styles.message}>
        {message}
      </span>

      {/* Optional supporting description */}

      {description && variant !== "inline" && (
        <span className="max-w-sm text-sm leading-relaxed text-charcoal/60">
          {description}
        </span>
      )}

    </span>
  );
}

export default LoadingSpinner;

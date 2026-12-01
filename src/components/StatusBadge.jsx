
const statusStyles = {
  success: "bg-sage/20 text-forest",
  waiting: "bg-amber-100 text-amber-800",
  completed: "bg-forest text-cream",
  neutral: "bg-gray-100 text-gray-600",
  cancelled: "bg-red-100 text-red-700",
};

const listingStatuses = {
  available: {
    label: "Available",
    style: "success",
  },
  reserved: {
    label: "Reserved",
    style: "waiting",
  },
  completed: {
    label: "Collected",
    style: "completed",
  },
  cancelled: {
    label: "Cancelled",
    style: "cancelled",
  },
  expired: {
    label: "Expired",
    style: "neutral",
  },
};

const claimStatuses = {
  pending: {
    label: "Pending",
    style: "waiting",
  },
  selected: {
    label: "Awaiting confirmation",
    style: "waiting",
  },
  confirmed: {
    label: "Confirmed",
    style: "success",
  },
  completed: {
    label: "Collected",
    style: "completed",
  },
  withdrawn: {
    label: "Withdrawn",
    style: "neutral",
  },
  declined: {
    label: "Declined",
    style: "neutral",
  },
  expired: {
    label: "Expired",
    style: "neutral",
  },
  not_selected: {
    label: "Not selected",
    style: "neutral",
  },
  cancelled: {
    label: "Cancelled",
    style: "cancelled",
  },
};

function StatusBadge({
  status,
  type = "listing",
}) {
  const statuses =
    type === "claim" ? claimStatuses : listingStatuses;

  const configuration = statuses[status] || {
    label: status
      ? status.replaceAll("_", " ")
      : "Unknown",
    style: "neutral",
  };

  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-3 py-1.5 text-xs font-bold ${
        statusStyles[configuration.style]
      }`}
    >
      {configuration.label}
    </span>
  );
}

export default StatusBadge;

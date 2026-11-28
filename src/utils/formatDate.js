export function formatDate(date) {
  const newDate = new Date(date);

  return newDate.toLocaleString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

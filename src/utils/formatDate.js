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

export function formatDateTimeLocal(date) {
  const localDate = new Date(date);

  const timezoneOffset = localDate.getTimezoneOffset() * 60000;

  return new Date(localDate.getTime() - timezoneOffset)
    .toISOString()
    .slice(0, 16);
}

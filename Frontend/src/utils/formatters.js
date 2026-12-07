export function formatDate(value, options) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return date.toLocaleDateString(
    "en-US",
    options || {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );
}

export function formatCount(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return "0";
  return num.toLocaleString("en-US");
}

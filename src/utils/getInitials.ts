export const getInitials = (name?: string) => {
  if (!name) return "DR";
  const parts = name
    .replace(/^Dr\.\s*/i, "")
    .trim()
    .split(" ");
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return parts[0].slice(0, 2).toUpperCase();
};

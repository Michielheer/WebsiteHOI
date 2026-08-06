// Bouwt een pad naar een bestand in /public dat ook klopt wanneer de app niet
// op de root staat maar op een mount-pad (Webflow Cloud, bijv. /app).
export const asset = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;

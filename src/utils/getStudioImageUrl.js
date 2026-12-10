const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const DEFAULT_IMAGE = "/default.jpg";

export function getStudioImageUrl(imagePath) {
  if (!imagePath) return DEFAULT_IMAGE;

  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  const baseUrl = API_BASE_URL?.replace(/\/+$/, "");
  const normalizedPath = imagePath.replace(/^\/+/, "");

  if (!baseUrl) return DEFAULT_IMAGE;

  return `${baseUrl}/${normalizedPath}`;
}

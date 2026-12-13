// Public canonical origin of the website. Used for canonical URLs and
// structured data, and safe to use during build-time pre-rendering
// (unlike window.location).
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://dailyjobopenings.online").replace(/\/$/, "");

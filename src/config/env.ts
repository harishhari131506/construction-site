export const ENV = {
  SITE_URL: import.meta.env.VITE_SITE_URL as string,
};
if (!import.meta.env.VITE_SITE_URL) {
  throw new Error('VITE_SITE_URL is not defined');
}

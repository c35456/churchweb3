import { getSiteSettings as getStrapiSiteSettings } from "./strapi";

export async function getSiteSettings() {
  const settings = await getStrapiSiteSettings();
  if (!settings) {
    throw new Error('Failed to fetch site settings from Strapi. Please ensure Strapi is running and API permissions are configured.');
  }
  return settings;
}

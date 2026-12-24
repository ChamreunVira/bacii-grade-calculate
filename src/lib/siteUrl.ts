const configuredUrl = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;

const normalizedUrl = configuredUrl
  ? configuredUrl.includes('://')
    ? configuredUrl
    : `https://${configuredUrl}`
  : 'https://bacii.online';

export const siteUrl = new URL(normalizedUrl);

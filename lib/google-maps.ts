const GOOGLE_MAPS_HOST = "www.google.com";
const EMBED_PATH_PREFIX = "/maps/embed";
const EMBED_LONGITUDE = /!2d(-?\d+(?:\.\d+)?)/;
const EMBED_LATITUDE = /!3d(-?\d+(?:\.\d+)?)/;

const parseHttpsUrl = (url: string): URL | undefined => {
  try {
    const parsedUrl = new URL(url.trim());
    return parsedUrl.protocol === "https:" ? parsedUrl : undefined;
  } catch {
    return undefined;
  }
};

const isEmbedUrl = (url: URL) =>
  url.hostname === GOOGLE_MAPS_HOST && url.pathname.startsWith(EMBED_PATH_PREFIX);

export const isGoogleMapsEmbedUrl = (mapUrl: string): boolean => {
  const parsedUrl = parseHttpsUrl(mapUrl);
  return parsedUrl !== undefined && isEmbedUrl(parsedUrl);
};

const googleMapsUrlFromEmbed = (embedUrl: URL): string | undefined => {
  const embedParameters = embedUrl.searchParams.get("pb") ?? "";
  const longitude = EMBED_LONGITUDE.exec(embedParameters)?.[1];
  const latitude = EMBED_LATITUDE.exec(embedParameters)?.[1];
  if (!longitude || !latitude) return undefined;
  return `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
};

export const googleMapsLinkFor = (mapUrl: string): string | undefined => {
  const parsedUrl = parseHttpsUrl(mapUrl);
  if (!parsedUrl) return undefined;
  return isEmbedUrl(parsedUrl) ? googleMapsUrlFromEmbed(parsedUrl) : parsedUrl.toString();
};

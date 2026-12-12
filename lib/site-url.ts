export function getSiteUrl(): string | undefined {
  const configuredUrl = process.env.SITE_URL?.trim()
  if (!configuredUrl) {
    return undefined
  }

  let url: URL
  try {
    url = new URL(configuredUrl)
  } catch {
    throw new Error("SITE_URL must be a valid absolute HTTPS URL.")
  }

  const hostname = url.hostname.toLowerCase()
  if (
    url.protocol !== "https:" ||
    !hostname ||
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]" ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  ) {
    throw new Error(
      "SITE_URL must be a production HTTPS origin without credentials, path, query, or fragment."
    )
  }

  return url.origin
}

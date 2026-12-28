// Adds automatic format and quality optimization to Cloudinary delivery URLs.

// Does not modify the original URL stored in Firestore.
export function optimizeCloudinaryImageUrl(
  url: string | undefined | null
): string {
  if (!url || !url.includes("/image/upload/")) {
    return url || "";
  }

  if (/\/image\/upload\/[^/]*f_auto/.test(url)) {
    return url;
  }

  return url.replace(
    "/image/upload/",
    "/image/upload/f_auto,q_auto/"
  );
}
